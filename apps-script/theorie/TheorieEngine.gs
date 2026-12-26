// TheorieEngine.gs — COPIE AUTOMATIQUE de modules/theorie/js/moteur/theorie-engine.js (ne pas modifier ici : lancer node tools/sync-engine.js)
/*
 * theorie-engine.js — Correction des activités des modules « théoriques » (Le matériel, Logiciels et systèmes).
 *
 * Ce fichier est PARTAGÉ entre :
 *   - le site (chargé par <script src="modules/theorie/js/moteur/theorie-engine.js">) ;
 *   - Google Apps Script (copie identique dans apps-script/theorie/TheorieEngine.gs, par tools/sync-engine.js).
 * Il ne doit donc utiliser ni DOM, ni modules ES, ni API propre au navigateur.
 *
 * Une tâche : { id, type, consigne, points, competence?, partiel?, … } ; une réponse par tâche (objet reponses[id]).
 *   qcm           choix[], bonnes[] (indices)                        réponse : [indices cochés]
 *   associer      gauche[], droite[], paires[] (indice droite par gauche)  réponse : [indice droite ou null par gauche]
 *   classer       categories[], elements[], solution[] (catégorie par élément)  réponse : [catégorie ou null par élément]
 *   ordonner      elements[] (affichés mélangés), ordre[] (indices dans le bon ordre)  réponse : [indices dans l'ordre choisi]
 *   etiqueter     schema, zones[{ id, x, y }], etiquettes[], solution[] (étiquette par zone)  réponse : [étiquette par zone]
 *   nombre        attendu, tolerance?, unite?                         réponse : texte (« 2,5 »)
 *   texte         acceptes[]                                          réponse : texte
 *   configurateur categories[{ id, nom, options[{ id, nom, prix, … }] }], verifs[]   réponse : { idCategorie: idOption }
 *   explorateur   depart { chemin: contenu } (dossiers finissent par « / »), corbeille? [{ nom, origine, contenu? }] (déjà jetés), verifs[]  réponse : { fichiers, corbeille[] }
 *   processus     processus[{ id, nom, … }], verifs[]                 réponse : { fermes: [ids] }
 *   frappe        modele (texte à recopier), precision (% minimum), vitesse? (mots/min, entraînements)  réponse : { texte, duree (s) }
 *   raccourci     acceptes[] (« Ctrl+C »…)                            réponse : combinaison (« Ctrl+C »)
 *   touche        acceptes[] (codes de touches : « AltRight »…)       réponse : code de la touche cliquée
 *   document      depart (HTML du document de départ), verifs[]       réponse : modèle du document (voir « Document » plus bas)
 *   diaporama     depart (plan de la présentation de départ), verifs[]  réponse : modèle de la présentation (voir « Diaporama » plus bas)
 *   programme     langage ("blocs" | "makecode" | "python" | "csharp"), depart (code ou blocs de départ), verifs[]  réponse : { code, blocs? }
 *                 Le programme est EXÉCUTÉ par AstroPython (modules/programmation/js/moteur/astro-python.js, AstroPython.gs) ou, en C#, par AstroCsharp (astro-csharp.js, AstroCsharp.gs)
 *                 sur les scénarios des vérifications (entrées, boutons, arène du rover, espace du drone).
 *   reseau        depart (réseau de départ), palette[] (appareils ajoutables), verifs[]  réponse : réseau { appareils, cables }
 *                 Le réseau est SIMULÉ par AstroReseau (modules/reseau/js/moteur/astro-reseau.js, AstroReseau.gs) :
 *                 câbles, adresses, routage, DHCP, DNS ; les vérifications font de vrais « ping ».
 *   octet         nbits (8), poids? (afficher 128, 64…), somme? (afficher le total), attendu (nombre)   réponse : [0 ou 1 par bit]
 *   couleur       cible? (« #rrggbb » à imiter), hexa? (afficher le code), attendu [r, v, b], tolerance   réponse : [r, v, b]
 *   recherche     pages[{ titre, adresse, texte, annee, format? }], avancee? (options avancées), verifs[]
 *                 réponse : { requete, site, depuis, format } — le moteur de recherche est simulé par chercher()
 *   reglages      cadre? (titre de la fenêtre), groupes[{ titre, options[{ id, nom, aide?, depart, choix?[] }] }], verifs[]   réponse : { idOption: valeur }
 *   arbre         pages[] (noms), solution[] (indice de la page parente, ou liste d'indices acceptés ; -1 : tout en haut ; null : page intruse, à ne pas placer)
 *                 réponse : [indice de la page parente, -1 ou null par page] — l'arbre d'un site dessiné par l'élève
 *   scene         vue ("2d" | "3d" | "iso"), depart (projet de départ), verifs[]  réponse : projet { objets, scripts, scenes }
 *                 Le projet est JOUÉ par AstroMoteur (modules/unity/js/moteur/astro-moteur.js, AstroMoteur.gs) : scripts C#
 *                 interprétés, physique et déclencheurs simulés, touches appuyées selon les scénarios des vérifications.
 *   sauvegarde    donnees[{ id, nom, taille }], supports[{ id, nom, lieu, capacite, prix, rythmes[], … }], sinistres?[], verifs[]
 *                 réponse : { copies: { idDonnee: { idSupport: jours entre deux copies } } } (voir « Plan de sauvegarde » plus bas)
 *
 * Les champs de solution (bonnes, paires, solution, ordre, attendu, tolerance, acceptes, verifs) ne sont publics que pour
 * les entraînements (sans enjeu). Pour les formatifs et les sommatifs, ils ne vivent que dans les onglets cachés
 * « Matériel - Corrigés » et « Logiciels - Corrigés » du classeur ; le navigateur reçoit l'énoncé sans eux (publique()).
 */
(function (root) {
  "use strict";

  var CHAMPS_SOLUTION = ["bonnes", "paires", "solution", "ordre", "attendu", "tolerance", "acceptes", "verifs", "astuce"];
  var MULTI = { associer: 1, classer: 1, etiqueter: 1, configurateur: 1, explorateur: 1, processus: 1, document: 1, diaporama: 1, frappe: 1, programme: 1, reseau: 1, scene: 1, bits: 1, rj45: 1, chemin: 1, tableau: 1, couleur: 1, recherche: 1, reglages: 1, arbre: 1 };

  function sansAccents(s) {
    return String(s == null ? "" : s).normalize ? String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "") : String(s == null ? "" : s);
  }
  function normaliser(s) { return sansAccents(s).toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim(); }
  function lireNombre(v) {
    if (typeof v === "number") return v;
    var t = String(v == null ? "" : v).replace(/\s|\u00a0|\u202f/g, "").replace(",", ".");
    if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)) return NaN;
    return parseFloat(t);
  }
  function tableau(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function entier(v) { var n = Number(v); return v === null || v === "" || v === undefined || !isFinite(n) ? null : Math.floor(n); }
  function liste(noms) {
    if (noms.length <= 1) return noms.join("");
    return noms.slice(0, -1).join(", ") + " et " + noms[noms.length - 1];
  }
  function arrondiDemi(x) { return Math.round(x * 2) / 2; }
  // Galaxie des 4e, compléments du référentiel : simulateurs à points partiels
  MULTI.systeme = 1; MULTI.projet = 1; MULTI.logigramme = 1; MULTI.sauvegarde = 1;
  // Planète Projet des 5e (unité 9) : canevas, tableau d'équipe, contrôle du produit et chantier, corrigés par AstroProjet (astro-projet.js, AstroProjet.gs)
  var TYPES_PROJET5 = { canevas: "Rédiger un cahier des charges", espace: "Planifier et suivre un projet", recette: "Contrôler un produit", chantier: "Conduire un projet" };
  Object.keys(TYPES_PROJET5).forEach(function (k) { MULTI[k] = 1; });

  // ---------------------------------------------------------------------------
  // Explorateur de fichiers : état { fichiers: { chemin: contenu }, corbeille: [{ nom, origine, dossier? }] }
  // Un dossier se termine par « / » ; ses fichiers ont un chemin qui commence par le sien.
  // ---------------------------------------------------------------------------
  function nettoyerFichiers(etat) {
    var src = etat && typeof etat === "object" && etat.fichiers && typeof etat.fichiers === "object" ? etat.fichiers : {};
    var f = {}, n = 0;
    Object.keys(src).forEach(function (c) {
      if (++n > 300) return;
      var ch = String(c).slice(0, 200);
      if (!/^[^<>:"\\|?*\u0000-\u001f]+$/.test(ch) || /(^|\/)\.\.?(\/|$)/.test(ch) || /^\//.test(ch)) return;
      var v = src[c];
      f[ch] = /\/$/.test(ch) ? "" : String(v == null ? "" : v).slice(0, 500);
    });
    var corbeille = tableau(etat && etat.corbeille).slice(0, 100).map(function (x) {
      return { nom: String(x && x.nom || "").slice(0, 120), origine: String(x && x.origine || "").slice(0, 200), dossier: !!(x && x.dossier) };
    });
    return { fichiers: f, corbeille: corbeille };
  }
  function cle(ch, casse) { return casse ? String(ch) : String(ch).toLowerCase(); }
  function trouver(fichiers, chemin, casse) {
    var k = cle(chemin, casse);
    var noms = Object.keys(fichiers);
    for (var i = 0; i < noms.length; i++) if (cle(noms[i], casse) === k) return noms[i];
    if (/\/$/.test(chemin)) { // dossier implicite (un fichier dedans)
      for (var j = 0; j < noms.length; j++) if (cle(noms[j], casse).indexOf(k) === 0) return chemin;
    }
    return null;
  }
  function verifierExplorateur(v, etat) {
    var f = etat.fichiers, casse = !!v.casse;
    switch (v.type) {
      case "existe": return !!trouver(f, v.chemin, casse);
      case "absent": return !trouver(f, v.chemin, casse);
      case "corbeille": return etat.corbeille.some(function (x) { return cle(x.nom, casse) === cle(v.nom, casse); });
      case "pasCorbeille": return !etat.corbeille.some(function (x) { return cle(x.nom, casse) === cle(v.nom, casse); });
      case "contenu": { var c = trouver(f, v.chemin, casse); return !!c && normaliser(f[c]).indexOf(normaliser(v.contient)) >= 0; }
      case "compte": {
        // n fichiers d'extension donnée directement dans le dossier
        var d = cle(v.dossier || "", casse), ext = String(v.extension || "").toLowerCase();
        var n = Object.keys(f).filter(function (c) {
          var k = cle(c, casse);
          if (/\/$/.test(c) || k.indexOf(d) !== 0) return false;
          var reste = k.slice(d.length);
          return reste.indexOf("/") < 0 && (!ext || reste.toLowerCase().slice(-ext.length) === ext);
        }).length;
        return v.n != null ? n === v.n : n >= (v.min || 1);
      }
      case "aucunHors": {
        // aucun fichier de cette extension en dehors du dossier
        var dd = cle(v.dossier || "", casse), e2 = String(v.extension || "").toLowerCase();
        return !Object.keys(f).some(function (c) { var k = cle(c, casse); return !/\/$/.test(c) && k.slice(-e2.length) === e2 && k.indexOf(dd) !== 0; });
      }
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // Configurateur : choix { idCategorie: idOption }
  // ---------------------------------------------------------------------------
  function optionChoisie(t, choix, idCat) {
    var cat = tableau(t.categories).filter(function (c) { return c.id === idCat; })[0];
    if (!cat) return null;
    var id = choix && choix[idCat];
    return tableau(cat.options).filter(function (o) { return o.id === id; })[0] || null;
  }
  function verifierConfig(v, t, choix) {
    var cats = tableau(t.categories);
    switch (v.type) {
      case "complet": return cats.every(function (c) { return !!optionChoisie(t, choix, c.id); });
      case "max": case "minTotal": {
        var s = 0;
        cats.forEach(function (c) { var o = optionChoisie(t, choix, c.id); if (o) s += Number(o[v.attr]) || 0; });
        return v.type === "max" ? s <= v.valeur : s >= v.valeur;
      }
      case "min": { var o1 = optionChoisie(t, choix, v.categorie); return !!o1 && Number(o1[v.attr]) >= v.valeur; }
      case "egal": { var o2 = optionChoisie(t, choix, v.categorie); return !!o2 && normaliser(o2[v.attr]) === normaliser(v.valeur); }
      case "parmi": { var o3 = optionChoisie(t, choix, v.categorie); return !!o3 && tableau(v.options).indexOf(o3.id) >= 0; }
    }
    return false;
  }


  // ---------------------------------------------------------------------------
  // Moteur de recherche simulé : tous les mots demandés, « expression exacte », -mot exclu, +mot obligatoire (forme exacte),
  // * remplace un mot dans une expression (ou la fin d'un mot), OU entre deux mots (ET est facultatif), et les options avancées.
  // ---------------------------------------------------------------------------
  function motsDe(s) { return normaliser(s).replace(/[^a-z0-9*]+/g, " ").trim().split(" ").filter(Boolean); }
  function sansPluriel(m) { return m.length > 3 ? m.replace(/[sx]$/, "") : m; }
  function nettoyerRecherche(v) {
    v = v && typeof v === "object" ? v : { requete: v };
    return { requete: String(v.requete == null ? "" : v.requete).slice(0, 200), site: String(v.site || "").slice(0, 60), depuis: Math.max(0, Math.min(9999, entier(v.depuis) || 0)), format: String(v.format || "").slice(0, 10) };
  }
  function lireRequete(q) {
    var s = String(q || "").replace(/[«»“”]/g, '"').replace(/[−–]/g, "-"), termes = [], re = /([+-]?)"([^"]*)"|(\S+)/g, m, ou = false;
    while ((m = re.exec(s))) {
      var t = null;
      if (m[2] !== undefined) t = { genre: "expression", mots: motsDe(m[2]) };
      else {
        var brut = m[3];
        if (/^(OU|OR|ou)$/.test(brut)) { if (termes.length) ou = true; continue; }
        if (/^(ET|AND|et)$/.test(brut)) continue;
        var signe = /^[+-]./.test(brut) ? brut.charAt(0) : "";
        t = { genre: "mot", mots: motsDe(signe ? brut.slice(1) : brut) };
        m[1] = signe;
        if (t.mots.length > 1) t.genre = "expression";
      }
      if (!t.mots.length) continue;
      t.exclu = m[1] === "-"; t.obligatoire = m[1] === "+"; t.etoile = t.mots.some(function (x) { return x.indexOf("*") >= 0; });
      if (ou && !t.exclu && termes.length) { t.ou = true; termes[termes.length - 1].push(t); } else termes.push([t]);
      ou = false;
    }
    return termes; // liste de groupes : un groupe = des termes reliés par OU
  }
  function motCorrespond(cherche, mot, exact) {
    if (cherche === "*") return true;
    if (cherche.indexOf("*") >= 0) return mot.indexOf(cherche.split("*")[0]) === 0;
    return exact ? cherche === mot : sansPluriel(cherche) === sansPluriel(mot);
  }
  function termePresent(t, mots) {
    var exact = t.genre === "expression" || t.obligatoire;
    for (var i = 0; i + t.mots.length <= mots.length; i++) {
      var ok = true;
      for (var j = 0; j < t.mots.length && ok; j++) ok = motCorrespond(t.mots[j], mots[i + j], exact);
      if (ok) return true;
    }
    return false;
  }
  function domaine(adresse) { return String(adresse || "").toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0]; }
  /** Indices des pages trouvées, dans l'ordre (les titres qui contiennent les mots d'abord). */
  function chercher(pages, rep) {
    var r = nettoyerRecherche(rep), groupes = lireRequete(r.requete), site = domaine(r.site).replace(/^\./, "");
    if (!groupes.some(function (g) { return g.some(function (t) { return !t.exclu; }); })) return [];
    return tableau(pages).map(function (p, i) {
      var titre = motsDe(p.titre), tout = titre.concat(motsDe(p.texte)), score = 0;
      var d = domaine(p.adresse);
      if (site && d !== site && d.slice(-site.length - 1) !== "." + site) return null;
      if (r.depuis && Number(p.annee) < r.depuis) return null;
      if (r.format && String(p.format || "page") !== r.format) return null;
      var ok = groupes.every(function (g) {
        if (g[0].exclu) return !termePresent(g[0], tout);
        return g.some(function (t) { var la = termePresent(t, tout); if (la && termePresent(t, titre)) score++; return la; });
      });
      return ok ? { i: i, score: score } : null;
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score || a.i - b.i; }).map(function (x) { return x.i; });
  }
  function verifierRecherche(v, t, rep) {
    var r = nettoyerRecherche(rep), trouvees = chercher(t.pages, r);
    var termes = [].concat.apply([], lireRequete(r.requete));
    switch (v.type) {
      case "trouve": return trouvees.indexOf(v.page) >= 0;
      case "exclut": return trouvees.length > 0 && trouvees.indexOf(v.page) < 0;
      case "max": return trouvees.length > 0 && trouvees.length <= v.valeur;
      case "min": return trouvees.length >= v.valeur;
      case "operateur": return termes.some(function (x) {
        return v.op === "guillemets" ? x.genre === "expression" : v.op === "moins" ? x.exclu : v.op === "plus" ? x.obligatoire : v.op === "ou" ? !!x.ou : v.op === "etoile" ? x.etoile : false;
      });
      case "expression": return termes.some(function (x) { return x.genre === "expression" && !x.exclu && x.mots.join(" ") === motsDe(v.valeur).join(" "); });
      case "option": return v.option === "depuis" ? r.depuis >= (v.valeur || 1) : v.option === "site" ? domaine(r.site) === domaine(v.valeur) : r.format === v.valeur;
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // Réglages simulés (compte, navigateur) : interrupteurs (true / false) et listes de choix (texte)
  // ---------------------------------------------------------------------------
  function optionsReglages(t) { return [].concat.apply([], tableau(t.groupes).map(function (g) { return tableau(g.options); })); }
  function nettoyerReglages(t, rep) {
    var r = {};
    rep = rep && typeof rep === "object" ? rep : {};
    optionsReglages(t).forEach(function (o) {
      var v = rep[o.id];
      r[o.id] = v === undefined || v === null ? o.depart : o.choix ? (o.choix.indexOf(String(v)) >= 0 ? String(v) : o.depart) : v === true || v === "true";
    });
    return r;
  }
  function verifierReglages(v, t, rep) {
    var x = nettoyerReglages(t, rep)[v.id];
    return v.type === "parmi" ? tableau(v.valeurs).indexOf(x) >= 0 : x === v.valeur;
  }

  // ---------------------------------------------------------------------------
  // Frappe (module Clavier) : précision = 1 − distance d'édition / longueur du modèle
  // ---------------------------------------------------------------------------
  function distance(a, b) {
    var m = a.length, n = b.length, prec = [], cour, i, j;
    if (!m) return n;
    if (!n) return m;
    for (j = 0; j <= n; j++) prec[j] = j;
    for (i = 1; i <= m; i++) {
      cour = [i];
      for (j = 1; j <= n; j++) cour[j] = Math.min(prec[j] + 1, cour[j - 1] + 1, prec[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      prec = cour;
    }
    return prec[n];
  }
  function texteFrappe(s) { return String(s == null ? "" : s).replace(/\r\n?/g, "\n").replace(/[’]/g, "'").replace(/[ \t ]+/g, " ").replace(/ *\n */g, "\n").trim(); }
  function mesurerFrappe(modele, rep) {
    var m = texteFrappe(modele), t = texteFrappe(rep && typeof rep === "object" ? rep.texte : rep);
    var erreurs = distance(t, m);
    var precision = m.length ? Math.max(0, Math.round((1 - erreurs / m.length) * 1000) / 10) : 0;
    var duree = Number(rep && rep.duree) || 0;
    var mots = t ? t.length / 5 : 0; // un « mot » = 5 caractères (mesure habituelle)
    var vitesse = duree > 0 ? Math.round(mots / (duree / 60)) : 0;
    var premiere = -1;
    for (var k = 0; k < Math.max(m.length, t.length); k++) if (m.charAt(k) !== t.charAt(k)) { premiere = k; break; }
    return { erreurs: erreurs, precision: precision, vitesse: vitesse, longueur: t.length, attendu: m.length, premiere: premiere, modele: m, tape: t };
  }

  // ---------------------------------------------------------------------------
  // Raccourcis et touches (module Clavier)
  // ---------------------------------------------------------------------------
  var ALIAS_TOUCHES = { control: "Ctrl", ctrl: "Ctrl", ctl: "Ctrl", alt: "Alt", altgr: "AltGr", "alt gr": "AltGr", maj: "Maj", shift: "Maj", "majuscule": "Maj",
    systeme: "Système", "système": "Système", meta: "Système", win: "Système", windows: "Système", os: "Système", tab: "Tab", tabulation: "Tab",
    entree: "Entrée", "entrée": "Entrée", enter: "Entrée", echap: "Échap", "échap": "Échap", escape: "Échap", esc: "Échap", suppr: "Suppr", delete: "Suppr",
    espace: "Espace", space: "Espace", " ": "Espace", debut: "Début", "début": "Début", home: "Début", fin: "Fin", end: "Fin",
    gauche: "←", droite: "→", haut: "↑", bas: "↓", arrowleft: "←", arrowright: "→", arrowup: "↑", arrowdown: "↓", "retour arrière": "Retour arrière", backspace: "Retour arrière", "impr écran": "Impr écran", printscreen: "Impr écran" };
  var ORDRE_MODIF = ["Ctrl", "Alt", "AltGr", "Maj", "Système"];
  function normaliserRaccourci(v) {
    var parts = String(v == null ? "" : v).split("+").map(function (p) { return p.trim(); }).filter(function (p) { return p !== ""; });
    if (/\+\s*$/.test(String(v || "")) && String(v).length > 1) parts.push("+");
    var mods = [], touche = "";
    parts.forEach(function (p) {
      var a = ALIAS_TOUCHES[p.toLowerCase()] || p;
      if (ORDRE_MODIF.indexOf(a) >= 0) { if (mods.indexOf(a) < 0) mods.push(a); } else touche = a.length === 1 ? a.toUpperCase() : a.charAt(0).toUpperCase() + a.slice(1);
    });
    mods.sort(function (x, y) { return ORDRE_MODIF.indexOf(x) - ORDRE_MODIF.indexOf(y); });
    return mods.concat(touche ? [touche] : []).join("+");
  }

  // ---------------------------------------------------------------------------
  // Document (module Traitement de texte). Le navigateur lit le document de l'élève et envoie son MODÈLE :
  //   { blocs: [bloc], page: { orientation, marges { h, b, g, d } (cm), entete, pied, numeros } }
  //   bloc texte : { t: "p" | "h1" | "h2" | "h3" | "li", al: "gauche" | "centre" | "droite" | "justifie", il: interligne,
  //                  ret: retrait (cm), liste: "puces" | "numeros" (t = "li"), runs: [run] }
  //   run : { x: texte, g, i, s, b (gras, italique, souligné, barré : 1 ou absent), p: police, z: taille (pt), c: couleur, f: surlignage }
  //   bloc tableau : { t: "tableau", lignes: [[{ runs: [run], fond }]] } ; image : { t: "image", src, l (cm), al } ; saut de page : { t: "saut" }
  // ---------------------------------------------------------------------------
  var TYPES_BLOCS = { p: 1, h1: 1, h2: 1, h3: 1, li: 1, tableau: 1, image: 1, saut: 1 };
  function couleur(v) { var c = String(v == null ? "" : v).toLowerCase().trim(); return /^#[0-9a-f]{6}$/.test(c) ? c : ""; }
  function propreRuns(runs) {
    return tableau(runs).slice(0, 200).map(function (r) {
      r = r && typeof r === "object" ? r : {};
      var o = { x: String(r.x == null ? "" : r.x).slice(0, 3000) };
      ["g", "i", "s", "b"].forEach(function (k) { if (r[k]) o[k] = 1; });
      if (r.p) o.p = String(r.p).slice(0, 40);
      if (isFinite(Number(r.z)) && Number(r.z) > 0) o.z = Math.min(200, Math.round(Number(r.z) * 2) / 2);
      if (couleur(r.c)) o.c = couleur(r.c);
      if (couleur(r.f)) o.f = couleur(r.f);
      return o;
    }).filter(function (r) { return r.x !== ""; });
  }
  function nettoyerDocument(d) {
    d = d && typeof d === "object" ? d : {};
    var blocs = tableau(d.blocs).slice(0, 400).map(function (b) {
      b = b && typeof b === "object" ? b : {};
      var t = TYPES_BLOCS[b.t] ? b.t : "p";
      if (t === "saut") return { t: t };
      if (t === "image") return { t: t, src: String(b.src || "").slice(0, 120), l: Math.max(0, Math.min(30, Number(b.l) || 0)), al: ["gauche", "centre", "droite", "justifie"].indexOf(b.al) >= 0 ? b.al : "gauche" };
      if (t === "tableau") return { t: t, lignes: tableau(b.lignes).slice(0, 40).map(function (l) { return tableau(l).slice(0, 12).map(function (c) { c = c && typeof c === "object" ? c : {}; var o = { runs: propreRuns(c.runs) }; if (couleur(c.fond)) o.fond = couleur(c.fond); if (["gauche", "centre", "droite", "justifie"].indexOf(c.al) >= 0) o.al = c.al; return o; }); }) };
      var o = { t: t, al: ["gauche", "centre", "droite", "justifie"].indexOf(b.al) >= 0 ? b.al : "gauche", il: Math.max(0.5, Math.min(4, Number(b.il) || 1)), ret: Math.max(0, Math.min(20, Number(b.ret) || 0)), runs: propreRuns(b.runs) };
      if (t === "li") o.liste = b.liste === "numeros" ? "numeros" : "puces";
      return o;
    });
    var p = d.page && typeof d.page === "object" ? d.page : {};
    var m = p.marges && typeof p.marges === "object" ? p.marges : {};
    var marge = function (x) { var n = Number(x); return isFinite(n) ? Math.max(0, Math.min(10, n)) : 2.5; };
    return { blocs: blocs, page: { orientation: p.orientation === "paysage" ? "paysage" : "portrait", marges: { h: marge(m.h), b: marge(m.b), g: marge(m.g), d: marge(m.d) },
      entete: String(p.entete || "").slice(0, 300), pied: String(p.pied || "").slice(0, 300), numeros: !!p.numeros } };
  }
  function texteRuns(runs) { return tableau(runs).map(function (r) { return r.x; }).join(""); }
  function texteDoc(s) { return String(s == null ? "" : s).replace(/[’]/g, "'").replace(/[\s ]+/g, " ").toLowerCase(); }
  function blocsTexte(doc) { // blocs de texte, cellules de tableaux comprises (pour chercher un texte)
    var r = [];
    doc.blocs.forEach(function (b, i) {
      if (b.runs) r.push({ bloc: b, runs: b.runs, index: i });
      if (b.t === "tableau") b.lignes.forEach(function (l) { l.forEach(function (c) { r.push({ bloc: b, cellule: c, runs: c.runs, index: i }); }); });
    });
    return r;
  }
  function trouverBloc(doc, txt) {
    var cible = texteDoc(txt), tous = blocsTexte(doc);
    for (var i = 0; i < tous.length; i++) if (texteDoc(texteRuns(tous[i].runs)).indexOf(cible) >= 0) return tous[i];
    return null;
  }
  // Caractères (avec leurs attributs) de toutes les occurrences d'un texte
  function caracteresDe(doc, txt) {
    var cible = texteDoc(txt), res = [];
    if (!cible) return res;
    blocsTexte(doc).forEach(function (bt) {
      var chars = [];
      bt.runs.forEach(function (r) { for (var k = 0; k < r.x.length; k++) chars.push({ ch: r.x.charAt(k), r: r }); });
      var plat = texteDoc(chars.map(function (c) { return c.ch; }).join(""));
      if (plat.length !== chars.length) { // espaces multiples : on compare caractère par caractère sans fusion
        plat = chars.map(function (c) { return /[\s ]/.test(c.ch) ? " " : c.ch.replace("’", "'").toLowerCase(); }).join("");
      }
      var pos = plat.indexOf(cible);
      while (pos >= 0) { for (var j = pos; j < pos + cible.length; j++) if (!/\s/.test(chars[j].ch)) res.push(chars[j]); pos = plat.indexOf(cible, pos + 1); }
    });
    return res;
  }
  function egalProp(prop, a, attendu) {
    if (prop === "g" || prop === "i" || prop === "s" || prop === "b") return !!a === !!attendu;
    if (prop === "z") return Math.abs((Number(a) || 0) - Number(attendu)) <= 0.5;
    if (prop === "c" || prop === "f") return (couleur(a) || "aucune") === (attendu === "aucune" ? "aucune" : couleur(attendu));
    if (prop === "p") return normaliser(a) === normaliser(attendu);
    if (prop === "il") return Math.abs((Number(a) || 1) - Number(attendu)) <= 0.06;
    if (prop === "ret") return Math.abs((Number(a) || 0) - Number(attendu)) <= 0.15;
    return String(a == null ? "" : a) === String(attendu);
  }
  function verifierDocument(v, doc) {
    var b, n;
    switch (v.type) {
      case "contient": return !!trouverBloc(doc, v.texte);
      case "absent": return !trouverBloc(doc, v.texte);
      case "format": {
        var cs = caracteresDe(doc, v.texte);
        return cs.length > 0 && cs.every(function (c) { return egalProp(v.prop, c.r[v.prop], v.valeur); });
      }
      case "paragraphe": {
        b = trouverBloc(doc, v.texte);
        if (!b || b.cellule) return !!b && b.cellule && v.prop === "al" && egalProp("al", b.cellule.al || "gauche", v.valeur);
        if (v.prop === "liste") return b.bloc.t === "li" && b.bloc.liste === v.valeur;
        return egalProp(v.prop, b.bloc[v.prop], v.valeur);
      }
      case "compte": {
        n = doc.blocs.filter(function (x) { return x.t === v.bloc && (!v.liste || x.liste === v.liste) && (x.t === "saut" || x.t === "image" || x.t === "tableau" || texteRuns(x.runs).trim()); }).length;
        return v.n != null ? n === v.n : n >= (v.min || 1);
      }
      case "tableau": {
        var tabs = doc.blocs.filter(function (x) { return x.t === "tableau"; });
        return tabs.some(function (t) { return t.lignes.length === v.lignes && t.lignes.every(function (l) { return l.length === v.colonnes; }); });
      }
      case "cellule": {
        var tb = doc.blocs.filter(function (x) { return x.t === "tableau"; })[v.tableau || 0];
        var c = tb && tb.lignes[v.ligne] && tb.lignes[v.ligne][v.colonne];
        if (!c) return false;
        if (v.texte !== undefined && texteDoc(texteRuns(c.runs)).trim() !== texteDoc(v.texte).trim()) return false;
        if (v.prop === "fond") return egalProp("f", c.fond, v.valeur);
        if (v.prop === "al") return (c.al || "gauche") === v.valeur;
        if (v.prop) { var rs = c.runs.filter(function (r) { return r.x.trim(); }); return rs.length > 0 && rs.every(function (r) { return egalProp(v.prop, r[v.prop], v.valeur); }); }
        return true;
      }
      case "ligneTableau": { // toute une ligne d'un tableau a la propriété (ex. en-tête en gras)
        var t2 = doc.blocs.filter(function (x) { return x.t === "tableau"; })[v.tableau || 0];
        var l2 = t2 && t2.lignes[v.ligne || 0];
        if (!l2) return false;
        return l2.every(function (c) {
          if (v.prop === "fond") return egalProp("f", c.fond, v.valeur);
          if (v.prop === "al") return (c.al || "gauche") === v.valeur;
          var rs = c.runs.filter(function (r) { return r.x.trim(); });
          return rs.length > 0 && rs.every(function (r) { return egalProp(v.prop, r[v.prop], v.valeur); });
        });
      }
      case "image": {
        var imgs = doc.blocs.filter(function (x) { return x.t === "image" && (!v.src || x.src.indexOf(v.src) >= 0); });
        return imgs.length >= (v.min || 1) && imgs.every(function (x) { return (!v.al || x.al === v.al) && (!v.largeurMin || x.l >= v.largeurMin) && (!v.largeurMax || x.l <= v.largeurMax); });
      }
      case "saut": { // un saut de page juste avant le paragraphe qui contient « avant »
        for (var i = 1; i < doc.blocs.length; i++) {
          var x = doc.blocs[i];
          if (x.runs && texteDoc(texteRuns(x.runs)).indexOf(texteDoc(v.avant)) >= 0) {
            for (var k = i - 1; k >= 0; k--) { var y = doc.blocs[k]; if (y.t === "saut") return true; if (y.t === "tableau" || y.t === "image" || texteRuns(y.runs).trim()) return false; }
            return false;
          }
        }
        return false;
      }
      case "ordre": {
        var a = trouverBloc(doc, v.premier), z = trouverBloc(doc, v.second);
        return !!a && !!z && a.index < z.index;
      }
      case "page": {
        var p = doc.page;
        if (v.prop === "orientation") return p.orientation === v.valeur;
        if (v.prop === "marges") return ["h", "b", "g", "d"].every(function (k) { return Math.abs(p.marges[k] - Number(v.valeur)) <= 0.15; });
        if (v.prop === "entete" || v.prop === "pied") return texteDoc(p[v.prop]).indexOf(texteDoc(v.valeur)) >= 0;
        if (v.prop === "numeros") return !!p.numeros === !!v.valeur;
        return false;
      }
      case "partout": { // tout le texte des blocs choisis a la propriété (ex. tout le corps en police « Romaine »)
        var rr = [];
        doc.blocs.forEach(function (x) { if (x.runs && (!v.blocs || v.blocs.indexOf(x.t) >= 0)) rr = rr.concat(x.runs.filter(function (r) { return r.x.trim(); })); });
        return rr.length > 0 && rr.every(function (r) { return egalProp(v.prop, r[v.prop], v.valeur); });
      }
      case "videsMax": { // pas plus de « max » paragraphes vides à la suite (on ne fait pas la mise en page avec Entrée)
        var suite = 0, pire = 0;
        doc.blocs.forEach(function (x) { if (x.runs && !texteRuns(x.runs).trim() && x.t !== "li") { suite++; pire = Math.max(pire, suite); } else suite = 0; });
        return pire <= (v.max || 0);
      }
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // Diaporama (module Présentations, éditeur AstroDiapo). Le navigateur lit la présentation de l'élève et envoie son MODÈLE :
  //   { theme, diapos: [diapo] }
  //   diapo : { disp: "titre" | "titre-contenu" | "deux-contenus" | "titre-seul" | "section" | "vide", fond (couleur réelle affichée),
  //             trans: "aucune" | "fondu" | "balayer" | "pousser" | "zoom", auto (secondes, 0 = au clic), masquee, notes, objets: [objet] }
  //   objet : { t: "texte" | "forme" | "image", role: "titre" | "soustitre" | "contenu" | "libre", x, y, l, h (% de la diapo),
  //             paras: [{ niv (0-4), puce, al, runs: [run] }] (texte et forme), forme, rempl (forme), src (image),
  //             anim: { e: "apparaitre" | "fondu" | "entree" | "zoom", ordre, decl: "clic" | "avec" | "apres" } }
  //   run : comme pour le document (x, g, i, s, b, p, z, c) : valeurs réelles, styles du thème compris.
  // Une vérif vise une diapo par son numéro (diapo, à partir de 0), par le texte de son titre (titre) ou toutes (tous: true).
  // ---------------------------------------------------------------------------
  var DISPOSITIONS = { "titre": 1, "titre-contenu": 1, "deux-contenus": 1, "titre-seul": 1, "section": 1, "vide": 1 };
  var TRANSITIONS = { aucune: 1, fondu: 1, balayer: 1, pousser: 1, zoom: 1 };
  var EFFETS = { apparaitre: 1, fondu: 1, entree: 1, zoom: 1 };
  var FORMES = { rect: 1, arrondi: 1, ellipse: 1, triangle: 1, fleche: 1, etoile: 1, bulle: 1 };
  var ALIGNS = ["gauche", "centre", "droite", "justifie"];
  function borne(v, min, max, defaut) { var n = Number(v); return isFinite(n) ? Math.max(min, Math.min(max, n)) : defaut; }
  function nettoyerDiaporama(d) {
    d = d && typeof d === "object" ? d : {};
    var diapos = tableau(d.diapos).slice(0, 60).map(function (s) {
      s = s && typeof s === "object" ? s : {};
      var o = { disp: DISPOSITIONS[s.disp] ? s.disp : "vide", fond: couleur(s.fond) || "#ffffff", trans: TRANSITIONS[s.trans] ? s.trans : "aucune",
        auto: Math.round(borne(s.auto, 0, 600, 0)), masquee: s.masquee ? 1 : 0, notes: String(s.notes == null ? "" : s.notes).slice(0, 3000) };
      o.objets = tableau(s.objets).slice(0, 40).map(function (b) {
        b = b && typeof b === "object" ? b : {};
        var t = b.t === "forme" || b.t === "image" ? b.t : "texte";
        var ob = { t: t, role: ["titre", "soustitre", "contenu", "libre"].indexOf(b.role) >= 0 ? b.role : "libre",
          x: Math.round(borne(b.x, -50, 150, 0) * 10) / 10, y: Math.round(borne(b.y, -50, 150, 0) * 10) / 10,
          l: Math.round(borne(b.l, 0, 200, 10) * 10) / 10, h: Math.round(borne(b.h, 0, 200, 10) * 10) / 10 };
        if (t !== "image") ob.paras = tableau(b.paras).slice(0, 60).map(function (p) {
          p = p && typeof p === "object" ? p : {};
          return { niv: Math.round(borne(p.niv, 0, 4, 0)), puce: p.puce ? 1 : 0, al: ALIGNS.indexOf(p.al) >= 0 ? p.al : "gauche", runs: propreRuns(p.runs) };
        });
        if (t === "forme") { ob.forme = FORMES[b.forme] ? b.forme : "rect"; ob.rempl = couleur(b.rempl) || "#2563eb"; }
        if (t === "image") ob.src = String(b.src || "").replace(/[^a-z-]/g, "").slice(0, 40);
        if (b.anim && typeof b.anim === "object" && EFFETS[b.anim.e]) ob.anim = { e: b.anim.e, ordre: Math.round(borne(b.anim.ordre, 0, 99, 0)), decl: ["clic", "avec", "apres"].indexOf(b.anim.decl) >= 0 ? b.anim.decl : "clic" };
        return ob;
      });
      return o;
    });
    return { theme: String(d.theme || "").replace(/[^a-z-]/g, "").slice(0, 30), diapos: diapos };
  }
  function texteParas(paras) { return tableau(paras).map(function (p) { return texteRuns(p.runs); }).join("\n"); }
  function titreDe(s) {
    var t = s.objets.filter(function (o) { return o.role === "titre"; })[0];
    return t ? texteParas(t.paras) : "";
  }
  function diaposVisees(doc, v) {
    if (v.tous) return doc.diapos;
    if (v.diapo !== undefined && v.diapo !== null) return doc.diapos[v.diapo] ? [doc.diapos[v.diapo]] : [];
    if (v.titre !== undefined) {
      var c = texteDoc(v.titre).trim();
      var s = doc.diapos.filter(function (x) { return texteDoc(titreDe(x)).indexOf(c) >= 0; })[0];
      return s ? [s] : [];
    }
    return doc.diapos;
  }
  function objetsTexte(s) { return s.objets.filter(function (o) { return o.paras; }); }
  function objetAvec(s, v) { // objet d'une diapo qui contient un texte, ou l'image demandée
    return s.objets.filter(function (o) {
      if (v.src) return o.t === "image" && o.src.indexOf(v.src) >= 0;
      return o.paras && texteDoc(texteParas(o.paras)).indexOf(texteDoc(v.texte)) >= 0;
    })[0] || null;
  }
  function luminance(h) {
    var c = couleur(h) || "#000000";
    var f = function (k) { var x = parseInt(c.substr(k, 2), 16) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(1) + 0.7152 * f(3) + 0.0722 * f(5);
  }
  function contraste(a, b) { var x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function puceUtile(p) { return p.puce && texteRuns(p.runs).trim(); }
  function mots(s) { return String(s).trim() ? String(s).trim().split(/\s+/).length : 0; }
  function verifierDiaporama(v, doc) {
    var ds = diaposVisees(doc, v), ok;
    var chaque = function (f) { return ds.length > 0 && ds.every(f); };
    switch (v.type) {
      case "nbDiapos": { var n = doc.diapos.length; return v.n != null ? n === v.n : n >= (v.min || 1) && (!v.max || n <= v.max); }
      case "titreDiapo": { var s0 = doc.diapos[v.diapo || 0]; return !!s0 && texteDoc(titreDe(s0)).indexOf(texteDoc(v.texte)) >= 0; }
      case "ordreDiapos": {
        var ia = -1, iz = -1;
        doc.diapos.forEach(function (x, i) { var t = texteDoc(titreDe(x)); if (ia < 0 && t.indexOf(texteDoc(v.premier)) >= 0) ia = i; if (iz < 0 && t.indexOf(texteDoc(v.second)) >= 0) iz = i; });
        return ia >= 0 && iz >= 0 && ia < iz;
      }
      case "disposition": return chaque(function (x) { return x.disp === v.valeur; });
      case "theme": return doc.theme === v.valeur;
      case "fond": return chaque(function (x) { return v.valeur === "different" ? true : x.fond === couleur(v.valeur); });
      case "transition": return chaque(function (x) { return v.valeur === "une" ? x.trans !== "aucune" : x.trans === v.valeur; });
      case "auto": return chaque(function (x) { return v.valeur ? x.auto === v.valeur : x.auto > 0; });
      case "masquee": return chaque(function (x) { return !!x.masquee === !!v.valeur; });
      case "notes": return chaque(function (x) { return texteDoc(x.notes).indexOf(texteDoc(v.texte)) >= 0; });
      case "contient": return ds.some(function (x) { return objetsTexte(x).some(function (o) { return texteDoc(texteParas(o.paras)).indexOf(texteDoc(v.texte)) >= 0; }); });
      case "absent": return !doc.diapos.some(function (x) { return objetsTexte(x).some(function (o) { return texteDoc(texteParas(o.paras)).indexOf(texteDoc(v.texte)) >= 0; }); });
      case "format": { // toutes les occurrences d'un texte (dans les diapos visées) ont la propriété
        var cs = [], cible = texteDoc(v.texte);
        ds.forEach(function (x) { objetsTexte(x).forEach(function (o) { o.paras.forEach(function (p) {
          var chars = [];
          p.runs.forEach(function (r) { for (var k = 0; k < r.x.length; k++) chars.push({ ch: r.x.charAt(k), r: r }); });
          var plat = chars.map(function (c) { return /[\s ]/.test(c.ch) ? " " : c.ch.replace("’", "'").toLowerCase(); }).join("");
          var pos = plat.indexOf(cible);
          while (pos >= 0 && cible) { for (var j = pos; j < pos + cible.length; j++) if (!/\s/.test(chars[j].ch)) cs.push(chars[j]); pos = plat.indexOf(cible, pos + 1); }
        }); }); });
        return cs.length > 0 && cs.every(function (c) { return egalProp(v.prop, c.r[v.prop], v.valeur); });
      }
      case "puce": { // le paragraphe qui contient « texte » est une puce de niveau « niv » (0 = premier niveau)
        ok = false;
        ds.forEach(function (x) { objetsTexte(x).forEach(function (o) { o.paras.forEach(function (p) {
          if (texteDoc(texteRuns(p.runs)).indexOf(texteDoc(v.texte)) >= 0 && !!p.puce === (v.puce !== false) && (v.niv === undefined || p.niv === v.niv)) ok = true;
        }); }); });
        return ok;
      }
      case "nbPuces": return chaque(function (x) {
        var n2 = 0; objetsTexte(x).forEach(function (o) { if (o.role !== "titre") o.paras.forEach(function (p) { if (puceUtile(p)) n2++; }); });
        return v.n != null ? n2 === v.n : n2 >= (v.min || 0) && (v.max == null || n2 <= v.max);
      });
      case "motsMax": return chaque(function (x) { return objetsTexte(x).every(function (o) { return o.role === "titre" || o.paras.every(function (p) { return mots(texteRuns(p.runs)) <= v.max; }); }); });
      case "tailleMin": return chaque(function (x) { return objetsTexte(x).every(function (o) { return o.paras.every(function (p) { return p.runs.every(function (r) { return !r.x.trim() || (Number(r.z) || 0) >= v.valeur - 0.25; }); }); }); });
      case "contraste": return chaque(function (x) { return objetsTexte(x).every(function (o) {
        var fond = o.t === "forme" ? o.rempl : x.fond;
        return o.paras.every(function (p) { return p.runs.every(function (r) { return !r.x.trim() || contraste(r.c || "#000000", fond) >= (v.min || 3); }); });
      }); });
      case "objet": return ds.some(function (x) {
        var n3 = x.objets.filter(function (o) { return o.t === v.objet && (!v.src || (o.src || "").indexOf(v.src) >= 0) && (!v.forme || o.forme === v.forme) &&
          (!v.texte || (o.paras && texteDoc(texteParas(o.paras)).indexOf(texteDoc(v.texte)) >= 0)) && (!v.rempl || o.rempl === couleur(v.rempl)); }).length;
        return n3 >= (v.min || 1);
      });
      case "animation": return ds.some(function (x) { var o = objetAvec(x, v); return !!o && !!o.anim && (!v.effet || o.anim.e === v.effet) && (!v.decl || o.anim.decl === v.decl); });
      case "sansAnimation": return chaque(function (x) { return !x.objets.some(function (o) { return o.anim; }); });
      case "ordreAnim": return ds.some(function (x) {
        var a = objetAvec(x, { texte: v.premier }), z = objetAvec(x, { texte: v.second });
        return !!a && !!z && !!a.anim && !!z.anim && a.anim.ordre < z.anim.ordre;
      });
      case "dansDiapo": return chaque(function (x) { return x.objets.every(function (o) { return o.x >= -0.5 && o.y >= -0.5 && o.x + o.l <= 100.5 && o.y + o.h <= 100.5; }); });
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // Galaxie des 4e, compléments du référentiel officiel (unités 4, 5 et 8)
  //   systeme    : ordinateur simulé (comptes, droits d'accès, fonctions limitées, certificats, empreintes de fichiers) ;
  //   projet     : tableau de bord d'un projet d'équipe (phases, responsables, planning, avancement, journal de bord) ;
  //   logigramme : logigramme construit par l'élève, traduit en Python puis corrigé comme un programme.
  // ---------------------------------------------------------------------------
  /** Conditions d'un simulateur : celles qui sont déjà vraies au départ ne rapportent rien, les casser coûte la moitié des points. */
  function noterConditions(r, verifs, verifier, reponse, depart, partiel) {
    var bons = 0, rates = [], actions = 0, actionsOk = 0, gardeRate = false;
    verifs.forEach(function (v) {
      var ok = !!verifier(v, reponse), dejaVrai = !!verifier(v, depart);
      if (ok) bons++; else rates.push(v.message || "Une condition n'est pas remplie.");
      if (dejaVrai) { if (!ok) gardeRate = true; } else { actions++; if (ok) actionsOk++; }
    });
    r.ok = verifs.length > 0 && bons === verifs.length;
    if (r.ok) { r.score = r.points; return r; }
    r.message = !rates.length ? "Aucune condition à vérifier." : rates.length === 1 ? rates[0] : rates[0] + " (et " + (rates.length - 1) + " autre(s) point(s) à revoir)";
    r.score = partiel && actions ? arrondiDemi(r.points * actionsOk / actions * (gardeRate ? 0.5 : 1)) : 0;
    if (r.score >= r.points) r.score = r.points - 0.5;
    if (r.score < 0) r.score = 0;
    return r;
  }

  // --- Système : comptes, droits d'accès (Lecture, Écriture, eXécution), fonctions limitées, certificats, empreintes
  function lettresDroits(x) { var s = String(x == null ? "" : x).toUpperCase(), o = ""; ["L", "E", "X"].forEach(function (c) { if (s.indexOf(c) >= 0) o += c; }); return o; }
  /** « LE/X » : lecture et écriture autorisées, exécution refusée. */
  function lireDroits(s) { var p = String(s == null ? "" : s).split("/"); return { a: lettresDroits(p[0]), r: lettresDroits(p[1]) }; }
  function ecrireDroits(d) { return d.a + (d.r ? "/" + d.r : ""); }
  function nettoyerSysteme(v) {
    v = v && typeof v === "object" ? v : {};
    var texte = function (x, n) { return String(x == null ? "" : x).slice(0, n); };
    var objet = function (x) { return x && typeof x === "object" && !tableau(x).length ? x : {}; };
    var comptes = [], vus = {};
    tableau(v.comptes).slice(0, 12).forEach(function (c) {
      if (!c || typeof c !== "object") return;
      var nom = texte(c.nom, 24).replace(/\s+/g, " ").trim(), cle = normaliser(nom);
      if (!nom || vus[cle] || cle === "tous") return;
      vus[cle] = 1;
      comptes.push({ nom: nom, role: c.role === "admin" || c.role === "invite" ? c.role : "standard", mdp: Math.max(0, Math.min(2, entier(c.mdp) || 0)) });
    });
    var droits = {};
    Object.keys(objet(v.droits)).slice(0, 60).forEach(function (ch) {
      var e = objet(v.droits[ch]), propre = {}, n = 0;
      Object.keys(e).slice(0, 14).forEach(function (qui) { var d = ecrireDroits(lireDroits(e[qui])); if (d) { propre[texte(qui, 24)] = d; n++; } });
      if (n) droits[texte(ch, 120)] = propre;
    });
    var limites = {};
    Object.keys(objet(v.limites)).slice(0, 14).forEach(function (qui) {
      var l = tableau(v.limites[qui]).slice(0, 10).map(function (x) { return texte(x, 24); });
      if (l.length) limites[texte(qui, 24)] = l;
    });
    var certificats = {};
    Object.keys(objet(v.certificats)).slice(0, 20).forEach(function (id) { certificats[texte(id, 40)] = v.certificats[id] === "personnel" ? "personnel" : "racine"; });
    var chemins = function (l) { var o = []; tableau(l).slice(0, 40).forEach(function (x) { x = texte(x, 120); if (o.indexOf(x) < 0) o.push(x); }); return o; };
    return { comptes: comptes, droits: droits, limites: limites, certificats: certificats, supprimes: chemins(v.supprimes), empreintes: chemins(v.empreintes) };
  }
  function compteSysteme(etat, nom) { var cle = normaliser(nom); return tableau(etat && etat.comptes).filter(function (c) { return normaliser(c.nom) === cle; })[0] || null; }
  /** Droits effectifs d'un compte sur un fichier ou un dossier : les droits du chemin et de ses dossiers parents s'additionnent
   *  (ceux du compte et ceux de « Tous »), un refus l'emporte toujours ; un administrateur garde tous les droits. */
  function droitsEffectifs(etat, nom, chemin) {
    var c = compteSysteme(etat, nom);
    if (!c) return "";
    if (c.role === "admin") return "LEX";
    var a = "", refus = "", droits = (etat && etat.droits) || {}, cles = [normaliser(c.nom), "tous"];
    var parties = String(chemin).replace(/\/$/, "").split("/"), dossier = /\/$/.test(String(chemin)), cumul = "";
    parties.forEach(function (p, i) {
      cumul += p + (i < parties.length - 1 || dossier ? "/" : "");
      var e = droits[cumul];
      if (e) Object.keys(e).forEach(function (k) { if (cles.indexOf(normaliser(k)) >= 0) { var d = lireDroits(e[k]); a += d.a; refus += d.r; } });
    });
    return ["L", "E", "X"].filter(function (x) { return a.indexOf(x) >= 0 && refus.indexOf(x) < 0; }).join("");
  }
  function fonctionBloquee(etat, nom, fonction) {
    var c = compteSysteme(etat, nom), l = (etat && etat.limites) || {};
    if (!c || c.role === "admin") return false;
    return Object.keys(l).some(function (k) { return normaliser(k) === normaliser(c.nom) && tableau(l[k]).indexOf(fonction) >= 0; });
  }
  function verifierSysteme(v, etat) {
    etat = etat || {};
    var c = v.nom || v.qui ? compteSysteme(etat, v.nom || v.qui) : null;
    switch (v.type) {
      case "compte": return !!c && (!v.role || c.role === v.role) && (v.mdp === undefined || c.mdp >= v.mdp);
      case "pasCompte": return !c;
      case "admins": { var n = tableau(etat.comptes).filter(function (x) { return x.role === "admin"; }).length; return n >= (v.min === undefined ? 1 : v.min) && (v.max === undefined || n <= v.max); }
      case "droit": {
        if (!c) return false;
        var eff = droitsEffectifs(etat, c.nom, v.chemin), voulu = lettresDroits(v.peut).split("");
        return v.attendu === false ? voulu.every(function (x) { return eff.indexOf(x) < 0; }) : voulu.every(function (x) { return eff.indexOf(x) >= 0; });
      }
      case "limite": return !!c && fonctionBloquee(etat, c.nom, v.fonction) === (v.bloque !== false);
      case "certificat": return !!(etat.certificats || {})[v.id] && (!v.magasin || etat.certificats[v.id] === v.magasin);
      case "pasCertificat": return !(etat.certificats || {})[v.id];
      case "supprime": return tableau(etat.supprimes).indexOf(v.chemin) >= 0;
      case "present": return tableau(etat.supprimes).indexOf(v.chemin) < 0;
      case "empreinte": return tableau(etat.empreintes).indexOf(v.chemin) >= 0;
    }
    return false;
  }

  // --- Projet d'équipe : chaque tâche a une phase (0 préparation, 1 développement, 2 clôture), un responsable, une séance de début, un état
  var ETATS_PROJET = ["afaire", "encours", "fini"];
  function nettoyerProjet(v) {
    v = v && typeof v === "object" ? v : {};
    var taches = {}, src = v.taches && typeof v.taches === "object" ? v.taches : {};
    Object.keys(src).slice(0, 40).forEach(function (id) {
      var x = src[id];
      if (!x || typeof x !== "object") return;
      var ph = entier(x.phase), se = entier(x.seance);
      taches[String(id).slice(0, 30)] = { phase: ph === null || ph < 0 || ph > 2 ? null : ph, qui: String(x.qui == null ? "" : x.qui).slice(0, 30),
        seance: se === null || se < 1 || se > 40 ? null : se, etat: ETATS_PROJET.indexOf(x.etat) >= 0 ? x.etat : "afaire" };
    });
    var journal = tableau(v.journal).slice(0, 30).filter(function (n) { return n && typeof n === "object"; }).map(function (n) {
      return { genre: String(n.genre || "").slice(0, 20), tache: String(n.tache || "").slice(0, 30), texte: String(n.texte || "").slice(0, 300) };
    });
    var propre = { taches: taches, journal: journal };
    // Contrôle final (tâches qui ont un cahier des charges à contrôler) : un verdict par exigence, « ok » (respectée) ou « ko »
    var controle = {}, verdicts = v.controle && typeof v.controle === "object" ? v.controle : {}, nb = 0;
    Object.keys(verdicts).slice(0, 20).forEach(function (id) { if (id && (verdicts[id] === "ok" || verdicts[id] === "ko")) { controle[String(id).slice(0, 30)] = verdicts[id]; nb++; } });
    if (nb) propre.controle = controle;
    return propre;
  }
  /** Charge de chaque membre (somme des durées de ses tâches) : { idMembre: périodes }. */
  function chargesProjet(t, etat) {
    var charges = {}, e = (etat && etat.taches) || {};
    tableau(t.membres).forEach(function (m) { charges[m.id] = 0; });
    tableau(t.taches).forEach(function (x) { var q = (e[x.id] || {}).qui; if (charges[q] !== undefined) charges[q] += Number(x.duree) || 1; });
    return charges;
  }
  function verifierProjet(v, etat, t) {
    var taches = tableau(t.taches), membres = tableau(t.membres), e = (etat && etat.taches) || {};
    var de = function (id) { return e[id] || {}; };
    var membre = function (id) { return membres.filter(function (m) { return m.id === id; })[0] || null; };
    var debut = function (x) { var s = de(x.id).seance; return s === undefined ? null : s; };
    var fin = function (x) { return debut(x) === null ? null : debut(x) + (Number(x.duree) || 1) - 1; };
    var tache = function (id) { return taches.filter(function (x) { return x.id === id; })[0] || null; };
    var toutes = function (f) { return taches.length > 0 && taches.every(f); };
    switch (v.type) {
      case "phase": return de(v.tache).phase === v.phase;
      case "responsable": return tableau(v.parmi).indexOf(de(v.tache).qui) >= 0;
      case "attribuees": return toutes(function (x) { return !!membre(de(x.id).qui); });
      case "atouts": return toutes(function (x) { var m = membre(de(x.id).qui); return !!m && (!x.atout || tableau(m.atouts).indexOf(x.atout) >= 0); });
      case "equilibre": {
        if (!toutes(function (x) { return !!membre(de(x.id).qui); })) return false;
        var ch = chargesProjet(t, etat), vals = Object.keys(ch).map(function (k) { return ch[k]; });
        return Math.max.apply(null, vals) - Math.min.apply(null, vals) <= (v.ecart === undefined ? 1 : v.ecart);
      }
      case "etat": return de(v.tache).etat === v.etat;
      case "planifie": return toutes(function (x) { return debut(x) !== null; });
      case "ordre": return toutes(function (x) { return debut(x) !== null && tableau(x.apres).every(function (p) { var avant = tache(p); return !avant || (fin(avant) !== null && debut(x) > fin(avant)); }); });
      case "delai": return toutes(function (x) { return fin(x) !== null && fin(x) <= v.max; });
      case "sansChevauchement": return toutes(function (x) { return debut(x) !== null; }) && taches.every(function (x, i) {
        return taches.every(function (y, j) { return j <= i || !de(x.id).qui || de(x.id).qui !== de(y.id).qui || fin(x) < debut(y) || fin(y) < debut(x); });
      });
      case "note": return tableau(etat && etat.journal).some(function (n) { return n.genre === v.genre && (!v.tache || n.tache === v.tache) && normaliser(n.texte).length >= (v.longueur || 8); });
      case "controle": return ((etat && etat.controle) || {})[v.exigence] === v.verdict;
    }
    return false;
  }

  // --- Plan de sauvegarde : pour chaque donnée, sur quels supports la copier, et à quel rythme (quoi, où, quand).
  //   t.donnees   = [{ id, nom, icone, taille (Go), change (jours entre deux modifications : 1, 7, 30 ; rien = ne change plus),
  //                    precieux (false : se retélécharge), note }]
  //   t.supports  = [{ id, nom, icone, lieu ("sur place" | "ailleurs" | "en ligne"), capacite (Go), prix (crédits), rythmes [jours permis],
  //                    branche (toujours relié à l'ordinateur), miroir (synchronisation : tout changement, même un effacement,
  //                    est recopié aussitôt), versions (garde les anciennes versions) }]
  //   t.sinistres = parmi erreur (fichier effacé ou écrasé), panne (disque de l'ordinateur), rancon (rançongiciel),
  //                 lieu (incendie, inondation, vol : tout ce qui est sur place disparaît). Par défaut : les quatre.
  //   Réponse : { copies: { idDonnee: { idSupport: jours entre deux copies (0 en continu, 1 chaque jour, 7 chaque semaine, 30 chaque mois) } } }
  //   Après un sinistre, une donnée se récupère sur le support épargné dont la copie est la plus récente : au pire, on perd
  //   le travail fait depuis cette copie (le rythme du support, en jours). Une donnée est récupérée « à temps » si cette perte
  //   ne dépasse pas le rythme auquel elle change (un mois pour une donnée qui ne change plus).
  var RYTHMES_SAUVEGARDE = [0, 1, 7, 30], SINISTRES_SAUVEGARDE = ["erreur", "panne", "rancon", "lieu"];
  /** Plan reçu, nettoyé. Avec l'activité « t » : seulement ses données et ses supports, dans leur ordre, aux rythmes que
   *  chaque support permet (c'est ainsi que la page range le plan : brouillon et réponse se comparent tels quels). */
  function nettoyerSauvegarde(v, t) {
    var src = v && typeof v === "object" && v.copies && typeof v.copies === "object" ? v.copies : {}, copies = {};
    var rythme = function (x, permis) { var j = entier(x); return j !== null && RYTHMES_SAUVEGARDE.indexOf(j) >= 0 && (!permis || tableau(permis).indexOf(j) >= 0) ? j : null; };
    if (t && t.donnees && t.supports) {
      tableau(t.donnees).forEach(function (d) {
        var e = src[d.id], propre = {}, n = 0;
        if (!e || typeof e !== "object") return;
        tableau(t.supports).forEach(function (sup) { var j = rythme(e[sup.id], sup.rythmes); if (j !== null) { propre[sup.id] = j; n++; } });
        if (n) copies[d.id] = propre;
      });
      return { copies: copies };
    }
    Object.keys(src).slice(0, 16).forEach(function (d) {
      var e = src[d], propre = {}, n = 0;
      if (!d || !e || typeof e !== "object") return;
      Object.keys(e).slice(0, 10).forEach(function (sup) {
        var j = rythme(e[sup]);
        if (sup && j !== null) { propre[String(sup).slice(0, 30)] = j; n++; }
      });
      if (n) copies[String(d).slice(0, 30)] = propre;
    });
    return { copies: copies };
  }
  function lieuSupport(sup) { return sup.lieu === "ailleurs" || sup.lieu === "en ligne" ? sup.lieu : "sur place"; }
  /** Le support est-il perdu, lui aussi, dans ce sinistre ? */
  function supportDetruit(sup, sinistre) {
    if (sinistre === "erreur") return !!sup.miroir && !sup.versions;
    if (sinistre === "rancon") return (!!sup.branche || !!sup.miroir) && !sup.versions;
    if (sinistre === "lieu") return lieuSupport(sup) === "sur place";
    return false; // panne du disque : seul l'ordinateur est touché
  }
  /** Une vraie sauvegarde garde l'état d'hier : un simple miroir (synchronisation sans anciennes versions) n'en est pas une. */
  function vraieSauvegarde(sup) { return !(sup.miroir && !sup.versions); }
  /** Règle 3-2-1 pour les copies d'une donnée ([{ support, jours }]) : avec l'original, trois exemplaires, donc deux vraies
   *  sauvegardes au moins, dont une hors du lieu de l'ordinateur. Rend { copies (vraies sauvegardes), ailleurs, ok }. */
  function regle321(copies) {
    var vraies = tableau(copies).filter(function (c) { return vraieSauvegarde(c.support); });
    var ailleurs = vraies.some(function (c) { return lieuSupport(c.support) !== "sur place"; });
    return { copies: vraies.length, ailleurs: ailleurs, ok: vraies.length >= 2 && ailleurs };
  }
  function sinistresSauvegarde(t) {
    var l = tableau(t.sinistres).filter(function (x) { return SINISTRES_SAUVEGARDE.indexOf(x) >= 0; });
    return l.length ? l : SINISTRES_SAUVEGARDE.slice();
  }
  /** Bilan d'un plan : { copies: { donnee: [{ support, jours }] }, charges: { support: Go }, pleins: [supports trop remplis],
   *  utilises: [supports], cout (crédits), pertes: { donnee: { sinistre: jours perdus, ou null si tout est perdu } } }. */
  function bilanSauvegarde(t, etat) {
    var donnees = tableau(t.donnees), supports = tableau(t.supports), copies = (etat && etat.copies) || {}, sinistres = sinistresSauvegarde(t);
    var b = { copies: {}, charges: {}, pleins: [], utilises: [], cout: 0, pertes: {} };
    donnees.forEach(function (d) {
      b.copies[d.id] = [];
      supports.forEach(function (sup) {
        var j = (copies[d.id] || {})[sup.id];
        if (j === undefined || j === null || RYTHMES_SAUVEGARDE.indexOf(j) < 0) return;
        if (tableau(sup.rythmes).length && tableau(sup.rythmes).indexOf(j) < 0) return; // rythme que ce support ne permet pas
        b.copies[d.id].push({ support: sup, jours: j });
      });
    });
    supports.forEach(function (sup) {
      var charge = 0, utilise = false;
      donnees.forEach(function (d) {
        b.copies[d.id].forEach(function (c) { if (c.support === sup) { charge += Number(d.taille) || 0; utilise = true; } });
      });
      b.charges[sup.id] = Math.round(charge * 10) / 10;
      if (!utilise) return;
      b.utilises.push(sup.id);
      b.cout += Number(sup.prix) || 0;
      if (b.charges[sup.id] > (Number(sup.capacite) || 0)) b.pleins.push(sup.id);
    });
    donnees.forEach(function (d) {
      b.pertes[d.id] = {};
      sinistres.forEach(function (x) {
        var mieux = null;
        b.copies[d.id].forEach(function (c) { if (!supportDetruit(c.support, x) && (mieux === null || c.jours < mieux)) mieux = c.jours; });
        b.pertes[d.id][x] = mieux;
      });
    });
    return b;
  }
  /** Vérifications : survit (donnee, sinistre, perte : jours perdus au plus ; par défaut le rythme auquel la donnée change),
   *  regle321 (donnee : deux vraies sauvegardes au moins, dont une hors du lieu de l'ordinateur ; un miroir ne compte pas), copie / pasCopie (donnee, support, lieu, jours),
   *  budget (max), capacite. « donnee » : un identifiant, une liste, ou rien pour toutes les données irremplaçables ;
   *  « sinistre » : un identifiant, une liste, ou rien pour tous ceux de l'activité. */
  function verifierSauvegarde(v, etat, t) {
    var b = bilanSauvegarde(t, etat);
    var choisis = function (x, tous) { return x === undefined || x === null || x === "tous" || x === "toutes" ? tous : tableau(x).length ? x : [x]; };
    var donnees = choisis(v.donnee, tableau(t.donnees).filter(function (d) { return d.precieux !== false; }).map(function (d) { return d.id; }));
    var change = {};
    tableau(t.donnees).forEach(function (d) { change[d.id] = Number(d.change) || 30; });
    var sinistres = choisis(v.sinistre, sinistresSauvegarde(t));
    var vise = function (c) { return (!v.support || c.support.id === v.support) && (!v.lieu || lieuSupport(c.support) === v.lieu); };
    var copiesDe = function (d) { return b.copies[d] || []; };
    switch (v.type) {
      case "survit": {
        return donnees.length > 0 && donnees.every(function (d) {
          var p = b.pertes[d], max = v.perte === undefined ? change[d] : v.perte;
          return !!p && sinistres.every(function (x) { return p[x] !== null && p[x] !== undefined && p[x] <= max; });
        });
      }
      case "regle321": return donnees.length > 0 && donnees.every(function (d) { return regle321(copiesDe(d)).ok; });
      case "copie": return donnees.length > 0 && donnees.every(function (d) { return copiesDe(d).some(function (c) { return vise(c) && (v.jours === undefined || c.jours <= v.jours); }); });
      case "pasCopie": return donnees.every(function (d) { return !copiesDe(d).some(vise); });
      case "budget": return b.cout <= (v.max === undefined ? Number(t.budget) || 0 : v.max);
      case "capacite": return b.pleins.length === 0;
    }
    return false;
  }

  // --- Logigramme : arbre de symboles { k: "action"|"es"|"si"|"tantque"|"toujours", v: id du texte choisi dans la banque, oui, non, corps }
  //     (« toujours » : boucle sans fin, sans texte, pour les programmes d'une carte ou d'un robot)
  function nettoyerLogigramme(v) {
    var reste = 60;
    var bloc = function (l, prof) {
      var o = [];
      tableau(l).forEach(function (x) {
        if (!x || typeof x !== "object" || reste <= 0 || prof > 5) return;
        reste--;
        var k = x.k === "es" || x.k === "si" || x.k === "tantque" || x.k === "toujours" ? x.k : "action", n = { k: k, v: String(x.v == null ? "" : x.v).slice(0, 30) };
        if (k === "si") { n.oui = bloc(x.oui, prof + 1); n.non = bloc(x.non, prof + 1); }
        if (k === "tantque" || k === "toujours") n.corps = bloc(x.corps, prof + 1);
        o.push(n);
      });
      return o;
    };
    return { arbre: bloc(v && typeof v === "object" ? v.arbre : null, 0) };
  }
  /** Traduit un logigramme en Python. Rend { code, noeuds, incomplet (symboles sans texte ou au texte impossible), formes (symboles dont
   *  la forme ne va pas avec le texte : une entrée ou une sortie dans un rectangle, un traitement dans un parallélogramme), compte }. */
  function compilerLogigramme(t, arbre) {
    var banque = {}, lignes = [], bilan = { code: "", noeuds: 0, incomplet: 0, formes: 0, compte: { action: 0, es: 0, si: 0, tantque: 0, toujours: 0 } };
    tableau(t.banque).forEach(function (b) { banque[b.id] = b; });
    var carte = t.langage === "makecode", boucles = [];
    var bloc = function (l, retrait) {
      var n = 0;
      tableau(l).forEach(function (x) {
        if (!x || typeof x !== "object") return;
        var b = banque[x.v], test = x.k === "si" || x.k === "tantque";
        bilan.noeuds++;
        if (bilan.compte[x.k] !== undefined) bilan.compte[x.k]++;
        if (x.k === "toujours") {
          n++;
          if (!carte) { lignes.push(retrait + "while True:"); if (!bloc(x.corps, retrait + "    ")) lignes.push(retrait + "    pass"); return; }
          // Carte ou robot : la boucle sans fin est la fonction « toujours » de l'éditeur (elle laisse la main entre deux tours)
          var nom = "on_forever" + (boucles.length ? boucles.length + 1 : ""), debut = lignes.length;
          lignes.push(retrait + "def " + nom + "():");
          if (!bloc(x.corps, retrait + "    ")) lignes.push(retrait + "    pass");
          boucles.push({ debut: debut, fin: lignes.length, retrait: retrait + "    " });
          lignes.push(retrait + "basic.forever(" + nom + ")");
          return;
        }
        if (!b || (b.genre === "test") !== test) { bilan.incomplet++; return; }
        n++;
        if (!test && b.genre !== x.k) bilan.formes++;
        if (x.k === "si") {
          lignes.push(retrait + "if " + b.py + ":");
          if (!bloc(x.oui, retrait + "    ")) lignes.push(retrait + "    pass");
          if (tableau(x.non).length) { lignes.push(retrait + "else:"); if (!bloc(x.non, retrait + "    ")) lignes.push(retrait + "    pass"); }
        } else if (x.k === "tantque") {
          lignes.push(retrait + "while " + b.py + ":");
          if (!bloc(x.corps, retrait + "    ")) lignes.push(retrait + "    pass");
        } else String(b.py).split("\n").forEach(function (ligne) { lignes.push(retrait + ligne); });
      });
      return n;
    };
    bloc(arbre, "");
    // Une variable créée hors de la boucle « toujours » et modifiée dedans doit y être déclarée « global », comme le fait l'éditeur
    var affectee = function (ligne) { var m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*(?:[+\-*\/]?=)(?!=)/.exec(ligne); return m ? m[1] : null; };
    var dans = function (i) { return boucles.some(function (bc) { return i > bc.debut && i < bc.fin; }); };
    var dehors = {};
    lignes.forEach(function (l, i) { var v = affectee(l); if (v && !dans(i)) dehors[v] = 1; });
    boucles.slice().reverse().forEach(function (bc) {
      var noms = [];
      lignes.slice(bc.debut + 1, bc.fin).forEach(function (l) { var v = affectee(l); if (v && dehors[v] && noms.indexOf(v) < 0) noms.push(v); });
      if (noms.length) lignes.splice(bc.debut + 1, 0, bc.retrait + "global " + noms.join(", "));
    });
    bilan.code = lignes.join("\n");
    return bilan;
  }

  // ---------------------------------------------------------------------------
  // Correction d'une tâche
  // ---------------------------------------------------------------------------
  function gradeTask(t, reponse, opts) {
    opts = opts || {};
    var detail = !!opts.detail; // entraînement : on nomme les éléments mal placés ; formatif : on les compte seulement
    var r = { id: t.id, points: t.points || 1, ok: false, score: 0, message: "" };
    var bons = 0, total = 0, rates = [];
    var partiel = t.partiel !== undefined ? !!t.partiel : !!MULTI[t.type];
    switch (t.type) {
      case "qcm": {
        var coches = tableau(reponse).map(entier).filter(function (x) { return x !== null; });
        var attendu = tableau(t.bonnes).slice().sort();
        var donne = coches.filter(function (x, i) { return coches.indexOf(x) === i; }).sort();
        r.ok = attendu.length === donne.length && attendu.every(function (x, i) { return x === donne[i]; });
        if (!r.ok) r.message = !donne.length ? "Tu n'as rien coché." : attendu.length > 1 ? "Ce n'est pas la bonne combinaison : il y a " + attendu.length + " bonnes réponses." : "Ce n'est pas la bonne réponse.";
        partiel = false;
        break;
      }
      case "associer": case "classer": case "etiqueter": {
        var sol = tableau(t.type === "associer" ? t.paires : t.solution);
        var rep = tableau(reponse);
        var noms = t.type === "associer" ? tableau(t.gauche) : t.type === "classer" ? tableau(t.elements) : tableau(t.zones).map(function (z, k) { return z.nom || ("repère " + (k + 1)); });
        var vides = 0;
        total = sol.length;
        sol.forEach(function (s, k) {
          var v = entier(rep[k]);
          if (v === null) vides++;
          var ok = t.type === "classer" && Object.prototype.toString.call(s) === "[object Array]" ? s.indexOf(v) >= 0 : v === s;
          if (ok) bons++; else rates.push(t.type === "etiqueter" ? "n° " + (k + 1) : "« " + noms[k] + " »");
        });
        r.ok = bons === total;
        if (!r.ok) {
          var quoi = t.type === "associer" ? "association" : t.type === "classer" ? "élément" : "étiquette";
          r.message = vides === total ? "Tu n'as encore rien placé." :
            (detail ? "À revoir : " + liste(rates) + "." : (total - bons) + " " + quoi + (total - bons > 1 ? "s" : "") + " sur " + total + " " + (total - bons > 1 ? "sont" : "est") + " à revoir.") +
            (vides ? " (" + vides + " sans réponse)" : "");
        }
        break;
      }
      case "ordonner": {
        var ordre = tableau(t.ordre), choisi = tableau(reponse).map(entier);
        total = ordre.length;
        ordre.forEach(function (x, k) { if (choisi[k] === x) bons++; });
        r.ok = bons === total && choisi.length === total;
        if (!r.ok) {
          var premier = -1;
          for (var k = 0; k < total; k++) if (choisi[k] !== ordre[k]) { premier = k; break; }
          r.message = detail && premier >= 0 ? "L'ordre est juste jusqu'à l'étape " + premier + " ; la " + (premier + 1) + "e étape n'est pas la bonne." : (total - bons) + " étape(s) ne sont pas à leur place.";
        }
        partiel = !!t.partiel;
        break;
      }
      case "nombre": {
        var n = lireNombre(reponse);
        var tol = Number(t.tolerance) || 0;
        r.ok = isFinite(n) && Math.abs(n - Number(t.attendu)) <= tol + 1e-9;
        if (!r.ok) r.message = String(reponse == null ? "" : reponse).trim() === "" ? "Écris un nombre." : !isFinite(n) ? "« " + reponse + " » n'est pas un nombre (utilise la virgule pour les décimales, sans unité)." : "Ce n'est pas le bon résultat." + (detail && t.unite ? " La réponse s'exprime en " + t.unite + "." : "");
        break;
      }
      case "texte": {
        var tx = normaliser(reponse);
        r.ok = !!tx && tableau(t.acceptes).some(function (a) { return normaliser(a) === tx; });
        if (!r.ok) r.message = tx ? "Ce n'est pas la réponse attendue." : "Écris ta réponse.";
        break;
      }
      case "octet": {
        var nb = Number(t.nbits) || 8, bits = tableau(reponse), valeur = 0, allumes = 0;
        for (var kb = 0; kb < nb; kb++) { var bit = entier(bits[kb]) === 1 ? 1 : 0; valeur = valeur * 2 + bit; allumes += bit; }
        r.ok = valeur === Number(t.attendu) && bits.length > 0;
        if (!r.ok) r.message = !allumes ? "Tous les bits sont encore à 0." : detail ? "Tes interrupteurs donnent " + valeur + (valeur > Number(t.attendu) ? " : c'est trop grand." : " : c'est trop petit.") : "Ce n'est pas le bon nombre.";
        partiel = false;
        break;
      }
      case "couleur": {
        var tc = tableau(t.attendu), rc = tableau(reponse).map(entier), tolc = Number(t.tolerance) || 0, NOMS_C = ["rouge", "vert", "bleu"];
        total = 3;
        tc.forEach(function (x, k2) {
          var ec = (rc[k2] === undefined || rc[k2] === null ? 0 : rc[k2]) - x;
          if (Math.abs(ec) <= tolc) bons++; else rates.push(NOMS_C[k2] + (detail ? (ec > 0 ? " (trop fort)" : " (trop faible)") : ""));
        });
        r.ok = bons === 3 && rc.length === 3;
        if (!rc.some(function (x) { return x; })) bons = 0; // projecteurs éteints : rien n'a été réglé
        if (!r.ok) r.message = !rc.some(function (x) { return x; }) ? "Les trois lampes sont encore éteintes." : "À régler : " + liste(rates) + ".";
        break;
      }
      case "arbre": {
        // Une page intruse placée dans l'arbre coûte la moitié des points gagnés ; ne pas la placer ne rapporte rien.
        var solA = tableau(t.solution), repA = tableau(reponse).map(entier), intruses = 0, placees = 0;
        solA.forEach(function (s, k3) {
          var pa = repA[k3] === undefined ? null : repA[k3];
          if (pa !== null) placees++;
          if (s === null) { if (pa !== null) { intruses++; rates.push("« " + t.pages[k3] + " » (cette page n'a pas sa place dans le site)"); } return; }
          total++;
          if (Object.prototype.toString.call(s) === "[object Array]" ? s.indexOf(pa) >= 0 : pa === s) bons++;
          else rates.push("« " + t.pages[k3] + " »" + (pa === null ? " (pas encore placée)" : ""));
        });
        r.ok = total > 0 && bons === total && !intruses;
        if (!r.ok) r.message = !placees ? "Ton arbre est vide : place d'abord la page tout en haut." : detail ? "À revoir : " + liste(rates) + "." : rates.length + " page" + (rates.length > 1 ? "s" : "") + " à revoir dans ton arbre.";
        if (intruses) bons = bons / 2;
        break;
      }
      case "configurateur": case "explorateur": case "processus": case "recherche": case "reglages": {
        var verifs = tableau(t.verifs);
        total = verifs.length;
        var verifier = function (v, rep) {
          if (t.type === "configurateur") return verifierConfig(v, t, rep && typeof rep === "object" ? rep : {});
          if (t.type === "explorateur") return verifierExplorateur(v, nettoyerFichiers(rep));
          if (t.type === "recherche") return verifierRecherche(v, t, rep);
          if (t.type === "reglages") return verifierReglages(v, t, rep);
          var fermes = tableau(rep && rep.fermes).map(String);
          return v.type === "ferme" ? fermes.indexOf(String(v.id)) >= 0 : v.type === "garde" ? fermes.indexOf(String(v.id)) < 0 : false;
        };
        // État de départ (rien choisi, dossiers d'origine, rien fermé) : les conditions déjà remplies au départ
        // (« ne ferme pas… », « reste dans le budget ») ne rapportent rien seules ; les enfreindre divise le score par deux.
        var depart = t.type === "explorateur" ? { fichiers: t.depart || {}, corbeille: tableau(t.corbeille) } : t.type === "processus" ? { fermes: [] } : {};
        if (t.type === "explorateur" && !(reponse && reponse.fichiers)) reponse = depart; // rien envoyé = rien changé
        var actions = 0, actionsOk = 0, gardeRate = false;
        verifs.forEach(function (v) {
          var ok = verifier(v, reponse), dejaVrai = verifier(v, depart);
          if (ok) bons++; else rates.push(v.message || "Une condition n'est pas remplie.");
          if (dejaVrai) { if (!ok) gardeRate = true; } else { actions++; if (ok) actionsOk++; }
        });
        r.ok = bons === total;
        if (!r.ok) r.message = detail || rates.length === 1 ? rates[0] : rates[0] + " (et " + (rates.length - 1) + " autre(s) point(s) à revoir)";
        if (!r.ok && partiel) { // crédit partiel calculé ici
          r.score = actions ? arrondiDemi(r.points * actionsOk / actions * (gardeRate ? 0.5 : 1)) : 0;
          if (r.score >= r.points) r.score = r.points - 0.5;
          if (r.score < 0) r.score = 0;
          return r;
        }
        break;
      }
      // Galaxie des 4e, compléments du référentiel : système simulé, projet d'équipe, logigramme à construire
      case "systeme": {
        var departS = nettoyerSysteme(t.depart);
        return noterConditions(r, tableau(t.verifs), verifierSysteme, reponse && typeof reponse === "object" ? nettoyerSysteme(reponse) : departS, departS, partiel);
      }
      case "projet": {
        var departP = nettoyerProjet(t.depart);
        return noterConditions(r, tableau(t.verifs), function (v, e) { return verifierProjet(v, e, t); }, reponse && typeof reponse === "object" ? nettoyerProjet(reponse) : departP, departP, partiel);
      }
      case "canevas": case "espace": case "recette": case "chantier": {
        if (!root.AstroProjet) { r.message = "Le moteur de projet n'est pas chargé."; break; }
        return root.AstroProjet.noter(t, reponse, r, { detail: detail, partiel: partiel, noterConditions: noterConditions });
      }
      case "sauvegarde": {
        var departB = nettoyerSauvegarde(t.depart, t), planB = reponse && typeof reponse === "object" ? nettoyerSauvegarde(reponse, t) : departB;
        noterConditions(r, tableau(t.verifs), function (v, e) { return verifierSauvegarde(v, e, t); }, planB, departB, partiel);
        // Mission budget : le plan le moins cher qui tient face à tous les sinistres gagne la meilleure médaille
        if (r.ok && t.medailles) { r.cout = bilanSauvegarde(t, planB).cout; r.medaille = r.cout <= t.medailles.or ? "or" : r.cout <= t.medailles.argent ? "argent" : "bronze"; }
        return r;
      }
      case "logigramme": {
        var APL = root.AstroPython;
        if (!APL) { r.message = "Le moteur de programmation n'est pas chargé."; break; }
        var cl = compilerLogigramme(t, nettoyerLogigramme(reponse).arbre);
        if (!cl.noeuds) { r.message = "Le logigramme est vide : ajoute des symboles entre Début et Fin."; break; }
        if (cl.incomplet) { r.message = cl.incomplet === 1 ? "Un symbole n'a pas encore de texte." : cl.incomplet + " symboles n'ont pas encore de texte."; break; }
        // « formes » et « symboles » se lisent sur le dessin ; tout le reste se vérifie en exécutant le programme traduit
        var dessinL = [], autresL = [];
        tableau(t.verifs).forEach(function (v) { (v.type === "formes" || v.type === "symboles" ? dessinL : autresL).push(v); });
        var resL = dessinL.map(function (v) {
          var nb = v.symbole === "tout" || !v.symbole ? cl.noeuds : cl.compte[v.symbole] || 0;
          return { ok: v.type === "formes" ? cl.formes === 0 : nb >= (v.min === undefined ? 1 : v.min) && (v.max === undefined || nb <= v.max), message: v.message || "Le logigramme n'a pas la forme attendue.", garde: !!v.garde, detail: "" };
        });
        var vl = APL.verifier({ langage: t.langage || "python", verifs: autresL, monde: t.monde }, { code: cl.code }, { detail: detail });
        if (autresL.length && !tableau(vl.resultats).length) { r.message = vl.message || "Le logigramme ne peut pas être exécuté."; r.erreur = vl.erreur || ""; break; }
        resL = resL.concat(tableau(vl.resultats));
        var enfreintL = 0;
        resL.forEach(function (x) {
          if (x.garde) { if (!x.ok) { enfreintL++; rates.push(x.message); } return; }
          total++;
          if (x.ok) bons++; else rates.push(x.message + (detail && x.detail ? " (" + x.detail + ")" : ""));
        });
        r.ok = total > 0 && bons === total && !enfreintL;
        if (enfreintL) bons = bons / 2;
        r.erreur = vl.erreur || "";
        if (!r.ok) r.message = rates.length === 1 ? rates[0] : detail ? rates[0] + " (et " + (rates.length - 1) + " autre(s) point(s) à revoir)" : rates.length + " point(s) sur " + resL.length + " à revoir, dont : " + rates[0];
        break;
      }
      case "frappe": {
        var f = mesurerFrappe(t.modele, reponse);
        var seuil = Number(t.precision) || 95;
        var vitOk = !t.vitesse || f.vitesse >= t.vitesse;
        r.ok = f.longueur > 0 && f.precision >= seuil && vitOk;
        r.mesure = { precision: f.precision, vitesse: f.vitesse, erreurs: f.erreurs };
        if (!r.ok) {
          if (!f.longueur) r.message = "Tu n'as encore rien tapé.";
          else if (f.precision < seuil) {
            r.message = "Précision : " + String(f.precision).replace(".", ",") + " % (il faut au moins " + seuil + " %), " + f.erreurs + " erreur(s)." +
              (detail && f.premiere >= 0 ? " Première différence après « " + f.modele.slice(Math.max(0, f.premiere - 12), f.premiere) + " »." : "");
          } else r.message = "C'est juste, mais trop lent : " + f.vitesse + " mots/min (objectif : " + t.vitesse + ").";
          r.score = f.longueur ? arrondiDemi(r.points * Math.max(0, (f.precision - 50) / (seuil - 50))) : 0;
          if (r.score >= r.points) r.score = r.points - 0.5;
          if (r.score < 0) r.score = 0;
          return r;
        }
        break;
      }
      case "raccourci": case "touche": {
        var donne2 = t.type === "raccourci" ? normaliserRaccourci(reponse) : String(reponse == null ? "" : reponse).trim();
        r.ok = !!donne2 && tableau(t.acceptes).some(function (a) { return t.type === "raccourci" ? normaliserRaccourci(a) === donne2 : String(a).toLowerCase() === donne2.toLowerCase(); });
        if (!r.ok) r.message = !donne2 ? (t.type === "raccourci" ? "Tu n'as encore appuyé sur aucune combinaison." : "Tu n'as encore choisi aucune touche.") : (t.type === "raccourci" ? "« " + donne2 + " » n'est pas le bon raccourci." : "Ce n'est pas la bonne touche.");
        partiel = false;
        break;
      }
      case "document": case "diaporama": {
        // Vérifs « garde » (ce qui ne doit PAS changer) : déjà vraies au départ, elles ne rapportent rien ;
        // les enfreindre coûte la moitié des points gagnés (comme les simulateurs).
        var estDiapo = t.type === "diaporama";
        var dv = tableau(t.verifs), docu = estDiapo ? nettoyerDiaporama(reponse) : nettoyerDocument(reponse), enfreint = 0;
        var vide = !reponse || !tableau(estDiapo ? reponse.diapos : reponse.blocs).length;
        dv.forEach(function (v) {
          var vrai = !vide && (estDiapo ? verifierDiaporama(v, docu) : verifierDocument(v, docu));
          if (v.garde) { if (!vrai) { enfreint++; rates.push(v.message || "Une consigne « ne pas modifier » n'est pas respectée."); } return; }
          total++;
          if (vrai) bons++; else rates.push(v.message || "Un point de la consigne n'est pas respecté.");
        });
        r.ok = total > 0 && bons === total && !enfreint;
        if (enfreint) bons = bons / 2;
        if (!r.ok) r.message = vide ? (estDiapo ? "La présentation est vide." : "Le document est vide.") : detail || rates.length === 1 ? rates[0] + (detail && rates.length > 1 ? " (et " + (rates.length - 1) + " autre(s) point(s) à revoir)" : "") : rates.length + " point(s) sur " + dv.length + " à revoir, dont : " + rates[0];
        break;
      }
      case "programme": {
        // Vérifs « garde » (ex. « n'utilise pas … ») : les enfreindre coûte la moitié des points gagnés.
        var AP = t.langage === "csharp" ? root.AstroCsharp : root.AstroPython;
        if (!AP) { r.message = "Le moteur de programmation n'est pas chargé."; break; }
        var vp = AP.verifier(t, reponse, { detail: detail });
        if (vp.vide) { r.message = "Le programme est vide."; break; }
        var enfreintP = 0;
        vp.resultats.forEach(function (x) {
          if (x.garde) { if (!x.ok) { enfreintP++; rates.push(x.message); } return; }
          total++;
          if (x.ok) bons++; else rates.push(x.message + (detail && x.detail ? " (" + x.detail + ")" : ""));
        });
        r.ok = total > 0 && bons === total && !enfreintP;
        if (enfreintP) bons = bons / 2;
        r.erreur = vp.erreur || "";
        // Mission chronométrée : temps de mission et médaille (bronze, argent, or)
        if (r.ok && vp.mesure) { if (vp.mesure.lignes !== undefined) r.lignes = vp.mesure.lignes; else r.temps = vp.mesure.temps; r.medaille = vp.mesure.medaille; }
        if (!r.ok) r.message = !vp.resultats.length ? vp.message : (vp.erreur && !detail ? "Le programme s'arrête sur une erreur. " : "") + (detail || rates.length === 1 ? rates[0] + (detail && rates.length > 1 ? " (et " + (rates.length - 1) + " autre(s) point(s) à revoir)" : "") : rates.length + " point(s) sur " + vp.resultats.length + " à revoir, dont : " + rates[0]);
        if (!r.ok && detail && vp.erreur && rates[0] && rates[0].indexOf(vp.erreur) < 0) r.message = vp.erreur + " — " + r.message;
        break;
      }
      case "reseau": {
        // Vérifs « garde » (ex. « garde le réseau de départ ») : les enfreindre coûte la moitié des points gagnés.
        var AR = root.AstroReseau;
        if (!AR) { r.message = "Le simulateur de réseau n'est pas chargé."; break; }
        // Comme les autres simulateurs : une condition déjà remplie par le réseau de départ (« pas de conflit d'adresses »…)
        // ne rapporte rien seule ; l'enfreindre coûte la moitié des points gagnés.
        var vr = AR.verifier(t, reponse), v0 = AR.verifier(t, t.depart || {});
        if (vr.vide) { r.message = "Le réseau est vide."; break; }
        var enfreintR = 0;
        vr.resultats.forEach(function (x, k) {
          if (x.garde || (v0.resultats[k] && v0.resultats[k].ok)) { if (!x.ok) { enfreintR++; rates.push(x.message); } return; }
          total++;
          if (x.ok) bons++; else rates.push(x.message);
        });
        r.ok = total > 0 && bons === total && !enfreintR;
        if (enfreintR) bons = bons / 2;
        // Mission budget : coût du matériel ajouté et des câbles → médaille (bronze, argent, or)
        if (r.ok && t.medailles) { var mb = AR.medailleBudget(t, reponse); r.cout = mb.cout; r.medaille = mb.medaille; }
        if (!r.ok) r.message = detail || rates.length === 1 ? rates[0] + (detail && rates.length > 1 ? " (et " + (rates.length - 1) + " autre(s) point(s) à revoir)" : "") : rates.length + " point(s) sur " + vr.resultats.length + " à revoir, dont : " + rates[0];
        break;
      }
      case "scene": {
        // Même règle que le réseau : ce que la scène de départ remplit déjà ne rapporte rien ; le casser coûte la moitié des points gagnés.
        var AM = root.AstroMoteur;
        if (!AM) { r.message = "Le simulateur de jeu n'est pas chargé."; break; }
        var vs = AM.verifier(t, reponse);
        if (vs.vide) { r.message = "La scène est vide."; break; }
        var s0 = AM.verifier(t, t.depart || {}), enfreintS = 0;
        vs.resultats.forEach(function (x, k) {
          if (x.garde || (s0.resultats[k] && s0.resultats[k].ok)) { if (!x.ok) { enfreintS++; rates.push(x.message); } return; }
          total++;
          if (x.ok) bons++; else rates.push(x.message);
        });
        r.ok = total > 0 && bons === total && !enfreintS;
        if (enfreintS) bons = bons / 2;
        if (!r.ok) r.message = detail || rates.length === 1 ? rates[0] + (detail && rates.length > 1 ? " (et " + (rates.length - 1) + " autre(s) point(s) à revoir)" : "") : rates.length + " point(s) sur " + vs.resultats.length + " à revoir, dont : " + rates[0];
        break;
      }
      case "bits": case "rj45": case "chemin": case "tableau": {
        // Mini-jeux du réseau (cadenas binaire, sertissage, course du paquet, tableaux) : corrigés par AstroRéseau
        if (!root.AstroReseau) { r.message = "Le moteur du réseau n'est pas chargé."; break; }
        var j = root.AstroReseau.noterJeu(t, reponse, detail);
        total = j.total; bons = j.bons; rates = j.rates;
        r.ok = total > 0 && bons === total;
        if (t.type === "chemin" && j.cout !== undefined) r.cout = j.cout;
        if (!r.ok) r.message = j.message || (detail ? "À revoir : " + liste(rates.slice(0, 4)) + (rates.length > 4 ? "…" : "") + "." : (total - bons) + " élément(s) sur " + total + " à revoir.");
        break;
      }
      default:
        r.message = "Type d'activité inconnu.";
    }
    r.score = r.ok ? r.points : partiel && total ? arrondiDemi(r.points * bons / total) : 0;
    if (r.score >= r.points && !r.ok) r.score = r.points - 0.5;
    if (r.score < 0) r.score = 0;
    return r;
  }

  function gradeAll(taches, reponses, opts) {
    reponses = reponses && typeof reponses === "object" ? reponses : {};
    var details = tableau(taches).map(function (t) { return gradeTask(t, reponses[t.id], opts); });
    var score = 0, max = 0;
    details.forEach(function (d) { score += d.score; max += d.points; });
    return { score: Math.round(score * 100) / 100, max: max, details: details };
  }

  /** Énoncé sans les solutions (formatifs, sommatifs, défis de cartes). */
  function publique(t) {
    var p = {};
    Object.keys(t).forEach(function (k) { if (CHAMPS_SOLUTION.indexOf(k) < 0) p[k] = t[k]; });
    if (t.type === "qcm") p.multiple = tableau(t.bonnes).length > 1 || !!t.multiple;
    if (t.type === "configurateur" && t.verifs) p.budget = tableau(t.verifs).filter(function (v) { return v.type === "max" && v.attr === "prix"; }).map(function (v) { return v.valeur; })[0];
    return p;
  }

  /** Réponses propres (envoyées par le navigateur) : taille bornée, types attendus. */
  function nettoyerReponses(taches, reponses) {
    var propres = {};
    reponses = reponses && typeof reponses === "object" ? reponses : {};
    tableau(taches).forEach(function (t) {
      var v = reponses[t.id];
      if (v === undefined || v === null) return;
      if (t.type === "explorateur") propres[t.id] = nettoyerFichiers(v);
      else if (t.type === "systeme") propres[t.id] = nettoyerSysteme(v);
      else if (t.type === "projet") propres[t.id] = nettoyerProjet(v);
      else if (TYPES_PROJET5[t.type]) propres[t.id] = root.AstroProjet ? root.AstroProjet.nettoyer(t, v) : {};
      else if (t.type === "sauvegarde") propres[t.id] = nettoyerSauvegarde(v, t);
      else if (t.type === "logigramme") propres[t.id] = nettoyerLogigramme(v);
      else if (t.type === "processus") propres[t.id] = { fermes: tableau(v && v.fermes).slice(0, 50).map(function (x) { return String(x).slice(0, 40); }) };
      else if (t.type === "configurateur") {
        var c = {};
        tableau(t.categories).forEach(function (cat) { if (v && typeof v === "object" && v[cat.id] != null) c[cat.id] = String(v[cat.id]).slice(0, 40); });
        propres[t.id] = c;
      } else if (t.type === "nombre" || t.type === "texte" || t.type === "raccourci" || t.type === "touche") propres[t.id] = String(v).slice(0, 200);
      else if (t.type === "frappe") propres[t.id] = { texte: String(v && typeof v === "object" ? v.texte || "" : v).slice(0, 5000), duree: Math.max(0, Math.min(36000, Number(v && v.duree) || 0)) };
      else if (t.type === "document") propres[t.id] = nettoyerDocument(v);
      else if (t.type === "diaporama") propres[t.id] = nettoyerDiaporama(v);
      else if (t.type === "programme") propres[t.id] = { code: String(v && typeof v === "object" ? v.code || "" : v).slice(0, 20000) };
      else if (t.type === "reseau") propres[t.id] = root.AstroReseau ? root.AstroReseau.nettoyer(v) : { appareils: [], cables: [] };
      else if (t.type === "recherche") propres[t.id] = nettoyerRecherche(v);
      else if (t.type === "reglages") propres[t.id] = nettoyerReglages(t, v);
      else if (t.type === "scene") propres[t.id] = root.AstroMoteur ? root.AstroMoteur.nettoyer(v) : { objets: [], scripts: {}, scenes: [] };
      else if (t.type === "bits" || t.type === "rj45" || t.type === "chemin" || t.type === "tableau") propres[t.id] = root.AstroReseau ? root.AstroReseau.nettoyerJeu(t, v) : [];
      else propres[t.id] = tableau(v).slice(0, 60).map(entier);
    });
    return propres;
  }

  var COMPETENCES = { qcm: "Connaissances", associer: "Associer les notions", classer: "Classer", ordonner: "Étapes dans l'ordre", etiqueter: "Reconnaître sur un schéma", nombre: "Calculer et convertir", texte: "Vocabulaire", configurateur: "Choisir du matériel", explorateur: "Gérer fichiers et dossiers", processus: "Entretenir son ordinateur", frappe: "Taper juste", raccourci: "Raccourcis clavier", touche: "Connaître le clavier", document: "Mettre en forme un document", diaporama: "Créer une présentation", programme: "Programmer", reseau: "Construire et dépanner un réseau", scene: "Construire et programmer une scène de jeu", bits: "Calculer en binaire", rj45: "Câbler", chemin: "Choisir un chemin", tableau: "Compléter un tableau", octet: "Compter en binaire", couleur: "Mélanger les couleurs", recherche: "Chercher sur Internet", reglages: "Régler ses comptes et ses outils", arbre: "Dessiner le plan d'un site" };
  function connait(type) { return !!COMPETENCES[type]; }
  function competence(t) { return t.competence || COMPETENCES[t.type] || "Autre"; }

  var TheorieEngine = {
    gradeTask: gradeTask,
    gradeAll: gradeAll,
    publique: publique,
    nettoyerReponses: nettoyerReponses,
    nettoyerFichiers: nettoyerFichiers,
    nettoyerDocument: nettoyerDocument,
    verifierDocument: verifierDocument,
    nettoyerDiaporama: nettoyerDiaporama,
    verifierDiaporama: verifierDiaporama,
    contraste: contraste,
    mesurerFrappe: mesurerFrappe,
    normaliserRaccourci: normaliserRaccourci,
    normaliser: normaliser,
    lireNombre: lireNombre,
    chercher: chercher,
    lireRequete: lireRequete,
    nettoyerReglages: nettoyerReglages,
    competence: competence,
    connait: connait,
    champsSolution: function () { return CHAMPS_SOLUTION.slice(); },
  };

  // Galaxie des 4e, compléments du référentiel : compétences et outils partagés avec les simulateurs du navigateur
  COMPETENCES.systeme = "Protéger un ordinateur"; COMPETENCES.projet = "Mener un projet d'équipe"; COMPETENCES.logigramme = "Écrire un algorithme";
  Object.keys(TYPES_PROJET5).forEach(function (k) { COMPETENCES[k] = TYPES_PROJET5[k]; });
  TheorieEngine.systeme = { nettoyer: nettoyerSysteme, compte: compteSysteme, droitsEffectifs: droitsEffectifs, fonctionBloquee: fonctionBloquee, lireDroits: lireDroits, ecrireDroits: ecrireDroits, verifier: verifierSysteme };
  TheorieEngine.projet = { nettoyer: nettoyerProjet, charges: chargesProjet, verifier: verifierProjet };
  COMPETENCES.sauvegarde = "Sauvegarder ses données";
  TheorieEngine.sauvegarde = { nettoyer: nettoyerSauvegarde, bilan: bilanSauvegarde, verifier: verifierSauvegarde, detruit: supportDetruit, lieu: lieuSupport, sinistres: sinistresSauvegarde, regle321: regle321, RYTHMES: RYTHMES_SAUVEGARDE };
  TheorieEngine.logigramme = { nettoyer: nettoyerLogigramme, compiler: compilerLogigramme };

  root.TheorieEngine = TheorieEngine;
  if (typeof module !== "undefined" && module.exports) module.exports = TheorieEngine;
})(typeof globalThis !== "undefined" ? globalThis : this);
