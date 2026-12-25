// AstroMoteur.gs — COPIE AUTOMATIQUE de modules/unity/js/moteur/astro-moteur.js (ne pas modifier ici : lancer node tools/sync-engine.js)
/*
 * astro-moteur.js — AstroStudio (galaxie des 5e, planète « Unity ») : petit moteur de jeu simulé et interpréteur C# pour
 * les scripts d'objets de jeu (MonoBehaviour). Sert au bouton Play de l'atelier et à la correction des activités « scene ».
 *
 * Ce fichier est PARTAGÉ entre :
 *   - le site (chargé par <script src="modules/unity/js/moteur/astro-moteur.js">) ;
 *   - Google Apps Script (copie identique dans apps-script/theorie/AstroMoteur.gs, par tools/sync-engine.js).
 * Il ne doit donc utiliser ni DOM, ni modules ES, ni API propre au navigateur. Le temps est VIRTUEL (aucune attente).
 *
 * Projet : { objets: [objet], scripts: { Nom: "code C#" }, scenes: ["Couloir", …] (liste des scènes du jeu) }
 *   objet : { id, nom, tag, actif, prefab (true = rangé dans le projet, pas dans la scène), parent (id), pos: [x,y,z],
 *             rot: [x,y,z] (degrés), ech: [x,y,z], comps: [composant] }
 *   composant : { t: type, …réglages } ; un script : { t: "Script", nom, champs: { vitesse: 5, porte: "@idObjet" } }
 *
 * Fidèle au vrai moteur sur les pièges utiles : 2D et 3D ne se touchent pas ; un déclencheur a besoin d'un Rigidbody (ou d'un
 * CharacterController) ; Update dépend des images par seconde ; l'Inspector gagne sur la valeur écrite dans le code ;
 * transform.position.x ne se modifie pas seul ; une référence oubliée donne NullReferenceException.
 * Simplifié : collisions entre boîtes droites (les rotations ne tournent pas les boîtes), un sous-ensemble du C#.
 *
 * Activité « scene » : { vue: "2d" | "3d" | "iso", depart: projet, verifs: [vérification] }   réponse : projet
 *   vérification : { type, message, garde? } ; types : objet, composant, regle, champ, scene, code, joue, fps (voir verifier).
 */
(function (root) {
  "use strict";

  // =========================================================================================== erreurs
  function Erreur(message, ligne, script, code) { this.message = message; this.ligne = ligne || 0; this.script = script || ""; this.code = code || ""; }
  Erreur.prototype.texte = function () { return (this.script ? this.script + ".cs" + (this.ligne ? " (ligne " + this.ligne + ")" : "") + " : " : "") + (this.code ? this.code + " — " : "") + this.message; };

  // =========================================================================================== vecteurs
  function V2(x, y) { this.x = x; this.y = y; }
  function V3(x, y, z) { this.x = x; this.y = y; this.z = z || 0; }
  function Quat(e) { this.e = e; } // rotation, gardée en angles (degrés)
  function Couleur(r, v, b, a) { this.r = r; this.g = v; this.b = b; this.a = a === undefined ? 1 : a; }
  var estV = function (v) { return v instanceof V2 || v instanceof V3; };
  function memeSorte(m, x, y, z) { return m instanceof V2 ? new V2(x, y) : new V3(x, y, z); }
  function vAdd(a, b, s) { s = s === undefined ? 1 : s; var tri = a instanceof V3 || b instanceof V3; return tri ? new V3(a.x + s * b.x, a.y + s * b.y, (a.z || 0) + s * (b.z || 0)) : new V2(a.x + s * b.x, a.y + s * b.y); }
  function vMul(a, k) { return memeSorte(a, a.x * k, a.y * k, (a.z || 0) * k); }
  function vLong(a) { return Math.sqrt(a.x * a.x + a.y * a.y + (a.z || 0) * (a.z || 0)); }
  function vNorm(a) { var l = vLong(a); return l < 1e-5 ? vMul(a, 0) : vMul(a, 1 / l); }
  function vLerp(a, b, t) { t = Math.max(0, Math.min(1, t)); return vAdd(a, vAdd(b, a, -1), t); }
  function vVers(a, b, d) { var e = vAdd(b, a, -1), l = vLong(e); return l <= d || l < 1e-9 ? memeSorte(a, b.x, b.y, b.z || 0) : vAdd(a, e, d / l); }
  var enV3 = function (v) { return new V3(v.x, v.y, v.z || 0); };
  var RAD = Math.PI / 180;
  // Rotation « à la main gauche » : z, puis x, puis y
  function tourner(v, e) {
    var c, s, x = v.x, y = v.y, z = v.z || 0, t;
    c = Math.cos(e.z * RAD); s = Math.sin(e.z * RAD); t = x * c - y * s; y = x * s + y * c; x = t;
    c = Math.cos(e.x * RAD); s = Math.sin(e.x * RAD); t = y * c - z * s; z = y * s + z * c; y = t;
    c = Math.cos(e.y * RAD); s = Math.sin(e.y * RAD); t = x * c + z * s; z = -x * s + z * c; x = t;
    return new V3(x, y, z);
  }
  function detourner(v, e) {
    var c, s, x = v.x, y = v.y, z = v.z || 0, t;
    c = Math.cos(e.y * RAD); s = -Math.sin(e.y * RAD); t = x * c + z * s; z = -x * s + z * c; x = t;
    c = Math.cos(e.x * RAD); s = -Math.sin(e.x * RAD); t = y * c - z * s; z = y * s + z * c; y = t;
    c = Math.cos(e.z * RAD); s = -Math.sin(e.z * RAD); t = x * c - y * s; y = x * s + y * c; x = t;
    return new V3(x, y, z);
  }
  function arrondi(n) { return Math.abs(n) < 1e-9 ? 0 : Number(n.toPrecision(7)); }
  function enTexte(v) {
    if (v === null || v === undefined) return "";
    if (typeof v === "boolean") return v ? "True" : "False";
    if (typeof v === "number") return Number.isFinite(v) ? String(arrondi(v)) : (v !== v ? "NaN" : v > 0 ? "Infinity" : "-Infinity");
    if (v instanceof V2) return "(" + v.x.toFixed(2) + ", " + v.y.toFixed(2) + ")";
    if (v instanceof V3) return "(" + v.x.toFixed(2) + ", " + v.y.toFixed(2) + ", " + v.z.toFixed(2) + ")";
    if (v && v.$classe) return v.objet.nom + " (" + v.$classe + ")";
    if (v && v.$type) return v.$type === "GameObject" ? v.nom + " (GameObject)" : (v.objet ? v.objet.nom + " (" + v.$type + ")" : v.$type);
    return String(v);
  }

  // =========================================================================================== lexique
  var MOTS = Object.create(null); ("using class public private protected internal static readonly const void int float double bool string var new return if else for foreach while do in break continue true false null this base override virtual abstract sealed namespace yield out ref is as typeof nameof switch case default try catch struct enum interface get set partial async await throw").split(" ").forEach(function (m) { MOTS[m] = 1; });
  var OPS = ["??=", "=>", "==", "!=", "<=", ">=", "&&", "||", "++", "--", "+=", "-=", "*=", "/=", "%=", "??", "?."];
  function decouper(src, script) {
    var i = 0, l = 1, out = [], n = src.length, m;
    var jeton = function (k, v, x) { out.push(Object.assign({ k: k, v: v, l: l }, x || {})); };
    while (i < n) {
      var c = src[i];
      if (c === "\n") { l++; i++; continue; }
      if (/\s/.test(c) || c === "\ufeff") { i++; continue; }
      if (src.substr(i, 2) === "//") { while (i < n && src[i] !== "\n") i++; continue; }
      if (src.substr(i, 2) === "/*") { var f = src.indexOf("*/", i + 2); if (f < 0) throw new Erreur("Commentaire /* jamais fermé : ajoute */.", l, script, "CS1035"); l += src.slice(i, f).split("\n").length - 1; i = f + 2; continue; }
      if (c === "#") { while (i < n && src[i] !== "\n") i++; continue; }
      if (c === '"' || (c === "$" && src[i + 1] === '"')) {
        var interp = c === "$", parts = [], s = "", l0 = l;
        i += interp ? 2 : 1;
        for (;;) {
          if (i >= n || src[i] === "\n") throw new Erreur("Texte jamais fermé : il manque un guillemet \" à la fin.", l0, script, "CS1010");
          if (src[i] === '"') { i++; break; }
          if (src[i] === "\\") { var e = src[i + 1]; s += e === "n" ? "\n" : e === "t" ? "\t" : e; i += 2; continue; }
          if (interp && src[i] === "{" && src[i + 1] === "{") { s += "{"; i += 2; continue; }
          if (interp && src[i] === "}" && src[i + 1] === "}") { s += "}"; i += 2; continue; }
          if (interp && src[i] === "{") {
            var p = 1, j = i + 1, enTxt = false;
            while (j < n && p > 0 && src[j] !== "\n") { if (src[j] === '"') enTxt = !enTxt; else if (!enTxt && src[j] === "{") p++; else if (!enTxt && src[j] === "}") p--; j++; }
            if (p > 0) throw new Erreur("Il manque une accolade } dans le texte $\"…\".", l, script, "CS8076");
            parts.push(s); s = "";
            var dedans = src.slice(i + 1, j - 1), fm = /^(.*[^?:]):([A-Za-z]\d*|[0#.]+)$/.exec(dedans);
            parts.push({ src: fm ? fm[1] : dedans, fmt: fm ? fm[2] : "" });
            i = j; continue;
          }
          s += src[i++];
        }
        if (interp) { parts.push(s); jeton("interp", parts); } else jeton("str", s);
        continue;
      }
      if (c === "'") { m = /^'(\\.|[^\\'])'/.exec(src.slice(i, i + 5)); if (!m) throw new Erreur("Un texte s'écrit entre guillemets doubles \"…\" ; '…' est réservé à UN seul caractère.", l, script, "CS1012"); jeton("str", m[1].replace("\\", ""), { car: 1 }); i += m[0].length; continue; }
      m = /^(\d+\.\d+|\.\d+|\d+)([fFdDmM])?/.exec(src.slice(i, i + 40));
      if (m) { var suff = (m[2] || "").toLowerCase(); jeton("num", parseFloat(m[1]), { t: suff === "f" ? "float" : m[1].indexOf(".") >= 0 || suff ? "double" : "int" }); i += m[0].length; continue; }
      m = /^[A-Za-z_\u00c0-\u024f][\w\u00c0-\u024f]*/.exec(src.slice(i, i + 80));
      if (m) { jeton(MOTS[m[0]] ? "mot" : "id", m[0]); i += m[0].length; continue; }
      var op = null; for (var o = 0; o < OPS.length; o++) if (src.substr(i, OPS[o].length) === OPS[o]) { op = OPS[o]; break; }
      if (!op) { if ("{}()[];,.<>+-*/%=!?:&|^~".indexOf(c) < 0) throw new Erreur("Caractère inattendu « " + c + " ».", l, script, "CS1056"); op = c; }
      jeton("op", op); i += op.length;
    }
    out.push({ k: "fin", v: "", l: l });
    return out;
  }

  // =========================================================================================== grammaire
  var PRIMITIFS = { __proto__: null, int: 1, float: 1, double: 1, bool: 1, string: 1, "var": 1, "void": 1 };
  function Analyse(src, script) { this.script = script; this.j = decouper(src, script); this.p = 0; }
  Analyse.prototype = {
    ici: function () { return this.j[this.p]; },
    suite: function (d) { return this.j[Math.min(this.p + d, this.j.length - 1)]; },
    est: function (v) { var x = this.ici(); return x.v === v && (x.k === "op" || x.k === "mot"); },
    pris: function (v) { if (this.est(v)) { this.p++; return true; } return false; },
    err: function (m, code, l) { throw new Erreur(m, l || this.ici().l, this.script, code); },
    ligneAvant: function () { return this.p ? this.j[this.p - 1].l : 1; },
    attendre: function (v) {
      if (this.pris(v)) return;
      var vu = this.ici().k === "fin" ? "la fin du fichier" : "« " + (typeof this.ici().v === "string" ? this.ici().v : "…") + " »";
      if (v === ";") this.err("Il manque un point-virgule « ; » à la fin de l'instruction.", "CS1002", this.ligneAvant());
      if (v === "}") this.err("Il manque une accolade fermante « } ».", "CS1513", this.ligneAvant());
      if (v === ")") this.err("Il manque une parenthèse fermante « ) ».", "CS1026", this.ligneAvant());
      if (v === "{") this.err("Il manque une accolade ouvrante « { » (vu : " + vu + ").", "CS1514");
      this.err("« " + v + " » attendu, mais vu : " + vu + ".", "CS1003");
    },
    nom: function (quoi) { var x = this.ici(); if (x.k !== "id") this.err((quoi || "Un nom") + " est attendu ici, pas « " + (typeof x.v === "string" ? x.v : "…") + " ».", "CS1001"); this.p++; return x.v; },
    // Type : renvoie son texte ou null (et revient en arrière)
    type: function () {
      var p0 = this.p, x = this.ici(), t;
      if (x.k === "id" || (x.k === "mot" && PRIMITIFS[x.v])) { t = x.v; this.p++; } else return null;
      while (this.est(".") && this.suite(1).k === "id" && t !== "var") { this.p++; t = this.ici().v; this.p++; } // UnityEngine.UI.Image → Image
      if (this.est("<")) {
        this.p++; var a = this.type();
        if (a === null) { this.p = p0; return null; }
        while (this.pris(",")) { var b = this.type(); if (b === null) { this.p = p0; return null; } a += "," + b; }
        if (!this.pris(">")) { this.p = p0; return null; }
        t += "<" + a + ">";
      }
      while (this.est("[") && this.suite(1).v === "]") { this.p += 2; t += "[]"; }
      return t;
    },
    fichier: function () {
      var classes = [];
      while (this.pris("using")) { if (this.ici().k !== "id") this.err("Écris le nom de la bibliothèque après using.", "CS1001"); while (!this.est(";") && this.ici().k !== "fin" && (this.ici().k === "id" || this.est(".") || this.est("="))) this.p++; this.attendre(";"); }
      while (this.ici().k !== "fin") {
        this.attributs();
        while (["public", "private", "internal", "abstract", "sealed", "static", "partial"].indexOf(this.ici().v) >= 0 && this.ici().k === "mot") this.p++;
        if (this.est("}")) this.err("Il y a une accolade « } » de trop.", "CS1022");
        if (this.ici().v === "enum" || this.ici().v === "struct" || this.ici().v === "namespace" || this.ici().v === "interface") this.err("« " + this.ici().v + " » n'est pas pris en charge par le simulateur.", "");
        if (!this.pris("class")) this.err("Une classe est attendue : public class NomDuScript : MonoBehaviour", "CS0116");
        var c = { nom: this.nom("Le nom de la classe"), base: null, champs: [], methodes: Object.create(null), l: this.ligneAvant() };
        if (this.pris(":")) { c.base = this.type(); while (this.pris(",")) this.type(); }
        this.attendre("{");
        while (!this.est("}")) { if (this.ici().k === "fin") this.attendre("}"); this.membre(c); }
        this.p++;
        classes.push(c);
      }
      return classes;
    },
    attributs: function () {
      var serialise = false;
      while (this.est("[")) { var p = 0; do { if (this.est("[")) p++; if (this.est("]")) p--; if (this.ici().v === "SerializeField") serialise = true; if (this.ici().k === "fin") this.attendre("]"); this.p++; } while (p > 0); }
      return serialise;
    },
    membre: function (c) {
      var serialise = this.attributs(), pub = false, stat = false, l = this.ici().l;
      while (this.ici().k === "mot" && ["public", "private", "protected", "internal", "static", "readonly", "const", "override", "virtual"].indexOf(this.ici().v) >= 0) { if (this.ici().v === "public") pub = true; if (this.ici().v === "static" || this.ici().v === "const") stat = true; this.p++; }
      var t = this.type();
      if (t === null) this.err("Une variable ou une fonction est attendue ici, pas « " + (typeof this.ici().v === "string" ? this.ici().v : "…") + " ». Vérifie les accolades : les instructions se placent DANS une fonction.", "CS1519");
      if (this.est("(")) this.err("Il manque le type de retour devant « " + t + " » (void si la fonction ne renvoie rien).", "CS1520");
      if (this.ici().k !== "id") this.err("Instruction mal placée après « " + t + " » : elle doit être dans une fonction.", "CS1519");
      var nom = this.nom("Le nom");
      if (this.est("(")) {
        this.p++; var ps = [];
        while (!this.est(")")) { var pt = this.type(); if (pt === null) this.err("Le type du paramètre est attendu.", "CS1001"); var pp = { t: pt, nom: this.nom("Le nom du paramètre") }; if (this.pris("=")) pp.def = this.expr(); ps.push(pp); if (!this.pris(",")) break; }
        this.attendre(")");
        if (c.methodes[nom]) this.err("La fonction « " + nom + " » existe déjà dans cette classe.", "CS0111", l);
        var corps;
        if (this.pris("=>")) { var e = this.expr(); this.attendre(";"); corps = { k: "bloc", c: [t === "void" ? { k: "expr", e: e, l: l } : { k: "ret", e: e, l: l }], l: l }; }
        else corps = this.bloc();
        c.methodes[nom] = { nom: nom, ret: t, params: ps, corps: corps, l: l, stat: stat, pub: pub };
        return;
      }
      if (this.est("{") || this.est("=>")) { // propriété automatique : public static GameManager Instance { get; private set; }
        if (this.pris("=>")) { c.champs.push({ t: t, nom: nom, pub: pub, stat: stat, calc: this.expr(), l: l, prop: true }); this.attendre(";"); return; }
        this.p++; while (!this.est("}")) { if (this.ici().k === "fin") this.attendre("}"); if (this.est("{") || this.est("=>")) this.err("Seules les propriétés simples { get; set; } sont prises en charge par le simulateur.", ""); this.p++; } this.p++;
        var pi = this.pris("=") ? this.expr() : null; if (pi) this.attendre(";");
        c.champs.push({ t: t, nom: nom, pub: pub, stat: stat, init: pi, l: l, prop: true }); return;
      }
      for (;;) {
        var ch = { t: t, nom: nom, pub: pub, ser: serialise, stat: stat, l: l, init: null };
        if (this.pris("=")) ch.init = this.est("{") ? this.listeInit(t) : this.expr();
        c.champs.push(ch);
        if (!this.pris(",")) break; nom = this.nom("Le nom de la variable");
      }
      this.attendre(";");
    },
    listeInit: function (t) { var l = this.ici().l, el = []; this.attendre("{"); while (!this.est("}")) { el.push(this.est("{") ? this.listeInit("") : this.expr()); if (!this.pris(",")) break; } this.attendre("}"); return { k: "liste", el: el, t: t, l: l }; },
    bloc: function () { var l = this.ici().l, c = []; this.attendre("{"); while (!this.est("}")) { if (this.ici().k === "fin") this.attendre("}"); c.push(this.instr()); } this.p++; return { k: "bloc", c: c, l: l }; },
    declaration: function () { // Type nom [= …]
      var p0 = this.p, l = this.ici().l, t = this.type();
      if (t !== null && this.ici().k === "id" && ["=", ";", ",", "in", ")"].indexOf(this.suite(1).v) >= 0) {
        var ds = [];
        do { var d = { nom: this.nom(), init: null }; if (this.pris("=")) d.init = this.est("{") ? this.listeInit(t) : this.expr(); ds.push(d); } while (this.pris(","));
        return { k: "decl", t: t, ds: ds, l: l };
      }
      if (t !== null && t !== "void" && this.ici().k === "id" && this.j[this.p - 1].k !== "op") { // « float vitesse 5; »
        this.err("Après « " + t + " " + this.ici().v + " », il faut « = valeur; » ou « ; ».", "CS1002");
      }
      this.p = p0; return null;
    },
    instr: function () {
      var x = this.ici(), l = x.l, e, d;
      if (this.est("{")) return this.bloc();
      if (this.pris(";")) return { k: "bloc", c: [], l: l };
      if (x.k === "mot") {
        if (this.pris("if")) { this.attendre("("); e = this.expr(); this.attendre(")"); if (this.est(";")) this.err("Point-virgule en trop après if (…) : il coupe la condition de son bloc.", "CS0642"); var a = this.instr(), s = this.pris("else") ? this.instr() : null; return { k: "if", e: e, a: a, s: s, l: l }; }
        if (this.pris("while")) { this.attendre("("); e = this.expr(); this.attendre(")"); return { k: "while", e: e, c: this.instr(), l: l }; }
        if (this.pris("for")) {
          this.attendre("("); var i = null, pas = [];
          if (!this.est(";")) i = this.declaration() || { k: "expr", e: this.expr(), l: l };
          this.attendre(";"); e = this.est(";") ? null : this.expr(); this.attendre(";");
          while (!this.est(")")) { pas.push(this.expr()); if (!this.pris(",")) break; }
          this.attendre(")"); return { k: "for", i: i, e: e, pas: pas, c: this.instr(), l: l };
        }
        if (this.pris("foreach")) { this.attendre("("); var t = this.type(), nm = this.nom("Le nom de la variable"); this.attendre("in"); e = this.expr(); this.attendre(")"); return { k: "foreach", t: t, nom: nm, e: e, c: this.instr(), l: l }; }
        if (this.pris("return")) { e = this.est(";") ? null : this.expr(); this.attendre(";"); return { k: "ret", e: e, l: l }; }
        if (this.pris("yield")) { if (this.pris("break")) { this.attendre(";"); return { k: "ret", e: null, l: l, y: 1 }; } this.attendre("return"); e = this.expr(); this.attendre(";"); return { k: "yield", e: e, l: l }; }
        if (this.pris("break")) { this.attendre(";"); return { k: "break", l: l }; }
        if (this.pris("continue")) { this.attendre(";"); return { k: "continue", l: l }; }
        if (["switch", "do", "try", "throw"].indexOf(x.v) >= 0) this.err("« " + x.v + " » n'est pas pris en charge par le simulateur (il l'est dans le vrai logiciel).", "");
        if (x.v === "else") this.err("« else » sans « if » : vérifie les accolades et les points-virgules juste avant.", "CS1525");
        if (x.v === "public" || x.v === "private") this.err("« " + x.v + " » dans une fonction : il manque sans doute une accolade « } » plus haut.", "CS1513");
      }
      d = this.declaration(); if (d) { this.attendre(";"); return d; }
      if (x.k === "mot" && x.v === "void") this.err("Une fonction ne se place pas dans une autre : il manque sans doute une accolade « } » plus haut.", "CS1513");
      e = this.expr();
      if (["asg", "call", "post", "pre", "new"].indexOf(e.k) < 0) { if (!this.est(";")) this.attendre(";"); this.err("Cette ligne ne fait rien : il manque « = … » ou des parenthèses ( ) pour appeler la fonction.", "CS0201", l); }
      this.attendre(";");
      return { k: "expr", e: e, l: l };
    },
    expr: function () {
      var g = this.tern(), x = this.ici();
      if (x.k === "op" && ["=", "+=", "-=", "*=", "/=", "%="].indexOf(x.v) >= 0) {
        this.p++; if (["id", "mem", "idx"].indexOf(g.k) < 0) this.err("On ne peut rien ranger à gauche de « " + x.v + " ».", "CS0131", x.l);
        return { k: "asg", op: x.v, g: g, d: this.expr(), l: x.l };
      }
      return g;
    },
    tern: function () { var c = this.bin(0); if (this.est("?")) { var l = this.ici().l; this.p++; var a = this.expr(); this.attendre(":"); return { k: "cond", c: c, a: a, b: this.expr(), l: l }; } return c; },
    bin: function (n) {
      var NIV = [["||"], ["&&"], ["==", "!="], ["<", ">", "<=", ">="], ["+", "-"], ["*", "/", "%"]];
      if (n === NIV.length) return this.unaire();
      var g = this.bin(n + 1);
      while (this.ici().k === "op" && NIV[n].indexOf(this.ici().v) >= 0) { var o = this.ici(); this.p++; g = { k: "bin", op: o.v, a: g, b: this.bin(n + 1), l: o.l }; }
      if (this.ici().k === "op" && (this.ici().v === "&" || this.ici().v === "|")) this.err("Écris " + this.ici().v + this.ici().v + " (deux signes) pour « " + (this.ici().v === "&" ? "et" : "ou") + " ».", "");
      return g;
    },
    unaire: function () {
      var x = this.ici();
      if (x.k === "op" && (x.v === "!" || x.v === "-" || x.v === "+")) { this.p++; return { k: "un", op: x.v, e: this.unaire(), l: x.l }; }
      if (x.k === "op" && (x.v === "++" || x.v === "--")) { this.p++; return { k: "pre", op: x.v, e: this.unaire(), l: x.l }; }
      if (this.est("(") && this.suite(1).k === "mot" && PRIMITIFS[this.suite(1).v] && this.suite(2).v === ")") { var t = this.suite(1).v; this.p += 3; return { k: "cast", t: t, e: this.unaire(), l: x.l }; }
      return this.post(this.atome());
    },
    atome: function () {
      var x = this.ici(), l = x.l, self = this;
      this.p++;
      if (x.k === "num") return { k: "num", v: x.v, t: x.t, l: l };
      if (x.k === "str") return { k: "str", v: x.v, l: l };
      if (x.k === "interp") return { k: "interp", l: l, p: x.v.map(function (y) { if (typeof y === "string") return y; var s = new Analyse(y.src, self.script); s.j.forEach(function (z) { z.l = l; }); var e = s.expr(); if (s.ici().k !== "fin") s.err("Expression incorrecte entre { } dans le texte.", "", l); return { e: e, fmt: y.fmt }; }) };
      if (x.k === "id") return { k: "id", v: x.v, l: l };
      if (x.k === "op" && x.v === "(") { var e = this.expr(); this.attendre(")"); return { k: "par", e: e, l: l }; }
      if (x.k === "mot") {
        if (x.v === "true" || x.v === "false") return { k: "bool", v: x.v === "true", l: l };
        if (x.v === "null") return { k: "null", l: l };
        if (x.v === "this") return { k: "this", l: l };
        if (x.v === "string" || x.v === "int" || x.v === "float") return { k: "id", v: x.v, l: l };
        if (x.v === "nameof") { this.attendre("("); var ne = this.expr(); this.attendre(")"); return { k: "str", v: ne.k === "mem" ? ne.n : ne.v, l: l, nomde: ne }; }
        if (x.v === "new") {
          var t0 = this.ici();
          if (this.est("[")) { this.p++; this.attendre("]"); return Object.assign(this.listeInit("?[]"), { k: "liste" }); }
          if (t0.k !== "id" && !PRIMITIFS[t0.v] && !this.est("(")) this.err("Un type est attendu après new.", "CS1526");
          var t = this.est("(") ? "" : t0.v; if (t) this.p++;
          if (this.est("<")) { this.p--; t = this.type(); }
          if (this.est("[")) {
            this.p++; if (this.pris("]")) return this.listeInit(t + "[]");
            var dims = [this.expr()]; while (this.pris(",")) dims.push(this.expr());
            this.attendre("]"); if (dims.length > 1) this.err("Les tableaux à deux dimensions ne sont pas pris en charge par ce simulateur : vois la planète C#.", "");
            return { k: "nvtab", t: t, n: dims[0], l: l };
          }
          var args = []; if (this.pris("(")) args = this.args(); else if (!this.est("{")) this.err("Il manque les parenthèses ( ) après new " + t + ".", "CS1526");
          var init = this.est("{") ? this.listeInit(t) : null;
          return { k: "new", t: t, args: args, init: init, l: l };
        }
      }
      this.p--;
      this.err(x.k === "fin" ? "Le code s'arrête trop tôt." : "« " + (typeof x.v === "string" ? x.v : "…") + " » n'a pas sa place ici.", "CS1525");
    },
    args: function () {
      var a = [];
      while (!this.est(")")) {
        if (this.pris("out")) { var l = this.ici().l, t = this.type(); if (this.ici().k === "id") a.push({ k: "out", t: t, nom: this.nom(), l: l }); else a.push({ k: "out", nom: t, l: l }); }
        else { if (this.ici().k === "id" && this.suite(1).v === ":" ) this.p += 2; a.push(this.expr()); }
        if (!this.pris(",")) break;
      }
      this.attendre(")"); return a;
    },
    post: function (e) {
      for (;;) {
        var l = this.ici().l;
        if (this.est(".") || this.est("?.")) {
          var sur = this.est("?."); this.p++; if (this.ici().k !== "id") this.err("Il manque un nom après le point.", "CS1001", l);
          e = { k: "mem", o: e, n: this.nom(), l: l, sur: sur };
          if (this.est("<")) { var p0 = this.p; this.p++; var t = this.type(); if (t !== null && this.est(">") && this.suite(1).v === "(") { this.p++; e.gen = t; } else this.p = p0; }
        } else if (this.est("<") && e.k === "id") { // GetComponent<Type>()
          var p1 = this.p; this.p++; var g = this.type(); if (g !== null && this.est(">") && this.suite(1).v === "(") { this.p++; e.gen = g; } else { this.p = p1; return e; }
        } else if (this.est("(")) { this.p++; e = { k: "call", f: e, args: this.args(), l: l }; }
        else if (this.est("[")) { this.p++; var i = this.expr(); this.attendre("]"); e = { k: "idx", o: e, i: i, l: l }; }
        else if (this.est("++") || this.est("--")) { e = { k: "post", op: this.ici().v, e: e, l: l }; this.p++; }
        else return e;
      }
    },
  };

  // =========================================================================================== types connus
  // props : « nom:type » ; « ! » après le type = lecture seule. m : fonctions « nom:type:min-max » (nombre d'arguments).
  var TYPES = Object.create(null);
  function type(nom, parent, props, m, statProps, statM) {
    var lire = function (s) { var o = {}; (s || "").split(" ").forEach(function (x) { if (!x) return; var p = x.split(":"), r = /!$/.test(p[1]); o[p[0]] = { t: p[1].replace("!", ""), ro: r, a: p[2] ? p[2].split("-").map(Number) : null }; }); return o; };
    TYPES[nom] = { nom: nom, parent: parent, p: lire(props), m: lire(m), sp: lire(statProps), sm: lire(statM) };
  }
  type("object", null, "", "ToString:string:0-1 Equals:bool:1-1");
  type("string", "object", "Length:int!", "ToUpper:string:0-0 ToLower:string:0-0 Contains:bool:1-1 StartsWith:bool:1-1 EndsWith:bool:1-1 Trim:string:0-0 Replace:string:2-2", "Empty:string", "IsNullOrEmpty:bool:1-1");
  type("int", "object", "", "", "MaxValue:int! MinValue:int!", "Parse:int:1-1");
  type("float", "object", "", "", "MaxValue:float!", "Parse:float:1-1"); type("double", "object"); type("bool", "object");
  type("Vector2", "object", "x:float y:float magnitude:float! sqrMagnitude:float! normalized:Vector2!", "Normalize:void:0-0 Set:void:2-2", "zero:Vector2! one:Vector2! up:Vector2! down:Vector2! left:Vector2! right:Vector2!", "Distance:float:2-2 Lerp:Vector2:3-3 MoveTowards:Vector2:3-3 Dot:float:2-2 ClampMagnitude:Vector2:2-2 Angle:float:2-2");
  type("Vector3", "object", "x:float y:float z:float magnitude:float! sqrMagnitude:float! normalized:Vector3!", "Normalize:void:0-0 Set:void:3-3", "zero:Vector3! one:Vector3! up:Vector3! down:Vector3! left:Vector3! right:Vector3! forward:Vector3! back:Vector3!", "Distance:float:2-2 Lerp:Vector3:3-3 MoveTowards:Vector3:3-3 Dot:float:2-2 ClampMagnitude:Vector3:2-2 Angle:float:2-2");
  type("Quaternion", "object", "eulerAngles:Vector3!", "", "identity:Quaternion!", "Euler:Quaternion:1-3");
  type("Color", "object", "r:float g:float b:float a:float", "", "red:Color! green:Color! blue:Color! yellow:Color! white:Color! black:Color! gray:Color! grey:Color! cyan:Color! magenta:Color! clear:Color!");
  type("Object", "object", "name:string", "", "", "Destroy:void:1-2 Instantiate:?:1-4 FindFirstObjectByType:?:0-0 FindAnyObjectByType:?:0-0 DontDestroyOnLoad:void:1-1");
  type("GameObject", "Object", "transform:Transform! tag:string activeSelf:bool! activeInHierarchy:bool! gameObject:GameObject! layer:int", "SetActive:void:1-1 CompareTag:bool:1-1 GetComponent:?:0-0 TryGetComponent:bool:1-1 AddComponent:?:0-0 GetComponentInChildren:?:0-0 GetComponentInParent:?:0-0", "", "Find:GameObject:1-1 FindWithTag:GameObject:1-1 FindGameObjectWithTag:GameObject:1-1 FindGameObjectsWithTag:GameObject[]:1-1");
  type("Component", "Object", "transform:Transform! gameObject:GameObject! tag:string", "CompareTag:bool:1-1 GetComponent:?:0-0 TryGetComponent:bool:1-1 GetComponentInChildren:?:0-0 GetComponentInParent:?:0-0");
  type("Transform", "Component", "position:Vector3 localPosition:Vector3 eulerAngles:Vector3 localEulerAngles:Vector3 localScale:Vector3 rotation:Quaternion localRotation:Quaternion forward:Vector3! right:Vector3! up:Vector3! parent:Transform childCount:int!", "Translate:void:1-4 Rotate:void:1-4 SetParent:void:1-2 GetChild:Transform:1-1 LookAt:void:1-1 TransformDirection:Vector3:1-1");
  type("Behaviour", "Component", "enabled:bool");
  type("MonoBehaviour", "Behaviour", "", "StartCoroutine:Coroutine:1-1 StopAllCoroutines:void:0-0 StopCoroutine:void:1-1 Invoke:void:2-2 InvokeRepeating:void:3-3 CancelInvoke:void:0-1 print:void:1-1");
  type("Rigidbody", "Component", "linearVelocity:Vector3 velocity:Vector3 useGravity:bool isKinematic:bool mass:float position:Vector3 linearDamping:float freezeRotation:bool", "AddForce:void:1-2 MovePosition:void:1-1");
  type("Rigidbody2D", "Component", "linearVelocity:Vector2 velocity:Vector2 linearVelocityX:float linearVelocityY:float gravityScale:float mass:float position:Vector2 linearDamping:float freezeRotation:bool", "AddForce:void:1-2 MovePosition:void:1-1");
  type("Collider", "Component", "isTrigger:bool enabled:bool"); type("BoxCollider", "Collider", "size:Vector3 center:Vector3"); type("SphereCollider", "Collider"); type("CapsuleCollider", "Collider");
  type("Collider2D", "Behaviour", "isTrigger:bool"); type("BoxCollider2D", "Collider2D", "size:Vector2 offset:Vector2"); type("CircleCollider2D", "Collider2D"); type("CapsuleCollider2D", "Collider2D");
  type("CharacterController", "Collider", "isGrounded:bool! height:float velocity:Vector3!", "Move:void:1-1 SimpleMove:bool:1-1");
  type("Collision", "object", "gameObject:GameObject! transform:Transform! collider:Collider!"); type("Collision2D", "object", "gameObject:GameObject! transform:Transform! collider:Collider2D!");
  type("Renderer", "Component", "enabled:bool material:Material"); type("SpriteRenderer", "Renderer", "color:Color flipX:bool flipY:bool sortingOrder:int"); type("MeshRenderer", "Renderer"); type("Material", "Object", "color:Color");
  type("AudioClip", "Object"); type("AudioSource", "Behaviour", "volume:float loop:bool isPlaying:bool! clip:AudioClip", "Play:void:0-0 Stop:void:0-0 PlayOneShot:void:1-2");
  type("Animator", "Behaviour", "", "SetBool:void:2-2 SetFloat:void:2-4 SetInteger:void:2-2 SetTrigger:void:1-1");
  type("TMP_Text", "Behaviour", "text:string color:Color fontSize:float"); type("TextMeshProUGUI", "TMP_Text"); type("Text", "TMP_Text");
  type("Camera", "Behaviour", "orthographicSize:float", "", "main:Camera!"); type("Light", "Behaviour", "intensity:float color:Color");
  type("Sprite", "Object"); type("Coroutine", "object"); type("IEnumerator", "object"); type("WaitForSeconds", "object");
  type("Debug", null, "", "", "", "Log:void:1-2 LogWarning:void:1-2 LogError:void:1-2");
  type("Time", null, "", "", "deltaTime:float! fixedDeltaTime:float! time:float! timeScale:float unscaledDeltaTime:float! frameCount:int!");
  type("Mathf", null, "", "", "PI:float! Infinity:float! Deg2Rad:float! Rad2Deg:float!", "Abs:=:1-1 Min:=:2-2 Max:=:2-2 Clamp:=:3-3 Clamp01:float:1-1 Sin:float:1-1 Cos:float:1-1 Sqrt:float:1-1 Pow:float:2-2 Round:float:1-1 RoundToInt:int:1-1 Floor:float:1-1 FloorToInt:int:1-1 Ceil:float:1-1 CeilToInt:int:1-1 Lerp:float:3-3 MoveTowards:float:3-3 Sign:float:1-1 PingPong:float:2-2 Atan2:float:2-2");
  type("Random", null, "", "", "value:float!", "Range:=:2-2");
  type("Application", null, "", "", "", "Quit:void:0-0");
  type("SceneManager", null, "", "", "", "LoadScene:void:1-1 GetActiveScene:Scene:0-0"); type("Scene", "object", "name:string! buildIndex:int!");
  type("InputSystem", null, "", "", "actions:InputActionAsset!"); type("InputActionAsset", "object", "", "FindAction:InputAction:1-2");
  type("InputAction", "object", "", "ReadValue:?:0-0 IsPressed:bool:0-0 WasPressedThisFrame:bool:0-0 WasReleasedThisFrame:bool:0-0 WasPerformedThisFrame:bool:0-0 Enable:void:0-0");
  type("Keyboard", "object", "eKey:KeyControl! spaceKey:KeyControl! escapeKey:KeyControl! leftShiftKey:KeyControl! wKey:KeyControl! aKey:KeyControl! sKey:KeyControl! dKey:KeyControl! upArrowKey:KeyControl! downArrowKey:KeyControl! leftArrowKey:KeyControl! rightArrowKey:KeyControl!", "", "current:Keyboard!");
  type("KeyControl", "object", "isPressed:bool! wasPressedThisFrame:bool! wasReleasedThisFrame:bool!");
  type("Input", null, "", "", "", "GetAxis:float:1-1 GetAxisRaw:float:1-1 GetKey:bool:1-1 GetKeyDown:bool:1-1 GetButton:bool:1-1 GetButtonDown:bool:1-1");
  var ENUMS = { ForceMode: ["Force", "Impulse", "VelocityChange", "Acceleration"], ForceMode2D: ["Force", "Impulse"], KeyCode: ["E", "Space", "W", "A", "S", "D", "Escape", "LeftShift", "UpArrow", "DownArrow", "LeftArrow", "RightArrow"], Space: ["World", "Self"], CursorLockMode: ["Locked", "None", "Confined"] };
  Object.keys(ENUMS).forEach(function (e) { type(e, "object", "", "", ENUMS[e].map(function (x) { return x + ":" + e + "!"; }).join(" ")); });
  type("Cursor", null, "", "", "lockState:CursorLockMode visible:bool");
  // Fonctions appelées par le moteur
  var MESSAGES = { __proto__: null, Awake: "", Start: "", Update: "", FixedUpdate: "", LateUpdate: "", OnEnable: "", OnDisable: "", OnDestroy: "", OnTriggerEnter: "Collider", OnTriggerStay: "Collider", OnTriggerExit: "Collider", OnTriggerEnter2D: "Collider2D", OnTriggerStay2D: "Collider2D", OnTriggerExit2D: "Collider2D", OnCollisionEnter: "Collision", OnCollisionStay: "Collision", OnCollisionExit: "Collision", OnCollisionEnter2D: "Collision2D", OnCollisionStay2D: "Collision2D", OnCollisionExit2D: "Collision2D" };

  // =========================================================================================== vérification des types
  function chercher(t, quoi, n) { for (var x = TYPES[t]; x; x = TYPES[x.parent]) if (Object.prototype.hasOwnProperty.call(x[quoi], n)) return x[quoi][n]; return null; }
  function descend(classes, t, de) { if (classes && classes[t]) { if (t === de) return true; t = classes[t].base; } for (var x = TYPES[t]; x; x = TYPES[x.parent]) if (x.nom === de) return true; return false; }
  function proche(nom, liste) { var bas = nom.toLowerCase(); for (var i = 0; i < liste.length; i++) if (liste[i].toLowerCase() === bas) return liste[i]; for (i = 0; i < liste.length; i++) if (distance(liste[i].toLowerCase(), bas) <= (nom.length > 5 ? 2 : 1)) return liste[i]; return null; }
  function distance(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; var d = []; for (var i = 0; i <= a.length; i++) { d[i] = [i]; for (var j = 1; j <= b.length; j++) d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j; } return d[a.length][b.length]; }
  function noms(t, qs) { var o = []; for (var x = TYPES[t]; x; x = TYPES[x.parent]) qs.forEach(function (q) { o = o.concat(Object.keys(x[q])); }); return o; }

  function Verif(classes, avert) { this.classes = classes; this.avert = avert; }
  Verif.prototype = {
    err: function (m, code, l) { throw new Erreur(m, l, this.c.nom, code); },
    typeExiste: function (t, l) {
      t = String(t); if (t === "var" || t === "void" || t === "?") return;
      if (/\[\]$/.test(t)) return this.typeExiste(t.slice(0, -2), l);
      var g = /^(\w+)<(.+)>$/.exec(t);
      if (g) { if (g[1] !== "List") this.err("« " + g[1] + "<…> » n'est pas pris en charge par le simulateur (utilise List<…> ou un tableau).", "CS0246", l); return this.typeExiste(g[2], l); }
      if (TYPES[t] || this.classes[t]) return;
      var p = proche(t, Object.keys(TYPES).concat(Object.keys(this.classes)));
      this.err("Le type « " + t + " » n'existe pas" + (p ? ". Voulais-tu écrire « " + p + " » ? (majuscules et minuscules comptent)" : " (ou le simulateur ne le connaît pas)."), "CS0246", l);
    },
    va: function (de, vers, l, expr) { // conversion automatique permise ?
      if (de === vers || de === "?" || vers === "?" || vers === "object" || vers === "var" || de === undefined) return;
      if (de === "null") { if (["int", "float", "double", "bool", "Vector2", "Vector3", "Color", "Quaternion"].indexOf(vers) >= 0) this.err("null ne peut pas aller dans une variable « " + vers + " ».", "CS0037", l); return; }
      if (vers === "float" && de === "int" || vers === "double" && (de === "int" || de === "float")) return;
      if ((vers === "Vector2" && de === "Vector3") || (vers === "Vector3" && de === "Vector2")) return;
      if (de === "?[]" && /\[\]$/.test(vers)) return;
      if (vers === "float" && de === "double") this.err("Un nombre à virgule pour un float s'écrit avec un f à la fin : 2.5f.", "CS0664", l);
      if (vers === "int" && (de === "float" || de === "double")) this.err("Un nombre à virgule (float) n'entre pas dans un entier (int). Change le type en float, ou convertis : (int)valeur.", "CS0266", l);
      if (descend(this.classes, de, vers)) return;
      this.err("Impossible de convertir « " + de + " » en « " + vers + " »." + (vers === "bool" && expr && expr.k === "asg" ? " Pour comparer, écris == et pas =." : vers === "string" ? " Ajoute .ToString() ou utilise un texte $\"…\"." : de === "string" ? " Les guillemets donnent un texte." : de === "GameObject" && TYPES[vers] ? " Utilise GetComponent<" + vers + ">()." : ""), "CS0029", l);
    },
    script: function (c) {
      var self = this; this.c = c;
      if (c.base && c.base !== "MonoBehaviour" && !this.classes[c.base]) this.err("« " + c.base + " » : un script d'objet hérite de MonoBehaviour.", "CS0246", c.l);
      var vus = Object.create(null);
      c.champs.forEach(function (ch) {
        if (vus[ch.nom]) self.err("La variable « " + ch.nom + " » est déclarée deux fois.", "CS0102", ch.l); vus[ch.nom] = 1;
        if (ch.t === "var") self.err("« var » n'est permis que dans une fonction : écris le vrai type.", "CS0825", ch.l);
        if (ch.t === "void") self.err("Une variable ne peut pas être de type void.", "CS0670", ch.l);
        self.typeExiste(ch.t, ch.l); self.portees = [{}]; self.m = { ret: ch.t, stat: false, nom: "" };
        if (ch.init) self.va(self.t(ch.init, ch.t), ch.t, ch.l, ch.init);
        if (ch.calc) self.va(self.t(ch.calc, ch.t), ch.t, ch.l, ch.calc);
      });
      Object.keys(c.methodes).forEach(function (n) {
        var m = c.methodes[n], par = m.params;
        if (m.ret !== "void") self.typeExiste(m.ret, m.l);
        var bon = proche(n, Object.keys(MESSAGES));
        if (bon && bon !== n && bon.toLowerCase() === n.toLowerCase()) self.avert.push(new Erreur("« " + n + " » ne sera jamais appelée : le moteur cherche « " + bon + " » (majuscules comprises).", m.l, c.nom));
        else if (MESSAGES[n] !== undefined && par.length && MESSAGES[n] !== par[0].t) { if (MESSAGES[n]) self.avert.push(new Erreur("« " + n + " » reçoit un paramètre de type « " + MESSAGES[n] + " », pas « " + par[0].t + " ».", m.l, c.nom)); }
        self.m = m; self.portees = [{}]; self.boucle = 0;
        par.forEach(function (p) { self.typeExiste(p.t, m.l); self.portees[0][p.nom] = p.t; if (p.def) self.t(p.def, p.t); });
        self.aRendu = false;
        self.i(m.corps);
        if (m.ret !== "void" && m.ret !== "IEnumerator" && !self.aRendu) self.err("La fonction « " + n + " » doit renvoyer une valeur « " + m.ret + " » : il manque return.", "CS0161", m.l);
      });
    },
    declarer: function (nom, t, l) { for (var i = 0; i < this.portees.length; i++) if (Object.prototype.hasOwnProperty.call(this.portees[i], nom)) this.err("La variable « " + nom + " » existe déjà dans cette fonction.", "CS0128", l); this.portees[this.portees.length - 1][nom] = t; },
    cond: function (e, l) { var t = this.t(e); this.va(t, "bool", l, e); },
    i: function (s) {
      var self = this;
      switch (s.k) {
        case "bloc": this.portees.push({}); s.c.forEach(function (x) { self.i(x); }); this.portees.pop(); return;
        case "decl": s.ds.forEach(function (d) {
          self.typeExiste(s.t, s.l); if (s.t === "void") self.err("Une variable ne peut pas être de type void.", "CS0670", s.l);
          if (s.t === "var" && !d.init) self.err("Avec var, donne tout de suite une valeur.", "CS0818", s.l);
          var t = s.t; if (d.init) { var ti = self.t(d.init, s.t === "var" ? null : s.t); if (t === "var") t = ti; else self.va(ti, t, s.l, d.init); if (ti === "void") self.err("Cette fonction ne renvoie rien (void) : impossible de ranger son résultat.", "CS0815", s.l); }
          d.type = t; self.declarer(d.nom, t, s.l); }); return;
        case "expr": this.t(s.e); return;
        case "if": this.cond(s.e, s.l); this.corps(s.a); if (s.s) this.corps(s.s); return;
        case "while": this.cond(s.e, s.l); this.boucle++; this.corps(s.c); this.boucle--; return;
        case "for": this.portees.push({}); if (s.i) this.i(s.i); if (s.e) this.cond(s.e, s.l); s.pas.forEach(function (x) { self.t(x); }); this.boucle++; this.corps(s.c); this.boucle--; this.portees.pop(); return;
        case "foreach": { var te = this.t(s.e), el = element(te); if (!el && te !== "?") this.err("foreach parcourt un tableau ou une liste, pas « " + te + " ».", "CS1579", s.l); if (s.t !== "var") { this.typeExiste(s.t, s.l); if (el) this.va(el, s.t, s.l); } this.portees.push({}); this.declarer(s.nom, s.t === "var" ? el || "?" : s.t, s.l); this.boucle++; this.corps(s.c); this.boucle--; this.portees.pop(); return; }
        case "ret": if (s.y) return; this.aRendu = true;
          if (this.m.ret === "IEnumerator") this.err("Dans une coroutine, on écrit yield return.", "CS1622", s.l);
          if (this.m.ret === "void") { if (s.e) this.err("« " + this.m.nom + " » est void : return ne peut rien renvoyer.", "CS0127", s.l); return; }
          if (!s.e) this.err("return doit être suivi d'une valeur « " + this.m.ret + " ».", "CS0126", s.l);
          this.va(this.t(s.e, this.m.ret), this.m.ret, s.l, s.e); return;
        case "yield": if (this.m.ret !== "IEnumerator") this.err("yield return demande une fonction de type IEnumerator.", "CS1624", s.l); this.t(s.e); this.m.co = true; return;
        case "break": case "continue": if (!this.boucle) this.err("« " + s.k + " » ne s'emploie que dans une boucle.", "CS0139", s.l); return;
      }
    },
    corps: function (s) { this.portees.push({}); this.i(s); this.portees.pop(); },
    local: function (n) { for (var i = this.portees.length - 1; i >= 0; i--) if (Object.prototype.hasOwnProperty.call(this.portees[i], n)) return this.portees[i][n]; return undefined; },
    champ: function (cl, n) { var c = this.classes[cl]; return c ? c.champs.filter(function (x) { return x.nom === n; })[0] : null; },
    // Type d'une expression ; annote l'arbre (où chercher chaque nom, division entière…)
    t: function (e, voulu) { var r = this.t0(e, voulu); e.ty = r; return r; },
    t0: function (e, voulu) {
      var self = this, a, b, m, t;
      switch (e.k) {
        case "num": return e.t; case "bool": return "bool"; case "null": return "null"; case "this": return this.c.nom; case "par": return this.t(e.e, voulu);
        case "str": if (e.nomde) this.nomExiste(e.nomde); return "string";
        case "interp": e.p.forEach(function (x) { if (typeof x !== "string") self.t(x.e); }); return "string";
        case "id": return this.ident(e);
        case "mem": return this.membre(e, false);
        case "idx": { var to = this.t(e.o), el = element(to); this.va(this.t(e.i), "int", e.l); if (to === "string") return "string"; if (!el && to !== "?") this.err("« " + to + " » n'est ni un tableau ni une liste : les crochets [ ] ne marchent pas.", "CS0021", e.l); return el || "?"; }
        case "un": a = this.t(e.e); if (e.op === "!") { this.va(a, "bool", e.l); return "bool"; } if (["int", "float", "double", "Vector2", "Vector3", "?"].indexOf(a) < 0) this.err("« " + e.op + " » ne s'applique pas à « " + a + " ».", "CS0023", e.l); return a;
        case "pre": case "post": a = this.t(e.e); if (["int", "float", "double", "?"].indexOf(a) < 0) this.err("« " + e.op + " » ne s'applique pas à « " + a + " ».", "CS0023", e.l); this.gauche(e.e, e.l); return a;
        case "cast": a = this.t(e.e); if (e.t === "string" || a === "string") this.err("Conversion impossible : utilise .ToString() ou " + e.t + ".Parse(…).", "CS0030", e.l); return e.t;
        case "cond": this.cond(e.c, e.l); a = this.t(e.a, voulu); b = this.t(e.b, voulu); return a === "null" ? b : a === "int" && (b === "float" || b === "double") ? b : a;
        case "bin": return this.binaire(e);
        case "asg": {
          a = this.t(e.g); this.gauche(e.g, e.l);
          if (e.op === "=") { b = this.t(e.d, a); if (b === "void") this.err("Cette fonction ne renvoie rien (void) : impossible de ranger son résultat.", "CS0029", e.l); this.va(b, a, e.l, e.d); return a; }
          b = this.t(e.d); var op = { k: "bin", op: e.op[0], l: e.l, a: e.g, b: e.d }; t = this.operation(op, a, b); e.entier = op.entier; if (!(a === "float" && t === "double" && b === "double")) this.va(t, a, e.l); else this.err("Un nombre à virgule pour un float s'écrit avec un f à la fin : 2.5f.", "CS0664", e.l); return a;
        }
        case "call": return this.appel(e);
        case "nvtab": this.typeExiste(e.t, e.l); this.va(this.t(e.n), "int", e.l); return e.t + "[]";
        case "liste": { var tl = e.t === "?[]" || !e.t ? voulu || "?[]" : e.t, elt = element(tl); e.el.forEach(function (x) { var tx = self.t(x, elt); if (elt) self.va(tx, elt, e.l, x); }); return tl; }
        case "new": {
          var tn = e.t || voulu; if (!tn) this.err("Un type est attendu après new.", "CS8754", e.l); e.t = tn; this.typeExiste(tn, e.l);
          var ta = e.args.map(function (x) { return self.t(x); });
          var LIM = { __proto__: null, Vector2: [0, 2], Vector3: [2, 3], Color: [3, 4], WaitForSeconds: [1, 1] };
          if (LIM[tn]) { if (ta.length < LIM[tn][0] && ta.length || ta.length > LIM[tn][1]) this.err(tn + " attend " + LIM[tn][1] + " valeur(s) entre parenthèses.", "CS1729", e.l); ta.forEach(function (x, k) { self.va(x, "float", e.l, e.args[k]); }); }
          else if (/^List</.test(tn)) { if (e.init) { e.init.t = tn; this.t(e.init, tn); } }
          else if (this.classes[tn] || descend(this.classes, tn, "Component")) this.err("On ne crée pas un composant avec new : ajoute-le à un objet (Add Component) ou utilise Instantiate.", "", e.l);
          else if (!LIM[tn]) this.err("« new " + tn + "(…) » n'est pas pris en charge par le simulateur.", "", e.l);
          return tn;
        }
        case "out": { if (e.t) { this.typeExiste(e.t, e.l); } return e.t || this.local(e.nom) || "?"; }
      }
      return "?";
    },
    nomExiste: function (e) { if (e.k === "id" && this.c.methodes[e.v]) return; this.t(e); },
    gauche: function (g, l) { // la case de gauche accepte-t-elle une valeur ?
      if (g.k === "par") return this.gauche(g.e, l);
      if (g.ro) this.err("« " + (g.n || g.v) + " » se lit mais ne se modifie pas.", "CS0200", l);
      if (g.k === "mem" && ["x", "y", "z", "r", "g", "b", "a"].indexOf(g.n) >= 0 && ["Vector2", "Vector3", "Color"].indexOf(g.o.ty) >= 0 && (g.o.k === "mem" && g.o.prop || g.o.k === "id" && g.o.prop || g.o.k === "call"))
        this.err("On ne peut pas modifier « " + (g.o.n || g.o.v || "") + "." + g.n + " » tout seul. Change le vecteur entier : " + (g.o.n || "position") + " = new " + g.o.ty + "(…).", "CS1612", l);
    },
    ident: function (e) {
      var n = e.v, t = this.local(n); if (t !== undefined) { e.ou = "local"; return t; }
      var ch = this.champ(this.c.nom, n);
      if (ch) { e.ou = ch.stat ? "statique" : ch.calc ? "calcul" : "champ"; if (ch.calc) { e.ro = true; e.prop = true; } e.cl = this.c.nom; if (this.m.stat && !ch.stat) this.err("Une fonction static ne voit pas la variable « " + n + " » de l'objet.", "CS0120", e.l); return ch.t; }
      var p = chercher("MonoBehaviour", "p", n); if (p) { e.ou = "herite"; e.ro = p.ro; e.prop = true; return p.t; }
      if (TYPES[n] || this.classes[n]) { e.ou = "type"; return "type:" + n; }
      if (this.c.methodes[n] || chercher("MonoBehaviour", "m", n)) this.err("« " + n + " » est une fonction : ajoute des parenthèses ( ).", "CS0428", e.l);
      var cand = this.c.champs.map(function (x) { return x.nom; }).concat(Object.keys(TYPES), Object.keys(this.classes), noms("MonoBehaviour", ["p"])); this.portees.forEach(function (x) { cand = cand.concat(Object.keys(x)); });
      var pr = proche(n, cand);
      this.err("Le nom « " + n + " » n'existe pas ici." + (pr ? " Voulais-tu écrire « " + pr + " » ?" : " As-tu déclaré la variable ? Un texte se met entre guillemets."), "CS0103", e.l);
    },
    membre: function (e, appel) {
      var o = this.t(e.o), stat = /^type:/.test(o), t = stat ? o.slice(5) : o, r;
      if (o === "?" ) return "?";
      if (o === "void") this.err("Rien à lire après une fonction void.", "CS0023", e.l);
      if (this.classes[t]) {
        var c = this.classes[t], ch = this.champ(t, e.n), m = c.methodes[e.n];
        if (ch) { if (!ch.pub && t !== this.c.nom) this.err("« " + t + "." + e.n + " » est privé : mets public devant pour l'utiliser depuis un autre script.", "CS0122", e.l); if (stat !== !!ch.stat) this.err(stat ? "« " + e.n + " » appartient à un objet : il faut une référence vers cet objet, pas le nom de la classe." : "« " + e.n + " » est static : écris " + t + "." + e.n + ".", stat ? "CS0120" : "CS0176", e.l); e.ou = ch.stat ? "statique" : ch.calc ? "calculde" : "champde"; e.cl = t; if (ch.calc) { e.ro = true; e.prop = true; } return ch.t; }
        if (m) { if (!appel) this.err("« " + e.n + " » est une fonction : ajoute des parenthèses ( ).", "CS0428", e.l); if (!m.pub && t !== this.c.nom) this.err("La fonction « " + e.n + " » est privée : écris public devant pour l'appeler depuis un autre script.", "CS0122", e.l); if (stat && !m.stat) this.err("« " + e.n + " » appartient à un objet : il faut une référence vers cet objet, pas le nom de la classe.", "CS0120", e.l); e.ou = "methode"; e.cl = t; return m; }
        t = "MonoBehaviour";
      }
      var tab = element(t);
      if (tab) {
        if (/\[\]$/.test(t)) { if (e.n === "Length" && !appel) { e.ro = true; return "int"; } if (e.n === "Count") this.err("Un tableau a une longueur : .Length (Count est pour les listes).", "CS1061", e.l); }
        else { if (e.n === "Count" && !appel) { e.ro = true; return "int"; } if (e.n === "Length") this.err("Une liste se compte avec .Count (Length est pour les tableaux).", "CS1061", e.l); var LM = { __proto__: null, Add: ["void", 1, tab], Remove: ["bool", 1, tab], Contains: ["bool", 1, tab], RemoveAt: ["void", 1, "int"], Clear: ["void", 0] }[e.n]; if (LM && appel) { e.ou = "liste"; return { ret: LM[0], arg: LM[2], min: LM[1], max: LM[1] }; } }
        this.err("« " + e.n + " » n'existe pas pour « " + t + " ».", "CS1061", e.l);
      }
      if (e.n === "velocity" && /^Rigidbody/.test(t)) this.avertir("« velocity » est l'ancien nom : écris linearVelocity (version 6 du moteur).", e.l, "CS0618");
      r = chercher(t, stat ? (appel ? "sm" : "sp") : (appel ? "m" : "p"), e.n);
      if (r) { e.ro = r.ro; e.prop = !stat || t === "Time"; if (!appel) return r.t; e.ou = stat ? "hoteStatique" : "hote"; e.cl = t; return { ret: r.t, min: r.a[0], max: r.a[1], hote: true }; }
      if (chercher(t, stat ? (appel ? "sp" : "sm") : (appel ? "p" : "m"), e.n)) this.err(appel ? "« " + e.n + " » n'est pas une fonction : enlève les parenthèses." : "« " + e.n + " » est une fonction : ajoute des parenthèses ( ).", appel ? "CS1955" : "CS0428", e.l);
      if (stat && (chercher(t, "p", e.n) || chercher(t, "m", e.n))) this.err("« " + t + "." + e.n + " » : il faut un objet précis, pas le nom du type. Pour cet objet-ci : " + (t === "Transform" ? "transform" : t === "GameObject" ? "gameObject" : "GetComponent<" + t + ">()") + "." + e.n + ".", "CS0120", e.l);
      var pr = proche(e.n, noms(t, stat ? ["sp", "sm"] : ["p", "m"]));
      this.err("« " + t + " » ne contient pas « " + e.n + " »" + (pr ? ". Voulais-tu écrire « " + pr + " » ?" : " (ou le simulateur ne le connaît pas)."), stat ? "CS0117" : "CS1061", e.l);
    },
    avertir: function (m, l, code) { this.avert.push(new Erreur(m, l, this.c.nom, code)); },
    appel: function (e) {
      var self = this, f = e.f, m, n = f.k === "id" ? f.v : f.n, ta;
      if (f.k === "id") {
        if (this.c.methodes[n]) { m = this.c.methodes[n]; f.ou = "methode"; f.cl = this.c.nom; if (this.m.stat && !m.stat) this.err("Une fonction static ne peut pas appeler « " + n + " » de l'objet.", "CS0120", e.l); }
        else {
          var h = chercher("MonoBehaviour", "m", n) || chercher("Object", "sm", n);
          if (!h) { var pr = proche(n, Object.keys(this.c.methodes).concat(noms("MonoBehaviour", ["m"]), ["Destroy", "Instantiate"])); this.err("La fonction « " + n + " » n'existe pas" + (pr ? ". Voulais-tu écrire « " + pr + " » ?" : n === "Log" ? " : écris Debug.Log(…)." : " dans ce script."), "CS0103", e.l); }
          m = { ret: h.t, min: h.a[0], max: h.a[1], hote: true }; f.ou = chercher("MonoBehaviour", "m", n) ? "soi" : "objetStatique";
        }
      } else if (f.k === "mem") m = this.membre(f, true);
      else this.err("Ceci n'est pas une fonction.", "CS0149", e.l);
      if (m === "?") { e.args.forEach(function (x) { self.t(x); }); return "?"; }
      if (f.gen) this.typeExiste(f.gen, e.l);
      if (m.params) { // fonction de l'élève
        var min = m.params.filter(function (p) { return !p.def; }).length;
        if (e.args.length < min || e.args.length > m.params.length) this.err("« " + n + " » attend " + m.params.length + " argument(s), tu en donnes " + e.args.length + ".", "CS1501", e.l);
        e.args.forEach(function (x, k) { self.va(self.t(x, m.params[k].t), m.params[k].t, e.l, x); });
        return m.ret;
      }
      ta = e.args.map(function (x) { return self.t(x); });
      if (ta.length < m.min || ta.length > m.max) this.err("« " + n + " » attend " + (m.min === m.max ? m.min : "de " + m.min + " à " + m.max) + " argument(s), tu en donnes " + ta.length + ".", "CS1501", e.l);
      if (m.arg) this.va(ta[0], m.arg, e.l, e.args[0]);
      var out = e.args[0] && e.args[0].k === "out" ? e.args[0] : null;
      if (n === "TryGetComponent") { if (!out) this.err("TryGetComponent s'écrit : TryGetComponent(out Type nom).", "CS1620", e.l); e.outT = out.t || this.local(out.nom); if (out.t) this.declarer(out.nom, out.t, e.l); return "bool"; }
      if (/^(GetComponent|AddComponent|GetComponentIn|FindFirst|FindAny|ReadValue)/.test(n)) {
        if (!f.gen) this.err("Précise le type entre chevrons : " + n + "<" + (n === "ReadValue" ? "Vector2" : "Rigidbody2D") + ">().", "CS0411", e.l);
        if (n !== "ReadValue" && !descend(this.classes, f.gen, "Component")) this.err("« " + f.gen + " » n'est pas un composant.", "CS0311", e.l);
        return f.gen;
      }
      if (n === "Instantiate") { if (ta[0] === "null" ) this.err("Instantiate a besoin d'un modèle (prefab).", "", e.l); return ta[0]; }
      var ATT = { __proto__: null, Log: null, SetActive: ["bool"], CompareTag: ["string"], LoadScene: ta[0] === "int" ? ["int"] : ["string"], FindAction: ["string"], MovePosition: [f.cl === "Rigidbody2D" ? "Vector2" : "Vector3"], AddForce: [f.cl === "Rigidbody2D" ? "Vector2" : "Vector3", f.cl === "Rigidbody2D" ? "ForceMode2D" : "ForceMode"], Move: ["Vector3"], SetParent: ["Transform"], Distance: [f.cl, f.cl], MoveTowards: f.cl === "Mathf" ? ["float", "float", "float"] : [f.cl, f.cl, "float"], Lerp: f.cl === "Mathf" ? ["float", "float", "float"] : [f.cl, f.cl, "float"], Invoke: ["string", "float"], StartCoroutine: ["IEnumerator"], FindWithTag: ["string"], Find: ["string"], Destroy: ["Object", "float"], SetBool: ["string", "bool"], SetFloat: ["string", "float"], SetTrigger: ["string"], WaitForSeconds: ["float"] }[n];
      if (ATT) ta.forEach(function (x, k) { if (ATT[k]) self.va(x, ATT[k], e.l, e.args[k]); });
      if (n === "Destroy" && ta[0] === "Transform") this.err("On détruit l'objet entier : Destroy(gameObject).", "", e.l);
      if (n === "Translate" || n === "Rotate" || n === "Euler") { if (ta.length === 1 || ta.length === 2) { if (n !== "Rotate" || ta.length === 1) this.va(ta[0], "Vector3", e.l); } else ta.slice(0, 3).forEach(function (x, k) { self.va(x, "float", e.l, e.args[k]); }); }
      if (m.ret === "=") { // Mathf et Random.Range : entier si tout est entier
        ta.forEach(function (x, k) { if (x !== "int") self.va(x, "float", e.l, e.args[k]); });
        var ent = ta.every(function (x) { return x === "int"; }); e.entier = ent; return ent ? "int" : "float";
      }
      return m.ret;
    },
    binaire: function (e) {
      var a = this.t(e.a), b = this.t(e.b), num = { int: 1, float: 1, double: 1, "?": 1 };
      if (e.op === "&&" || e.op === "||") { this.va(a, "bool", e.l, e.a); this.va(b, "bool", e.l, e.b); return "bool"; }
      if (e.op === "==" || e.op === "!=") {
        if (!(num[a] && num[b]) && a !== b && a !== "null" && b !== "null" && a !== "?" && b !== "?" && !descend(this.classes, a, b) && !descend(this.classes, b, a) && !(/^Vector/.test(a) && /^Vector/.test(b))) this.err("Impossible de comparer « " + a + " » et « " + b + " ».", "CS0019", e.l);
        return "bool";
      }
      if (["<", ">", "<=", ">="].indexOf(e.op) >= 0) { if (!num[a] || !num[b]) this.err("« " + e.op + " » compare des nombres, pas « " + a + " » et « " + b + " ».", "CS0019", e.l); return "bool"; }
      return this.operation(e, a, b);
    },
    operation: function (e, a, b) {
      var num = { int: 1, float: 1, double: 1 };
      if (e.op === "+" && (a === "string" || b === "string")) { e.texte = true; return "string"; }
      if (a === "?" || b === "?") return a === "?" ? b : a;
      if (num[a] && num[b]) { e.entier = a === "int" && b === "int"; return a === "double" || b === "double" ? "double" : a === "float" || b === "float" ? "float" : "int"; }
      if (estTV(a) && estTV(b) && (e.op === "+" || e.op === "-")) { if (a !== b) this.err("Vector2 et Vector3 mélangés avec « " + e.op + " » : le C# ne sait pas lequel choisir. Convertis d'abord : (Vector3)v ou new Vector3(v.x, v.y, 0f).", "CS0034", e.l); return a; }
      if (e.op === "*" && estTV(a) && num[b] || (e.op === "/" && estTV(a) && num[b])) { if (b === "double") this.err("Un nombre à virgule s'écrit avec un f : 2.5f.", "CS0019", e.l); return a; }
      if (e.op === "*" && estTV(b) && num[a]) { if (a === "double") this.err("Un nombre à virgule s'écrit avec un f : 2.5f.", "CS0019", e.l); return b; }
      this.err("« " + e.op + " » ne s'applique pas à « " + a + " » et « " + b + " ».", "CS0019", e.l);
    },
  };
  function estTV(t) { return t === "Vector2" || t === "Vector3"; }
  function element(t) { t = String(t); if (/\[\]$/.test(t)) return t.slice(0, -2); var m = /^List<(.+)>$/.exec(t); return m ? m[1] : null; }

  /** Compile tous les scripts : { classes, erreurs: [Erreur], avertissements: [Erreur] } (une erreur par script au plus). */
  function compiler(scripts) {
    var classes = Object.create(null), erreurs = [], avert = [], ok = [];
    Object.keys(scripts || {}).forEach(function (nom) {
      try {
        var src = String(scripts[nom] || "").slice(0, 20000), cs = new Analyse(src, nom).fichier();
        if (!cs.length) throw new Erreur("Le script est vide : il faut une classe « public class " + nom + " : MonoBehaviour ».", 1, nom);
        if (!cs.some(function (c) { return c.nom === nom; })) throw new Erreur("Le fichier s'appelle " + nom + ".cs mais la classe s'appelle « " + cs[0].nom + " » : les deux noms doivent être identiques.", cs[0].l, nom);
        cs.forEach(function (c) { if (classes[c.nom]) throw new Erreur("La classe « " + c.nom + " » existe déjà dans un autre script.", c.l, nom, "CS0101"); classes[c.nom] = c; ok.push(c); });
        var principale = cs.filter(function (c) { return c.nom === nom; })[0];
        if (!principale.base) avert.push(new Erreur("« " + nom + " » n'hérite pas de MonoBehaviour : impossible de le poser sur un objet.", principale.l, nom));
      } catch (e) { erreurs.push(e instanceof Erreur ? e : new Erreur("Script illisible pour le simulateur.", 1, nom)); }
    });
    if (!erreurs.length) ok.forEach(function (c) { try { new Verif(classes, avert).script(c); } catch (e) { erreurs.push(e instanceof Erreur ? e : new Erreur("Script trop compliqué pour le simulateur.", c.l, c.nom)); } });
    return { classes: classes, erreurs: erreurs, avertissements: avert };
  }
  /** Variables réglables dans l'Inspector : [{ nom, t, def }] */
  function champsInspector(compil, nom) {
    var c = compil.classes[nom]; if (!c) return [];
    return c.champs.filter(function (x) { return (x.pub || x.ser) && !x.stat && !x.prop; }).map(function (x) {
      var i = x.init, neg = i && i.k === "un" && i.op === "-", v = neg ? i.e : i;
      return { nom: x.nom, t: x.t, def: v && ["num", "str", "bool"].indexOf(v.k) >= 0 ? (neg ? -v.v : v.v) : ({ int: 0, float: 0, double: 0, bool: false, string: "" })[x.t] };
    });
  }

  // =========================================================================================== exécution
  var RUPTURE = { b: 1 }, SUIVANT = { c: 1 };
  function Retour(v) { this.v = v; }
  function defaut(t) { return t === "int" || t === "float" || t === "double" ? 0 : t === "bool" ? false : t === "Vector2" ? new V2(0, 0) : t === "Vector3" ? new V3(0, 0, 0) : t === "Color" ? new Couleur(0, 0, 0, 0) : t === "Quaternion" ? new Quat(new V3(0, 0, 0)) : null; }
  function convertir(v, t) { if (t === "Vector2" && v instanceof V3) return new V2(v.x, v.y); if (t === "Vector3" && v instanceof V2) return new V3(v.x, v.y, 0); return v; }

  function Machine(projet, opts) {
    opts = opts || {};
    this.projet = propre(projet); this.opts = opts; this.vue = opts.vue || "2d";
    this.fps = opts.fps || 50; this.temps = 0; this.image = 0; this.echelleTemps = 1; this.reserve = 0;
    this.console = []; this.touches = {}; this.avant = {}; this.regard = [0, 0]; this.sceneChargee = null; this.erreurFatale = null; this.sons = 0; this.alea = opts.graine || 12345;
    this.objets = []; this.prefabs = {}; this.statiques = {}; this.differes = []; this.contacts = {}; this.pas = 0; this.nb = 0; this.dt = 1 / this.fps;
    var c = this.compil = compiler(this.projet.scripts), self = this;
    if (c.erreurs.length) { this.erreurFatale = c.erreurs[0]; c.erreurs.forEach(function (e) { self.dire("erreur", e.texte()); }); return; }
    c.avertissements.forEach(function (e) { self.dire("alerte", e.texte()); });
    Object.keys(c.classes).forEach(function (n) { var s = self.statiques[n] = {}; c.classes[n].champs.forEach(function (ch) { if (ch.stat) s[ch.nom] = ch.init ? null : defaut(ch.t); }); });
    var parId = {};
    this.projet.objets.forEach(function (o) { if (o.prefab) self.prefabs[o.id] = o; else { parId[o.id] = self.fabriquer(o); } });
    this.projet.objets.forEach(function (o) { if (!o.prefab && o.parent && parId[o.parent] && o.parent !== o.id) { parId[o.id].parent = parId[o.parent]; parId[o.parent].enfants.push(parId[o.id]); } });
    this.parId = parId;
    this.objets.forEach(function (o) { self.brancher(o); });
    this.proteger(function () { Object.keys(c.classes).forEach(function (n) { c.classes[n].champs.forEach(function (ch) { if (ch.stat && ch.init) self.statiques[n][ch.nom] = convertir(self.ev(ch.init, { moi: null, loc: [{}], cl: n }), ch.t); }); }); });
    this.reveiller(this.objets.slice());
  }
  Machine.prototype = {
    dire: function (genre, texte) { if (this.console.length < 400) this.console.push({ genre: genre, texte: String(texte).slice(0, 400), t: this.temps }); else this.trop = true; },
    fabriquer: function (def) {
      var self = this, o = { $type: "GameObject", id: def.id, nom: def.nom, tag: def.tag || "Untagged", actif: def.actif !== false, pos: new V3(def.pos[0], def.pos[1], def.pos[2]), rot: new V3(def.rot[0], def.rot[1], def.rot[2]), ech: new V3(def.ech[0], def.ech[1], def.ech[2]), parent: null, enfants: [], comps: [], def: def, vivant: true };
      o.transform = { $type: "Transform", objet: o };
      def.comps.forEach(function (d) { self.composer(o, d); });
      this.objets.push(o); return o;
    },
    composer: function (o, d) {
      var c = Object.assign({}, d, { $type: d.t === "Script" ? d.nom : d.t, objet: o, active: d.active !== false });
      if (d.t === "Script") { c.$classe = d.nom; c.v = {}; c.co = []; if (!this.compil.classes[d.nom]) { this.dire("alerte", "Le script « " + d.nom + " » posé sur « " + o.nom + " » est introuvable (Missing Script)."); return null; } }
      if (/^Rigidbody/.test(d.t)) { c.vel = new V3(0, 0, 0); c.force = new V3(0, 0, 0); if (c.masse === undefined) c.masse = 1; }
      if (d.t === "Animator") c.params = {};
      o.comps.push(c); return c;
    },
    brancher: function (o) { // valeurs de l'Inspector et valeurs de départ des variables
      var self = this;
      o.comps.forEach(function (c) {
        if (!c.$classe) return;
        self.proteger(function () {
          var cl = self.compil.classes[c.$classe];
          cl.champs.forEach(function (ch) {
            if (ch.stat || ch.calc) return;
            var v = ch.init ? self.copie(self.ev(ch.init, { moi: c, loc: [{}], cl: cl.nom })) : (ch.pub || ch.ser) && ch.t === "string" ? "" : (ch.pub || ch.ser) && element(ch.t) ? [] : defaut(ch.t);
            if ((ch.pub || ch.ser) && !ch.prop && c.champs && Object.prototype.hasOwnProperty.call(c.champs, ch.nom)) v = self.valeurInspector(c.champs[ch.nom], ch.t);
            c.v[ch.nom] = convertir(v, ch.t);
          });
        }, c);
      });
    },
    valeurInspector: function (v, t) {
      var self = this;
      if (Array.isArray(v) && element(t)) return v.map(function (x) { return self.valeurInspector(x, element(t)); });
      if (Array.isArray(v) && estTV(t)) return t === "Vector2" ? new V2(nb(v[0]), nb(v[1])) : new V3(nb(v[0]), nb(v[1]), nb(v[2]));
      if (typeof v === "string" && v[0] === "@") {
        var id = v.slice(1), o = this.parId && this.parId[id];
        if (!o && this.prefabs[id]) { o = this.modeles && this.modeles[id]; if (!o) { var n = this.objets.length; o = this.fabriquer(this.prefabs[id]); this.objets.length = n; o.modele = true; (this.modeles = this.modeles || {})[id] = o; } }
        if (!o) return null;
        return t === "GameObject" ? o : t === "Transform" ? o.transform : this.trouverComp(o, t);
      }
      if (t === "int") return Math.trunc(nb(v)); if (t === "float" || t === "double") return nb(v); if (t === "bool") return !!v; if (t === "string") return String(v == null ? "" : v);
      if (t === "AudioClip" || t === "Sprite" || t === "Material") return v ? { $type: t, nom: String(v) } : null;
      return defaut(t);
    },
    reveiller: function (os) {
      var self = this, scripts = [];
      os.forEach(function (o) { o.comps.forEach(function (c) { if (c.$classe) scripts.push(c); }); });
      scripts.forEach(function (c) { if (self.actif(c.objet)) { c.eveille = true; self.message(c, "Awake"); } });
    },
    actif: function (o) { for (var x = o; x; x = x.parent) if (!x.actif || !x.vivant) return false; return true; },
    copie: function (v) { return v; },
    // ----- positions
    monde: function (o) { if (!o.parent) return o.pos; var p = o.parent, w = this.monde(p), e = this.rotMonde(p), s = this.echMonde(p); return vAdd(w, tourner(new V3(o.pos.x * s.x, o.pos.y * s.y, o.pos.z * s.z), e)); },
    rotMonde: function (o) { return o.parent ? vAdd(this.rotMonde(o.parent), o.rot) : o.rot; },
    echMonde: function (o) { if (!o.parent) return o.ech; var s = this.echMonde(o.parent); return new V3(s.x * o.ech.x, s.y * o.ech.y, s.z * o.ech.z); },
    placer: function (o, v) { v = enV3(v); if (!o.parent) { o.pos = v; return; } var p = o.parent, s = this.echMonde(p), l = detourner(vAdd(v, this.monde(p), -1), this.rotMonde(p)); o.pos = new V3(l.x / (s.x || 1), l.y / (s.y || 1), l.z / (s.z || 1)); },
    trouverComp: function (o, t) { var cl = this.compil.classes; if (t === "Transform") return o.transform; for (var i = 0; i < o.comps.length; i++) if (descend(cl, o.comps[i].$type, t)) return o.comps[i]; return null; },
    // ----- appels protégés : une erreur arrête la fonction en cours, pas le jeu (comme dans le vrai moteur)
    proteger: function (f, c) {
      this.pas = 0;
      try { return f(); } catch (e) {
        if (!(e instanceof Erreur)) { if (e instanceof RangeError) e = new Erreur("Une fonction s'appelle elle-même sans fin (StackOverflow).", 0, c && c.$classe); else e = new Erreur("Cette instruction dépasse les capacités du simulateur.", 0, c && c.$classe); }
        if (!e.script && c) e.script = c.$classe;
        this.nbErreurs = (this.nbErreurs || 0) + 1; if (!this.derniereErreur) this.derniereErreur = e;
        this.dire("erreur", e.texte());
        if (e.fatale) this.erreurFatale = e;
        return undefined;
      }
    },
    message: function (c, nom, args) {
      var m = this.compil.classes[c.$classe].methodes[nom], self = this; if (!m || this.erreurFatale) return;
      this.proteger(function () { var a = m.params.length ? (args || [null]) : []; if (m.ret === "IEnumerator") self.lancerCo(c, self.generateur(c, c.$classe, m, a)); else self.fonction(c, c.$classe, m, a); }, c);
    },
    generateur: function (moi, cl, m, args) {
      var loc = {}, self = this, i;
      m.params.forEach(function (p, k) { loc[p.nom] = convertir(k < args.length ? args[k] : self.ev(p.def, { moi: moi, loc: [{}], cl: cl }), p.t); });
      return this.exec(m.corps, { moi: moi, loc: [loc], cl: cl });
    },
    fonction: function (moi, cl, m, args) {
      this.prof = (this.prof || 0) + 1; if (this.prof > 150) { this.prof = 0; throw new Erreur("La fonction « " + m.nom + " » s'appelle elle-même sans fin (StackOverflow).", m.l, cl); }
      var r = this.generateur(moi, cl, m, args).next().value; this.prof = Math.max(0, this.prof - 1);
      if (r instanceof Retour) return convertir(r.v, m.ret);
      if (m.ret !== "void") throw new Erreur("La fonction « " + m.nom + " » se termine sans return.", m.l, cl, "CS0161");
      return undefined;
    },
    lancerCo: function (c, g) { var co = { $type: "Coroutine", g: g, fin: false, quand: 0 }; c.co.push(co); this.avancerCo(c, co); return co; },
    avancerCo: function (c, co) {
      var self = this; this.proteger(function () {
        var r = co.g.next(); if (r.done) { co.fin = true; return; }
        var v = r.value; co.quand = v && v.$attente !== undefined ? self.temps + v.$attente : 0; co.apres = v && v.$type === "Coroutine" ? v : null; co.image = self.image;
      }, c);
    },
    // ----- instructions (générateur : « yield » suspend une coroutine)
    exec: function* (s, x) {
      if (++this.pas > 60000) { var e0 = new Erreur("Boucle sans fin : dans le vrai éditeur, tout se figerait. Vérifie la condition de la boucle.", s.l, x.cl); e0.fatale = true; throw e0; }
      var r, i;
      switch (s.k) {
        case "bloc": x.loc.push({}); for (i = 0; i < s.c.length; i++) { r = yield* this.exec(s.c[i], x); if (r) { x.loc.pop(); return r; } } x.loc.pop(); return;
        case "decl": for (i = 0; i < s.ds.length; i++) x.loc[x.loc.length - 1][s.ds[i].nom] = s.ds[i].init ? convertir(this.ev(s.ds[i].init, x), s.ds[i].type) : defaut(s.t); return;
        case "expr": this.ev(s.e, x); return;
        case "if": if (this.ev(s.e, x)) return yield* this.exec(s.a, x); if (s.s) return yield* this.exec(s.s, x); return;
        case "while": while (this.ev(s.e, x)) { this.tour(s, x); r = yield* this.exec(s.c, x); if (r === RUPTURE) return; if (r && r !== SUIVANT) return r; } return;
        case "for": x.loc.push({}); if (s.i) yield* this.exec(s.i, x); while (!s.e || this.ev(s.e, x)) { this.tour(s, x); r = yield* this.exec(s.c, x); if (r === RUPTURE) break; if (r && r !== SUIVANT) { x.loc.pop(); return r; } for (i = 0; i < s.pas.length; i++) this.ev(s.pas[i], x); } x.loc.pop(); return;
        case "foreach": { var l = this.ev(s.e, x); this.nul(l, s, x); l = l.slice(); for (i = 0; i < l.length; i++) { var p = {}; p[s.nom] = l[i]; x.loc.push(p); r = yield* this.exec(s.c, x); x.loc.pop(); if (r === RUPTURE) return; if (r && r !== SUIVANT) return r; } return; }
        case "ret": return new Retour(s.e ? this.ev(s.e, x) : undefined);
        case "yield": { var v = this.ev(s.e, x); yield v; this.pas = 0; return; }
        case "break": return RUPTURE; case "continue": return SUIVANT;
      }
    },
    tour: function (s, x) { if (++this.pas > 60000) { var e = new Erreur("Boucle sans fin : dans le vrai éditeur, tout se figerait. Vérifie la condition de la boucle.", s.l, x.cl); e.fatale = true; throw e; } },
    nul: function (v, e, x, quoi) {
      if (v === null || v === undefined) throw new Erreur("NullReferenceException : " + (quoi ? "« " + quoi + " » est vide (null)" : "tu utilises quelque chose de vide (null)") + ". As-tu rempli la case dans l'Inspector, ou ce composant est-il bien sur l'objet ?", e.l, x.cl);
      if (v.objet && !v.objet.vivant || v.$type === "GameObject" && !v.vivant) throw new Erreur("MissingReferenceException : « " + (quoi || "cet objet") + " » a été détruit, mais le script veut encore l'utiliser.", e.l, x.cl);
      return v;
    },
    portee: function (x, n) { for (var i = x.loc.length - 1; i >= 0; i--) if (Object.prototype.hasOwnProperty.call(x.loc[i], n)) return x.loc[i]; return null; },
    champCalc: function (moi, cl, n) { var ch = this.compil.classes[cl].champs.filter(function (c) { return c.nom === n; })[0]; return this.ev(ch.calc, { moi: moi, loc: [{}], cl: cl }); },
    ev: function (e, x) {
      var a, b, self = this;
      if (++this.pas > 400000) { var er = new Erreur("Trop de calculs en une seule image : boucle sans fin ?", e.l, x.cl); er.fatale = true; throw er; }
      switch (e.k) {
        case "num": case "str": case "bool": return e.v; case "null": return null; case "this": return x.moi; case "par": return this.ev(e.e, x);
        case "interp": return e.p.map(function (p) { if (typeof p === "string") return p; return self.formater(self.ev(p.e, x), p.fmt); }).join("");
        case "id": if (e.ou === "local") return this.portee(x, e.v)[e.v]; if (e.ou === "champ") return x.moi.v[e.v]; if (e.ou === "statique") return this.statiques[e.cl][e.v]; if (e.ou === "calcul") return this.champCalc(x.moi, x.cl, e.v); if (e.ou === "herite") return this.lire(x.moi, e.v, e, x); return { $stat: e.v };
        case "mem": {
          if (e.ou === "statique") return this.statiques[e.cl][e.n];
          if (/^type:/.test(e.o.ty || "")) return this.lireStatique(e.o.v, e.n, e, x);
          a = this.ev(e.o, x); if (e.sur && a === null) return null; this.nul(a, e, x, nomDe(e.o));
          if (e.ou === "champde") return a.v[e.n]; if (e.ou === "calculde") return this.champCalc(a, e.cl, e.n);
          return this.lire(a, e.n, e, x);
        }
        case "idx": a = this.nul(this.ev(e.o, x), e, x, nomDe(e.o)); b = this.ev(e.i, x); if (b < 0 || b >= a.length) throw new Erreur("IndexOutOfRangeException : case " + b + " demandée, mais les cases vont de 0 à " + (a.length - 1) + ".", e.l, x.cl); return a[b];
        case "un": a = this.ev(e.e, x); return e.op === "!" ? !a : e.op === "-" ? (estV(a) ? vMul(a, -1) : -a) : a;
        case "pre": case "post": a = this.ev(e.e, x); b = a + (e.op === "++" ? 1 : -1); this.ranger(e.e, b, x); return e.k === "pre" ? b : a;
        case "cast": a = this.ev(e.e, x); return e.t === "int" ? Math.trunc(a) : a;
        case "cond": return this.ev(e.c, x) ? this.ev(e.a, x) : this.ev(e.b, x);
        case "bin": if (e.op === "&&") return this.ev(e.a, x) && this.ev(e.b, x); if (e.op === "||") return this.ev(e.a, x) || this.ev(e.b, x); return this.calcul(e, this.ev(e.a, x), this.ev(e.b, x), x);
        case "asg": b = this.ev(e.d, x); if (e.op !== "=") b = this.calcul({ op: e.op[0], entier: e.entier, l: e.l, texte: e.g.ty === "string" }, this.ev(e.g, x), b, x); b = convertir(b, e.g.ty); this.ranger(e.g, b, x); return b;
        case "nvtab": { a = this.ev(e.n, x); if (a < 0 || a > 10000) throw new Erreur("Taille de tableau incorrecte : " + a + ".", e.l, x.cl); var t = []; for (var i = 0; i < a; i++) t.push(defaut(e.t)); return t; }
        case "liste": return e.el.map(function (y) { return self.ev(y, x); });
        case "new": { var v = e.args.map(function (y) { return self.ev(y, x); }); if (e.t === "Vector2") return new V2(v[0] || 0, v[1] || 0); if (e.t === "Vector3") return new V3(v[0] || 0, v[1] || 0, v[2] || 0); if (e.t === "Color") return new Couleur(v[0], v[1], v[2], v[3]); if (e.t === "WaitForSeconds") return { $type: "WaitForSeconds", $attente: v[0] }; return e.init ? this.ev(e.init, x) : []; }
        case "call": return this.appeler(e, x);
      }
      throw new Erreur("Expression non prise en charge.", e.l, x.cl);
    },
    formater: function (v, f) { var m; if (f && typeof v === "number") { if ((m = /^[FfNn](\d*)$/.exec(f))) return v.toFixed(m[1] === "" ? 2 : Number(m[1])); if ((m = /^[Dd](\d+)$/.exec(f))) return String(Math.trunc(v)).padStart(Number(m[1]), "0"); if ((m = /^(0+|#)(?:\.([0#]+))?$/.exec(f))) return v.toFixed(m[2] ? m[2].length : 0).padStart(m[1].length + (m[2] ? m[2].length + 1 : 0), "0"); } return enTexte(v); },
    calcul: function (e, a, b, x) {
      if (e.texte) return enTexte(a) + enTexte(b);
      switch (e.op) {
        case "+": return estV(a) ? vAdd(a, b) : a + b; case "-": return estV(a) ? vAdd(a, b, -1) : a - b;
        case "*": return estV(a) ? vMul(a, b) : estV(b) ? vMul(b, a) : a * b;
        case "/": if (e.entier) { if (b === 0) throw new Erreur("DivideByZeroException : division par zéro.", e.l, x.cl); return Math.trunc(a / b); } return estV(a) ? vMul(a, 1 / b) : a / b;
        case "%": return a % b;
        case "==": return this.egal(a, b); case "!=": return !this.egal(a, b);
        case "<": return a < b; case ">": return a > b; case "<=": return a <= b; case ">=": return a >= b;
      }
    },
    egal: function (a, b) {
      var mort = function (v) { return v === undefined || v === null || (v.$type === "GameObject" && !v.vivant) || (v.objet && !v.objet.vivant) ? null : v; };
      a = mort(a); b = mort(b);
      if (estV(a) && estV(b)) return vLong(vAdd(a, b, -1)) < 1e-5;
      if (a instanceof Couleur && b instanceof Couleur) return a.r === b.r && a.g === b.g && a.b === b.b && a.a === b.a;
      return a === b;
    },
    ranger: function (g, v, x) {
      if (g.k === "par") return this.ranger(g.e, v, x);
      if (g.k === "id") { if (g.ou === "local") this.portee(x, g.v)[g.v] = v; else if (g.ou === "champ") x.moi.v[g.v] = v; else if (g.ou === "statique") this.statiques[g.cl][g.v] = v; else this.ecrire(x.moi, g.v, v, g, x); return; }
      if (g.k === "idx") { var t = this.nul(this.ev(g.o, x), g, x, nomDe(g.o)), i = this.ev(g.i, x); if (i < 0 || i >= t.length) throw new Erreur("IndexOutOfRangeException : case " + i + " demandée, mais les cases vont de 0 à " + (t.length - 1) + ".", g.l, x.cl); t[i] = v; return; }
      if (g.ou === "statique") { this.statiques[g.cl][g.n] = v; return; }
      if (/^type:/.test(g.o.ty || "")) { if (g.o.v === "Time" && g.n === "timeScale") this.echelleTemps = Math.max(0, v); return; }
      var o = this.nul(this.ev(g.o, x), g, x, nomDe(g.o));
      if (g.ou === "champde") { o.v[g.n] = v; return; }
      if (estV(o) || o instanceof Couleur) { var c = o instanceof Couleur ? new Couleur(o.r, o.g, o.b, o.a) : memeSorte(o, o.x, o.y, o.z); c[g.n] = v; this.ranger(g.o, c, x); return; }
      this.ecrire(o, g.n, v, g, x);
    },
    // ----- propriétés des objets du moteur
    lire: function (o, n, e, x) {
      if (typeof o === "string") return n === "Length" ? o.length : null;
      if (Array.isArray(o)) return n === "Length" || n === "Count" ? o.length : null;
      if (estV(o)) { if (n === "x" || n === "y" || n === "z") return o[n] || 0; if (n === "magnitude") return vLong(o); if (n === "sqrMagnitude") return Math.pow(vLong(o), 2); if (n === "normalized") return vNorm(o); }
      if (o instanceof Couleur) return o[n]; if (o instanceof Quat) return o.e;
      var ob = o.$type === "GameObject" ? o : o.objet;
      switch (n) { case "gameObject": return ob; case "transform": return ob && ob.transform; case "name": return ob ? ob.nom : o.nom || ""; case "tag": return ob.tag; case "activeSelf": return ob.actif; case "activeInHierarchy": return this.actif(ob); case "layer": return 0; case "enabled": return o.active; }
      switch (o.$type) {
        case "Transform": switch (n) {
          case "position": return enV3(this.monde(ob)); case "localPosition": return ob.pos; case "eulerAngles": return tours(this.rotMonde(ob)); case "localEulerAngles": return tours(ob.rot); case "localScale": return ob.ech; case "rotation": return new Quat(this.rotMonde(ob)); case "localRotation": return new Quat(ob.rot);
          case "forward": return tourner(new V3(0, 0, 1), this.rotMonde(ob)); case "right": return tourner(new V3(1, 0, 0), this.rotMonde(ob)); case "up": return tourner(new V3(0, 1, 0), this.rotMonde(ob)); case "parent": return ob.parent ? ob.parent.transform : null; case "childCount": return ob.enfants.length; } break;
        case "Rigidbody": case "Rigidbody2D": { var d2 = o.$type === "Rigidbody2D", w; switch (n) { case "linearVelocity": case "velocity": return d2 ? new V2(o.vel.x, o.vel.y) : o.vel; case "linearVelocityX": return o.vel.x; case "linearVelocityY": return o.vel.y; case "position": w = this.monde(ob); return d2 ? new V2(w.x, w.y) : w; case "gravityScale": return o.gravite === undefined ? 1 : o.gravite; case "useGravity": return o.gravite !== false; case "isKinematic": return !!o.cinematique; case "mass": return o.masse; case "linearDamping": return o.frein || 0; case "freezeRotation": return true; } break; }
        case "CharacterController": if (n === "isGrounded") return !!o.auSol; if (n === "height") return 2; if (n === "velocity") return o.vitesse || new V3(0, 0, 0); break;
        case "KeyControl": return n === "isPressed" ? !!this.touches[o.touche] : n === "wasPressedThisFrame" ? !!this.touches[o.touche] && !this.avant[o.touche] : !this.touches[o.touche] && !!this.avant[o.touche];
        case "Keyboard": return { $type: "KeyControl", touche: { eKey: "e", spaceKey: "espace", escapeKey: "echap", leftShiftKey: "maj", wKey: "haut", upArrowKey: "haut", sKey: "bas", downArrowKey: "bas", aKey: "gauche", leftArrowKey: "gauche", dKey: "droite", rightArrowKey: "droite" }[n] };
        case "Collision": case "Collision2D": return o.collider;
        case "Scene": return n === "name" ? (this.projet.scenes[0] || "Scene") : 0;
        case "Material": if (n === "color") return hexCouleur(o.rendu.couleur); break;
      }
      if (n === "isTrigger") return !!o.declencheur; if (n === "size") return new V3((o.taille || [1, 1, 1])[0], (o.taille || [1, 1, 1])[1], (o.taille || [1, 1, 1])[2] || 1); if (n === "offset" || n === "center") return new V3(0, 0, 0);
      if (n === "color") return hexCouleur(o.couleur || "#ffffff"); if (n === "flipX") return !!o.miroir; if (n === "flipY") return !!o.miroirY; if (n === "sortingOrder") return o.ordre || 0; if (n === "material") return { $type: "Material", rendu: o, nom: "Material" };
      if (n === "text") return o.texte || ""; if (n === "fontSize") return o.corps || 36; if (n === "volume") return o.volume === undefined ? 1 : o.volume; if (n === "loop") return !!o.boucle; if (n === "isPlaying") return !!o.joue; if (n === "clip") return o.son ? { $type: "AudioClip", nom: o.son } : null; if (n === "orthographicSize") return o.taille || 5; if (n === "intensity") return o.intensite || 1;
      throw new Erreur("« " + n + " » n'est pas pris en charge ici par le simulateur.", e && e.l, x && x.cl);
    },
    ecrire: function (o, n, v, e, x) {
      var ob = o.$type === "GameObject" ? o : o.objet;
      if (n === "name") { ob.nom = String(v); return; } if (n === "tag") { ob.tag = String(v); return; } if (n === "enabled") { o.active = !!v; return; }
      if (o.$type === "Transform") switch (n) {
        case "position": this.placer(ob, v); return; case "localPosition": ob.pos = enV3(v); return; case "localScale": ob.ech = enV3(v); return;
        case "eulerAngles": ob.rot = ob.parent ? vAdd(enV3(v), this.rotMonde(ob.parent), -1) : enV3(v); return; case "localEulerAngles": ob.rot = enV3(v); return; case "rotation": ob.rot = ob.parent ? vAdd(v.e, this.rotMonde(ob.parent), -1) : v.e; return; case "localRotation": ob.rot = v.e; return; case "parent": this.adopter(ob, v); return; }
      if (/^Rigidbody/.test(o.$type)) switch (n) { case "linearVelocity": case "velocity": o.vel = enV3(v); return; case "linearVelocityX": o.vel = new V3(v, o.vel.y, 0); return; case "linearVelocityY": o.vel = new V3(o.vel.x, v, 0); return; case "position": this.placer(ob, o.$type === "Rigidbody2D" ? new V3(v.x, v.y, this.monde(ob).z) : v); return; case "gravityScale": o.gravite = v; return; case "useGravity": o.gravite = !!v; return; case "isKinematic": o.cinematique = !!v; return; case "mass": o.masse = v; return; case "linearDamping": o.frein = v; return; case "freezeRotation": return; }
      if (o.$type === "Material") { o.rendu.couleur = couleurHex(v); o.rendu.alpha = v.a; return; }
      var CLE = { isTrigger: "declencheur", flipX: "miroir", flipY: "miroirY", sortingOrder: "ordre", text: "texte", fontSize: "corps", volume: "volume", loop: "boucle", orthographicSize: "taille", intensity: "intensite" }[n];
      if (n === "color") { o.couleur = couleurHex(v); o.alpha = v.a; return; } if (n === "text") { o.texte = enTexte(v); return; } if (n === "clip") { o.son = v ? v.nom : null; return; } if (n === "size") { o.taille = [v.x, v.y, v.z || 1]; return; }
      if (CLE) { o[CLE] = v; return; }
      throw new Erreur("« " + n + " » ne se modifie pas dans le simulateur.", e && e.l, x && x.cl);
    },
    lireStatique: function (t, n) {
      var D = { zero: [0, 0, 0], one: [1, 1, 1], up: [0, 1, 0], down: [0, -1, 0], left: [-1, 0, 0], right: [1, 0, 0], forward: [0, 0, 1], back: [0, 0, -1] };
      switch (t) {
        case "Vector2": return new V2(D[n][0], D[n][1]); case "Vector3": return new V3(D[n][0], D[n][1], D[n][2]); case "Quaternion": return new Quat(new V3(0, 0, 0));
        case "Color": { var c = { red: [1, 0, 0], green: [0, 1, 0], blue: [0, 0, 1], yellow: [1, 0.92, 0.016], white: [1, 1, 1], black: [0, 0, 0], gray: [0.5, 0.5, 0.5], grey: [0.5, 0.5, 0.5], cyan: [0, 1, 1], magenta: [1, 0, 1], clear: [0, 0, 0, 0] }[n]; return new Couleur(c[0], c[1], c[2], c[3]); }
        case "Time": return n === "deltaTime" ? (this.enFixe ? 0.02 : this.dt * this.echelleTemps) : n === "fixedDeltaTime" ? 0.02 : n === "time" ? this.temps : n === "timeScale" ? this.echelleTemps : n === "frameCount" ? this.image : this.dt;
        case "Mathf": return n === "PI" ? Math.PI : n === "Infinity" ? Infinity : n === "Deg2Rad" ? RAD : 1 / RAD; case "Random": return this.hasard(); case "int": return n === "MaxValue" ? 2147483647 : -2147483648; case "float": return 3.402823e38; case "string": return "";
        case "InputSystem": return { $type: "InputActionAsset" }; case "Keyboard": return { $type: "Keyboard" }; case "Cursor": return n === "visible" ? true : "None";
        case "Camera": { var o = this.objets.filter(function (z) { return z.vivant && z.comps.some(function (c) { return c.$type === "Camera"; }); })[0]; return o ? this.trouverComp(o, "Camera") : null; }
      }
      return n; // énumérations : ForceMode.Impulse → "Impulse"
    },
    hasard: function () { this.alea = (this.alea * 1103515245 + 12345) % 2147483648; return this.alea / 2147483648; },
    adopter: function (ob, tr) { var w = this.monde(ob); if (ob.parent) ob.parent.enfants.splice(ob.parent.enfants.indexOf(ob), 1); ob.parent = tr ? tr.objet : null; if (ob.parent) ob.parent.enfants.push(ob); this.placer(ob, w); },
    // ----- fonctions
    appeler: function (e, x) {
      var f = e.f, n = f.k === "id" ? f.v : f.n, self = this, m, o, val = function () { return e.args.map(function (y) { return y.k === "out" ? null : self.ev(y, x); }); };
      if (f.ou === "methode") {
        m = this.compil.classes[f.cl].methodes[n]; o = f.k === "id" ? x.moi : m.stat ? null : this.ev(f.o, x);
        if (!m.stat) { if (f.sur && o === null) return null; this.nul(o, e, x, f.k === "id" ? "this" : nomDe(f.o)); }
        var a0 = val(); if (m.ret === "IEnumerator") return { $type: "IEnumerator", g: this.generateur(o, f.cl, m, a0), nom: n };
        return this.fonction(o, f.cl, m, a0);
      }
      if (f.ou === "hoteStatique" || f.ou === "objetStatique") return this.statique(f.ou === "objetStatique" ? "Object" : f.cl, n, val(), e, x);
      o = f.k === "id" ? x.moi : this.ev(f.o, x); if (f.sur && o === null) return null; this.nul(o, e, x, f.k === "id" ? "this" : nomDe(f.o));
      var a = val(), ob = o.$type === "GameObject" ? o : o.objet, d2, mn;
      if (n === "ToString") return this.formater(o, a[0]); if (n === "Equals") return this.egal(o, a[0]);
      if (typeof o === "string") { switch (n) { case "ToUpper": return o.toUpperCase(); case "ToLower": return o.toLowerCase(); case "Contains": return o.indexOf(a[0]) >= 0; case "StartsWith": return o.indexOf(a[0]) === 0; case "EndsWith": return o.slice(-a[0].length) === a[0] || !a[0]; case "Trim": return o.trim(); case "Replace": return o.split(a[0]).join(a[1]); } }
      if (Array.isArray(o)) { switch (n) { case "Add": if (o.length > 10000) { var et = new Erreur("La liste grandit sans fin.", e.l, x.cl); et.fatale = true; throw et; } o.push(a[0]); return; case "Clear": o.length = 0; return; case "Contains": return o.some(function (y) { return self.egal(y, a[0]); }); case "RemoveAt": if (a[0] < 0 || a[0] >= o.length) throw new Erreur("ArgumentOutOfRangeException : pas de case " + a[0] + " dans la liste.", e.l, x.cl); o.splice(a[0], 1); return; case "Remove": for (var i = 0; i < o.length; i++) if (this.egal(o[i], a[0])) { o.splice(i, 1); return true; } return false; } }
      if (estV(o)) { mn = n === "Normalize" ? vNorm(o) : memeSorte(o, a[0], a[1], a[2]); this.ranger(f.o, mn, x); return; }
      switch (n) {
        case "CompareTag": return ob.tag === a[0]; case "SetActive": ob.actif = !!a[0]; if (a[0]) this.reveiller([ob].filter(function (y) { return y.comps.some(function (c) { return c.$classe && !c.eveille; }); })); return;
        case "GetComponent": return this.trouverComp(ob, f.gen); case "TryGetComponent": { var c = this.trouverComp(ob, e.outT), out = e.args[0], p = this.portee(x, out.nom); (p || x.loc[x.loc.length - 1])[out.nom] = c; return !!c; }
        case "GetComponentInChildren": { var file = [ob]; while (file.length) { var y = file.shift(), r = this.trouverComp(y, f.gen); if (r) return r; file = file.concat(y.enfants); } return null; }
        case "GetComponentInParent": for (var q = ob; q; q = q.parent) { var rr = this.trouverComp(q, f.gen); if (rr) return rr; } return null;
        case "AddComponent": { var nc = this.composer(ob, this.compil.classes[f.gen] ? { t: "Script", nom: f.gen } : { t: f.gen }); if (nc && nc.$classe) { nc.champs = {}; this.brancher(ob); nc.eveille = true; this.message(nc, "Awake"); } return nc; }
        case "StartCoroutine": this.nul(a[0], e, x); return this.lancerCo(o, a[0].g); case "StopAllCoroutines": o.co = []; return; case "StopCoroutine": o.co = o.co.filter(function (z) { return z !== a[0]; }); return;
        case "Invoke": case "InvokeRepeating": if (!this.compil.classes[o.$classe].methodes[a[0]]) this.dire("alerte", "Invoke : la fonction « " + a[0] + " » n'existe pas dans « " + o.$classe + " »."); else this.differes.push({ t: this.temps + a[1], c: o, nom: a[0], rep: n === "Invoke" ? 0 : Math.max(0.01, a[2]) }); return; case "CancelInvoke": this.differes = this.differes.filter(function (z) { return z.c !== o || (a.length && z.nom !== a[0]); }); return;
        case "print": this.dire("log", enTexte(a[0])); return;
        case "SetParent": this.adopter(ob, a[0]); return; case "GetChild": if (!ob.enfants[a[0]]) throw new Erreur("Cet objet n'a pas d'enfant n° " + a[0] + ".", e.l, x.cl); return ob.enfants[a[0]].transform;
        case "TransformDirection": return tourner(a[0], this.rotMonde(ob));
        case "Translate": case "Rotate": { var seul = estV(a[0]), d = seul ? enV3(a[0]) : new V3(a[0], a[1], a[2]), esp = seul ? a[1] : a[3]; if (n === "Rotate" && seul && typeof a[1] === "number") { d = vMul(d, a[1]); esp = a[2]; } if (n === "Rotate") { ob.rot = vAdd(ob.rot, d); return; } if (esp !== "World") d = tourner(d, this.rotMonde(ob)); this.placer(ob, vAdd(this.monde(ob), d)); return; }
        case "LookAt": { var c0 = a[0].objet ? this.monde(a[0].objet) : a[0], v = vAdd(c0, this.monde(ob), -1); if (vLong(v) > 1e-4) ob.rot = new V3(-Math.atan2(v.y, Math.hypot(v.x, v.z)) / RAD, Math.atan2(v.x, v.z) / RAD, 0); return; }
        case "AddForce": d2 = enV3(a[0]); if (a[1] === "Impulse") o.vel = vAdd(o.vel, d2, 1 / o.masse); else if (a[1] === "VelocityChange") o.vel = vAdd(o.vel, d2); else o.force = vAdd(o.force, d2, a[1] === "Acceleration" ? o.masse : 1); return;
        case "MovePosition": o.cible = o.$type === "Rigidbody2D" ? new V3(a[0].x, a[0].y, this.monde(ob).z) : a[0]; return;
        case "Move": this.marcher(o, a[0]); return; case "SimpleMove": this.marcher(o, new V3(a[0].x * this.dt, -9.81 * this.dt, a[0].z * this.dt)); return !!o.auSol;
        case "Play": o.joue = true; this.sons++; this.dire("son", "♪ Son joué par « " + ob.nom + " »" + (o.son ? " : " + o.son : "")); return; case "PlayOneShot": this.nul(a[0], e, x, "le clip audio"); this.sons++; this.dire("son", "♪ Son : " + a[0].nom); return; case "Stop": o.joue = false; return;
        case "SetBool": case "SetFloat": case "SetInteger": o.params[a[0]] = a[1]; return; case "SetTrigger": o.params[a[0]] = true; return;
        case "FindAction": { var A = { Move: 1, Look: 1, Jump: 1, Interact: 1, Sprint: 1, Attack: 1, Crouch: 1 }, nomA = String(a[0]).replace(/^Player\//, ""); return A[nomA] ? { $type: "InputAction", nom: nomA } : null; }
        case "Enable": return;
        case "ReadValue": { var T = this.touches; if (o.nom === "Move" || o.nom === "Look") { if (f.gen !== "Vector2") throw new Erreur("InvalidOperationException : l'action « " + o.nom + " » donne un Vector2 : ReadValue<Vector2>().", e.l, x.cl); if (o.nom === "Look") return new V2(this.regard[0], this.regard[1]); var mv = new V2((T.droite ? 1 : 0) - (T.gauche ? 1 : 0), (T.haut ? 1 : 0) - (T.bas ? 1 : 0)); return vLong(mv) > 1 ? vNorm(mv) : mv; } return T[TOUCHE[o.nom]] ? 1 : 0; }
        case "IsPressed": return o.nom === "Move" ? !!(this.touches.haut || this.touches.bas || this.touches.gauche || this.touches.droite) : !!this.touches[TOUCHE[o.nom]]; case "WasPressedThisFrame": case "WasPerformedThisFrame": return !!this.touches[TOUCHE[o.nom]] && !this.avant[TOUCHE[o.nom]]; case "WasReleasedThisFrame": return !this.touches[TOUCHE[o.nom]] && !!this.avant[TOUCHE[o.nom]];
      }
      throw new Erreur("« " + n + " » n'est pas pris en charge par le simulateur.", e.l, x.cl);
    },
    statique: function (t, n, a, e, x) {
      var self = this, vivants = function () { return self.objets.filter(function (o) { return o.vivant && self.actif(o); }); }, o;
      if (t === "Debug") { this.dire(n === "Log" ? "log" : n === "LogWarning" ? "alerte" : "erreur", a[0] === null ? "Null" : enTexte(a[0])); return; }
      if (t === "Input") throw new Erreur("InvalidOperationException : la classe Input est l'ancien système. Utilise InputSystem.actions.FindAction(\"Move\") (nouveau système).", e.l, x.cl);
      if (t === "Vector2" || t === "Vector3") { a = a.map(function (v) { return estV(v) ? convertir(v, t) : v; }); switch (n) { case "Distance": return vLong(vAdd(a[0], a[1], -1)); case "Lerp": return vLerp(a[0], a[1], a[2]); case "MoveTowards": return vVers(a[0], a[1], a[2]); case "Dot": return a[0].x * a[1].x + a[0].y * a[1].y + (a[0].z || 0) * (a[1].z || 0); case "ClampMagnitude": return vLong(a[0]) > a[1] ? vMul(vNorm(a[0]), a[1]) : a[0]; case "Angle": { var na = vNorm(a[0]), nz = vNorm(a[1]); return Math.acos(Math.max(-1, Math.min(1, na.x * nz.x + na.y * nz.y + (na.z || 0) * (nz.z || 0)))) / RAD; } } }
      if (t === "Quaternion") return new Quat(estV(a[0]) ? enV3(a[0]) : new V3(a[0], a[1], a[2]));
      if (t === "Random") { return e.entier ? a[0] + Math.floor(this.hasard() * Math.max(0, a[1] - a[0])) : a[0] + this.hasard() * (a[1] - a[0]); }
      if (t === "Mathf") switch (n) { case "Abs": return Math.abs(a[0]); case "Min": return Math.min(a[0], a[1]); case "Max": return Math.max(a[0], a[1]); case "Clamp": return Math.max(a[1], Math.min(a[2], a[0])); case "Clamp01": return Math.max(0, Math.min(1, a[0])); case "Sin": return Math.sin(a[0]); case "Cos": return Math.cos(a[0]); case "Sqrt": return Math.sqrt(a[0]); case "Pow": return Math.pow(a[0], a[1]); case "Round": case "RoundToInt": { var fl = Math.floor(a[0]), dd = a[0] - fl; return dd > 0.5 || (dd === 0.5 && fl % 2) ? fl + 1 : fl; } case "Floor": case "FloorToInt": return Math.floor(a[0]); case "Ceil": case "CeilToInt": return Math.ceil(a[0]); case "Lerp": return a[0] + (a[1] - a[0]) * Math.max(0, Math.min(1, a[2])); case "MoveTowards": return Math.abs(a[1] - a[0]) <= a[2] ? a[1] : a[0] + Math.sign(a[1] - a[0]) * a[2]; case "Sign": return a[0] < 0 ? -1 : 1; case "PingPong": { var tt = ((a[0] % (2 * a[1])) + 2 * a[1]) % (2 * a[1]); return a[1] - Math.abs(tt - a[1]); } case "Atan2": return Math.atan2(a[0], a[1]); }
      if (t === "SceneManager") { if (n === "GetActiveScene") return { $type: "Scene" }; var s = typeof a[0] === "number" ? this.projet.scenes[a[0]] : this.projet.scenes.filter(function (z) { return z === a[0]; })[0]; if (!s) throw new Erreur("La scène « " + a[0] + " » ne peut pas être chargée : elle n'est pas dans la Scene List du jeu (File > Build Profiles).", e.l, x.cl); this.sceneChargee = s; this.dire("scene", "Scène chargée : " + s); return; }
      if (t === "Application") { this.dire("log", "(Application.Quit ne fait rien dans l'éditeur, seulement dans le jeu exporté.)"); return; }
      if (t === "GameObject") { if (n === "Find") return vivants().filter(function (z) { return z.nom === a[0]; })[0] || null; o = vivants().filter(function (z) { return z.tag === a[0]; }); return n === "FindGameObjectsWithTag" ? o : o[0] || null; }
      if (t === "int" || t === "float") { var v = Number(String(a[0]).replace(",", ".")); if (!String(a[0]).trim() || v !== v || (t === "int" && v % 1)) throw new Erreur("FormatException : « " + a[0] + " » n'est pas un nombre.", e.l, x.cl); return v; }
      if (t === "string") return !a[0];
      if (n === "Destroy") { o = a[0]; this.nul(o, e, x, nomDe(e.args[0])); if (a[1]) { this.differes.push({ t: this.temps + a[1], detruire: o, c: null }); return; } this.aDetruire = (this.aDetruire || []).concat(o); return; }
      if (n === "Instantiate") { this.nul(a[0], e, x, nomDe(e.args[0])); if (++this.nb > 300) { var et = new Erreur("Plus de 300 objets créés : le jeu ralentirait beaucoup. Crée-les avec un minuteur, pas à chaque image.", e.l, x.cl); et.fatale = true; throw et; } var src = a[0].$type === "GameObject" ? a[0] : a[0].objet; o = this.cloner(src, null); if (estV(a[1])) o.pos = enV3(a[1]); else if (a[1] && a[1].$type === "Transform") this.adopter(o, a[1]); if (a[2] instanceof Quat) o.rot = a[2].e; this.brancher(o); this.reveiller([o]); return a[0].$type === "GameObject" ? o : a[0].$type === "Transform" ? o.transform : this.trouverComp(o, a[0].$type); }
      if (/^Find(First|Any)/.test(n)) { var vs = vivants(); for (var i = 0; i < vs.length; i++) { o = this.trouverComp(vs[i], e.f.gen); if (o) return o; } return null; }
      if (n === "DontDestroyOnLoad") return;
      throw new Erreur("« " + t + "." + n + " » n'est pas pris en charge par le simulateur.", e.l, x.cl);
    },
    cloner: function (src, parent) {
      var d = Object.assign({}, src.def, { id: src.def.id + "#" + this.nb, nom: src.nom.replace(/\(Clone\)$/, "") + "(Clone)", actif: true }), o = this.fabriquer(d), self = this;
      if (!src.modele) { o.pos = src.pos; o.rot = src.rot; o.ech = src.ech; }
      if (parent) { o.parent = parent; parent.enfants.push(o); }
      return o;
    },
    supprimer: function (x) { var self = this; if (x.$type !== "GameObject") { x.objet.comps = x.objet.comps.filter(function (c) { return c !== x; }); return; } x.comps.forEach(function (c) { if (c.$classe && x.vivant) self.message(c, "OnDestroy"); }); x.enfants.forEach(function (y) { self.supprimer(y); }); x.vivant = false; },

    // ----- physique : boîtes droites
    boite: function (o, c) {
      var p = this.monde(o), s = this.echMonde(o), t = c.taille || [1, 1, 1], r = this.rotMonde(o), d2 = /2D$/.test(c.$type), dec = c.decalage || [0, 0, 0];
      var l = [Math.abs(s.x * t[0]) / 2, Math.abs(s.y * t[1]) / 2, Math.abs(s.z * (t[2] === undefined ? 1 : t[2])) / 2];
      if (c.$type === "CapsuleCollider" || c.$type === "CharacterController") l[1] = Math.abs(s.y);
      var q = Math.abs(Math.round((d2 ? r.z : r.y) / 90)) % 2; if (q) l = d2 ? [l[1], l[0], l[2]] : [l[2], l[1], l[0]];
      var ce = [p.x + dec[0] * s.x, p.y + dec[1] * s.y, d2 ? 0 : p.z + (dec[2] || 0) * s.z]; if (d2) l[2] = 1;
      return { min: [ce[0] - l[0], ce[1] - l[1], ce[2] - l[2]], max: [ce[0] + l[0], ce[1] + l[1], ce[2] + l[2]] };
    },
    colliders: function () { var l = [], self = this; this.objets.forEach(function (o) { if (o.vivant && self.actif(o)) o.comps.forEach(function (c) { if (/Collider|CharacterController/.test(c.$type) && c.active) l.push({ o: o, c: c, d2: /2D$/.test(c.$type) }); }); }); return l; },
    corps: function (o) { for (var x = o; x; x = x.parent) for (var i = 0; i < x.comps.length; i++) if (/^Rigidbody|^CharacterController$/.test(x.comps[i].$type)) return x.comps[i]; return null; },
    parent: function (a, b) { for (var x = b; x; x = x.parent) if (x === a) return true; for (x = a; x; x = x.parent) if (x === b) return true; return false; },
    /** Déplace un corps axe par axe et l'arrête contre les obstacles ; renvoie les objets touchés. */
    glisser: function (o, dep, d2, tous) {
      var self = this, touches = [], miens = tous.filter(function (x) { return x.d2 === d2 && !x.c.declencheur && (x.o === o || self.parent(o, x.o)) && self.corps(x.o) === self.corps(o); }), autres = tous.filter(function (x) { return x.d2 === d2 && !x.c.declencheur && !self.parent(o, x.o); });
      var bloque = [0, 0, 0];
      (d2 ? [0, 1] : [0, 2, 1]).forEach(function (k) {
        var axe = ["x", "y", "z"][k], reste = dep[k], cran = 0.2;
        do {
          var pas = Math.abs(reste) > cran ? Math.sign(reste) * cran : reste; reste -= pas;
          var p = self.monde(o), q = new V3(p.x, p.y, p.z); q[axe] += pas; self.placer(o, q);
          miens.forEach(function (m) { autres.forEach(function (z) {
            var a = self.boite(m.o, m.c), b = self.boite(z.o, z.c), i, e = 1e-4; for (i = 0; i < (d2 ? 2 : 3); i++) if (a.max[i] <= b.min[i] + e || a.min[i] >= b.max[i] - e) return;
            var av = a.max[k] - b.min[k], ar = b.max[k] - a.min[k], c;
            if (pas > 0 || (pas === 0 && av < ar)) c = -av; else c = ar;
            if (Math.abs(c) > Math.abs(pas) + 0.35) return; // déjà dedans depuis un autre axe : un autre axe règle le cas
            var w = self.monde(o), n = new V3(w.x, w.y, w.z); n[axe] += c; self.placer(o, n); bloque[k] = Math.sign(-c) || 1; if (touches.indexOf(z) < 0) touches.push(z); reste = 0;
          }); });
        } while (Math.abs(reste) > 1e-9);
      });
      return { touches: touches, bloque: bloque };
    },
    marcher: function (cc, v) {
      var o = cc.objet, p = this.monde(o), tous = this.colliders(), r = this.glisser(o, [v.x, v.y, v.z || 0], false, tous), q = this.monde(o);
      cc.auSol = r.bloque[1] < 0; cc.vitesse = vMul(vAdd(q, p, -1), 1 / Math.max(this.dt, 1e-4));
    },
    physique: function () {
      var h = 0.02, self = this, tous = this.colliders(), touchesDe = [];
      this.objets.forEach(function (o) {
        if (!o.vivant || !self.actif(o)) return;
        o.comps.forEach(function (c) {
          var d2 = c.$type === "Rigidbody2D"; if (!d2 && c.$type !== "Rigidbody") return;
          if (c.cinematique) { if (c.cible) { self.placer(o, c.cible); c.cible = null; } else if (vLong(c.vel)) self.placer(o, vAdd(self.monde(o), c.vel, h)); return; }
          var g = d2 ? -9.81 * (c.gravite === undefined ? 1 : c.gravite) : c.gravite === false ? 0 : -9.81;
          c.vel = vAdd(c.vel, new V3(c.force.x / c.masse, c.force.y / c.masse + g, c.force.z / c.masse), h); c.force = new V3(0, 0, 0);
          if (c.frein) c.vel = vMul(c.vel, Math.max(0, 1 - c.frein * h));
          var dep = vMul(c.vel, h); if (c.cible) { dep = vAdd(c.cible, self.monde(o), -1); c.cible = null; }
          var r = self.glisser(o, [dep.x, dep.y, d2 ? 0 : dep.z], d2, tous);
          var v = new V3(c.vel.x, c.vel.y, c.vel.z); if (r.bloque[0] * v.x > 0) v.x = 0; if (r.bloque[1] * v.y > 0) v.y = 0; if (r.bloque[2] * v.z > 0) v.z = 0; c.vel = v;
          r.touches.forEach(function (z) { touchesDe.push([o, z.o, d2]); });
        });
      });
      // Contacts : déclencheurs (au moins un corps) et collisions
      var vus = {}, evt = function (genre, a, b, d2, autreA, autreB) { var cle = genre + a.id + "|" + b.id, nom = (vus[cle] ? null : self.contacts[cle] ? "Stay" : "Enter"); if (!nom) return; vus[cle] = [genre, a, b, d2, autreA, autreB]; self.prevenir(genre, nom, a, b, d2, autreA, autreB); };
      for (var i = 0; i < tous.length; i++) for (var j = i + 1; j < tous.length; j++) {
        var A = tous[i], B = tous[j]; if (A.d2 !== B.d2 || (!A.c.declencheur && !B.c.declencheur) || A.o === B.o || !A.o.vivant || !B.o.vivant) continue;
        var ca = this.corps(A.o), cb = this.corps(B.o); if (!ca && !cb || ca === cb) continue;
        var bonCorps = function (c) { return c && (A.d2 ? c.$type === "Rigidbody2D" : c.$type !== "Rigidbody2D"); }; if (!bonCorps(ca) && !bonCorps(cb)) continue;
        var a = this.boite(A.o, A.c), b = this.boite(B.o, B.c), ok = true; for (var k = 0; k < (A.d2 ? 2 : 3); k++) if (a.max[k] <= b.min[k] || a.min[k] >= b.max[k]) ok = false;
        if (ok) evt("Trigger", A.o, B.o, A.d2, A.c, B.c);
      }
      touchesDe.forEach(function (x) { var cle1 = "Collision" + x[1].id + "|" + x[0].id; if (!vus[cle1]) evt("Collision", x[0], x[1], x[2]); });
      Object.keys(this.contacts).forEach(function (cle) { if (!vus[cle]) { var c = self.contacts[cle]; if (c[1].vivant && c[2].vivant) self.prevenir(c[0], "Exit", c[1], c[2], c[3], c[4], c[5]); } });
      this.contacts = vus;
    },
    prevenir: function (genre, quand, a, b, d2, ca, cb) {
      var self = this, nom = "On" + genre + quand + (d2 ? "2D" : "");
      [[a, b, cb], [b, a, ca]].forEach(function (x) {
        var cible = x[0], corps = self.corps(cible), autre = x[2] || self.trouverComp(x[1], d2 ? "Collider2D" : "Collider"), arg = genre === "Trigger" ? autre : { $type: d2 ? "Collision2D" : "Collision", objet: x[1], collider: autre };
        var hotes = [cible]; if (corps && corps.objet !== cible) hotes.push(corps.objet);
        hotes.forEach(function (h) { h.comps.slice().forEach(function (c) { if (c.$classe && h.vivant && c.active) self.message(c, nom, [arg]); }); });
      });
      this.nettoyer();
    },
    nettoyer: function () { var self = this, l = this.aDetruire || []; this.aDetruire = []; l.forEach(function (x) { self.supprimer(x); }); },
    pourScripts: function (f) { var self = this; this.objets.slice().forEach(function (o) { if (!o.vivant || !self.actif(o)) return; o.comps.slice().forEach(function (c) { if (c.$classe && c.active && o.vivant) f(c); }); }); },

    /** Une image du jeu (dt en secondes). */
    avancer: function (dt) {
      if (this.erreurFatale || this.sceneChargee) return false;
      var self = this; this.dt = dt; this.image++; var d = dt * this.echelleTemps; this.temps += d;
      this.pourScripts(function (c) { if (!c.eveille) { c.eveille = true; self.message(c, "Awake"); } });
      this.pourScripts(function (c) { if (!c.demarre) { c.demarre = true; self.message(c, "Start"); } });
      this.reserve += d; var n = 0;
      while (this.reserve >= 0.02 - 1e-9 && n++ < 25) { this.reserve -= 0.02; this.enFixe = true; this.pourScripts(function (c) { self.message(c, "FixedUpdate"); }); this.enFixe = false; this.physique(); }
      this.pourScripts(function (c) { self.message(c, "Update"); });
      var dus = this.differes.filter(function (z) { return z.t <= self.temps + 1e-9; }); this.differes = this.differes.filter(function (z) { return z.t > self.temps + 1e-9; });
      dus.forEach(function (z) { if (z.detruire) { self.supprimer(z.detruire); return; } if (!z.c.objet.vivant) return; self.message(z.c, z.nom); if (z.rep) self.differes.push(Object.assign({}, z, { t: z.t + z.rep })); });
      this.pourScripts(function (c) { c.co.slice().forEach(function (co) { if (co.fin || co.image === self.image) return; if (co.quand > self.temps + 1e-9 || (co.apres && !co.apres.fin)) return; self.avancerCo(c, co); }); c.co = c.co.filter(function (z) { return !z.fin; }); });
      this.pourScripts(function (c) { self.message(c, "LateUpdate"); });
      this.nettoyer();
      this.avant = Object.assign({}, this.touches);
      return !this.erreurFatale;
    },
    /** Joue un scénario : { duree, fps, touches: [{ t, de, a }] } */
    scenario: function (s) {
      var fps = s.fps || 50, n = Math.min(3000, Math.round((s.duree || 2) * fps)), T = 0;
      for (var i = 0; i < n; i++) { var tt = {}; (s.touches || []).forEach(function (x) { if (T >= x.de - 1e-9 && T < x.a - 1e-9) tt[x.t] = true; }); this.touches = tt; if (!this.avancer(1 / fps)) break; T += 1 / fps; }
      return this;
    },
    trouver: function (nom) { return this.objets.filter(function (o) { return o.nom === nom; })[0] || null; },
  };
  var TOUCHE = { Jump: "espace", Interact: "e", Sprint: "maj", Attack: "clic", Crouch: "c" };
  function nomDe(e) { return e.k === "id" ? e.v : e.k === "mem" ? e.n : e.k === "call" ? (e.f.v || e.f.n) + (e.f.gen ? "<" + e.f.gen + ">" : "") + "()" : e.k === "par" ? nomDe(e.e) : ""; }
  function tours(v) { var f = function (a) { a = a % 360; return a < 0 ? a + 360 : a; }; return new V3(f(v.x), f(v.y), f(v.z)); }
  function hexCouleur(h) { var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h || "#ffffff") || [0, "ff", "ff", "ff"]; return new Couleur(parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255, 1); }
  function couleurHex(c) { return "#" + [c.r, c.g, c.b].map(function (x) { return ("0" + Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16)).slice(-2); }).join(""); }
  function nb(v) { v = Number(v); return Number.isFinite(v) ? Math.max(-1e6, Math.min(1e6, v)) : 0; }

  // =========================================================================================== projet : nettoyage
  var COMPOSANTS = ["SpriteRenderer", "MeshRenderer", "BoxCollider2D", "CircleCollider2D", "CapsuleCollider2D", "Rigidbody2D", "BoxCollider", "SphereCollider", "CapsuleCollider", "Rigidbody", "CharacterController", "AudioSource", "Animator", "TextMeshProUGUI", "Camera", "Light", "Script"];
  function trio(v, d) { v = Array.isArray(v) ? v : d; return [0, 1, 2].map(function (i) { return v[i] === undefined ? d[i] : nb(v[i]); }); }
  /** Copie sûre d'un projet envoyé par un élève (tailles limitées, champs connus seulement). */
  function propre(p) {
    p = p && typeof p === "object" ? p : {};
    var txt = function (v, n) { return String(v == null ? "" : v).slice(0, n || 60); }, scripts = {}, ids = {};
    Object.keys(p.scripts && typeof p.scripts === "object" ? p.scripts : {}).slice(0, 12).forEach(function (k) { if (/^[A-Za-z_]\w{0,39}$/.test(k) && k !== "__proto__" && k !== "constructor") scripts[k] = String(p.scripts[k] || "").slice(0, 8000); });
    var objets = (Array.isArray(p.objets) ? p.objets : []).slice(0, 80).filter(function (o) { return o && typeof o === "object" && o.id && !ids[o.id] && (ids[o.id] = 1); }).map(function (o) {
      var r = { id: txt(o.id, 30), nom: txt(o.nom, 40), tag: txt(o.tag || "Untagged", 30), pos: trio(o.pos, [0, 0, 0]), rot: trio(o.rot, [0, 0, 0]), ech: trio(o.ech, [1, 1, 1]), comps: [] };
      if (o.actif === false) r.actif = false; if (o.prefab) r.prefab = true; if (o.parent) r.parent = txt(o.parent, 30); if (o.fixe) r.fixe = true;
      (Array.isArray(o.comps) ? o.comps : []).slice(0, 12).forEach(function (c) {
        if (!c || COMPOSANTS.indexOf(c.t) < 0) return;
        var d = { t: c.t };
        Object.keys(c).slice(0, 20).forEach(function (k) { if (!/^[a-zA-Z]{1,20}$/.test(k) || ["t", "champs", "objet", "v", "co", "constructor", "prototype"].indexOf(k) >= 0) return; var v = c[k]; if (typeof v === "number") d[k] = nb(v); else if (typeof v === "boolean") d[k] = v; else if (typeof v === "string") d[k] = txt(v, 300); else if (Array.isArray(v)) d[k] = v.slice(0, 3).map(nb); });
        if (c.t === "Script") { d.nom = txt(c.nom, 40); d.champs = {}; Object.keys(c.champs && typeof c.champs === "object" ? c.champs : {}).slice(0, 20).forEach(function (k) { if (!/^[A-Za-z_\u00c0-\u024f][\w\u00c0-\u024f]{0,39}$/.test(k) || k === "__proto__" || k === "constructor") return; var v = c.champs[k], s = function (x) { return typeof x === "number" ? nb(x) : typeof x === "boolean" ? x : txt(x, 300); }; d.champs[k] = Array.isArray(v) ? v.slice(0, 20).map(s) : s(v); }); }
        r.comps.push(d);
      });
      return r;
    });
    return { objets: objets, scripts: scripts, scenes: (Array.isArray(p.scenes) ? p.scenes : []).slice(0, 10).map(function (s) { return txt(s, 40); }) };
  }

  // =========================================================================================== correction
  // Types de vérification :
  //   objet      nom, [prefab: true], [absent: true], [parent: nom]
  //   composant  objet, comp (« Script:Nom » pour un script), [absent]
  //   regle      objet, prop, val | min | max | valeurs ; prop : tag, nom, parent, x, y, z, echx, echy, echz, roty, rotz, ou « Composant.réglage »
  //   champ      objet, script, champ, val | min | max | vers (nom de l'objet relié)
  //   scene      nom (dans la Scene List)
  //   code       script, contient (expression régulière), [sans: true]
  //   joue       scenario, attend: [{ objet, prop: x|y|z|actif|texte|roty|param:Nom|couleur, val|min|max|contient } | { objet, detruit: true|false }
  //              | { console: "texte", [n], [absent] } | { scene: "Nom" } | { compte: "début du nom", min, max } | { son: true }], [erreurs: true = erreurs admises]
  //   fps        scenario, objet, prop : même résultat à 25 et à 100 images par seconde (et l'objet a bougé)
  function dans(v, x) { if (x.valeurs) return x.valeurs.indexOf(v) >= 0; if (x.val !== undefined) return typeof x.val === "number" ? Math.abs(Number(v) - x.val) <= (x.tol === undefined ? 0.011 : x.tol) : v === x.val; if (x.contient !== undefined) return String(v).toLowerCase().indexOf(String(x.contient).toLowerCase()) >= 0; if (x.min !== undefined && !(Number(v) >= x.min)) return false; if (x.max !== undefined && !(Number(v) <= x.max)) return false; return true; }
  var trouverObjet = function (p, nom, prefab) { return p.objets.filter(function (o) { return o.nom.trim().toLowerCase() === String(nom).toLowerCase() && (prefab === undefined || !!o.prefab === !!prefab); })[0] || null; };
  var compDe = function (o, t) { var s = /^Script:(.+)$/.exec(t); return o && o.comps.filter(function (c) { return s ? c.t === "Script" && c.nom === s[1] : c.t === t || (t === "Collider2D" || t === "Collider") && new RegExp("^(Box|Circle|Capsule|Sphere)" + t + "$").test(c.t); })[0] || null; };
  var DEFAUTS = { gravite: 1, declencheur: false, cinematique: false, ordre: 0, masse: 1, miroir: false };
  function propDe(p, o, prop) {
    var A = { x: ["pos", 0], y: ["pos", 1], z: ["pos", 2], echx: ["ech", 0], echy: ["ech", 1], echz: ["ech", 2], rotx: ["rot", 0], roty: ["rot", 1], rotz: ["rot", 2] }[prop]; if (A) return o[A[0]][A[1]];
    if (prop === "tag" || prop === "nom") return o[prop]; if (prop === "actif") return o.actif !== false; if (prop === "parent") { var q = p.objets.filter(function (z) { return z.id === o.parent; })[0]; return q ? q.nom : ""; }
    var m = /^(.+)\.(\w+)$/.exec(prop), c = m && compDe(o, m[1]); if (!c) return undefined; var v = c[m[2]]; if (m[2] === "gravite" && c.t === "Rigidbody") return v !== false; return v === undefined ? DEFAUTS[m[2]] : v;
  }
  function etatDe(m, o, prop) {
    var w = m.monde(o); if (prop === "x" || prop === "y" || prop === "z") return w[prop]; if (prop === "actif") return m.actif(o); if (prop === "roty") return m.rotMonde(o).y; if (prop === "rotz") return m.rotMonde(o).z; if (prop === "tag") return o.tag;
    if (prop === "echx" || prop === "echy") return o.ech[prop.slice(3)]; if (prop === "texte") { var t = m.trouverComp(o, "TMP_Text"); return t ? t.texte || "" : ""; } if (prop === "couleur") { var r = m.trouverComp(o, "Renderer"); return r ? r.couleur : ""; } if (prop === "miroir") { var s = m.trouverComp(o, "SpriteRenderer"); return !!(s && s.miroir); }
    if (/^param:/.test(prop)) { var a = m.trouverComp(o, "Animator"); return a ? a.params[prop.slice(6)] : undefined; }
  }
  function verifier(t, projet) {
    var p = propre(projet), compil = compiler(p.scripts), jeux = {};
    var jouer = function (sc, fps) { var cle = JSON.stringify([sc, fps]); if (!jeux[cle]) { var m = new Machine(p, { vue: t.vue }); jeux[cle] = m.erreurFatale ? m : m.scenario(fps ? Object.assign({}, sc, { fps: fps }) : sc); } return jeux[cle]; };
    var une = function (v) {
      var o, c, m, x;
      switch (v.type) {
        case "objet": o = trouverObjet(p, v.nom, v.prefab === undefined ? false : v.prefab); if (v.absent) return !o; return !!o && (!v.parent || propDe(p, o, "parent") === v.parent);
        case "composant": o = trouverObjet(p, v.objet, v.prefab); return !!o && !!compDe(o, v.comp) !== !!v.absent;
        case "regle": o = trouverObjet(p, v.objet, v.prefab); if (!o) return false; x = propDe(p, o, v.prop); return x !== undefined && dans(x, v);
        case "champ": o = trouverObjet(p, v.objet, v.prefab); c = compDe(o, "Script:" + v.script); if (!c) return false; x = c.champs[v.champ]; if (x === undefined) { var d = champsInspector(compil, v.script).filter(function (z) { return z.nom === v.champ; })[0]; x = d && d.def; } if (v.vers) { var q = p.objets.filter(function (z) { return "@" + z.id === x; })[0]; return !!q && q.nom === v.vers; } return x !== undefined && dans(x, v);
        case "scene": return p.scenes.indexOf(v.nom) >= 0;
        case "code": { var src = (p.scripts[v.script] || "").replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " "); if (!src || compil.erreurs.length) return false; return new RegExp(v.contient).test(src) === !v.sans; }
        case "joue": m = jouer(v.scenario || { duree: 1 }); if (m.compil.erreurs.length) return { msg: m.compil.erreurs[0].texte() }; if (m.nbErreurs && !v.erreurs) return { msg: m.derniereErreur.texte() };
          return (v.attend || []).every(function (a) {
            if (a.console !== undefined) { var n = m.console.filter(function (l) { return l.texte.toLowerCase().indexOf(a.console.toLowerCase()) >= 0; }).length; return a.absent ? n === 0 : a.n !== undefined ? n === a.n : n > 0; }
            if (a.scene !== undefined) return m.sceneChargee === (a.scene || null); if (a.son) return m.sons > 0;
            if (a.compte !== undefined) { var k = m.objets.filter(function (z) { return z.vivant && z.nom.indexOf(a.compte) === 0; }).length; return dans(k, a); }
            var ob = m.trouver(a.objet); if (!ob) return false; if (a.detruit !== undefined) return !ob.vivant === a.detruit; if (!ob.vivant && a.prop !== "actif") return false; return dans(etatDe(m, ob, a.prop), a);
          });
        case "fps": { var l = jouer(v.scenario, 25), r = jouer(v.scenario, 100); if (l.compil.erreurs.length) return { msg: l.compil.erreurs[0].texte() }; if (l.nbErreurs) return { msg: l.derniereErreur.texte() }; var a = l.trouver(v.objet), b = r.trouver(v.objet), z = trouverObjet(p, v.objet, false); if (!a || !b || !z) return false; var va = etatDe(l, a, v.prop), vb = etatDe(r, b, v.prop), v0 = propDe(p, z, v.prop); return Math.abs(va - v0) > 0.3 && Math.abs(va - vb) <= Math.max(0.15, Math.abs(va - v0) * 0.08); }
      }
      return false;
    };
    return { vide: !p.objets.length && !Object.keys(p.scripts).length, resultats: (t.verifs || []).map(function (v) { var r = une(v), ok = r === true; return { ok: ok, message: v.message + (r && r.msg ? " " + r.msg : ""), garde: !!v.garde }; }) };
  }

  var AstroMoteur = {
    compiler: compiler, champsInspector: champsInspector, Machine: Machine, verifier: verifier, propre: propre, nettoyer: propre, Erreur: Erreur, COMPOSANTS: COMPOSANTS, TYPES: TYPES, MESSAGES: MESSAGES,
    herite: function (compil, t, de) { return descend(compil ? compil.classes : {}, t, de); }, element: element,
  };
  root.AstroMoteur = AstroMoteur;
  if (typeof module !== "undefined" && module.exports) module.exports = AstroMoteur;
})(typeof globalThis !== "undefined" ? globalThis : this);
