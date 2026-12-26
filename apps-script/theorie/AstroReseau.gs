// AstroReseau.gs — COPIE AUTOMATIQUE de modules/reseau/js/moteur/astro-reseau.js (ne pas modifier ici : lancer node tools/sync-engine.js)
/*
 * astro-reseau.js — Simulateur de réseau AstroRéseau (galaxie des 6e, planète « Réseau ») : calcul de ce qui marche ou pas
 * dans un réseau dessiné par l'élève (câbles, adresses IP, masques, passerelles, routeurs, DHCP, DNS) et correction des
 * activités « reseau ».
 *
 * Ce fichier est PARTAGÉ entre :
 *   - le site (chargé par <script src="modules/reseau/js/moteur/astro-reseau.js">) ;
 *   - Google Apps Script (copie identique dans apps-script/theorie/AstroReseau.gs, par tools/sync-engine.js).
 * Il ne doit donc utiliser ni DOM, ni modules ES, ni API propre au navigateur.
 *
 * Réseau : { appareils: [appareil], cables: [câble] }
 *   appareil : { id, type, nom, x, y (0 à 100, position sur le plan), cfg }
 *     type : pc, portable, serveur (une carte réseau « eth0 », ou « wifi0 » pour le portable)
 *            switch (8 ports p1…p8), hub (4 ports), ap (point d'accès : 4 ports + sans-fil), routeur (3 interfaces g0, g1, g2),
 *            modem (prise « eth0 » vers le routeur + prise « ligne » vers la ligne du fournisseur : il convertit, sans adresse)
 *     cfg d'un hôte : { mode: "statique" | "dhcp", ip, masque, passerelle, dns }
 *       + services d'un serveur : { dhcp: { debut, fin, masque, passerelle, dns }, dns: [{ nom, ip }], web: true }
 *     cfg d'un routeur : { interfaces: { g0: { ip, masque }, … }, routes: [{ reseau, masque, via }], dhcp: { debut, fin, masque, passerelle, dns },
 *                          nat: true (traduit les adresses privées en son adresse publique), internet: true (routeur d'Internet :
 *                          il ne transporte jamais un paquet destiné à une adresse privée) }
 *   câble : { a, pa, b, pb, type: "droit" | "croise" | "fibre" | "wifi" | "ligne" } (pa, pb : ports ; choisis tout seuls s'ils manquent)
 *
 * Règles du simulateur (comme le vrai matériel ancien, sans détection automatique) :
 *   - câble droit entre appareils de familles différentes (hôte, routeur ou point d'accès ↔ switch ou hub) ;
 *   - câble croisé entre appareils de la même famille (PC ↔ PC, switch ↔ switch, PC ↔ routeur) ;
 *   - fibre entre deux équipements réseau (switch, routeur) ; sans-fil entre un portable et un point d'accès ;
 *   - ligne (téléphone, câble coaxial) entre la prise « ligne » de deux modems (chez l'abonné et chez le fournisseur).
 *   Un mauvais câble = lien éteint (rouge sur le plan).
 *
 * Activité « reseau » : { depart: réseau de départ, palette: [types ajoutables], verifs: [vérification] }   réponse : réseau
 *   vérification : { type, message, garde? } ; types : ping, joignables, appareils, relie, etoile, cablesCorrects, ipDans,
 *   config, ipUniques, dhcp, nomResolu, maille, liensActifs, portsCoupes, mdpAdmin, vlanPort, exclue.
 *   Mission budget : medailles { or, argent } = coûts maximum (crédits) du matériel ajouté et des câbles (au mètre).
 *
 * Mini-jeux corrigés ici aussi (bits, rj45, chemin, tableau) : voir noterJeu.
 */
(function (root) {
  "use strict";

  var HOTES = { pc: 1, portable: 1, serveur: 1 };
  var NIVEAU2 = { "switch": 1, hub: 1, ap: 1, modem: 1 };
  var PORTS = { pc: ["eth0"], portable: ["wifi0", "eth0"], serveur: ["eth0"], "switch": ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"], hub: ["p1", "p2", "p3", "p4"], ap: ["p1", "p2", "p3", "p4", "wifi"], routeur: ["g0", "g1", "g2"], modem: ["eth0", "ligne"] };
  var NOMS_TYPES = { pc: "PC", portable: "Portable", serveur: "Serveur", "switch": "Switch", hub: "Hub", ap: "Point d'accès", routeur: "Routeur", modem: "Modem" };
  var TYPES_CABLES = { droit: 1, croise: 1, fibre: 1, wifi: 1, ligne: 1 };
  var NOMS_CABLES = { droit: "câble droit", croise: "câble croisé", fibre: "fibre optique", wifi: "liaison sans fil", ligne: "ligne du fournisseur" };

  function tableau(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function texte(v, n) { return String(v == null ? "" : v).slice(0, n || 60); }
  function liste(noms) { return noms.length <= 1 ? noms.join("") : noms.slice(0, -1).join(", ") + " et " + noms[noms.length - 1]; }

  // ---------------------------------------------------------------------------------------------- adresses IPv4
  function ipVersNombre(ip) {
    var m = /^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*$/.exec(String(ip == null ? "" : ip));
    if (!m) return null;
    var n = 0;
    for (var i = 1; i <= 4; i++) { var o = Number(m[i]); if (o > 255 || (m[i].length > 1 && m[i].charAt(0) === "0")) return null; n = n * 256 + o; }
    return n;
  }
  function nombreVersIp(n) { return [Math.floor(n / 16777216) % 256, Math.floor(n / 65536) % 256, Math.floor(n / 256) % 256, n % 256].join("."); }
  /** Masque : « 255.255.255.0 » ou « /24 » ou « 24 » → nombre de bits (null si invalide). */
  function bitsMasque(m) {
    var s = String(m == null ? "" : m).trim();
    if (/^\/?\d{1,2}$/.test(s)) { var b = Number(s.replace("/", "")); return b >= 0 && b <= 32 ? b : null; }
    var n = ipVersNombre(s);
    if (n === null) return null;
    for (var k = 0; k <= 32; k++) if (n === masqueDeBits(k)) return k;
    return null; // masque non contigu
  }
  function masqueDeBits(b) { return b === 0 ? 0 : (Math.pow(2, 32) - Math.pow(2, 32 - b)); }
  function masqueTexte(b) { return nombreVersIp(masqueDeBits(b)); }
  function reseauDe(ipN, b) { var t = Math.pow(2, 32 - b); return Math.floor(ipN / t) * t; }
  function diffusionDe(ipN, b) { return reseauDe(ipN, b) + Math.pow(2, 32 - b) - 1; }
  function nbHotes(b) { return b >= 31 ? 0 : Math.pow(2, 32 - b) - 2; }
  function memeReseau(a, b, bits) { return reseauDe(a, bits) === reseauDe(b, bits); }
  /** « 192.168.1.0/24 » → { reseau, bits } */
  function lireCidr(s) {
    var m = /^\s*([\d.]+)\s*\/\s*(\d{1,2})\s*$/.exec(String(s || ""));
    if (!m) return null;
    var n = ipVersNombre(m[1]), b = Number(m[2]);
    return n === null || b > 32 ? null : { reseau: reseauDe(n, b), bits: b };
  }
  function classePrivee(n) {
    return (n >= ipVersNombre("10.0.0.0") && n <= ipVersNombre("10.255.255.255")) || (n >= ipVersNombre("172.16.0.0") && n <= ipVersNombre("172.31.255.255")) ||
      (n >= ipVersNombre("192.168.0.0") && n <= ipVersNombre("192.168.255.255"));
  }
  function binaire(n, l) { var s = Number(n).toString(2); while (s.length < (l || 8)) s = "0" + s; return s; }
  function ipBinaire(ip) { var n = ipVersNombre(ip); return n === null ? "" : nombreVersIp(n).split(".").map(function (o) { return binaire(Number(o)); }).join("."); }

  // ---------------------------------------------------------------------------------------------- nettoyage
  function nettoyerCfg(type, c) {
    c = c && typeof c === "object" ? c : {};
    if (HOTES[type]) {
      var h = { mode: c.mode === "dhcp" ? "dhcp" : "statique", ip: texte(c.ip, 20), masque: texte(c.masque, 20), passerelle: texte(c.passerelle, 20), dns: texte(c.dns, 20) };
      if (c.carte === "off") h.carte = "off"; // carte réseau désactivée (panne classique)
      if (type === "serveur") {
        if (c.dhcp && typeof c.dhcp === "object") h.dhcp = nettoyerDhcp(c.dhcp);
        h.annuaire = tableau(c.annuaire).slice(0, 20).map(function (e) { return { nom: texte(e && e.nom, 60).toLowerCase().trim(), ip: texte(e && e.ip, 20) }; }).filter(function (e) { return e.nom; });
        h.web = !!c.web;
        if (!h.annuaire.length) delete h.annuaire;
        if (!h.web) delete h.web;
      }
      return h;
    }
    if (type === "routeur") {
      var r = { interfaces: {}, routes: [] };
      PORTS.routeur.forEach(function (p) { var i = c.interfaces && c.interfaces[p]; if (i) r.interfaces[p] = { ip: texte(i.ip, 20), masque: texte(i.masque, 20) }; });
      r.routes = tableau(c.routes).slice(0, 10).map(function (x) { return { reseau: texte(x && x.reseau, 20), masque: texte(x && x.masque, 20), via: texte(x && x.via, 20) }; });
      if (c.dhcp && typeof c.dhcp === "object") r.dhcp = nettoyerDhcp(c.dhcp);
      if (c.nat) r.nat = true;
      if (c.internet) r.internet = true;
      return r;
    }
    if (type === "switch") {
      // Commutateur administrable : VLAN de chaque port (1 par défaut) ou « trunk » (transporte tous les VLAN),
      // ports désactivés, mot de passe d'administration, noms des VLAN.
      var sw = {};
      if (c.vlan && typeof c.vlan === "object") {
        var v = {};
        PORTS["switch"].forEach(function (p) {
          var x = c.vlan[p];
          if (x === "trunk") v[p] = "trunk";
          else if (x !== undefined && x !== null && x !== "") { var n = Math.floor(Number(x)); if (n >= 1 && n <= 4094 && n !== 1) v[p] = n; }
        });
        if (Object.keys(v).length) sw.vlan = v;
      }
      var coupes = tableau(c.coupes).filter(function (p, k, a) { return PORTS["switch"].indexOf(p) >= 0 && a.indexOf(p) === k; });
      if (coupes.length) sw.coupes = coupes;
      if (c.mdp) sw.mdp = texte(c.mdp, 40);
      if (c.nomsVlan && typeof c.nomsVlan === "object") {
        var nv = {};
        Object.keys(c.nomsVlan).slice(0, 10).forEach(function (k) { var n = Math.floor(Number(k)); if (n >= 1 && n <= 4094) nv[n] = texte(c.nomsVlan[k], 20); });
        if (Object.keys(nv).length) sw.nomsVlan = nv;
      }
      return sw;
    }
    return {};
  }
  function nettoyerDhcp(d) {
    var x = { debut: texte(d.debut, 20), fin: texte(d.fin, 20), masque: texte(d.masque, 20), passerelle: texte(d.passerelle, 20), dns: texte(d.dns, 20) };
    // Exclusions : adresses de l'étendue que le serveur ne distribue jamais (serveurs, imprimantes à adresse fixe) : « 192.168.1.10 » ou « 192.168.1.10-192.168.1.20 »
    var ex = tableau(d.exclusions).slice(0, 6).map(function (e) { return texte(e, 40).replace(/\s+/g, ""); }).filter(Boolean);
    if (ex.length) x.exclusions = ex;
    return x;
  }
  function exclu(d, n) {
    return tableau(d.exclusions).some(function (e) {
      var morceaux = String(e).split("-"), a = ipVersNombre(morceaux[0]), b = morceaux[1] ? ipVersNombre(morceaux[1]) : a;
      return a !== null && b !== null && n >= a && n <= b;
    });
  }

  /** Réseau propre (taille bornée, ports choisis, câbles impossibles retirés). */
  function nettoyer(etat) {
    etat = etat && typeof etat === "object" ? etat : {};
    var vus = {}, appareils = [];
    tableau(etat.appareils).slice(0, 40).forEach(function (a) {
      if (!a || !PORTS[a.type]) return;
      var id = texte(a.id, 20).replace(/[^\w-]/g, "");
      if (!id || vus[id]) return;
      vus[id] = 1;
      appareils.push({ id: id, type: a.type, nom: texte(a.nom || id, 30), x: Math.max(0, Math.min(100, Number(a.x) || 0)), y: Math.max(0, Math.min(100, Number(a.y) || 0)), cfg: nettoyerCfg(a.type, a.cfg) });
    });
    var parId = {};
    appareils.forEach(function (a) { parId[a.id] = a; });
    var occupes = {}, cables = [];
    function sorte(p) { return p.indexOf("wifi") === 0 ? "wifi" : p === "ligne" ? "ligne" : ""; }
    function libre(id, voulu, genre) {
      var ports = PORTS[parId[id].type], wifi = genre === "wifi";
      if (voulu && ports.indexOf(voulu) >= 0 && sorte(voulu) === genre && !occupes[id + ":" + voulu]) return voulu;
      for (var i = 0; i < ports.length; i++) {
        var p = ports[i];
        if (sorte(p) !== genre) continue;
        if (p === "wifi" && wifi) return p; // un point d'accès accepte plusieurs portables
        if (!occupes[id + ":" + p]) return p;
      }
      return null;
    }
    tableau(etat.cables).slice(0, 80).forEach(function (c) {
      if (!c || !parId[c.a] || !parId[c.b] || c.a === c.b) return;
      var type = TYPES_CABLES[c.type] ? c.type : "droit", wifi = type === "wifi", genre = wifi || type === "ligne" ? type : "";
      if (wifi && !((parId[c.a].type === "portable" && parId[c.b].type === "ap") || (parId[c.b].type === "portable" && parId[c.a].type === "ap"))) return;
      if (type === "ligne" && !(parId[c.a].type === "modem" && parId[c.b].type === "modem")) return;
      var pa = libre(c.a, c.pa, genre), pb = libre(c.b, c.pb, genre);
      if (!pa || !pb) return;
      occupes[c.a + ":" + pa] = 1; occupes[c.b + ":" + pb] = 1;
      cables.push({ a: c.a, pa: pa, b: c.b, pb: pb, type: type });
    });
    return { appareils: appareils, cables: cables };
  }

  // ---------------------------------------------------------------------------------------------- liens et segments
  // Familles pour le choix du câble : B = switch et hub ; A = hôtes, routeurs et point d'accès (sa prise réseau se branche comme un PC).
  // Le modem se branche au routeur (ou à un PC) avec un câble droit, comme un switch.
  function famille(type) { return type === "switch" || type === "hub" || type === "modem" ? "B" : "A"; }
  /** Le câble convient-il ? { ok, raison } */
  function cableCorrect(r, c) {
    var A = trouverAppareil(r, c.a), B = trouverAppareil(r, c.b);
    if (!A || !B) return { ok: false, raison: "appareil manquant" };
    var coupe = portCoupe(A, c.pa) ? [A, c.pa] : portCoupe(B, c.pb) ? [B, c.pb] : null;
    if (coupe) return { ok: false, raison: "le port " + coupe[1] + " de " + coupe[0].nom + " est désactivé" };
    if (c.type === "wifi" || c.type === "ligne") return { ok: true };
    if (c.type === "fibre") {
      var eq = function (t) { return t === "switch" || t === "routeur"; };
      return eq(A.type) && eq(B.type) ? { ok: true } : { ok: false, raison: "la fibre relie ici deux switchs ou un switch et un routeur" };
    }
    var meme = famille(A.type) === famille(B.type);
    if (meme && c.type === "droit") return { ok: false, raison: NOMS_TYPES[A.type] + " ↔ " + NOMS_TYPES[B.type] + " : il faut un câble croisé" };
    if (!meme && c.type === "croise") return { ok: false, raison: NOMS_TYPES[A.type] + " ↔ " + NOMS_TYPES[B.type] + " : il faut un câble droit" };
    return { ok: true };
  }
  function trouverAppareil(r, id) {
    for (var i = 0; i < r.appareils.length; i++) if (r.appareils[i].id === id) return r.appareils[i];
    var k = String(id || "").toLowerCase();
    for (var j = 0; j < r.appareils.length; j++) if (r.appareils[j].nom.toLowerCase() === k) return r.appareils[j];
    return null;
  }

  function portCoupe(a, p) { return !!a && a.type === "switch" && tableau(a.cfg && a.cfg.coupes).indexOf(p) >= 0; }
  /** VLAN d'un port de switch : un nombre (1 par défaut) ou « trunk ». */
  function vlanDe(a, p) { var v = a && a.type === "switch" && a.cfg && a.cfg.vlan ? a.cfg.vlan[p] : undefined; return v === "trunk" ? "trunk" : v ? Number(v) : 1; }
  function vlansDu(r) {
    var vs = { 1: 1 };
    r.appareils.forEach(function (a) { if (a.type === "switch" && a.cfg.vlan) Object.keys(a.cfg.vlan).forEach(function (p) { if (a.cfg.vlan[p] !== "trunk") vs[a.cfg.vlan[p]] = 1; }); });
    return Object.keys(vs).map(Number);
  }
  /**
   * Graphe de niveau 2 : nœuds « id:port » (et, pour un switch, « id:v10 » = le VLAN 10 dans ce switch, « id:p8#10 » = le
   * VLAN 10 sur un port trunk). Arêtes : câbles en état de marche + liaisons internes des switchs, hubs et points d'accès.
   */
  function grapheNiveau2(r, sauf) {
    var aretes = [], vlans = null, parId = {};
    r.appareils.forEach(function (a) { parId[a.id] = a; });
    function lier(x, y) { aretes.push([x, y]); }
    function trunk(id, p) { var a = parId[id]; return a && a.type === "switch" && vlanDe(a, p) === "trunk"; }
    r.appareils.forEach(function (a) {
      if (!NIVEAU2[a.type] || a.id === sauf) return;
      var ps = PORTS[a.type];
      if (a.type === "switch") {
        vlans = vlans || vlansDu(r);
        ps.forEach(function (p) {
          if (portCoupe(a, p)) return;
          var v = vlanDe(a, p);
          if (v === "trunk") vlans.forEach(function (x) { lier(a.id + ":" + p + "#" + x, a.id + ":v" + x); });
          else lier(a.id + ":" + p, a.id + ":v" + v);
        });
      } else for (var i = 1; i < ps.length; i++) lier(a.id + ":" + ps[i], a.id + ":" + ps[0]);
    });
    r.cables.forEach(function (c) {
      if (!cableCorrect(r, c).ok) return;
      var ta = trunk(c.a, c.pa), tb = trunk(c.b, c.pb);
      if (ta && tb) { vlans = vlans || vlansDu(r); vlans.forEach(function (x) { lier(c.a + ":" + c.pa + "#" + x, c.b + ":" + c.pb + "#" + x); }); }
      else if (ta) lier(c.a + ":" + c.pa + "#1", c.b + ":" + c.pb);
      else if (tb) lier(c.a + ":" + c.pa, c.b + ":" + c.pb + "#1");
      else lier(c.a + ":" + c.pa, c.b + ":" + c.pb);
    });
    return aretes;
  }
  /** Segments de niveau 2 (domaines de diffusion) : chaque interface « id:port » → numéro de segment (les VLAN séparent). */
  function segments(r) {
    var parent = {};
    function racine(x) { if (!(x in parent)) parent[x] = x; while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
    function unir(x, y) { parent[racine(x)] = racine(y); }
    r.appareils.forEach(function (a) { PORTS[a.type].forEach(function (p) { racine(a.id + ":" + p); }); });
    grapheNiveau2(r).forEach(function (e) { unir(e[0], e[1]); });
    var seg = {};
    Object.keys(parent).forEach(function (k) { seg[k] = racine(k); });
    return seg;
  }
  /** Table de commutation d'un switch (une fois que chaque appareil a parlé) : [{ appareil, mac, port, vlan }]. */
  function tableCommutation(r, swId) {
    var S = trouverAppareil(r, swId);
    if (!S || S.type !== "switch") return [];
    var voisins = {};
    grapheNiveau2(r, S.id).forEach(function (e) { (voisins[e[0]] = voisins[e[0]] || []).push(e[1]); (voisins[e[1]] = voisins[e[1]] || []).push(e[0]); });
    var lignes = [], connus = {};
    var hotes = {};
    interfaces(r).forEach(function (i) { hotes[i.appareil + ":" + i.port] = i; });
    var relies = portsRelies(r);
    PORTS["switch"].forEach(function (p) {
      var c = relies[S.id + ":" + p];
      if (!c || portCoupe(S, p)) return;
      var v = vlanDe(S, p);
      var autre = c.a === S.id && c.pa === p ? c.b + ":" + c.pb : c.a + ":" + c.pa;
      var departs = v === "trunk" ? vlansDu(r).map(function (x) { return { cle: grapheTrunkCote(r, c, S.id, x), vlan: x }; }) : [{ cle: autre, vlan: v }];
      departs.forEach(function (d) {
        var vu = {}, file = [d.cle];
        vu[d.cle] = 1;
        while (file.length) {
          var x = file.shift();
          if (hotes[x] && !connus[x]) {
            connus[x] = 1;
            lignes.push({ appareil: x.split(":")[0], mac: adresseMac(x.split(":")[0]), port: p, vlan: d.vlan });
          }
          (voisins[x] || []).forEach(function (y) { if (!vu[y] && y.split(":")[0] !== S.id) { vu[y] = 1; file.push(y); } });
        }
      });
    });
    return lignes.sort(function (a, b) { return PORTS["switch"].indexOf(a.port) - PORTS["switch"].indexOf(b.port) || (a.appareil < b.appareil ? -1 : 1); });
  }
  function grapheTrunkCote(r, c, swId, v) {
    var autreId = c.a === swId ? c.b : c.a, autrePort = c.a === swId ? c.pb : c.pa;
    var A = trouverAppareil(r, autreId);
    return A && A.type === "switch" && vlanDe(A, autrePort) === "trunk" ? autreId + ":" + autrePort + "#" + v : v === 1 ? autreId + ":" + autrePort : "-";
  }
  function portsRelies(r) {
    var p = {};
    r.cables.forEach(function (c) { if (cableCorrect(r, c).ok) { p[c.a + ":" + c.pa] = c; p[c.b + ":" + c.pb] = c; } });
    return p;
  }

  // ---------------------------------------------------------------------------------------------- configuration effective
  /** Interfaces de niveau 3 : [{ appareil, port, ip (nombre), bits, passerelle, dns, dhcp?, apipa? }] après DHCP. */
  function interfaces(r) {
    if (r._interfaces) return r._interfaces;
    var seg = segments(r), relies = portsRelies(r), res = [], hotesDhcp = [];
    r.appareils.forEach(function (a) {
      if (HOTES[a.type]) {
        var port = a.type === "portable" ? (relies[a.id + ":wifi0"] ? "wifi0" : "eth0") : "eth0";
        var c = a.cfg;
        var i = { appareil: a.id, port: port, relie: !!relies[a.id + ":" + port] && c.carte !== "off", carteOff: c.carte === "off", seg: seg[a.id + ":" + port], ip: null, bits: null, passerelle: null, dns: null };
        if (c.mode === "dhcp") hotesDhcp.push(i);
        else { i.ip = ipVersNombre(c.ip); i.bits = bitsMasque(c.masque); i.passerelle = ipVersNombre(c.passerelle); i.dns = ipVersNombre(c.dns); if (i.ip === null || i.bits === null) i.ip = null; }
        res.push(i);
      } else if (a.type === "routeur") {
        PORTS.routeur.forEach(function (p) {
          var x = a.cfg.interfaces[p];
          if (!x) return;
          var ip = ipVersNombre(x.ip), b = bitsMasque(x.masque);
          if (ip === null || b === null) return;
          res.push({ appareil: a.id, port: p, relie: !!relies[a.id + ":" + p], seg: seg[a.id + ":" + p], ip: ip, bits: b, routeur: true });
        });
      }
    });
    // DHCP : un serveur (ou un routeur) distribue des adresses aux hôtes de SON domaine de diffusion (les routeurs arrêtent la diffusion)
    var fournisseurs = [];
    r.appareils.forEach(function (a) {
      var d = a.cfg && a.cfg.dhcp;
      if (!d) return;
      var debut = ipVersNombre(d.debut), fin = ipVersNombre(d.fin), b = bitsMasque(d.masque);
      if (debut === null || fin === null || b === null || fin < debut) return;
      var segs = res.filter(function (i) { return i.appareil === a.id && i.ip !== null && i.relie && (a.type !== "routeur" || memeReseau(i.ip, debut, i.bits)); }).map(function (i) { return i.seg; });
      if (segs.length) fournisseurs.push({ seg: segs[0], debut: debut, fin: fin, bits: b, passerelle: ipVersNombre(d.passerelle), dns: ipVersNombre(d.dns), suivant: debut, par: a.id, d: d });
    });
    hotesDhcp.sort(function (x, y) { return x.appareil < y.appareil ? -1 : 1; });
    hotesDhcp.forEach(function (i) {
      var f = i.relie ? fournisseurs.filter(function (x) { return x.seg === i.seg; })[0] : null;
      if (f) {
        while (f.suivant <= f.fin && (exclu(f.d, f.suivant) || res.some(function (j) { return j.ip === f.suivant && j.seg === f.seg; }))) f.suivant++;
        if (f.suivant <= f.fin) { i.ip = f.suivant++; i.bits = f.bits; i.passerelle = f.passerelle; i.dns = f.dns; i.dhcp = f.par; return; }
      }
      // Pas de serveur DHCP joignable : adresse automatique privée (169.254.x.y), comme un vrai ordinateur
      var h = 0, s = i.appareil;
      for (var k = 0; k < s.length; k++) h = (h * 31 + s.charCodeAt(k)) % 65000;
      i.ip = ipVersNombre("169.254.0.0") + 256 + h; i.bits = 16; i.apipa = true;
    });
    Object.defineProperty(r, "_interfaces", { value: res, enumerable: false, configurable: true });
    return res;
  }
  function interfaceHote(r, id) { return interfaces(r).filter(function (i) { return i.appareil === id && !i.routeur; })[0] || null; }

  // ---------------------------------------------------------------------------------------------- chemin physique
  /** Chemin d'appareils entre deux interfaces du même segment (traverse switchs, hubs et points d'accès). */
  function cheminNiveau2(r, deId, dePort, versId, versPort) {
    var depart = deId + ":" + dePort, but = versId + ":" + versPort;
    var voisins = {};
    grapheNiveau2(r).forEach(function (e) { (voisins[e[0]] = voisins[e[0]] || []).push(e[1]); (voisins[e[1]] = voisins[e[1]] || []).push(e[0]); });
    var prec = {}, file = [depart];
    prec[depart] = null;
    while (file.length) {
      var x = file.shift();
      if (x === but) break;
      (voisins[x] || []).forEach(function (y) { if (!(y in prec)) { prec[y] = x; file.push(y); } });
    }
    if (!(but in prec)) return null;
    var ids = [], k = but;
    while (k !== null) { var id = k.split(":")[0]; if (ids[0] !== id) ids.unshift(id); k = prec[k]; }
    return ids;
  }

  // ---------------------------------------------------------------------------------------------- envoi d'un paquet
  /**
   * Un paquet de l'interface « src » vers l'adresse « dst » (nombre). Renvoie { ok, chemin: [ids d'appareils], sauts: [ids des routeurs],
   * arrivee (interface), erreur: "pas-ip" | "debranche" | "pas-passerelle" | "passerelle-ailleurs" | "delai" | "injoignable" | "ttl", par (routeur qui répond) }.
   */
  function envoyer(r, src, dst) {
    var its = interfaces(r), chemin = [src.appareil], sauts = [];
    if (src.ip === null) return { ok: false, erreur: "pas-ip", chemin: chemin };
    var local = its.filter(function (i) { return i.appareil === src.appareil && i.ip === dst; })[0];
    if (local) return { ok: true, chemin: chemin, sauts: sauts, arrivee: local };
    if (!src.relie && !src.routeur) return { ok: false, erreur: "debranche", chemin: chemin };
    // Décision d'un routeur : par quelle interface sortir, vers quel prochain saut ?
    function router(routeur) {
      var app = trouverAppareil(r, routeur);
      if (app.cfg.internet && privee(dst)) return null; // Internet ne transporte pas les adresses privées
      var sorties = its.filter(function (i) { return i.appareil === routeur && i.relie; });
      var direct = sorties.filter(function (i) { return memeReseau(i.ip, dst, i.bits); })[0];
      if (direct) return { appareil: routeur, port: direct.port, seg: direct.seg, ip: direct.ip, bits: direct.bits, routeur: true, suivant: dst };
      var meilleure = null;
      tableau(app.cfg.routes).forEach(function (rt) {
        var n = ipVersNombre(rt.reseau), b = bitsMasque(rt.masque), via = ipVersNombre(rt.via);
        if (n === null || b === null || via === null || !memeReseau(n, dst, b)) return;
        if (!meilleure || b > meilleure.b) meilleure = { b: b, via: via };
      });
      if (!meilleure) return null;
      var sortie = sorties.filter(function (i) { return memeReseau(i.ip, meilleure.via, i.bits); })[0];
      return sortie ? { appareil: routeur, port: sortie.port, seg: sortie.seg, ip: sortie.ip, bits: sortie.bits, routeur: true, suivant: meilleure.via } : null;
    }
    var cour = src, ttl = 16;
    if (src.routeur) { cour = router(src.appareil); if (!cour) return { ok: false, erreur: "injoignable", chemin: chemin, par: src.appareil }; }
    while (ttl-- > 0) {
      var suivant, estRouteur = !!cour.routeur;
      if (!estRouteur) {
        if (memeReseau(cour.ip, dst, cour.bits)) suivant = dst;
        else if (cour.passerelle === null || cour.passerelle === undefined) return { ok: false, erreur: "pas-passerelle", chemin: chemin };
        else if (!memeReseau(cour.ip, cour.passerelle, cour.bits)) return { ok: false, erreur: "passerelle-ailleurs", chemin: chemin };
        else suivant = cour.passerelle;
      } else suivant = cour.suivant;
      // « ARP » : qui, dans mon segment, porte l'adresse du prochain saut ?
      var depuis = cour;
      var cible = its.filter(function (i) { return i.seg === depuis.seg && i.relie && i.ip === suivant && !(i.appareil === depuis.appareil && i.port === depuis.port); })[0];
      if (!cible) return { ok: false, erreur: "delai", chemin: chemin, par: estRouteur ? cour.appareil : null };
      var morceau = cheminNiveau2(r, cour.appareil, cour.port, cible.appareil, cible.port) || [cour.appareil, cible.appareil];
      chemin = chemin.concat(morceau.slice(1));
      if (cible.ip === dst) return { ok: true, chemin: chemin, sauts: sauts, arrivee: cible };
      if (!cible.routeur) return { ok: false, erreur: "delai", chemin: chemin };
      var routeur = cible.appareil;
      sauts.push(routeur);
      var sienne = its.filter(function (i) { return i.appareil === routeur && i.ip === dst; })[0];
      if (sienne) return { ok: true, chemin: chemin, sauts: sauts, arrivee: sienne };
      cour = router(routeur);
      if (!cour) return { ok: false, erreur: "injoignable", chemin: chemin, par: routeur };
    }
    return { ok: false, erreur: "ttl", chemin: chemin };
  }

  /** Adresse privée (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) ? */
  function privee(n) {
    if (n === null || n === undefined) return false;
    return memeReseau(n, ipVersNombre("10.0.0.0"), 8) || memeReseau(n, ipVersNombre("172.16.0.0"), 12) || memeReseau(n, ipVersNombre("192.168.0.0"), 16);
  }
  /**
   * Retour de la réponse. Si l'aller a traversé un routeur NAT avec une adresse privée, la réponse revient vers l'adresse
   * publique de ce routeur, qui la renvoie ensuite à l'appareil d'origine (traduction d'adresses).
   */
  function retourDe(r, aller, src) {
    var nat = null;
    if (privee(src.ip)) for (var k = 0; k < aller.sauts.length && !nat; k++) {
      var app = trouverAppareil(r, aller.sauts[k]);
      if (app && app.cfg.nat) nat = interfaces(r).filter(function (i) { return i.appareil === app.id && i.relie && i.ip !== null && !privee(i.ip); })[0] || null;
    }
    if (!nat || privee(aller.arrivee.ip)) return envoyer(r, aller.arrivee, src.ip);
    var a = envoyer(r, aller.arrivee, nat.ip);
    if (!a.ok) return a;
    var b = envoyer(r, nat, src.ip);
    return { ok: b.ok, erreur: b.erreur, par: b.par, chemin: a.chemin.concat(b.chemin.slice(1)), sauts: a.sauts.concat(b.sauts), arrivee: b.arrivee, nat: nat.ip };
  }

  /** Résolution d'un nom par le serveur DNS de l'hôte. */
  function resoudre(r, src, nom) {
    nom = String(nom || "").toLowerCase().trim();
    if (src.dns === null || src.dns === undefined) return { ok: false, erreur: "pas-dns" };
    var aller = envoyer(r, src, src.dns);
    if (!aller.ok) return { ok: false, erreur: "dns-injoignable" };
    var serveur = trouverAppareil(r, aller.arrivee.appareil);
    var retour = retourDe(r, aller, src);
    if (!serveur || !retour.ok) return { ok: false, erreur: "dns-injoignable" };
    var e = tableau(serveur.cfg.annuaire).filter(function (x) { return x.nom === nom; })[0];
    if (!e) return { ok: false, erreur: "nom-inconnu" };
    var ip = ipVersNombre(e.ip);
    return ip === null ? { ok: false, erreur: "nom-inconnu" } : { ok: true, ip: ip };
  }

  /** Cible d'un ping : adresse IP, nom DNS ou (pour la correction seulement) identifiant d'appareil. */
  function cibleDe(r, src, vers, parIdentifiant) {
    var n = ipVersNombre(vers);
    if (n !== null) return { ip: n };
    if (parIdentifiant) {
      var a = trouverAppareil(r, vers), i = a && (interfaceHote(r, a.id) || interfaces(r).filter(function (x) { return x.appareil === a.id; })[0]);
      if (i && i.ip !== null) return { ip: i.ip };
      if (a) return { erreur: "cible-sans-ip" };
    }
    var d = resoudre(r, src, vers);
    return d.ok ? { ip: d.ip, nom: String(vers).toLowerCase() } : { erreur: d.erreur };
  }

  /** Ping complet (aller + retour). { ok, aller, retour, erreur, lignes: [texte de la console] } */
  function ping(etat, deId, vers, opts) {
    opts = opts || {};
    var r = etat && etat._propre ? etat : propre(etat);
    var src = interfaceHote(r, deId) || interfaces(r).filter(function (i) { return i.appareil === deId; })[0];
    var lignes = [], affiche = String(vers || "");
    if (!src) return { ok: false, erreur: "pas-ip", lignes: ["Échec de la transmission. Défaillance générale."] };
    var c = cibleDe(r, src, vers, opts.parIdentifiant);
    if (c.erreur) {
      lignes.push(c.erreur === "cible-sans-ip" ? "Cet appareil n'a pas d'adresse IP." : "La requête Ping n'a pas pu trouver l'hôte " + affiche + ". Vérifiez le nom et essayez à nouveau.");
      return { ok: false, erreur: c.erreur, lignes: lignes };
    }
    var ip = nombreVersIp(c.ip);
    var aller = envoyer(r, src, c.ip), retour = aller.ok ? retourDe(r, aller, src) : null;
    var ok = aller.ok && retour.ok;
    lignes.push("Envoi d'une requête 'Ping'  " + (c.nom ? c.nom + " [" + ip + "]" : ip) + " avec 32 octets de données :");
    var ligne;
    if (ok) ligne = "Réponse de " + ip + " : octets=32 temps<1ms TTL=" + (128 - aller.sauts.length);
    else {
      var e = aller.ok ? retour.erreur : aller.erreur, par = aller.ok ? retour.par : aller.par;
      if (e === "pas-ip" || e === "debranche") ligne = "Échec de la transmission. Défaillance générale.";
      else if (e === "pas-passerelle" || e === "passerelle-ailleurs") ligne = "Échec de la transmission. Hôte de destination inaccessible.";
      else if (e === "injoignable" && par && !aller.ok) { var ir = interfaces(r).filter(function (i) { return i.appareil === par; })[0]; ligne = "Réponse de " + (ir ? nombreVersIp(ir.ip) : "?") + " : Impossible de joindre l'hôte de destination."; }
      else ligne = "Délai d'attente de la demande dépassé.";
    }
    for (var k = 0; k < 4; k++) lignes.push(ligne);
    lignes.push("", "Statistiques Ping pour " + ip + ":", "    Paquets : envoyés = 4, reçus = " + (ok ? 4 : 0) + ", perdus = " + (ok ? 0 : 4) + " (perte " + (ok ? 0 : 100) + "%),");
    return { ok: ok, aller: aller, retour: retour, erreur: ok ? "" : (aller.ok ? retour.erreur : aller.erreur), lignes: lignes, ip: ip };
  }

  function tracert(etat, deId, vers) {
    var r = propre(etat), src = interfaceHote(r, deId);
    if (!src) return { lignes: ["Impossible : cet appareil n'a pas de carte réseau configurée."] };
    var c = cibleDe(r, src, vers, false);
    if (c.erreur) return { lignes: ["Impossible de résoudre le nom du système cible " + vers + "."] };
    var aller = envoyer(r, src, c.ip), lignes = ["Détermination de l'itinéraire vers " + nombreVersIp(c.ip) + " avec un maximum de 30 sauts.", ""];
    var n = 0;
    (aller.sauts || []).forEach(function (rt) {
      n++;
      var i = interfaces(r).filter(function (x) { return x.appareil === rt; })[0];
      lignes.push("  " + n + "    <1 ms    <1 ms    <1 ms  " + (i ? nombreVersIp(i.ip) : "?") + "  [" + trouverAppareil(r, rt).nom + "]");
    });
    if (aller.ok) lignes.push("  " + (n + 1) + "    <1 ms    <1 ms    <1 ms  " + nombreVersIp(c.ip));
    else lignes.push("  " + (n + 1) + "     *        *        *     Délai d'attente de la demande dépassé.");
    lignes.push("", "Itinéraire déterminé.");
    return { lignes: lignes, ok: aller.ok, chemin: aller.chemin };
  }

  function ipconfig(etat, id, tout) {
    var r = propre(etat), a = trouverAppareil(r, id), i = a && interfaceHote(r, a.id);
    if (!a || !HOTES[a.type]) return { lignes: ["Commande disponible sur un PC, un portable ou un serveur."] };
    var l = ["Configuration IP", "", "Carte " + (i.port === "wifi0" ? "réseau sans fil Wi-Fi" : "Ethernet") + " :"];
    if (!i.relie) { l.push("  Statut du média. . . . : " + (i.carteOff ? "Carte réseau désactivée" : "Média déconnecté")); return { lignes: l }; }
    if (tout) l.push("  DHCP activé. . . . . . : " + (a.cfg.mode === "dhcp" ? "Oui" : "Non"));
    if (i.ip === null) { l.push("  (aucune adresse IP valide)"); return { lignes: l }; }
    l.push("  Adresse IPv4 . . . . . : " + nombreVersIp(i.ip) + (i.apipa ? " (adresse automatique, aucun serveur DHCP trouvé)" : ""));
    l.push("  Masque de sous-réseau  : " + masqueTexte(i.bits));
    l.push("  Passerelle par défaut  : " + (i.passerelle !== null && i.passerelle !== undefined ? nombreVersIp(i.passerelle) : ""));
    if (tout) {
      l.push("  Serveur DHCP . . . . . : " + (i.dhcp ? (interfaces(r).filter(function (x) { return x.appareil === i.dhcp; }).map(function (x) { return nombreVersIp(x.ip); })[0] || "") : ""));
      l.push("  Serveurs DNS . . . . . : " + (i.dns !== null && i.dns !== undefined ? nombreVersIp(i.dns) : ""));
      l.push("  Adresse physique . . . : " + adresseMac(a.id));
    }
    return { lignes: l };
  }
  /** Adresse MAC inventée mais stable pour un appareil. */
  function adresseMac(id) {
    var h = 7;
    for (var k = 0; k < id.length; k++) h = (h * 131 + id.charCodeAt(k)) % 16777216;
    var o = [0x02, 0xa5, 0x7e, Math.floor(h / 65536), Math.floor(h / 256) % 256, h % 256];
    return o.map(function (x) { return (x < 16 ? "0" : "") + x.toString(16).toUpperCase(); }).join("-");
  }

  function propre(etat) {
    if (etat && etat._propre) return etat;
    var r = nettoyer(etat);
    Object.defineProperty(r, "_propre", { value: true, enumerable: false });
    return r;
  }

  /** Bilan d'un réseau pour l'affichage : liens (actif ou non, raison), interfaces effectives, conflits d'adresses. */
  function bilan(etat) {
    var r = propre(etat), its = interfaces(r);
    var liens = r.cables.map(function (c) { var k = cableCorrect(r, c); return { a: c.a, b: c.b, pa: c.pa, pb: c.pb, type: c.type, ok: k.ok, raison: k.raison || "" }; });
    var conflits = [];
    its.forEach(function (i, n) { its.forEach(function (j, m) { if (m > n && i.ip !== null && i.ip === j.ip && i.seg === j.seg) conflits.push(nombreVersIp(i.ip)); }); });
    var adresses = {};
    its.forEach(function (i) { if (i.ip !== null) (adresses[i.appareil] = adresses[i.appareil] || []).push({ port: i.port, ip: nombreVersIp(i.ip), cidr: "/" + i.bits, apipa: !!i.apipa, dhcp: !!i.dhcp }); });
    return { liens: liens, conflits: conflits, adresses: adresses };
  }

  // ---------------------------------------------------------------------------------------------- vérifications
  function hotesDe(r) { return r.appareils.filter(function (a) { return HOTES[a.type]; }).map(function (a) { return a.id; }); }
  function relieDirect(r, a, b) {
    return r.cables.some(function (c) { return cableCorrect(r, c).ok && ((c.a === a && c.b === b) || (c.a === b && c.b === a)); });
  }
  function verif(v, r) {
    var its = interfaces(r), A, i, n;
    switch (v.type) {
      case "ping": { var p = ping(r, (trouverAppareil(r, v.de) || {}).id, v.vers, { parIdentifiant: !/^[\d.]+$/.test(String(v.vers)) && !!trouverAppareil(r, v.vers) }); return v.ok === false ? !p.ok : p.ok; }
      case "joignables": {
        var ids = tableau(v.appareils).length ? tableau(v.appareils) : hotesDe(r);
        if (ids.length < 2) return false;
        for (var x = 0; x < ids.length; x++) for (var y = 0; y < ids.length; y++) if (x !== y && !ping(r, (trouverAppareil(r, ids[x]) || {}).id, ids[y], { parIdentifiant: true }).ok) return false;
        return true;
      }
      case "appareils": n = r.appareils.filter(function (a) { return !v.typeAppareil || a.type === v.typeAppareil; }).length; return n >= (v.min || 0) && (v.max == null || n <= v.max);
      case "relie": {
        A = trouverAppareil(r, v.a);
        if (!A) return false;
        if (v.b) { var B = trouverAppareil(r, v.b); return !!B && relieDirect(r, A.id, B.id); }
        return r.appareils.some(function (z) { return z.type === v.typeB && relieDirect(r, A.id, z.id); });
      }
      case "etoile": { // tous les hôtes reliés par UN câble à un même switch (ou point d'accès), et à rien d'autre
        var hs = hotesDe(r);
        if (hs.length < (v.min || 3)) return false;
        return r.appareils.some(function (c) {
          if (!(c.type === "switch" || c.type === "hub" || c.type === "ap")) return false;
          return hs.every(function (h) { var cs = r.cables.filter(function (k) { return k.a === h || k.b === h; }); return cs.length === 1 && relieDirect(r, h, c.id); });
        });
      }
      case "maille": { // chaque équipement réseau relié à au moins deux autres équipements réseau
        var eqs = r.appareils.filter(function (z) { return z.type === "switch" || z.type === "routeur"; });
        if (eqs.length < (v.min || 3)) return false;
        return eqs.every(function (z) { return eqs.filter(function (w) { return w !== z && relieDirect(r, z.id, w.id); }).length >= 2; });
      }
      case "cablesCorrects": return r.cables.length > 0 && r.cables.every(function (c) { return cableCorrect(r, c).ok; });
      case "liensActifs": return r.cables.filter(function (c) { return cableCorrect(r, c).ok; }).length >= (v.min || 1);
      case "ipDans": {
        A = trouverAppareil(r, v.appareil); var cidr = lireCidr(v.reseau);
        if (!A || !cidr) return false;
        i = its.filter(function (z) { return z.appareil === A.id && (!v.port || z.port === v.port) && z.ip !== null; })[0];
        return !!i && i.bits === cidr.bits && reseauDe(i.ip, cidr.bits) === cidr.reseau && i.ip !== cidr.reseau && i.ip !== diffusionDe(cidr.reseau, cidr.bits);
      }
      case "config": {
        A = trouverAppareil(r, v.appareil);
        if (!A) return false;
        i = its.filter(function (z) { return z.appareil === A.id && (!v.port || z.port === v.port); })[0];
        if (v.champ === "mode") return A.cfg.mode === v.valeur;
        if (!i || i.ip === null) return false;
        if (v.champ === "ip") return i.ip === ipVersNombre(v.valeur);
        if (v.champ === "masque") return i.bits === bitsMasque(v.valeur);
        if (v.champ === "passerelle") return i.passerelle === ipVersNombre(v.valeur);
        if (v.champ === "dns") return i.dns === ipVersNombre(v.valeur);
        return false;
      }
      case "ipUniques": {
        var vues = {};
        return its.filter(function (z) { return z.ip !== null; }).every(function (z) { var k = z.ip; if (vues[k]) return false; vues[k] = 1; return true; });
      }
      case "dhcp": A = trouverAppareil(r, v.appareil); i = A && interfaceHote(r, A.id); return !!i && !!i.dhcp;
      case "portsCoupes": { // ports libres du switch désactivés (sécurité : personne ne s'y branche en douce)
        A = trouverAppareil(r, v.appareil);
        if (!A || A.type !== "switch") return false;
        var utilises = {};
        r.cables.forEach(function (c) { if (c.a === A.id) utilises[c.pa] = 1; if (c.b === A.id) utilises[c.pb] = 1; });
        return PORTS["switch"].every(function (p) { return utilises[p] || portCoupe(A, p); });
      }
      case "mdpAdmin": { A = trouverAppareil(r, v.appareil); var m = A && A.cfg && A.cfg.mdp || ""; return m.length >= (v.min || 8) && /[0-9]/.test(m) && /[a-zA-Z]/.test(m) && !/^(admin|password|motdepasse|123)/i.test(m); }
      case "vlanPort": { A = trouverAppareil(r, v.appareil); return !!A && A.type === "switch" && String(vlanDe(A, v.port)) === String(v.vlan); }
      case "exclue": { // l'adresse ne sera jamais distribuée par le serveur DHCP
        A = trouverAppareil(r, v.appareil); var dd = A && A.cfg && A.cfg.dhcp, nn = ipVersNombre(v.ip);
        if (!dd || nn === null) return false;
        var de = ipVersNombre(dd.debut), fi = ipVersNombre(dd.fin);
        return de === null || fi === null || nn < de || nn > fi || exclu(dd, nn);
      }
      case "nomResolu": A = trouverAppareil(r, v.de); i = A && interfaceHote(r, A.id); return !!i && i.ip !== null && resoudre(r, i, v.nom).ok;
    }
    return false;
  }


  // ================================================================================== budget et médailles
  // Mission budget : le matériel ajouté coûte des crédits, les câbles se paient au mètre (le plan fait 50 m de large).
  // Placer un switch au bon endroit fait donc baisser la facture : médaille d'or, d'argent ou de bronze.
  var PRIX = { pc: 300, portable: 350, serveur: 400, "switch": 60, hub: 20, ap: 80, routeur: 150, modem: 70 };
  var PRIX_METRE = { droit: 1, croise: 1, fibre: 4, wifi: 0, ligne: 0 };
  function longueur(r, c) {
    var a = trouverAppareil(r, c.a), b = trouverAppareil(r, c.b);
    if (!a || !b) return 0;
    var dx = (a.x - b.x) * 0.5, dy = (a.y - b.y) * 0.28;
    return Math.sqrt(dx * dx + dy * dy);
  }
  function factureDe(etat) {
    var r = propre(etat), cout = 0;
    r.appareils.forEach(function (a) { cout += PRIX[a.type] || 0; });
    r.cables.forEach(function (c) { cout += Math.ceil(longueur(r, c)) * (PRIX_METRE[c.type] || 0); });
    return cout;
  }
  /** Coût de ce que l'élève a ajouté ou tiré (en crédits) par rapport au réseau de départ. */
  function cout(t, etat) { return Math.max(0, factureDe(etat) - factureDe(t.depart || {})); }
  /** Médaille d'une mission budget réussie : t.medailles = { or: coût maxi, argent: coût maxi } ; sinon bronze. */
  function medailleBudget(t, etat) {
    var c = cout(t, etat), m = t.medailles || {};
    return { cout: c, medaille: c <= m.or ? "or" : c <= m.argent ? "argent" : "bronze" };
  }

  // ================================================================================== mini-jeux du réseau
  // bits    : { cibles: [172, "/26", …], n: 8, et: [[a, b]] }   réponse : ["10101100", …] (une serrure par cible ; « et » : a ET b)
  // rj45    : { extremites: ["T568B", "T568A"] }          réponse : [[8 couleurs], [8 couleurs]]
  // chemin  : { noeuds: [{ id, nom, x, y }], liens: [[a, b, coût]], de, vers, pannes: [[a, b]] }   réponse : [ids]
  // tableau : { colonnes, lignes: [[cellule]], solution: [[réponses]] } ; cellule : texte fixe, null (à écrire)
  //           ou { choix: [...] } (liste) ; réponse : [[textes]]
  var COULEURS = { bo: "blanc-orange", o: "orange", bv: "blanc-vert", b: "bleu", bb: "blanc-bleu", v: "vert", bm: "blanc-marron", m: "marron" };
  var NORMES = { T568B: ["bo", "o", "bv", "b", "bb", "v", "bm", "m"], T568A: ["bv", "v", "bo", "b", "bb", "o", "bm", "m"] };
  function valeurCible(c, n) {
    if (typeof c === "string" && c.charAt(0) === "/") { var k = Number(c.slice(1)), s = ""; for (var i = 0; i < n; i++) s += i < k ? "1" : "0"; return s; }
    return binaire(Number(c), n);
  }
  function plusCourt(t, chemin) {
    // Dijkstra sur le graphe (liens en panne retirés) : coût du meilleur chemin de t.de à t.vers
    var enPanne = function (a, b) { return tableau(t.pannes).some(function (p) { return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a); }); };
    var dist = {}, fait = {}, prec = {};
    tableau(t.noeuds).forEach(function (n) { dist[n.id] = Infinity; });
    dist[t.de] = 0;
    for (;;) {
      var u = null;
      Object.keys(dist).forEach(function (k) { if (!fait[k] && dist[k] < Infinity && (u === null || dist[k] < dist[u])) u = k; });
      if (u === null) break;
      fait[u] = true;
      tableau(t.liens).forEach(function (l) {
        if (enPanne(l[0], l[1])) return;
        var w = l[0] === u ? l[1] : l[1] === u ? l[0] : null;
        if (w !== null && dist[u] + (Number(l[2]) || 1) < dist[w]) { dist[w] = dist[u] + (Number(l[2]) || 1); prec[w] = u; }
      });
    }
    if (chemin) { var c = [], k = t.vers; if (dist[k] === Infinity) return []; while (k !== undefined) { c.unshift(k); k = prec[k]; } return c; }
    return dist[t.vers];
  }
  function lienEntre(t, a, b) {
    var enPanne = tableau(t.pannes).some(function (p) { return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a); });
    if (enPanne) return null;
    return tableau(t.liens).filter(function (l) { return (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a); })[0] || null;
  }
  /** Coût d'un chemin (ou un message s'il n'est pas valable). */
  function evaluerChemin(t, chemin) {
    var c = tableau(chemin);
    if (!c.length) return { erreur: "Tu n'as encore choisi aucun chemin." };
    if (c[0] !== t.de) return { erreur: "Le chemin doit partir de " + nomNoeud(t, t.de) + "." };
    var total = 0;
    for (var k = 1; k < c.length; k++) {
      if (c.indexOf(c[k]) !== k) return { erreur: "Le paquet repasse par " + nomNoeud(t, c[k]) + " : il tourne en rond." };
      var l = lienEntre(t, c[k - 1], c[k]);
      if (!l) return { erreur: "Pas de liaison en état de marche entre " + nomNoeud(t, c[k - 1]) + " et " + nomNoeud(t, c[k]) + "." };
      total += Number(l[2]) || 1;
    }
    if (c[c.length - 1] !== t.vers) return { erreur: "Le chemin n'arrive pas encore à " + nomNoeud(t, t.vers) + "." };
    return { cout: total };
  }
  function nomNoeud(t, id) { var n = tableau(t.noeuds).filter(function (x) { return x.id === id; })[0]; return n ? n.nom || n.id : String(id); }
  function normaliserCase(v) { return String(v == null ? "" : v).toLowerCase().replace(/\s+/g, "").replace(/[’']/g, "'").replace(/,/g, "."); }

  /**
   * Bits attendus pour la serrure k d'un jeu « bits » : la cible, ou le résultat d'une opération logique bit à bit
   * (t.et : [[a, b]] = a ET b ; t.ops : [["ET" | "OU", a, b] | ["NON", a]]).
   */
  function cibleBits(t, k) {
    var n = Number(t.n) || 8, max = n >= 32 ? 4294967295 : Math.pow(2, n) - 1, o = tableau(t.ops)[k];
    if (t.et && t.et[k]) return binaire((Number(t.et[k][0]) & Number(t.et[k][1])) >>> 0, n);
    if (o && o[0] === "ET") return binaire((Number(o[1]) & Number(o[2])) >>> 0, n);
    if (o && o[0] === "OU") return binaire((Number(o[1]) | Number(o[2])) >>> 0, n);
    if (o && o[0] === "NON") return binaire((~Number(o[1]) & max) >>> 0, n);
    return valeurCible(tableau(t.cibles)[k], n);
  }

  /** Correction d'un mini-jeu : { total, bons, rates: [textes], message? }. */
  function noterJeu(t, rep, detail) {
    var out = { total: 0, bons: 0, rates: [] };
    if (t.type === "bits") {
      var n = Number(t.n) || 8;
      tableau(t.cibles).forEach(function (c, k) {
        out.total++;
        var donne = String(tableau(rep)[k] == null ? "" : tableau(rep)[k]);
        var attendu = cibleBits(t, k);
        if (donne === attendu) out.bons++; else out.rates.push("serrure " + (k + 1) + (detail ? " (" + c + ")" : ""));
      });
    } else if (t.type === "rj45") {
      tableau(t.extremites).forEach(function (norme, k) {
        var attendu = NORMES[norme] || [], donne = tableau(tableau(rep)[k]), faux = 0;
        attendu.forEach(function (x, b) { out.total++; if (donne[b] === x) out.bons++; else faux++; });
        if (faux) out.rates.push((tableau(t.extremites).length > 1 ? "prise " + (k + 1) + " : " : "") + faux + " fil" + (faux > 1 ? "s" : "") + " mal placé" + (faux > 1 ? "s" : ""));
      });
    } else if (t.type === "chemin") {
      var e = evaluerChemin(t, rep), best = plusCourt(t);
      out.total = 2;
      if (e.erreur) { out.message = e.erreur; out.rates.push(e.erreur); }
      else if (e.cout > best) { out.bons = 1; out.message = "Ton chemin arrive bien, mais il coûte " + e.cout + " : il existe un chemin plus court" + (detail ? " (coût " + best + ")" : "") + "."; out.rates.push(out.message); }
      else out.bons = 2;
      out.cout = e.cout;
    } else if (t.type === "tableau") {
      var sol = tableau(t.solution);
      tableau(t.lignes).forEach(function (ligne, i) {
        tableau(ligne).forEach(function (cel, j) {
          var s = tableau(sol[i])[j];
          if (s === null || s === undefined || (typeof cel === "string")) return;
          out.total++;
          var donne = normaliserCase(tableau(tableau(rep)[i])[j]);
          var ok = !!donne && (tableau(s).length ? tableau(s) : [s]).some(function (x) { return normaliserCase(x) === donne; });
          if (ok) out.bons++; else out.rates.push((t.lignes[i][0] && typeof t.lignes[i][0] === "string" ? "« " + t.lignes[i][0] + " »" : "ligne " + (i + 1)) + ", " + (tableau(t.colonnes)[j] || "colonne " + (j + 1)));
        });
      });
    }
    return out;
  }
  function nettoyerJeu(t, v) {
    if (t.type === "chemin") return tableau(v).slice(0, 40).map(function (x) { return texte(x, 20); });
    if (t.type === "rj45") return tableau(v).slice(0, 2).map(function (x) { return tableau(x).slice(0, 8).map(function (c) { return COULEURS[c] ? c : null; }); });
    if (t.type === "bits") return tableau(v).slice(0, 12).map(function (x) { return String(x == null ? "" : x).replace(/[^01]/g, "").slice(0, 32); });
    if (t.type === "tableau") return tableau(v).slice(0, 30).map(function (l) { return tableau(l).slice(0, 10).map(function (x) { return texte(x, 60); }); });
    return null;
  }

  /** Correction d'une activité « reseau » : { vide, resultats: [{ ok, garde, message }] } */
  function verifier(t, reponse) {
    var r = propre(reponse && reponse.appareils ? reponse : t.depart || {});
    var vide = !r.appareils.length;
    var resultats = tableau(t.verifs).map(function (v) {
      var ok = false;
      try { ok = !vide && verif(v, r); } catch (e) { ok = false; }
      return { ok: ok, garde: !!v.garde, message: v.message || "Une condition n'est pas remplie." };
    });
    return { vide: vide, resultats: resultats };
  }

  var AstroReseau = {
    nettoyer: nettoyer, propre: propre, bilan: bilan, ping: ping, privee: privee, cibleBits: cibleBits, tracert: tracert, ipconfig: ipconfig, verifier: verifier,
    cableCorrect: function (etat, c) { return cableCorrect(propre(etat), c); },
    interfaces: function (etat) { return interfaces(propre(etat)); },
    adresseMac: adresseMac,
    resoudreNom: function (etat, id, nom) { var r = propre(etat), i = interfaceHote(r, id); return i ? resoudre(r, i, nom) : { ok: false }; },
    ipVersNombre: ipVersNombre, nombreVersIp: nombreVersIp, bitsMasque: bitsMasque, masqueTexte: masqueTexte, reseauDe: reseauDe, diffusionDe: diffusionDe,
    nbHotes: nbHotes, lireCidr: lireCidr, classePrivee: classePrivee, binaire: binaire, ipBinaire: ipBinaire,
    tableCommutation: function (etat, id) { return tableCommutation(propre(etat), id); }, vlanDe: vlanDe,
    cout: cout, facture: factureDe, medailleBudget: medailleBudget, PRIX: PRIX, PRIX_METRE: PRIX_METRE, longueur: function (etat, c) { return longueur(propre(etat), c); },
    noterJeu: noterJeu, nettoyerJeu: nettoyerJeu, plusCourt: plusCourt, meilleurChemin: function (t) { return plusCourt(t, true); }, evaluerChemin: evaluerChemin, valeurCible: valeurCible, COULEURS: COULEURS, NORMES: NORMES,
    PORTS: PORTS, NOMS_TYPES: NOMS_TYPES, NOMS_CABLES: NOMS_CABLES, HOTES: HOTES, liste: liste,
  };
  root.AstroReseau = AstroReseau;
  if (typeof module !== "undefined" && module.exports) module.exports = AstroReseau;
})(typeof globalThis !== "undefined" ? globalThis : this);
