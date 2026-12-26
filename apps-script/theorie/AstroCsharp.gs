// AstroCsharp.gs — COPIE AUTOMATIQUE de modules/programmation/js/moteur/astro-csharp.js (ne pas modifier ici : lancer node tools/sync-engine.js)
/*
 * astro-csharp.js — Moteur C# des planètes C# (galaxie des 5e) et POO (galaxie des 6e) : compilateur et exécution d'un sous-ensemble de C#.
 * Écrit pour la plateforme, sans dépendance ; le même fichier tourne dans le navigateur (atelier) et dans Apps Script
 * (AstroCsharp.gs, copie automatique : node tools/sync-engine.js).
 *
 *   code → découpage → analyse → vérification des TYPES (erreurs CSxxxx en français, comme un vrai compilateur) → exécution
 *
 * Langage : instructions de premier niveau ou class Program { static void Main() }, espaces de noms, using ;
 * int, long, double, float, decimal, bool, char, string, var, const ; opérateurs, conversions, chaînes interpolées ;
 * if, switch, ?:, while, do, for, foreach, break, continue, try/catch ; tableaux T[], T[,], T[][] ;
 * méthodes (void ou avec retour, surcharge, valeurs par défaut, ref, out), fonctions locales, champs statiques ;
 * Console, Math, Convert, Random, Array, string, char, Thread.Sleep.
 * Pas de classes d'objets, de listes ni de LINQ (hors programme des 5e) : un message le dit clairement.
 *
 * Option « objets » (planète POO des 6e) : classes, attributs, propriétés, constructeurs, private / protected / public, static, readonly,
 * enum, héritage, virtual / override / abstract, interfaces, is / as, List<T>, Dictionary<K, V>, exceptions personnelles.
 * Section « Objets » plus bas. Pas de LINQ, de lambda, de types génériques personnels ni de struct.
 *   .types : description des classes (diagramme de classes) ; .etapes[i].tas : objets en mémoire (pas à pas) ; .images : arène animée.
 *
 * Culture : français de Belgique, comme sur les PC des élèves. Dans le CODE : 3.5 ; à l'ÉCRAN et au CLAVIER : 3,5.
 *
 * Saisie : l'exécution est directe (sans générateurs). Quand ReadLine n'a plus de réponse, elle s'arrête ; donnerSaisie()
 * ajoute la réponse et rejoue le programme depuis le début (même tirage de Random) : l'atelier n'affiche que la suite.
 *
 * Machine(code, { scenario: { entrees: [] }, interactif, trace, graine, maxPas })
 *   .erreurs [{ code, message, ligne, col, colFin, conseil }], .avertissements, .erreur (première erreur, .texte()),
 *   .evenements [{ t, txt, coul, fond, saisie } | { t, efface }], .attenteSaisie, .etapes (pas à pas), .lignesSortie()
 * verifier(tache, reponse, opts) : même résultat que AstroPython.verifier ; types de vérification :
 *   { type: "sortie", scenario?: { entrees }, attendu: [lignes], contient?, exact?, ignorerCasse? }
 *   { type: "variable", nom, typ?, valeur?, scenario? }            variable du programme principal à la fin
 *   { type: "fonction", nom, params?: ["int"…], retour?: "int"|"void", appels: [{ args, retour?, sortie?, apres?: { "0": valeur } }] }
 *   { type: "structure", contient: "for"|"while"|"methode:Nom"|"commentaire:Nom"|"appel:Console.ReadLine"…, min?, max? }
 *   { type: "sansErreur", scenario? }
 *   { type: "classe", nom, genre?, parent?, abstraite?, interfaces?, membres?: [{ g: "attribut"|"propriete"|"champ"|"methode"|"constructeur", nom, t?, params?, acces?, stat? }] }
 *   { type: "test", code, attendu: [lignes], scenario? }           le programme principal est remplacé par « code », avec les classes de l'élève
 *   { type: "refus", code, erreurs: ["CS0122"…] }                  « code » ne doit PAS compiler avec les classes de l'élève (ex. attribut privé)
 *   { type: "arene", scenario? }                                   mission de tache.arene réussie : voir bilanArene
 */
(function (root) {
  "use strict";

  // =====================================================================================================
  // Erreurs
  // =====================================================================================================
  function ErreurCs(code, message, ligne, col, colFin, conseil) {
    this.code = code; this.message = message; this.ligne = ligne || 0; this.col = col || 0; this.colFin = colFin || 0; this.conseil = conseil || "";
  }
  ErreurCs.prototype.texte = function () {
    return (this.ligne ? "Ligne " + this.ligne + " : " : "") + (this.code && this.code !== "ATELIER" ? this.code + " — " : "") + this.message + (this.conseil ? " 💡 " + this.conseil : "");
  };
  // Exception du programme de l'élève (à l'exécution)
  function ExceptionCs(nom, message, conseil) { this.nom = nom; this.message = message; this.conseil = conseil || ""; }
  var SUSPENS = { suspens: true };
  var FIN_DOUCE = { finDouce: true };

  function possede(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function distance(a, b) {
    var p = []; for (var j = 0; j <= b.length; j++) p[j] = j;
    for (var i = 1; i <= a.length; i++) { var q = [i]; for (j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
    return p[b.length];
  }
  function proche(nom, liste) {
    var meilleur = "", score = 3;
    liste.forEach(function (x) { var d = x.toLowerCase() === nom.toLowerCase() ? 0.5 : distance(nom, x); if (d < score && x !== nom && d < Math.max(1, nom.length * 0.5)) { score = d; meilleur = x; } });
    return meilleur;
  }
  function vide() { return Object.create(null); }
  /** Registre des types du programme en cours (option « objets ») : { types, m, suites } ; null pour le C# des 5e. */
  var REG = null;

  /** Compte « commentaire:Nom » : une vraie phrase (4 mots, pas du code mis de côté) juste au-dessus de la méthode ou en tête de son corps. */
  function commentees(source, methodes, compte) {
    if (!methodes.length) return;
    var js = decouper(source), co = js.comm, plein = {};
    js.forEach(function (j) { plein[j.l] = true; });
    methodes.forEach(function (x) {
      var t = [], l = x.j.l - 1;
      for (; l > 0 && !plein[l]; l--) if (co[l]) t.push(co[l]);
      for (l = x.j.l; l <= x.j.l + 2; l++) if (co[l]) t.push(co[l]);
      t = t.filter(function (y) { return !/[;{}]\s*$/.test(y) && !/^Écris ton programme ici/.test(y); }).join(" ").replace(/<[^>]*>/g, " ");
      if ((t.match(/[A-Za-zÀ-ÿ0-9']+/g) || []).length >= 4) compte["commentaire:" + x.nom] = 1;
    });
  }

  // =====================================================================================================
  // Découpage en jetons
  // =====================================================================================================
  var MOTS = vide();
  ("abstract as base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new null object operator out override params private protected public readonly ref return sbyte sealed short sizeof static string struct switch this throw true try typeof uint ulong unsafe ushort using virtual void volatile while").split(" ").forEach(function (m) { MOTS[m] = true; });
  var OPS = ["<<=", ">>=", "??=", "=>", "==", "!=", "<=", ">=", "&&", "||", "??", "++", "--", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<", "::", "..",
    "+", "-", "*", "/", "%", "=", "<", ">", "!", "~", "?", ":", ";", ",", ".", "(", ")", "[", "]", "{", "}", "&", "|", "^"];
  var ECHAPPE = { n: "\n", t: "\t", r: "\r", "0": "\0", "\\": "\\", "'": "'", '"': '"', a: "\x07", b: "\b", f: "\f", v: "\v", e: "\x1b" };
  var reId = /[A-Za-z_\u00c0-\u024f]/, reIdSuite = /[A-Za-z0-9_\u00c0-\u024f]/;

  function decouper(src, ligne0, col0) {
    var i = 0, l = ligne0 || 1, debutLigne = -(col0 || 0), jetons = [], n = src.length;
    jetons.comm = {}; // commentaires, par ligne
    function err(code, msg, conseil, d) { return new ErreurCs(code, msg, l, (d === undefined ? i : d) - debutLigne + 1, i - debutLigne + 2, conseil); }
    function echappement() { // i est sur la barre oblique inverse
      var c = src[i + 1];
      if (c === "u") { var h = src.substr(i + 2, 4); if (!/^[0-9a-fA-F]{4}$/.test(h)) throw err("CS1009", "Séquence d'échappement non reconnue"); i += 6; return String.fromCharCode(parseInt(h, 16)); }
      if (c === undefined || ECHAPPE[c] === undefined) throw err("CS1009", "Séquence d'échappement non reconnue", "Pour écrire une barre oblique inverse dans un texte, double-la : \\\\.");
      i += 2; return ECHAPPE[c];
    }
    function pousser(k, v, d, extra) {
      var j = { k: k, v: v, l: l, c: d - debutLigne + 1, f: i - debutLigne + 1 };
      if (extra) for (var x in extra) j[x] = extra[x];
      jetons.push(j);
    }
    while (i < n) {
      var c = src[i], d = i;
      if (c === "\n") { i++; l++; debutLigne = i; continue; }
      if (/\s/.test(c) || c === "\ufeff") { i++; continue; }
      if (c === "/" && src[i + 1] === "/") { while (i < n && src[i] !== "\n") i++; jetons.comm[l] = src.slice(d, i).replace(/^\/+/, "").trim(); continue; }
      if (c === "/" && src[i + 1] === "*") {
        var lc = l, cc = i - debutLigne + 1; i += 2;
        while (i < n && !(src[i] === "*" && src[i + 1] === "/")) { if (src[i] === "\n") { l++; debutLigne = i + 1; } i++; }
        if (i >= n) throw new ErreurCs("CS1035", "Fin de fichier trouvée, '*/' attendu", lc, cc, cc + 2, "Un commentaire /* … doit se terminer par */.");
        i += 2; src.slice(d + 2, i - 2).split("\n").forEach(function (t, k) { jetons.comm[lc + k] = t.replace(/^[\s*]+/, "").trim(); }); continue;
      }
      if (c === "#" && /^\s*$/.test(src.slice(Math.max(0, debutLigne), i))) { while (i < n && src[i] !== "\n") i++; continue; } // #region…
      if (/[“”„«»‘’]/.test(c)) { i++; throw err("CS1056", "Caractère '" + c + "' inattendu", "Utilise les guillemets droits du clavier : \" pour un texte, ' pour un seul caractère.", d); }
      // chaînes : "…", @"…", $"…", $@"…"
      var m = /^(\$@|@\$|\$|@)?"/.exec(src.substr(i, 3));
      if (m) {
        var pre = m[1] || "", verb = pre.indexOf("@") >= 0, interp = pre.indexOf("$") >= 0;
        if (src.substr(i + pre.length, 3) === '"""') throw err("ATELIER", "Les textes entre triples guillemets ne sont pas disponibles ici", "Utilise des guillemets normaux : \"…\".");
        i += pre.length + 1;
        var parties = [], tampon = "", ferme = false, l0 = l, deb0 = debutLigne;
        while (i < n) {
          var x = src[i];
          if (x === '"') { if (verb && src[i + 1] === '"') { tampon += '"'; i += 2; continue; } ferme = true; i++; break; }
          if (x === "\n") { if (!verb) break; tampon += "\n"; i++; l++; debutLigne = i; continue; }
          if (x === "\\" && !verb) { tampon += echappement(); continue; }
          if (interp && x === "{") {
            if (src[i + 1] === "{") { tampon += "{"; i += 2; continue; }
            if (tampon) { parties.push({ txt: tampon }); tampon = ""; }
            var a = i + 1, prof = 0, virg = -1, deux = -1, q = a, dansCh = "";
            for (; q < n; q++) {
              var y = src[q];
              if (y === "\n" && !verb) break;
              if (dansCh) { if (y === "\\") q++; else if (y === dansCh) dansCh = ""; continue; }
              if (y === '"' || y === "'") { if (deux >= 0) break; dansCh = y; continue; }
              if (y === "(" || y === "[" || y === "{") prof++;
              else if (y === ")" || y === "]") prof--;
              else if (y === "}") { if (!prof) break; prof--; }
              else if (y === "," && !prof && virg < 0 && deux < 0) virg = q;
              else if (y === ":" && !prof && deux < 0) deux = q;
            }
            if (src[q] !== "}") throw err("CS8076", "Accolade fermante '}' manquante dans le texte interpolé", "Chaque { d'un texte $\"…\" doit avoir sa }.");
            var finE = virg >= 0 ? virg : deux >= 0 ? deux : q, exprSrc = src.slice(a, finE);
            if (!exprSrc.trim()) { i = q; throw err("CS1733", "Expression attendue", "Écris une variable ou un calcul entre { et }."); }
            parties.push({ jetons: decouper(exprSrc, l, a - debutLigne), align: virg >= 0 ? src.slice(virg + 1, deux >= 0 ? deux : q).trim() : "", format: deux >= 0 ? src.slice(deux + 1, q) : "" });
            i = q + 1; continue;
          }
          if (interp && x === "}") { if (src[i + 1] === "}") { tampon += "}"; i += 2; continue; } throw err("CS8086", "Une accolade '}' doit être doublée dans un texte interpolé", "Pour afficher une accolade, écris }}."); }
          tampon += x; i++;
        }
        if (!ferme) throw new ErreurCs("CS1010", "Saut de ligne dans une constante : le guillemet fermant manque", l0, d - deb0 + 1, i - debutLigne + 1, "Termine ton texte par un guillemet \" sur la même ligne.");
        if (tampon || !parties.length) parties.push({ txt: tampon });
        if (interp) pousser("interp", null, d, { parties: parties }); else pousser("str", parties[0].txt, d);
        continue;
      }
      if (c === "$" || c === "@") { i++; if (c === "@" && reId.test(src[i] || "")) continue; throw err("CS1056", "Caractère '" + c + "' inattendu", c === "$" ? "Le $ se place juste devant le guillemet : $\"…\"." : "", d); }
      if (c === "'") {
        i++;
        var val = "";
        if (src[i] === "'") { i++; throw err("CS1011", "Littéral caractère vide", "Il faut exactement un caractère entre les apostrophes ; un texte vide s'écrit \"\".", d); }
        while (i < n && src[i] !== "'" && src[i] !== "\n") { if (src[i] === "\\") val += echappement(); else val += src[i++]; }
        if (src[i] !== "'") throw err("CS1010", "Saut de ligne dans une constante : l'apostrophe fermante manque", "Un caractère s'écrit entre deux apostrophes : 'A'.", d);
        i++;
        if (val.length !== 1) throw err("CS1012", "Trop de caractères dans le littéral caractère", "Les apostrophes servent à UN caractère ('A'). Pour un texte, utilise les guillemets : \"" + val + "\".", d);
        pousser("char", val.charCodeAt(0), d); continue;
      }
      if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] || ""))) {
        var mm = /^0[xX]([0-9a-fA-F_]+)([lL]?)|^0[bB]([01_]+)/.exec(src.slice(i, i + 80));
        if (mm) { i += mm[0].length; var vv = parseInt((mm[1] || mm[3]).replace(/_/g, ""), mm[1] ? 16 : 2); pousser(mm[2] ? "long" : "int", mm[2] ? BigInt(vv) : vv | 0, d); continue; }
        mm = /^(\d[\d_]*)?(\.\d[\d_]*)?([eE][+-]?\d+)?([lLdDfFmM]?)/.exec(src.slice(i, i + 80));
        var brut = ((mm[1] || "") + (mm[2] || "") + (mm[3] || "")).replace(/_/g, ""), suf = mm[4].toLowerCase();
        i += mm[0].length;
        if (reId.test(src[i] || "")) { while (reIdSuite.test(src[i] || "")) i++; throw err("CS1001", "Identificateur attendu", "Un nom ne peut pas commencer par un chiffre.", d); }
        if (suf === "m") pousser("decimal", decDe(brut), d);
        else if (suf === "f") pousser("float", Math.fround(Number(brut)), d);
        else if (suf === "d" || mm[2] || mm[3]) pousser("double", Number(brut), d);
        else {
          var b = BigInt(brut);
          if (suf === "l" || b > BigInt(2147483648)) { if (b > MAX_LONG) throw err("CS1021", "La constante intégrale est trop grande", "", d); pousser("long", b, d); }
          else pousser("int", Number(b), d);
        }
        continue;
      }
      if (reId.test(c)) {
        while (i < n && reIdSuite.test(src[i])) i++;
        var mot = src.slice(d, i);
        pousser(MOTS[mot] ? "mot" : "id", mot, d); continue;
      }
      var op = null;
      for (var o = 0; o < OPS.length; o++) if (src.substr(i, OPS[o].length) === OPS[o]) { op = OPS[o]; break; }
      if (!op) { i++; throw err("CS1056", "Caractère '" + c + "' inattendu", "", d); }
      i += op.length; pousser("op", op, d);
    }
    jetons.push({ k: "fin", v: "", l: l, c: i - debutLigne + 1, f: i - debutLigne + 1 });
    return jetons;
  }

  // =====================================================================================================
  // Analyse (arbre)
  // =====================================================================================================
  function ensemble(txt) { var o = vide(); txt.split(" ").forEach(function (x) { o[x] = 1; }); return o; }
  var TYPES_BASE = ensemble("int long float double decimal bool char string");
  var TYPES_ABSENTS = ensemble("byte sbyte short ushort uint ulong object");
  var ALIAS = vide(); ALIAS.String = "string"; ALIAS.Int32 = "int"; ALIAS.Int64 = "long"; ALIAS.Double = "double"; ALIAS.Single = "float"; ALIAS.Decimal = "decimal"; ALIAS.Boolean = "bool"; ALIAS.Char = "char";
  var TYPES_AUTRES = ensemble("Random ConsoleColor ConsoleKeyInfo Exception FormatException DivideByZeroException IndexOutOfRangeException OverflowException ArgumentException ArgumentNullException ArgumentOutOfRangeException InvalidOperationException InvalidCastException NullReferenceException KeyNotFoundException NotImplementedException");
  var HORS_PROGRAMME = vide(); HORS_PROGRAMME.List = HORS_PROGRAMME.ArrayList = "une liste"; HORS_PROGRAMME.Dictionary = "un dictionnaire"; HORS_PROGRAMME.Stack = "une pile"; HORS_PROGRAMME.Queue = "une file"; HORS_PROGRAMME.HashSet = "un ensemble"; HORS_PROGRAMME.Tuple = "un tuple";
  var MODIFS = ensemble("public private internal protected static readonly sealed abstract virtual override unsafe extern");

  /** opts (planète POO) : { types } = noms des classes, interfaces et enum déclarés dans le programme. */
  function Analyseur(jetons, opts) { this.t = jetons; this.p = 0; this.opts = opts || null; this.objets = !!opts; this.types = opts ? opts.types : vide(); }
  Analyseur.prototype = {
    j: function (k) { return this.t[Math.min(this.p + (k || 0), this.t.length - 1)]; },
    est: function (v, k) { var x = this.j(k); return (x.k === "op" || x.k === "mot") && x.v === v; },
    estId: function (v, k) { var x = this.j(k); return x.k === "id" && (v === undefined || x.v === v); },
    err: function (code, msg, conseil, j) { j = j || this.j(); return new ErreurCs(code, msg, j.l, j.c, Math.max(j.f, j.c + 1), conseil); },
    prendre: function (v) { if (this.est(v)) { return this.t[this.p++]; } return null; },
    attendre: function (v) {
      if (this.est(v)) return this.t[this.p++];
      var prec = this.t[Math.max(0, this.p - 1)], ici = this.j();
      var code = { ";": "CS1002", ")": "CS1026", "}": "CS1513", "{": "CS1514" }[v] || "CS1003";
      var conseil = { ";": "Chaque instruction se termine par un point-virgule.", ")": "Une parenthèse ouverte doit être refermée.", "}": "Chaque { doit avoir sa } : compte tes accolades.", "{": "Un bloc de code commence par une accolade {." }[v] || "";
      if (v === ";" && ici.k === "op" && ici.v === ":") conseil = "Les deux-points ne servent qu'après case, dans ? : et dans les textes interpolés.";
      if (v === ")" && ici.v === ";") conseil = "Il manque une parenthèse fermante avant le point-virgule.";
      if (v === ";" && ici.v === ")") conseil = "Il y a une parenthèse fermante en trop.";
      // Comme le vrai compilateur : l'erreur est montrée juste après le dernier mot écrit
      throw new ErreurCs(code, "'" + v + "' attendu" + (v === ";" ? "" : "e"), prec.l, Math.max(1, prec.f - 1), prec.f + 1, conseil);
    },
    nom: function () {
      var x = this.j();
      if (x.k !== "id") throw this.err("CS1001", "Identificateur attendu", x.k === "mot" ? "« " + x.v + " » est un mot réservé de C# : choisis un autre nom." : x.k === "int" || x.k === "double" ? "Un nom ne peut pas commencer par un chiffre." : "Il manque un nom ici.");
      this.p++; return x;
    },
    // --- types -------------------------------------------------------------
    crochetsType: function (k) { // à la position k : [] ou [,] … → { txt, k }
      var txt = "";
      while (this.est("[", k)) { var q = k + 1, v = 0; while (this.est(",", q)) { v++; q++; } if (!this.est("]", q)) break; txt += "[" + ",".repeat(v) + "]"; k = q + 1; }
      return { txt: txt, k: k };
    },
    /** Lit un type à la position courante + k sans avancer : { t, k (après) } ou null. */
    voirType: function (k) {
      var x = this.j(k), b = null;
      if (x.k === "mot" && (TYPES_BASE[x.v] || TYPES_ABSENTS[x.v] || x.v === "void")) b = x.v;
      else if (x.k === "id") {
        if (x.v === "System" && this.est(".", k + 1)) { k += 2; x = this.j(k); if (x.k !== "id") return null; }
        b = ALIAS[x.v] || x.v;
        if (this.objets && GENERIQUES[x.v] && this.est("<", k + 1)) return this.voirGenerique(k);
        if (HORS_PROGRAMME[x.v] && this.est("<", k + 1)) return { t: b, k: k + 1, hors: x };
      } else return null;
      k++;
      if (this.est("?", k)) { // string? : accepté ; int? : hors programme
        if (b === "string" && !this.est("[", k + 1)) k++;
        else if (this.objets && x.k === "id" && this.apresPoint(k + 1)) k++; // Robot? r : référence qui peut valoir null
        else if (x.k === "mot" && this.estId(undefined, k + 1) && (this.est("=", k + 2) || this.est(";", k + 2))) return { t: b, k: k + 1, nullable: x };
      }
      var cr = this.crochetsType(k);
      k = cr.k; if (this.est("?", k) && cr.txt) k++;
      return { t: b + cr.txt, k: k };
    },
    type: function () {
      var j = this.j(), r = this.voirType(0);
      if (!r) throw this.err("CS1031", "Type attendu", "Il faut un type ici : int, double, string, bool…");
      this.controlerType(r, j);
      this.p += r.k; return r.t;
    },
    controlerType: function (r, j) {
      if (r.hors) throw this.err("ATELIER", "« " + r.hors.v + " » (" + HORS_PROGRAMME[r.hors.v] + ") n'est pas au programme de cette planète", "Utilise un tableau : int[] nombres = new int[10];", r.hors);
      if (r.nullable) throw this.err("ATELIER", "Les types « " + r.t + "? » ne sont pas disponibles dans cet atelier", "Enlève le point d'interrogation.", r.nullable);
      var b = r.t.replace(/\[.*$/, "");
      if (this.objets && r.bases) { var self = this; r.bases.forEach(function (x) { self.controlerType({ t: x.t }, x.j); }); return; }
      if (this.objets && (this.types[b] || b === "object")) return;
      if (this.objets && GENERIQUES[b]) throw this.err("CS0305", "L'utilisation du type générique '" + b + "' requiert " + (b === "List" ? "un argument de type" : "deux arguments de type"), b === "List" ? "Précise ce que contient la liste : List<int>, List<Robot>…" : "Dictionary<string, int>", j);
      if (TYPES_ABSENTS[b]) throw this.err("ATELIER", "Le type « " + b + " » n'est pas disponible dans cet atelier", "Utilise int (entiers), long (très grands entiers) ou double (nombres à virgule).", j);
      if (!TYPES_BASE[b] && !TYPES_AUTRES[b] && b !== "var" && b !== "void") {
        var p = proche(b, Object.keys(TYPES_BASE).concat(Object.keys(TYPES_AUTRES), "var", Object.keys(this.types)));
        throw this.err("CS0246", "Le nom de type '" + b + "' est introuvable", !p && this.objets ? "Aucune classe ne porte ce nom : écris-la, ou vérifie l'orthographe." : p ? "Voulais-tu écrire « " + p + " » ? C# distingue les majuscules des minuscules." : "Les types de base sont int, double, bool, char et string.", j);
      }
    },
    // --- programme ---------------------------------------------------------
    programme: function () {
      var prog = { instr: [], classes: [] };
      while (this.est("using") && !this.est("(", 1)) {
        this.p++; this.prendre("static");
        this.nom(); while (this.prendre(".")) this.nom();
        this.attendre(";");
      }
      this.corpsProgramme(prog, false);
      return prog;
    },
    corpsProgramme: function (prog, dansEspace) {
      while (this.j().k !== "fin" && !(dansEspace && this.est("}"))) {
        if (this.est("namespace")) {
          this.p++; this.nom(); while (this.prendre(".")) this.nom();
          if (this.prendre(";")) { this.corpsProgramme(prog, false); return; }
          this.attendre("{"); this.corpsProgramme(prog, true); this.attendre("}"); continue;
        }
        var k = 0; while (this.j(k).k === "mot" && MODIFS[this.j(k).v]) k++;
        if (this.est("class", k) || this.est("struct", k) || this.est("enum", k) || this.est("interface", k)) {
          if (this.objets && !this.est("struct", k)) { var mc = {}; for (; k > 0; k--) mc[this.t[this.p++].v] = 1; prog.classes.push(this.typeObjet(mc)); continue; }
          if (!this.est("class", k)) throw this.err("ATELIER", "« " + this.j(k).v + " » n'est pas au programme de cette planète", "", this.j(k));
          this.p += k; prog.classes.push(this.classe()); continue;
        }
        if (this.est("using")) throw this.err("CS1529", "Une clause using doit précéder tous les autres éléments", "Place les lignes using tout en haut du programme.");
        if (this.est("}")) throw this.err("CS1022", "Définition de type ou d'espace de noms, ou fin de fichier attendue", "Il y a une accolade } de trop.");
        if (prog.classes.length) throw this.err("CS8803", "Les instructions de premier niveau doivent précéder les déclarations de types", "Place ce code avant la classe, ou dans une méthode de la classe.");
        prog.instr.push(this.instruction());
      }
    },
    classe: function () {
      this.attendre("class"); var n = this.nom(), c = { nom: n.v, l: n.l, j: n, methodes: [], champs: [] };
      if (this.est(":") || this.est("<")) throw this.err("ATELIER", "L'héritage et les types génériques ne sont pas au programme de cette planète", "");
      this.attendre("{");
      while (!this.est("}")) {
        if (this.j().k === "fin") this.attendre("}");
        var mods = {}; while (this.j().k === "mot" && (MODIFS[this.j().v] || this.j().v === "const")) mods[this.t[this.p++].v] = 1;
        if (this.estId(c.nom) && this.est("(", 1)) throw this.err("ATELIER", "Les constructeurs et les objets sont au programme des 6e", "Ici, écris des méthodes static.");
        if (this.est("class")) throw this.err("ATELIER", "Une classe dans une classe n'est pas au programme de cette planète", "Place-la en dehors, ou n'utilise qu'une seule classe.");
        var x = this.j();
        if ((x.k === "mot" && /^(for|foreach|while|if|do|switch|return|try|break)$/.test(x.v)) || (x.k === "id" && (this.est(".", 1) || this.est("=", 1) || this.est("(", 1)))) throw this.err("CS1519", "Jeton '" + x.v + "' non valide dans une déclaration de membre de classe", "Une instruction doit être dans une méthode, par exemple Main. Vérifie aussi que tu n'as pas fermé une accolade trop tôt.");
        var t = this.type(), nm = this.nom();
        if (this.est("(")) c.methodes.push(this.finMethode(t, nm, mods));
        else {
          if (this.est("{") || this.est("=>")) throw this.err("ATELIER", "Les propriétés sont au programme des 6e", "");
          for (;;) { c.champs.push({ t: t, nom: nm.v, j: nm, ini: this.prendre("=") ? this.valeurInitiale() : null, stat: !!mods["static"] || !!mods["const"], cst: !!mods["const"] }); if (!this.prendre(",")) break; nm = this.nom(); }
          this.attendre(";");
        }
      }
      this.attendre("}"); this.prendre(";");
      return c;
    },
    finParams: function () { // ( … ) d'une méthode ou d'un constructeur
      var l = [];
      this.attendre("(");
      if (!this.est(")")) do {
        var mode = "";
        if (this.est("ref") || this.est("out")) mode = this.t[this.p++].v;
        if (this.est("params") || this.est("in") || this.est("this")) throw this.err("ATELIER", "« " + this.j().v + " » n'est pas disponible dans cet atelier", "");
        if (this.estId() && (this.est(",", 1) || this.est(")", 1))) throw this.err("CS1001", "Identificateur attendu", "Chaque paramètre a un type ET un nom : int " + this.j().v + ".", this.j(1));
        var pt = this.type(), pn = this.nom(), def = null;
        if (this.prendre("=")) def = this.expr();
        l.push({ t: pt, nom: pn.v, j: pn, mode: mode, def: def });
      } while (this.prendre(","));
      this.attendre(")");
      return l;
    },
    finMethode: function (t, nm, mods) {
      var m = { nom: nm.v, j: nm, l: nm.l, t: t, stat: !!mods["static"], params: this.finParams(), corps: null };
      if (this.prendre("=>")) { var e = this.expr(); m.corps = { k: "bloc", l: nm.l, corps: [t === "void" ? { k: "expr", e: e, l: e.l } : { k: "return", e: e, l: e.l, j: e.j }], fin: nm.l }; this.attendre(";"); return m; }
      if (mods.sansCorps && this.prendre(";")) return m; // méthode abstraite ou d'interface
      if (mods.sansCorps && this.est("{")) throw this.err("CS0500", "'" + nm.v + "(…)' ne peut pas déclarer un corps, car elle est marquée abstract", "Une méthode abstraite se termine par un point-virgule : chaque classe dérivée écrira la sienne.", nm);
      if (this.est(";")) throw this.err("CS0501", "'" + nm.v + "(…)' doit déclarer un corps", "Pas de point-virgule après la ligne de titre d'une méthode : le code vient juste après, entre { et }.");
      m.corps = this.bloc();
      return m;
    },
    // --- instructions --------------------------------------------------------
    bloc: function () {
      var o = this.attendre("{"), b = { k: "bloc", l: o.l, corps: [] };
      while (!this.est("}")) { if (this.j().k === "fin") this.attendre("}"); b.corps.push(this.instruction()); }
      b.fin = this.attendre("}").l;
      return b;
    },
    /** Après if, while… : une déclaration seule est refusée (CS1023), un point-virgule seul est signalé. */
    corpsDe: function (quoi) {
      if (this.est(";")) { var v = this.t[this.p++]; return { k: "vide", l: v.l, j: v, suspect: quoi }; }
      var s = this.instruction();
      if (s.k === "decl" || s.k === "fonction") throw new ErreurCs("CS1023", "L'instruction incorporée ne peut pas être une déclaration", s.l, s.j.c, s.j.f, "Entoure le code avec des accolades { }.");
      return s;
    },
    estDeclaration: function () {
      var x = this.j();
      if (x.k === "mot" && (TYPES_BASE[x.v] || TYPES_ABSENTS[x.v] || x.v === "void")) return !this.est(".", 1);
      if (x.k !== "id") return false;
      var r = this.voirType(0);
      return !!r && (!!r.hors || this.j(r.k).k === "id" || (this.j(r.k).k === "mot" && r.t === "var"));
    },
    instruction: function () {
      var x = this.j(), l = x.l, s, c;
      if (this.est("{")) return this.bloc();
      if (this.prendre(";")) return { k: "vide", l: l, j: x };
      if (x.k === "mot") switch (x.v) {
        case "if":
          this.p++; this.attendre("("); c = this.expr(); this.attendre(")");
          s = { k: "if", l: l, j: x, c: c, alors: this.corpsDe("if"), sinon: null };
          if (this.prendre("else")) {
            if (this.est("(")) throw this.err("CS1002", "';' attendu", "else n'a pas de condition. Pour un nouveau test, écris else if (…).");
            s.sinon = this.corpsDe("else");
          }
          return s;
        case "else": throw this.err("CS8641", "'else' ne peut pas démarrer une instruction", "Ce else n'a pas de if. Vérifie les accolades, et qu'il n'y a pas de point-virgule après if (…).");
        case "while": this.p++; this.attendre("("); c = this.expr(); this.attendre(")"); return { k: "while", l: l, j: x, c: c, corps: this.corpsDe("while") };
        case "do":
          this.p++; s = { k: "do", l: l, j: x, corps: this.corpsDe("do") };
          if (!this.est("while")) throw this.err("CS1003", "Erreur de syntaxe, 'while' attendu", "Une boucle do se termine par while (condition);");
          s.lc = this.j().l; this.p++; this.attendre("("); s.c = this.expr(); this.attendre(")"); this.attendre(";"); return s;
        case "for": {
          this.p++; this.attendre("("); s = { k: "for", l: l, j: x, ini: [], c: null, inc: [] };
          if (!this.est(";")) { if (this.estDeclaration()) s.ini.push(this.declaration()); else do { s.ini.push(this.instrExpr()); } while (this.prendre(",")); }
          if (this.est(",")) throw this.err("CS1002", "';' attendu", "Les trois parties du for sont séparées par des points-virgules : for (int i = 0; i < 10; i++).");
          this.attendre(";"); if (!this.est(";")) s.c = this.expr(); this.attendre(";");
          if (!this.est(")")) do { s.inc.push(this.instrExpr()); } while (this.prendre(","));
          this.attendre(")"); s.corps = this.corpsDe("for"); return s;
        }
        case "foreach": {
          this.p++; this.attendre("("); var t = this.type(), nm = this.nom();
          if (!this.est("in")) throw this.err("CS1515", "'in' attendu", "foreach (int n in nombres)");
          this.p++; var it = this.expr(); this.attendre(")");
          return { k: "foreach", l: l, t: t, nom: nm.v, j: nm, it: it, corps: this.corpsDe("foreach") };
        }
        case "switch": return this.switchInstr();
        case "break": case "continue": this.p++; this.attendre(";"); return { k: x.v, l: l, j: x };
        case "return": this.p++; s = { k: "return", l: l, j: x, e: this.est(";") ? null : this.expr() }; this.attendre(";"); return s;
        case "const": this.p++; s = this.declaration(true); this.attendre(";"); return s;
        case "try": return this.essai();
        case "throw": this.p++; s = { k: "throw", l: l, j: x, e: this.est(";") ? null : this.expr() }; this.attendre(";"); return s;
        case "static": case "public": case "private": case "internal": case "protected": {
          var k = 0, faux = null; while (this.j(k).k === "mot" && MODIFS[this.j(k).v]) { if (this.j(k).v !== "static") faux = faux || this.j(k); k++; }
          if (faux) throw this.err("CS0106", "Le modificateur '" + faux.v + "' n'est pas valide pour cet élément", "Hors d'une classe, écris juste : static " + (this.j(k).v || "void") + " …", faux);
          this.p += k; var st = this.declaration(); if (st.k !== "fonction") throw this.err("CS0106", "Le modificateur 'static' n'est pas valide pour cet élément", "static se met devant une méthode, pas devant une variable d'un programme sans classe.", x);
          st.f.stat = true; return st;
        }
        case "case": case "default": throw this.err("CS1003", "Erreur de syntaxe, 'switch' attendu", "« " + x.v + " » s'écrit seulement à l'intérieur d'un switch.");
        case "goto": throw this.err("ATELIER", "goto n'est pas disponible (et c'est mieux ainsi !)", "Utilise une boucle ou une méthode.");
        case "class": case "struct": case "enum": case "interface": throw this.err("CS1513", "'}' attendue", "Une classe ne se déclare pas à l'intérieur d'une méthode : vérifie tes accolades.");
      }
      if (this.estDeclaration()) { s = this.declaration(); if (s.k !== "fonction") this.attendre(";"); return s; }
      s = this.instrExpr(); this.attendre(";"); return s;
    },
    valeurInitiale: function () { return this.est("{") ? this.accolades() : this.expr(); },
    accolades: function () {
      var o = this.attendre("{"), e = { k: "init", l: o.l, j: o, els: [] };
      while (!this.est("}")) { e.els.push(this.valeurInitiale()); if (!this.prendre(",")) break; }
      this.attendre("}"); return e;
    },
    declaration: function (cst) {
      var j = this.j(), r = this.voirType(0);
      if (r && !r.hors && this.j(r.k).k === "id" && this.est("(", r.k + 1)) { // méthode (fonction locale)
        this.controlerType(r, j); this.p += r.k; var nf = this.nom();
        return { k: "fonction", l: nf.l, j: nf, f: this.finMethode(r.t, nf, {}) };
      }
      var t = this.type(), d = { k: "decl", l: j.l, j: j, t: t, cst: !!cst, vars: [] };
      if (t === "void") throw this.err("CS1547", "Le mot clé 'void' ne peut pas être utilisé dans ce contexte", "Une variable a un vrai type : int, string… void sert aux méthodes qui ne renvoient rien.", j);
      do {
        var n = this.nom();
        if (this.est("[")) throw this.err("CS0650", "Déclarateur de tableau incorrect", "En C#, les crochets vont avec le type : " + t + "[] " + n.v + " = new " + t + "[5];");
        d.vars.push({ nom: n.v, j: n, ini: this.prendre("=") ? this.valeurInitiale() : null });
      } while (this.prendre(","));
      return d;
    },
    instrExpr: function () {
      var j = this.j(), e = this.expr();
      if (!/^(affect|incdec|appel|nouveau)$/.test(e.k === "siNonNul" ? e.suite.k : e.k)) {
        var conseil = e.k === "bin" && e.op === "==" ? "== compare deux valeurs. Pour ranger une valeur dans une variable, utilise un seul =." : e.k === "membre" ? "Il manque peut-être les parenthèses : " + (e.o.nom ? e.o.nom + "." : "") + e.nom + "();" : "Cette ligne calcule quelque chose mais n'en fait rien : range le résultat dans une variable ou affiche-le.";
        throw this.err("CS0201", "Seules les expressions d'assignation, d'appel, d'incrémentation et de décrémentation peuvent être utilisées comme instruction", conseil, j);
      }
      return { k: "expr", l: j.l, j: j, e: e };
    },
    switchInstr: function () {
      var j = this.attendre("switch"); this.attendre("("); var e = this.expr(); this.attendre(")"); this.attendre("{");
      var s = { k: "switch", l: j.l, j: j, e: e, sections: [] };
      while (!this.est("}")) {
        var sec = { l: this.j().l, j: this.j(), motifs: [], defaut: false, corps: [] };
        while (this.est("case") || this.est("default")) {
          if (this.prendre("default")) sec.defaut = true;
          else { this.p++; sec.motifs.push({ m: this.motif(), garde: this.estId("when") ? (this.p++, this.expr()) : null }); }
          if (!this.prendre(":")) throw this.err("CS1003", "Erreur de syntaxe, ':' attendu", "case et default se terminent par deux-points : case 1:");
        }
        if (!sec.motifs.length && !sec.defaut) { if (this.j().k === "fin") this.attendre("}"); throw this.err("CS1003", "Erreur de syntaxe, 'case' attendu", "Dans un switch, tout le code est rangé derrière un case … : ou default:"); }
        while (!this.est("case") && !this.est("default") && !this.est("}")) { if (this.j().k === "fin") this.attendre("}"); sec.corps.push(this.instruction()); }
        s.sections.push(sec);
      }
      this.attendre("}"); return s;
    },
    motif: function () { var a = this.motifEt(); while (this.estId("or")) { this.p++; a = { k: "ou", a: a, b: this.motifEt() }; } return a; },
    motifEt: function () { var a = this.motifSimple(); while (this.estId("and")) { this.p++; a = { k: "et", a: a, b: this.motifSimple() }; } return a; },
    motifSimple: function () {
      var j = this.j();
      if (this.estId("not")) { this.p++; return { k: "non", a: this.motifSimple() }; }
      if (this.estId("_")) { this.p++; return { k: "tout" }; }
      if (this.est("<") || this.est(">") || this.est("<=") || this.est(">=")) { this.p++; return { k: "rel", op: j.v, e: this.binaire(8), j: j }; }
      if (this.objets) {
        var r = (j.k === "mot" && TYPES_BASE[j.v] && !this.est(".", 1)) || (j.k === "id" && (GENERIQUES[j.v] || this.types[j.v] || /Exception$/.test(j.v)) && !this.est(".", 1)) ? this.voirType(0) : null;
        if (r) { this.controlerType(r, j); this.p += r.k; var mt = { k: "type", t: r.t, j: j, nom: null }; if (this.estId() && !this.estId("and") && !this.estId("or") && !this.estId("when")) { mt.jn = this.nom(); mt.nom = mt.jn.v; } return mt; }
      }
      return { k: "val", e: this.binaire(8), j: j };
    },
    essai: function () {
      var j = this.attendre("try"), s = { k: "try", l: j.l, j: j, corps: this.bloc(), attrapes: [], fin: null };
      while (this.est("catch")) {
        var c = { l: this.j().l, j: this.j(), t: "Exception", nom: null }; this.p++;
        if (this.prendre("(")) { c.j = this.j(); c.t = this.nom().v; if (c.t === "System" && this.prendre(".")) c.t = this.nom().v; if (this.estId()) { c.jn = this.nom(); c.nom = c.jn.v; } this.attendre(")"); }
        c.corps = this.bloc(); s.attrapes.push(c);
      }
      if (this.prendre("finally")) s.fin = this.bloc();
      if (!s.attrapes.length && !s.fin) throw this.err("CS1524", "catch ou finally attendu", "Un try est toujours suivi d'un bloc catch.");
      return s;
    },
    // --- expressions -----------------------------------------------------------
    expr: function () {
      var g = this.ternaire(), x = this.j();
      if (x.k === "op" && /^(=|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|<<=|>>=|\?\?=)$/.test(x.v)) {
        this.p++;
        if (x.v === "=" && (this.est("<") || this.est(">"))) throw this.err("CS1525", "Terme '" + this.j().v + "' non valide dans l'expression", "« Plus petit ou égal » s'écrit <= et « plus grand ou égal » s'écrit >=.");
        if (this.est("{")) throw this.err("CS1525", "Terme '{' non valide dans l'expression", "La liste { … } seule ne marche qu'à la déclaration. Ici, écris : new int[] { … }.");
        return { k: "affect", op: x.v, g: g, d: this.expr(), l: g.l, j: x };
      }
      if (this.est("=>")) throw this.err("ATELIER", "Les expressions lambda ( => ) ne sont pas au programme de cette planète", "« Plus grand ou égal » s'écrit >=. Pour le reste, écris une boucle ou une méthode.");
      return g;
    },
    ternaire: function () {
      var c = this.binaire(0);
      if (this.est("?")) { var j = this.t[this.p++], a = this.expr(); if (!this.prendre(":")) throw this.err("CS1003", "Erreur de syntaxe, ':' attendu", "L'opérateur conditionnel s'écrit : condition ? siVrai : siFaux."); return { k: "cond", c: c, a: a, b: this.expr(), l: c.l, j: j }; }
      return c;
    },
    NIVEAUX: [["??"], ["||"], ["&&"], ["|"], ["^"], ["&"], ["==", "!="], ["<", ">", "<=", ">=", "is", "as"], ["<<", ">>"], ["+", "-"], ["*", "/", "%"]],
    binaire: function (n) {
      if (n >= this.NIVEAUX.length) return this.unaire();
      var g = this.binaire(n + 1), ops = this.NIVEAUX[n];
      for (;;) {
        var x = this.j(), op = null;
        if (n === 8 && x.k === "op" && x.v === ">" && this.est(">", 1) && this.j(1).c === x.f) { op = ">>"; this.p++; }
        else if ((x.k === "op" || x.k === "mot") && ops.indexOf(x.v) >= 0) op = x.v;
        if (!op) return g;
        this.p++;
        if (op === "as") { if (!this.objets) throw this.err("ATELIER", "« as » sert aux objets : c'est au programme des 6e", "", x); g = { k: "as", e: g, t: this.type(), l: g.l, j: x }; continue; }
        if (op === "is") { g = { k: "is", e: g, m: this.motif(), l: g.l, j: x }; continue; }
        g = { k: "bin", op: op, g: g, d: this.binaire(n + 1), l: x.l, j: x };
      }
    },
    unaire: function () {
      var x = this.j();
      if (x.k === "op" && /^(\+|-|!|~)$/.test(x.v)) {
        this.p++;
        if (x.v === "!" && this.est("=")) throw this.err("CS1525", "Terme '=' non valide dans l'expression", "« Différent » s'écrit !=, sans espace.");
        return { k: "un", op: x.v, e: this.unaire(), l: x.l, j: x };
      }
      if (x.k === "op" && (x.v === "++" || x.v === "--")) { this.p++; return { k: "incdec", op: x.v, avant: true, e: this.unaire(), l: x.l, j: x }; }
      if (this.est("^")) { this.p++; return { k: "depuisFin", e: this.unaire(), l: x.l, j: x }; }
      if (this.est("(") && this.j(1).k === "mot" && (TYPES_BASE[this.j(1).v] || TYPES_ABSENTS[this.j(1).v])) {
        var p0 = this.p; this.p++; var r = this.voirType(0);
        if (r && this.est(")", r.k)) { var t = this.type(); this.attendre(")"); return { k: "cast", t: t, e: this.unaire(), l: x.l, j: x }; }
        this.p = p0;
      }
      if (this.objets && this.est("(") && this.j(1).k === "id" && (this.types[this.j(1).v] || GENERIQUES[this.j(1).v] || /Exception$/.test(this.j(1).v))) { // (Robot)objet
        var rc = this.voirType(1), ap = rc && rc.t && this.est(")", rc.k) ? this.j(rc.k + 1) : null;
        if (ap && (/^(id|int|str|interp|char|double)$/.test(ap.k) || ap.v === "(" || (ap.k === "mot" && /^(this|base|new|true|false|null|int|long|double|float|decimal|bool|char|string)$/.test(ap.v)))) { this.p++; var tc = this.type(); this.attendre(")"); return { k: "cast", t: tc, e: this.unaire(), l: x.l, j: x }; }
      }
      return this.suffixe(this.primaire());
    },
    args: function (fin) {
      var a = [];
      if (!this.est(fin)) do {
        var j = this.j(), mode = "", nom = "";
        if (this.est(")") || this.est("]")) throw this.err("CS1525", "Terme '" + j.v + "' non valide dans l'expression", "Il y a une virgule de trop, ou une valeur manque.");
        if (j.k === "id" && this.est(":", 1)) { nom = this.nom().v; this.p++; }
        if (this.est("ref") || this.est("out")) mode = this.t[this.p++].v;
        if (mode === "out" && this.estDeclaration()) { var t = this.type(), n = this.nom(); a.push({ mode: mode, decl: { t: t, nom: n.v, j: n }, j: j, nom: nom }); }
        else {
          if (!mode && fin === ")" && this.estDeclaration()) throw this.err("CS1525", "Terme '" + j.v + "' non valide dans l'expression", "À l'appel, on donne seulement les valeurs, sans leur type : " + this.j(1).v + ".");
          a.push({ mode: mode, e: this.expr(), j: j, nom: nom });
        }
      } while (this.prendre(","));
      this.attendre(fin); return a;
    },
    suffixe: function (e) {
      for (;;) {
        var x = this.j();
        if (this.est(".")) { this.p++; var n = this.nom(); e = { k: "membre", o: e, nom: n.v, l: n.l, j: n }; }
        else if (this.objets && this.est("?") && this.est(".", 1) && this.j(1).c === x.f) { this.p++; var tempo = { k: "tempo", pile: [], j: x }; e = { k: "siNonNul", o: e, tempo: tempo, suite: this.suffixe(tempo), l: x.l, j: x }; }
        else if (this.est("(")) { this.p++; e = { k: "appel", f: e, args: this.args(")"), l: x.l, j: e.j || x }; }
        else if (this.est("[")) { this.p++; if (this.est("]")) throw this.err("CS0443", "Erreur de syntaxe ; valeur attendue", "Entre les crochets, donne l'indice de la case : t[0]."); e = { k: "index", o: e, i: this.args("]"), l: x.l, j: x }; }
        else if (this.est("++") || this.est("--")) { this.p++; e = { k: "incdec", op: x.v, avant: false, e: e, l: x.l, j: x }; }
        else if (this.est("!") && /^[);.,]$/.test(this.j(1).v)) this.p++; // ReadLine()!
        else if (this.est("switch") && this.est("{", 1)) e = this.switchExpr(e);
        else return e;
      }
    },
    switchExpr: function (e) {
      var j = this.attendre("switch"); this.attendre("{"); var s = { k: "switchExpr", e: e, bras: [], l: j.l, j: j };
      while (!this.est("}")) { var m = this.motif(), g = this.estId("when") ? (this.p++, this.expr()) : null; this.attendre("=>"); s.bras.push({ m: m, garde: g, e: this.expr() }); if (!this.prendre(",")) break; }
      this.attendre("}"); return s;
    },
    primaire: function () {
      var x = this.j();
      switch (x.k) {
        case "int": case "long": case "double": case "float": case "decimal": case "char": this.p++; return { k: "lit", t: x.k, v: x.v, l: x.l, j: x };
        case "str": this.p++; return { k: "lit", t: "string", v: x.v, l: x.l, j: x };
        case "interp":
          this.p++; var self = this;
          return { k: "interp", l: x.l, j: x, parties: x.parties.map(function (p) {
            if (p.jetons === undefined) return p;
            var a = new Analyseur(p.jetons, self.opts), e = a.expr();
            if (a.j().k !== "fin") throw a.err("CS8361", "Un caractère est en trop dans les accolades du texte interpolé", "Entre { et }, écris une seule variable ou un seul calcul (un ? : se met entre parenthèses).");
            return { e: e, align: p.align, format: p.format };
          }) };
        case "id":
          this.p++;
          if (this.objets && x.v === "nameof" && this.est("(")) { this.p++; var no = this.expr(); this.attendre(")"); return { k: "lit", t: "string", v: no.nom || "", l: x.l, j: x }; }
          if (HORS_PROGRAMME[x.v] && this.est("<") && !(this.objets && GENERIQUES[x.v])) this.controlerType({ hors: x });
          return { k: "nom", nom: x.v, l: x.l, j: x };
        case "mot":
          if (x.v === "true" || x.v === "false") { this.p++; return { k: "lit", t: "bool", v: x.v === "true", l: x.l, j: x }; }
          if (x.v === "null") { this.p++; return { k: "lit", t: "null", v: null, l: x.l, j: x }; }
          if (TYPES_BASE[x.v] && this.est(".", 1)) { this.p++; return { k: "nom", nom: x.v, l: x.l, j: x }; }
          if (x.v === "new") return this.nouveau();
          if (this.objets && x.v === "this") { this.p++; return { k: "this", l: x.l, j: x }; }
          if (this.objets && x.v === "base") { this.p++; if (!this.est(".")) throw this.err("CS0175", "L'utilisation du mot clé 'base' n'est pas valide dans ce contexte", "base s'utilise avec un point : base.Methode()."); return { k: "base", l: x.l, j: x }; }
          if (x.v === "this" || x.v === "base") throw this.err("ATELIER", "« " + x.v + " » sert aux objets : c'est au programme des 6e", "");
          if (TYPES_BASE[x.v]) throw this.err("CS1525", "Terme '" + x.v + "' non valide dans l'expression", "Un type ne s'écrit que quand on crée la variable. Ensuite, on utilise juste son nom.");
          break;
        case "op":
          if (x.v === "(") { this.p++; var e = this.expr(); if (this.est(",")) throw this.err("ATELIER", "Les tuples (a, b) ne sont pas au programme de cette planète", ""); this.attendre(")"); return { k: "paren", e: e, l: x.l, j: x }; }
          if (x.v === "[") { this.p++; var c = { k: "init", l: x.l, j: x, els: [] }; while (!this.est("]")) { c.els.push(this.expr()); if (!this.prendre(",")) break; } this.attendre("]"); return c; }
          if (x.v === "=") throw this.err("CS1525", "Terme '=' non valide dans l'expression", "Vérifie l'opérateur : ==, <=, >=, != s'écrivent sans espace et dans cet ordre.");
      }
      throw this.err("CS1525", x.k === "fin" ? "Expression attendue" : "Terme '" + (x.v || "") + "' non valide dans l'expression", x.v === ")" || x.v === ";" ? "Il manque une valeur juste avant." : "");
    },
    nouveau: function () {
      var j = this.attendre("new"), e = { k: "nouveau", l: j.l, j: j, t: null, dims: null, init: null, args: null };
      if (this.prendre("(")) { e.args = this.args(")"); if (this.objets && this.est("{")) e.contenu = this.contenuObjet(); return e; }
      if (this.est("[")) { // new[] { … }
        var cr = this.crochetsType(0); if (!cr.txt) throw this.err("CS1031", "Type attendu", "new int[5]"); this.p += cr.k; e.deduit = cr.txt; e.init = this.accolades(); return e;
      }
      var jt = this.j(), r = this.voirType(0);
      if (!r) throw this.err("CS1526", "Une expression new exige () ou [] après le type", "");
      if (r.hors) this.controlerType(r, jt);
      if (this.objets && (r.bases || this.types[r.t] || r.t === "object") && !this.est("[", r.k)) { // new Robot(…) { … }, new List<Robot> { … }
        this.controlerType(r, jt); this.p += r.k; e.t = r.t; e.jt = jt;
        if (estTab(r.t)) { if (!this.est("{")) throw this.err("CS1586", "La création d'un tableau doit avoir une taille ou un initialiseur de tableau", "new Robot[5]"); e.init = this.accolades(); return e; }
        if (this.prendre("(")) e.args = this.args(")");
        else if (!this.est("{")) throw this.err("CS1526", "Une expression new exige () ou [] après le type", "new " + r.t + "()");
        e.args = e.args || []; if (this.est("{")) e.contenu = this.contenuObjet();
        return e;
      }
      var base = r.t.replace(/\[.*$/, "");
      if (!TYPES_BASE[base] && !TYPES_AUTRES[base] && !TYPES_ABSENTS[base] && !this.objets) { var pr = proche(base, ["Random", "Exception"]); throw this.err("CS0246", "Le nom de type '" + base + "' est introuvable", pr ? "Voulais-tu écrire « " + pr + " » ?" : "Créer ses propres objets est au programme des 6e.", jt); }
      this.controlerType({ t: base }, jt);
      this.p += r.k;
      if (r.t !== base) { e.t = r.t; if (!this.est("{")) throw this.err("CS1586", "La création d'un tableau doit avoir une taille ou un initialiseur de tableau", "Donne la taille : new int[5], ou les valeurs : new int[] { 1, 2, 3 }."); e.init = this.accolades(); return e; }
      if (this.prendre("[")) {
        e.dims = []; do { e.dims.push(this.expr()); } while (this.prendre(",")); this.attendre("]");
        var c2 = this.crochetsType(0); this.p += c2.k;
        e.t = base + "[" + ",".repeat(e.dims.length - 1) + "]" + c2.txt;
        if (this.est("{")) e.init = this.accolades();
        return e;
      }
      if (this.prendre("(")) { e.t = base; e.args = this.args(")"); return e; }
      throw this.err("CS1526", "Une expression new exige () ou [] après le type", base === "Random" ? "new Random()" : "new " + base + "[5]");
    },
  };

  // --- Objets (planète POO) : classes, interfaces, enum, listes -------------------------------------------
  var GENERIQUES = ensemble("List Dictionary KeyValuePair");
  function nomsTypes(jetons, types) { // classes, interfaces et enum déclarés (utilisables avant leur déclaration)
    types = types || vide();
    jetons.forEach(function (x, i) { if (x.k === "mot" && /^(class|interface|enum)$/.test(x.v) && jetons[i + 1] && jetons[i + 1].k === "id") types[jetons[i + 1].v] = 1; });
    return types;
  }
  var AnalyseObjets = {
    /** Après un « ? » de type (Robot? r) : le mot suivant est-il bien le nom déclaré, et pas la suite de « test ? a : b » ? */
    apresPoint: function (k) {
      if (this.est("[", k) || this.est(">", k) || this.est(")", k)) return this.dansMembre || this.est(">", k);
      return this.estId(undefined, k) && (this.est("=", k + 1) || this.est(";", k + 1) || this.est(",", k + 1) || this.est(")", k + 1) || this.est("in", k + 1) || (this.dansMembre && (this.est("(", k + 1) || this.est("{", k + 1) || this.est("=>", k + 1))));
    },
    voirGenerique: function (k) { // List<T>, Dictionary<K, V>
      var x = this.j(k), nb = x.v === "List" ? 1 : 2, args = [], bases = [], q = k + 2;
      for (;;) {
        var jt = this.j(q), r = this.voirType(q); if (!r || r.hors || r.nullable) return r && (r.hors || r.nullable) ? r : null;
        args.push(r.t); bases = bases.concat(r.bases || [{ t: r.t, j: jt }]); q = r.k;
        if (this.est(",", q)) { q++; continue; }
        break;
      }
      if (!this.est(">", q) || args.length !== nb) return null;
      q++; if (this.est("?", q) && this.apresPoint(q + 1)) q++;
      var cr = this.crochetsType(q); return { t: x.v + "<" + args.join(",") + ">" + cr.txt, k: cr.k, bases: bases };
    },
    contenuObjet: function () { // { Nom = "R2", X = 3 } ou { a, b } ou { ["clé"] = valeur } ou { { "clé", valeur } }
      var o = this.attendre("{"), l = []; l.j = o;
      while (!this.est("}")) {
        if (this.j().k === "fin") this.attendre("}");
        if (this.estId() && this.est("=", 1)) { var n = this.nom(); this.p++; l.push({ nom: n.v, j: n, e: this.valeurInitiale() }); }
        else if (this.est("[")) { this.p++; var c = this.expr(); this.attendre("]"); this.attendre("="); l.push({ cle: c, e: this.expr() }); }
        else if (this.est("{")) { var a = this.accolades(); l.push({ els: a.els, j: a.j }); }
        else l.push({ els: [this.expr()], j: this.j() });
        if (!this.prendre(",")) break;
      }
      this.attendre("}"); return l;
    },
    typeObjet: function (mods) {
      var g = this.t[this.p++].v, n = this.nom(), c = { genre: g, nom: n.v, l: n.l, j: n, mods: mods, bases: [], methodes: [], champs: [], props: [], ctors: [], valeurs: [] };
      if (this.est("<")) throw this.err("ATELIER", "Écrire ses propres types génériques n'est pas au programme de cette planète", "");
      if (this.est("(")) throw this.err("ATELIER", "Le constructeur principal « class " + c.nom + "(…) » n'est pas disponible dans cet atelier", "Écris le constructeur à l'intérieur de la classe : public " + c.nom + "(…) { … }");
      if (this.prendre(":")) do { var jb = this.j(), rb = this.voirType(0); if (g !== "enum" && (!rb || rb.bases)) throw this.err("ATELIER", "Ce type ne peut pas servir de base ici", "Après les deux-points : le nom d'une classe ou d'une interface.", jb); this.p += rb.k; c.bases.push({ v: rb.t, j: jb }); } while (this.prendre(","));
      if (this.est(";")) throw this.err("CS1514", "'{' attendue", "Pas de point-virgule après le nom : le contenu vient entre { et }.");
      this.attendre("{");
      if (g === "enum") {
        while (!this.est("}")) { var v = this.nom(); c.valeurs.push({ nom: v.v, j: v, e: this.prendre("=") ? this.expr() : null }); if (!this.prendre(",")) break; }
        this.attendre("}"); this.prendre(";"); return c;
      }
      while (!this.est("}")) { if (this.j().k === "fin") this.attendre("}"); this.membre(c); }
      this.attendre("}"); this.prendre(";");
      return c;
    },
    membre: function (c) {
      var debut = this.j(), mods = {};
      while (this.j().k === "mot" && (MODIFS[this.j().v] || this.j().v === "const" || (this.j().v === "new" && !this.est("(", 1)))) { var mo = this.t[this.p++]; if (mods[mo.v]) throw this.err("CS1004", "Modificateur '" + mo.v + "' en double", "", mo); mods[mo.v] = 1; }
      var x = this.j();
      if (this.est("class") || this.est("enum") || this.est("interface") || this.est("struct")) throw this.err("ATELIER", "Un type déclaré à l'intérieur d'une classe n'est pas disponible dans cet atelier", "Place « " + x.v + " " + (this.j(1).v || "") + " » en dehors de la classe " + c.nom + ".");
      if (this.est("~")) throw this.err("ATELIER", "Les destructeurs ne sont pas au programme de cette planète", "La mémoire est libérée toute seule.");
      if (x.k === "id" && this.est("(", 1)) {
        if (x.v !== c.nom) throw this.err("CS1520", "La méthode doit avoir un type de retour", proche(x.v, [c.nom]) ? "Un constructeur porte exactement le nom de la classe : " + c.nom + "." : "Écris le type avant le nom : void " + x.v + "(…). Seul le constructeur n'en a pas, et il s'appelle " + c.nom + ".");
        if (c.genre === "interface") throw this.err("CS0526", "Les interfaces ne peuvent pas contenir de constructeurs", "");
        this.p++; c.ctors.push(this.constructeur(x, mods)); return;
      }
      if ((x.k === "mot" && /^(for|foreach|while|if|do|switch|return|try|break|this|base)$/.test(x.v)) || (x.k === "id" && (this.est(".", 1) || this.est("=", 1))) || (x.k === "op" && x.v !== "[")) throw this.err("CS1519", "Jeton '" + x.v + "' non valide dans une déclaration de membre de classe", x.k === "op" ? "Vérifie les accolades et les points-virgules juste avant." : "Une instruction doit être dans une méthode ou un constructeur. Vérifie aussi que tu n'as pas fermé une accolade trop tôt.");
      this.dansMembre = true; var jt = this.j(), t = this.type(); this.dansMembre = false;
      if (this.est("this") || this.estId("operator")) throw this.err("ATELIER", "Les indexeurs et les opérateurs personnels ne sont pas au programme de cette planète", "");
      if (this.est("(") && t === c.nom) throw this.err("CS1520", "La méthode doit avoir un type de retour", "", jt);
      var nm = this.nom();
      if (nm.v === c.nom) throw this.err("CS0542", "'" + nm.v + "' : les noms de membres ne peuvent pas être identiques à leur type englobant", this.est("(") ? "Un constructeur n'a PAS de type de retour : enlève « " + t + " »." : "Choisis un autre nom que celui de la classe.", nm);
      if (this.est("(")) {
        mods.sansCorps = !!mods["abstract"] || c.genre === "interface";
        var m = this.finMethode(t, nm, mods); m.mods = mods; c.methodes.push(m); return;
      }
      if (t === "void") throw this.err("CS0670", "Le champ ne peut pas avoir un type void", "void est réservé aux méthodes : void " + nm.v + "().", jt);
      if (this.est("{") || this.est("=>")) { c.props.push(this.propriete(t, nm, mods, c)); return; }
      if (c.genre === "interface") throw this.err("CS0525", "Les interfaces ne peuvent pas contenir de champs d'instance", "Écris une propriété : " + t + " " + nm.v + " { get; }");
      if (mods["virtual"] || mods["override"] || mods["abstract"]) throw this.err("CS0106", "Le modificateur '" + (mods["virtual"] ? "virtual" : mods["override"] ? "override" : "abstract") + "' n'est pas valide pour cet élément", "Un attribut simple ne se redéfinit pas ; une propriété ou une méthode, oui.", debut);
      for (;;) {
        if (this.est("[")) throw this.err("CS0650", "Déclarateur de tableau incorrect", "En C#, les crochets vont avec le type : " + t + "[] " + nm.v + ";");
        c.champs.push({ t: t, nom: nm.v, j: nm, ini: this.prendre("=") ? this.valeurInitiale() : null, stat: !!mods["static"] || !!mods["const"], cst: !!mods["const"], ro: !!mods["readonly"], mods: mods });
        if (!this.prendre(",")) break; nm = this.nom();
      }
      this.attendre(";");
    },
    constructeur: function (nm, mods) {
      var m = { nom: nm.v, j: nm, l: nm.l, t: "void", mods: mods, stat: !!mods["static"], ctor: true, params: [], init: null };
      if (mods["static"]) throw this.err("ATELIER", "Les constructeurs statiques ne sont pas au programme de cette planète", "Donne la valeur de départ directement à l'attribut static.", nm);
      var f = this.finParams(); m.params = f;
      if (this.prendre(":")) {
        var q = this.j(); if (!this.est("base") && !this.est("this")) throw this.err("CS1018", "Mot clé 'this' ou 'base' attendu", ": base(…) appelle le constructeur de la classe mère.");
        this.p++; this.attendre("("); m.init = { sorte: q.v, j: q, l: q.l, args: this.args(")") };
      }
      if (this.prendre("=>")) { var e = this.instrExpr(); this.attendre(";"); m.corps = { k: "bloc", l: nm.l, corps: [e], fin: nm.l }; }
      else { if (this.est(";")) throw this.err("CS0501", "'" + nm.v + "(…)' doit déclarer un corps", "Le code du constructeur vient entre { et }."); m.corps = this.bloc(); }
      return m;
    },
    propriete: function (t, nm, mods, c) {
      var p = { t: t, nom: nm.v, j: nm, mods: mods, stat: !!mods["static"], get: null, set: null, ini: null }, abstrait = !!mods["abstract"] || c.genre === "interface";
      if (this.prendre("=>")) { var e = this.expr(); this.attendre(";"); p.get = { j: nm, mods: {}, corps: { k: "bloc", l: nm.l, corps: [{ k: "return", e: e, l: e.l || nm.l, j: e.j }], fin: nm.l } }; return p; }
      this.attendre("{");
      while (!this.est("}")) {
        var ma = {}; while (this.j().k === "mot" && MODIFS[this.j().v]) ma[this.t[this.p++].v] = 1;
        var a = this.j();
        if (!this.estId("get") && !this.estId("set") && !this.estId("init")) { if (a.k === "fin") this.attendre("}"); throw this.err("CS1014", "Accesseur get ou set attendu", "Une propriété s'écrit : " + t + " " + nm.v + " { get; set; }. Pour une méthode, ajoute des parenthèses après le nom."); }
        this.p++; var ac = { j: a, mods: ma, corps: null, init: a.v === "init" }, cle = a.v === "get" ? "get" : "set";
        if (p[cle]) throw this.err("CS1007", "Accesseur de propriété déjà défini", "", a);
        if (this.prendre("=>")) { var ex = cle === "get" ? this.expr() : this.instrExpr(); ac.corps = { k: "bloc", l: a.l, corps: [cle === "get" ? { k: "return", e: ex, l: a.l, j: ex.j } : ex], fin: a.l }; this.attendre(";"); }
        else if (this.est("{")) ac.corps = this.bloc();
        else this.attendre(";");
        p[cle] = ac;
      }
      this.attendre("}");
      if (this.est("=")) { this.p++; p.ini = this.valeurInitiale(); this.attendre(";"); }
      if (!p.get && !p.set) throw this.err("CS0548", "'" + nm.v + "' : la propriété doit avoir au moins un accesseur", "{ get; set; }", nm);
      p.auto = !abstrait && !(p.get && p.get.corps) && !(p.set && p.set.corps); p.abstrait = abstrait;
      if (abstrait && ((p.get && p.get.corps) || (p.set && p.set.corps))) throw this.err("CS0500", "'" + nm.v + "' ne peut pas déclarer un corps, car elle est abstraite", "", nm);
      if (p.auto && !p.get) throw this.err("CS8051", "Les propriétés implémentées automatiquement doivent avoir des accesseurs get", "{ get; set; } ou { get; private set; }", nm);
      if (!p.auto && !abstrait && ((p.get && !p.get.corps) || (p.set && !p.set.corps))) throw this.err("CS0501", "'" + nm.v + "." + (p.get && !p.get.corps ? "get" : "set") + "' doit déclarer un corps, car il n'est pas marqué abstract", "Si tu écris le code de get, écris aussi celui de set (et l'inverse).", (p.get && !p.get.corps ? p.get : p.set).j);
      return p;
    },
  };
  Object.keys(AnalyseObjets).forEach(function (k) { Analyseur.prototype[k] = AnalyseObjets[k]; });

  function analyser(source, opts) {
    var jetons = decouper(source); if (!opts) return new Analyseur(jetons).programme();
    return new Analyseur(jetons, { types: nomsTypes(jetons, opts.types) }).programme();
  }

  // =====================================================================================================
  // Valeurs : nombres, decimal, textes (culture fr-BE)
  // =====================================================================================================
  var MAX_LONG = BigInt("9223372036854775807"), B0 = BigInt(0), B1 = BigInt(1), B2 = BigInt(2), B10 = BigInt(10);
  var GROUPE = "\u202f";
  function p10(n) { return B10 ** BigInt(n); }
  function Dec(m, s) { this.m = m; this.s = s; } // m × 10^-s
  function absB(b) { return b < B0 ? -b : b; }
  function decDe(txt) {
    var x = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(String(txt)), e = x[4] ? Number(x[4]) : 0, f = x[3] || "";
    var m = BigInt((x[2] || "0") + f), s = f.length - e;
    if (s < 0) { m = m * p10(-s); s = 0; }
    return decBorner(new Dec(x[1] === "-" ? -m : m, s));
  }
  function decBorner(d) { while (d.s > 28 || (d.s > 0 && absB(d.m) >= p10(29))) d = decArrondi(d, d.s - 1, false); if (absB(d.m) >= p10(29)) throw new ExceptionCs("OverflowException", "La valeur était trop grande ou trop petite pour un Decimal."); return d; }
  function decArrondi(d, n, loin) { // n décimales ; loin de zéro ou vers le pair
    if (d.s <= n) return d;
    var f = p10(d.s - n), a = absB(d.m), q = a / f, r = (a % f) * B2;
    if (r > f || (r === f && (loin || q % B2 === B1))) q += B1;
    return new Dec(d.m < B0 ? -q : q, n);
  }
  function decAligner(a, b) { var s = Math.max(a.s, b.s); return [a.m * p10(s - a.s), b.m * p10(s - b.s), s]; }
  function decOp(op, a, b) {
    if (op === "*") return decBorner(new Dec(a.m * b.m, a.s + b.s));
    if (op === "/" || op === "%") {
      if (b.m === B0) throw divZero();
      if (op === "%") { var y = decAligner(a, b); return new Dec(y[0] % y[1], y[2]); }
      var r = decBorner(new Dec(a.m * p10(30 + b.s) / b.m, a.s + 30)), mini = Math.max(0, a.s - b.s);
      while (r.s > mini && r.m % B10 === B0) r = new Dec(r.m / B10, r.s - 1);
      return r;
    }
    var x = decAligner(a, b); return decBorner(new Dec(op === "+" ? x[0] + x[1] : x[0] - x[1], x[2]));
  }
  function decCmp(a, b) { var x = decAligner(a, b); return x[0] < x[1] ? -1 : x[0] > x[1] ? 1 : 0; }
  function decTexte(d) { // point décimal
    var a = absB(d.m).toString(); if (d.s) { while (a.length <= d.s) a = "0" + a; a = a.slice(0, -d.s) + "." + a.slice(-d.s); }
    return (d.m < B0 ? "-" : "") + a;
  }
  function decNombre(d) { return Number(decTexte(d)); }
  function divZero() { return new ExceptionCs("DivideByZeroException", "Tentative de division par zéro.", "Un entier ne se divise pas par 0 : teste le diviseur avec un if avant de calculer."); }

  function virgule(s) { return s.replace(".", ","); }
  function texteDouble(v, float) {
    if (v !== v) return "NaN"; if (v === Infinity) return "∞"; if (v === -Infinity) return "-∞";
    if (Object.is(v, -0)) return "-0";
    var s = String(v), a = Math.abs(v);
    if (float) { for (var p = 1; p <= 9; p++) { s = v.toPrecision(p); if (Math.fround(Number(s)) === v) break; } s = String(Number(s)); }
    if (a >= (float ? 1e8 : 1e15) || (a < 1e-4 && a > 0)) { // notation E+16 de .NET
      var x = Number(s).toExponential().split("e"), e = Number(x[1]);
      return virgule(x[0]) + "E" + (e < 0 ? "-" : "+") + (Math.abs(e) < 10 ? "0" : "") + Math.abs(e);
    }
    return virgule(s);
  }
  var NOMS_NET = { "int": "Int32", "long": "Int64", "double": "Double", "float": "Single", "decimal": "Decimal", "bool": "Boolean", "char": "Char", "string": "String" };
  function texteDe(t) { // t : type → fonction valeur → texte
    switch (t) {
      case "int": return String;
      case "long": return function (v) { return v.toString(); };
      case "double": return function (v) { return texteDouble(v, false); };
      case "float": return function (v) { return texteDouble(v, true); };
      case "decimal": return function (v) { return virgule(decTexte(v)); };
      case "bool": return function (v) { return v ? "True" : "False"; };
      case "char": return function (v) { return String.fromCharCode(v); };
      case "string": case "null": case "ConsoleColor": case "erreur": case "?": return function (v) { return v === null || v === undefined ? "" : String(v); };
      case "Exception": return function (v) { return "System." + v.nom + ": " + v.message; };
    }
    if (REG) { var to = texteObjet(t); if (to) return to; }
    var crochet = t.indexOf("["), aff = "System." + (crochet > 0 ? (NOMS_NET[t.slice(0, crochet)] || t.slice(0, crochet)) + t.slice(crochet) : t);
    return function (v) { return v === null ? "" : aff; };
  }
  function grouper(ent) { return ent.replace(/\B(?=(\d{3})+(?!\d))/g, GROUPE); }
  function fixe(v, t, n) { // valeur absolue arrondie à n décimales, point décimal, sans signe
    if (t === "decimal") { var d = decArrondi(v, n, true), s = decTexte(new Dec(absB(d.m), d.s)); if (d.s < n) s = (d.s ? s : s + ".") + "0".repeat(n - d.s); return s; }
    if (t === "int" || t === "long") return absB(BigInt(v)).toString() + (n ? "." + "0".repeat(n) : "");
    var a = Math.abs(v); return a < 1e21 ? a.toFixed(Math.min(n, 100)) : BigInt(a).toString() + (n ? "." + "0".repeat(n) : "");
  }
  function formater(v, t, f) {
    if (!f || !numerique(t) || t === "char") return texteDe(t)(v);
    if ((t === "double" || t === "float") && !isFinite(v)) return texteDe(t)(v);
    var m = /^([A-Za-z])(\d{0,2})$/.exec(f), neg = t === "decimal" ? v.m < B0 : v < 0, s, n, entier = t === "int" || t === "long";
    function signe(txt) { return (neg && /[1-9]/.test(txt) ? "-" : "") + txt; }
    function milliers(x) { x = x.split("."); return grouper(x[0]) + (x[1] ? "," + x[1] : ""); }
    if (m) {
      var k = m[1].toUpperCase(); n = m[2] === "" ? -1 : Number(m[2]);
      if (k === "F") return signe(virgule(fixe(v, t, n < 0 ? 2 : n)));
      if (k === "N") return signe(milliers(fixe(v, t, n < 0 ? 2 : n)));
      if (k === "C") return signe(milliers(fixe(v, t, n < 0 ? 2 : n))) + "\u00a0€";
      if (k === "P") return signe(milliers(t === "decimal" ? fixe(decOp("*", v, decDe("100")), t, n < 0 ? 2 : n) : fixe(Number(v) * 100, "double", n < 0 ? 2 : n))) + "\u00a0%";
      if (k === "D" && entier) { s = absB(BigInt(v)).toString(); while (s.length < n) s = "0" + s; return (neg ? "-" : "") + s; }
      if (k === "X" && entier) { s = (t === "int" ? BigInt(v >>> 0) : BigInt.asUintN(64, v)).toString(16); while (s.length < n) s = "0" + s; return m[1] === "X" ? s.toUpperCase() : s; }
      if (k === "G") return texteDe(t)(v);
      if (k === "E") { var x = Number(t === "decimal" ? decNombre(v) : v).toExponential(n < 0 ? 6 : n).split("e"), e = Number(x[1]), ae = String(Math.abs(e)); while (ae.length < 3) ae = "0" + ae; return virgule(x[0]) + m[1] + (e < 0 ? "-" : "+") + ae; }
      throw new ExceptionCs("FormatException", "Spécificateur de format non valide.", "Formats utiles : F2 (2 décimales), N2 (avec séparateur de milliers), D3 (3 chiffres), C (euros), P0 (pourcentage).");
    }
    // Format personnalisé : 0.00, #,##0.0, 000…
    var pm = /^([^0#.,]*)([0#,]*)(?:\.([0#]*))?([^0#]*)$/.exec(f);
    if (!pm) return f;
    var ent = pm[2], dec = pm[3] || "", p100 = /%/.test(pm[1] + pm[4]);
    s = (p100 ? (t === "decimal" ? fixe(decOp("*", v, decDe("100")), t, dec.length) : fixe(Number(v) * 100, "double", dec.length)) : fixe(v, t, dec.length)).split(".");
    var frac = s[1] || "", gard = dec.lastIndexOf("0") + 1; while (frac.length > gard && frac[frac.length - 1] === "0") frac = frac.slice(0, -1);
    var minE = ent.replace(/[^0]/g, "").length, e0 = s[0] === "0" && minE === 0 ? "" : s[0]; while (e0.length < minE) e0 = "0" + e0;
    if (ent.indexOf(",") > 0) e0 = grouper(e0);
    var corps = e0 + (frac ? "," + frac : "");
    return (neg && /[1-9]/.test(corps) ? "-" : "") + pm[1] + corps + pm[4];
  }
  function lireEntier(s, t) {
    var x = /^\s*([+-]?\d+)\s*$/.exec(s);
    if (!x) return null;
    var b = BigInt(x[1].replace("+", "")), max = t === "int" ? BigInt(2147483647) : MAX_LONG;
    if (b > max || b < -max - B1) return "trop";
    return t === "int" ? Number(b) : b;
  }
  function lireReel(s, t) {
    var x = String(s).trim().replace(/[\u202f\u00a0 ](?=\d)/g, "");
    if (!/^[+-]?(\d+(,\d*)?|,\d+)([eE][+-]?\d+)?$/.test(x) || (t === "decimal" && /e/i.test(x))) return null;
    x = x.replace(",", ".").replace(/^\+/, "");
    return t === "decimal" ? decDe(x) : t === "float" ? Math.fround(Number(x)) : Number(x);
  }
  function formatFaux(s, conseil) { return new ExceptionCs("FormatException", "Le format de la chaîne d'entrée '" + s + "' est incorrect.", conseil); }
  function lireValeur(s, t) { // Parse : lève l'exception du vrai .NET
    var v;
    if (s === null) throw new ExceptionCs("ArgumentNullException", "La valeur ne peut pas être null.");
    if (t === "int" || t === "long") {
      v = lireEntier(s, t);
      if (v === "trop") throw new ExceptionCs("OverflowException", "La valeur était trop grande ou trop petite pour un " + NOMS_NET[t] + ".");
      if (v === null) throw formatFaux(s, /^\s*[+-]?\d+[.,]\d+\s*$/.test(s) ? "« " + s + " » est un nombre à virgule : lis-le avec double.Parse." : t + ".Parse ne comprend que des nombres entiers. Pour vérifier la saisie sans planter : " + t + ".TryParse.");
      return v;
    }
    if (t === "bool") { if (/^\s*true\s*$/i.test(s)) return true; if (/^\s*false\s*$/i.test(s)) return false; throw formatFaux(s, "Un bool se tape True ou False."); }
    if (t === "char") { if (s.length === 1) return s.charCodeAt(0); throw new ExceptionCs("FormatException", "La chaîne doit contenir exactement un caractère."); }
    v = lireReel(s, t);
    if (v === null) throw formatFaux(s, /^\s*[+-]?\d+\.\d+\s*$/.test(s) ? "Au clavier, sur un PC en français, on tape une VIRGULE : " + s.trim().replace(".", ",") + ". Le point ne sert que dans le code." : "Ce texte n'est pas un nombre.");
    return v;
  }

  function Tableau(el, dims, a) { this.el = el; this.d = dims; this.a = a; }
  function valeurDefaut(t) { return t === "int" || t === "double" || t === "float" || t === "char" ? 0 : t === "long" ? B0 : t === "decimal" ? new Dec(B0, 0) : t === "bool" ? false : t === "ConsoleColor" ? "Black" : estEnum(t) ? 0 : null; }
  function estTab(t) { return t.charAt(t.length - 1) === "]"; }
  function crochetDe(t) { return t.indexOf("[", t.lastIndexOf(">") + 1); } // List<int[]>[] : le crochet après le >
  function elem(t) { var a = crochetDe(t), b = t.indexOf("]", a); return t.slice(0, a) + t.slice(b + 1); }
  function rang(t) { var a = crochetDe(t); return t.indexOf("]", a) - a; }
  function tabDe(t) { var a = crochetDe(t); if (a < 0) a = t.length; return t.slice(0, a) + "[]" + t.slice(a); }
  function horsLimites(i, t, d) {
    var n = t.d[d];
    return new ExceptionCs("IndexOutOfRangeException", "L'index se trouve en dehors des limites du tableau.", "Indice " + i + " demandé" + (t.d.length > 1 ? (d === 0 ? " pour la ligne" : d === 1 ? " pour la colonne" : "") : "") + ", mais " + (n ? "les indices vont de 0 à " + (n - 1) : "le tableau est vide") + ".");
  }
  function nulRef(objet) { return new ExceptionCs("NullReferenceException", "La référence d'objet n'est pas définie à une instance d'un objet.", objet || REG ? "Ce qui est à gauche du point vaut null : aucun objet n'y est rangé. Crée-le avec new, ou teste if (x != null)." : "La variable vaut null : elle ne contient pas encore de tableau ou de texte."); }

  // =====================================================================================================
  // Types : conversions
  // =====================================================================================================
  var RANG_NUM = { "char": 0, "int": 1, "long": 2, "float": 3, "double": 4, "decimal": 5 };
  function numerique(t) { return RANG_NUM[t] !== undefined; }
  /** Coût de la conversion implicite de → vers (0 = même type), -1 = impossible. */
  function implicite(de, vers) {
    if (de === vers || de === "erreur" || vers === "erreur") return 0;
    if (de === "null") return vers === "string" || estTab(vers) || vers === "Random" || (REG && estRef(vers)) ? 1 : -1;
    if (REG) { var co = impliciteObjet(de, vers); if (co >= 0) return co; }
    if (numerique(de) && numerique(vers)) {
      if (vers === "char") return -1;
      if (vers === "decimal") return de === "char" || de === "int" || de === "long" ? 6 : -1;
      if (de === "decimal") return -1;
      return RANG_NUM[vers] > RANG_NUM[de] ? RANG_NUM[vers] - RANG_NUM[de] : -1;
    }
    return -1;
  }
  function convertisseur(de, vers) { // conversion de valeur (implicite ou cast) ; null = rien à faire
    if (REG && vers === "object" && !estRef(de)) return function (v) { return new Boite(de, v); };
    if (de === vers || !numerique(de) || !numerique(vers)) return null;
    if (vers === "decimal") {
      if (de === "long") return function (v) { return new Dec(v, 0); };
      if (de === "double" || de === "float") return function (v) { if (!isFinite(v)) throw new ExceptionCs("OverflowException", "La valeur était trop grande ou trop petite pour un Decimal."); return decDe(String(Number(v.toPrecision(de === "float" ? 7 : 15)))); };
      return function (v) { return new Dec(BigInt(v), 0); };
    }
    if (de === "decimal") {
      var entiere = function (v) { return v.m / p10(v.s); };
      if (vers === "long") return entiere;
      if (vers === "int") return function (v) { return Number(BigInt.asIntN(32, entiere(v))); };
      if (vers === "char") return function (v) { return Number(BigInt.asUintN(16, entiere(v))); };
      return vers === "float" ? function (v) { return Math.fround(decNombre(v)); } : decNombre;
    }
    if (vers === "long") return de === "int" || de === "char" ? function (v) { return BigInt(v); } : function (v) { return isFinite(v) ? BigInt.asIntN(64, BigInt(Math.trunc(v))) : -MAX_LONG - B1; };
    if (de === "long") {
      if (vers === "int") return function (v) { return Number(BigInt.asIntN(32, v)); };
      if (vers === "char") return function (v) { return Number(BigInt.asUintN(16, v)); };
      return vers === "float" ? function (v) { return Math.fround(Number(v)); } : Number;
    }
    if (vers === "int") return de === "char" ? null : function (v) { return v !== v ? 0 : v >= 2147483647 ? 2147483647 : v <= -2147483648 ? -2147483648 : Math.trunc(v) | 0; };
    if (vers === "char") return function (v) { return Math.trunc(v) & 65535; };
    if (vers === "float") return Math.fround;
    return null; // int, char, float → double
  }

  // =====================================================================================================
  // Compilation : vérification des types et production de fonctions JavaScript (fermetures)
  // =====================================================================================================
  var NORMAL = 0, COUPE = 1, SUITE = 2, RETOUR = 3;
  var COULEURS = ["Black", "DarkBlue", "DarkGreen", "DarkCyan", "DarkRed", "DarkMagenta", "DarkYellow", "Gray", "DarkGray", "Blue", "Green", "Cyan", "Red", "Magenta", "Yellow", "White"];
  var CLASSES_CONNUES = ["Console", "Math", "Convert", "Array", "Random", "ConsoleColor", "Thread", "Environment", "MidpointRounding", "string", "char", "int", "long", "double", "float", "decimal", "bool", "String"];
  var RIEN = function () { return null; };

  // Variables assignées à cet endroit du programme (pour CS0165) ; « mort » = endroit jamais atteint
  function Etat(s, mort) { this.s = s; this.mort = !!mort; }
  function mortE() { return new Etat(new Set(), true); }
  function copieE(e) { return new Etat(new Set(e.s), e.mort); }
  function joindre(a, b) { if (a.mort) return copieE(b); if (b.mort) return copieE(a); var s = new Set(); a.s.forEach(function (x) { if (b.s.has(x)) s.add(x); }); return new Etat(s, false); }

  function Contexte(parent, nom, retour) { this.parent = parent; this.nom = nom; this.retour = retour; this.portees = []; this.nb = 0; this.sorties = []; this.toutes = []; this.meth = null; }
  function Portee() { this.v = vide(); this.enfants = vide(); this.m = vide(); this.futur = vide(); }

  function Compilateur(m) {
    this.m = m; this.erreurs = []; this.avert = []; this.ids = 0; this.classes = vide(); this.classe = null; this.ctx = null; this.fl = new Etat(new Set(), false);
    this.compte = {}; this.boucles = 0; this.toutesMethodes = [];
  }
  Compilateur.prototype = {
    n: function (k) { this.compte[k] = (this.compte[k] || 0) + 1; },
    err: function (code, msg, j, conseil) {
      j = j || { l: 0, c: 0, f: 0 };
      if (!this.erreurs.some(function (e) { return e.ligne === j.l && e.code === code && e.message === msg; })) this.erreurs.push(new ErreurCs(code, msg, j.l, j.c, Math.max(j.f, j.c + 1), conseil));
      return { t: "erreur", f: RIEN };
    },
    warn: function (code, msg, j, conseil) { this.avert.push(new ErreurCs(code, msg, j.l, j.c, Math.max(j.f, j.c + 1), conseil)); },

    // ---------------------------------------------------------------- programme
    programme: function (prog) {
      if (this.m.objets) return this.programmeObjets(prog);
      var self = this, m = this.m, principale = null;
      prog.classes.forEach(function (c) {
        if (self.classes[c.nom]) self.err("CS0101", "L'espace de noms contient déjà une définition pour '" + c.nom + "'", c.j);
        var k = self.classes[c.nom] = { nom: c.nom, methodes: vide(), champs: vide() };
        c.champs.forEach(function (ch) {
          if (k.champs[ch.nom]) self.err("CS0102", "Le type '" + c.nom + "' contient déjà une définition pour '" + ch.nom + "'", ch.j);
          k.champs[ch.nom] = { nom: ch.nom, t: ch.t, stat: ch.stat, cst: undefined, estCst: ch.cst, case: m.nbChamps++, ast: ch, lu: true };
        });
      });
      this.ctx = new Contexte(null, "", "void"); this.ctx.portees.push(new Portee());
      prog.classes.forEach(function (c) { c.methodes.forEach(function (a) { self.declarerMethode(self.classes[c.nom].methodes, a, self.classes[c.nom]); }); });
      Object.keys(this.classes).forEach(function (cn) {
        self.classe = self.classes[cn];
        Object.keys(self.classe.champs).forEach(function (n) {
          var ch = self.classe.champs[n], d = valeurDefaut(ch.t), ini = ch.ast.ini;
          self.ctx = new Contexte(null, cn, "void"); self.ctx.portees.push(new Portee()); self.fl = new Etat(new Set(), false);
          var e = ini ? self.vers(self.ex(ini, ch.t), ch.t, ini) : null;
          if (ch.estCst) { if (!e || (e.cst === undefined && e.t !== "erreur")) self.err("CS0133", "L'expression assignée à '" + n + "' doit être une constante", ch.ast.j); else ch.cst = e.cst; }
          m.initChamps.push(function () { m.champs[ch.case] = e ? e.f({ v: [], p: null }) : d; });
        });
      });
      this.classe = null; this.ctx = null;
      if (prog.instr.length) {
        principale = { nom: "<Main>", nomAff: "<Main>", params: [], t: "void", corps: { k: "bloc", l: 1, corps: prog.instr, fin: 0 }, stat: true };
        this.compilerCorps(principale, null);
      } else {
        var mains = [], mal = null;
        Object.keys(this.classes).forEach(function (cn) { mains = mains.concat(self.classes[cn].methodes.Main || []); });
        if (!mains.length) {
          prog.classes.forEach(function (c) { c.methodes.forEach(function (a) { if (a.nom.toLowerCase() === "main") mal = a; }); });
          this.err("CS5001", "Le programme ne contient pas de méthode 'Main' statique appropriée pour un point d'entrée", mal ? mal.j : { l: 1, c: 1, f: 2 }, mal ? "Main prend une majuscule." : "Écris des instructions, ou une méthode static void Main().");
        } else { principale = mains[0]; if (!principale.stat) this.err("CS5001", "Le programme ne contient pas de méthode 'Main' statique appropriée pour un point d'entrée", principale.j, "Ajoute static devant void Main()."); }
      }
      m.principale = principale;
      Object.keys(this.classes).forEach(function (cn) {
        self.classe = self.classes[cn];
        Object.keys(self.classe.methodes).forEach(function (n) { self.classe.methodes[n].forEach(function (x) { self.compilerCorps(x, null); }); });
      });
      m.methodes = this.toutesMethodes;
    },
    declarerMethode: function (table, a, cl) {
      var self = this, x = { nom: a.nom, nomAff: a.nom, j: a.j, t: a.t, params: a.params, corps: a.corps, stat: a.stat, cl: cl, f: null };
      if (a.mods) { x.mods = a.mods; x.nomAff = cl.nom + "." + a.nom; }
      if (a.t === "var") this.err("CS0825", "Le mot clé contextuel 'var' ne peut apparaître que dans une déclaration de variable locale", a.j, "Une méthode annonce son vrai type de retour : int, string, bool… ou void.");
      var l = table[a.nom] = table[a.nom] || [], vuDef = false;
      if (l.some(function (y) { return y.params.length === x.params.length && y.params.every(function (p, i) { return p.t === x.params[i].t; }); })) this.err("CS0111", "Une méthode appelée '" + a.nom + "' avec les mêmes types de paramètres est déjà définie", a.j, "Donne un autre nom à l'une des deux.");
      x.params.forEach(function (p) {
        if (p.def) { vuDef = true; var e = self.ex(p.def, p.t), v = self.vers(e, p.t, p.def); if (v.t !== "erreur" && v.cst === undefined && e.t !== "null") self.err("CS1736", "La valeur par défaut du paramètre '" + p.nom + "' doit être une constante", p.j); p.valDef = v.f; }
        else if (vuDef) self.err("CS1737", "Les paramètres facultatifs doivent apparaître après tous les paramètres obligatoires", p.j);
        if (p.t === "var" || p.t === "void") self.err("CS0825", "Un paramètre doit avoir un vrai type", p.j, "Par exemple int " + p.nom + ".");
      });
      l.push(x); this.toutesMethodes.push(x);
      if (a.nom !== "Main") { this.n("methode"); this.n("methode:" + a.nom); this.n(a.t === "void" ? "procedure" : "fonction"); if (a.params.length) this.n("methode-params"); }
      return x;
    },
    signature: function (x) { return x.nom + "(" + x.params.map(function (p) { return (p.mode ? p.mode + " " : "") + p.t; }).join(", ") + ")"; },
    compilerCorps: function (meth, ctxParent) {
      var self = this, ancCtx = this.ctx, ancFl = this.fl, ancB = this.boucles, ctx = this.ctx = new Contexte(ctxParent, meth.nomAff, meth.t);
      this.fl = new Etat(new Set(), false); this.boucles = 0;
      ctx.portees.push(new Portee()); ctx.meth = meth;
      meth.params.forEach(function (p) {
        var v = self.declarer(p.nom, p.t, p.j); v.ref = p.mode; v.lu = true; p.v = v;
        if (p.mode !== "out") self.fl.s.add(v.id);
      });
      var tete = meth.ctor ? this.teteConstructeur(meth) : null;
      meth.f = this.enchainer(this.suite(meth.corps.corps));
      if (!this.fl.mort) {
        if (meth.t !== "void") this.err("CS0161", "'" + this.signature(meth) + "' : les chemins du code ne retournent pas tous une valeur", meth.j, "Cette méthode annonce " + meth.t + " : elle doit renvoyer une valeur avec return dans TOUS les cas (pense au else).");
        meth.params.forEach(function (p) { if (p.mode === "out" && !self.fl.s.has(p.v.id)) self.err("CS0177", "Le paramètre de sortie '" + p.nom + "' doit être assigné avant que le contrôle quitte la méthode", meth.j); });
      }
      ctx.toutes.forEach(function (v) { if (!v.lu) self.warn(v.assigne ? "CS0219" : "CS0168", "La variable '" + v.nom + "' est " + (v.assigne ? "assignée, mais sa valeur n'est jamais utilisée" : "déclarée, mais jamais utilisée"), v.j); });
      meth.ctx = ctx; meth.vars = ctx.toutes;
      if (tete) { var suite = meth.f; meth.f = function (fr) { tete(fr); return suite(fr); }; }
      this.ctx = ancCtx; this.fl = ancFl; this.boucles = ancB;
    },

    // ---------------------------------------------------------------- variables
    declarer: function (nom, t, j) {
      var ctx = this.ctx, p = ctx.portees, der = p[p.length - 1], i;
      if (der.v[nom]) this.err("CS0128", "Une variable locale nommée '" + nom + "' est déjà définie dans cette étendue", j, "Pour changer sa valeur, n'écris pas son type : " + nom + " = …;");
      else {
        for (i = 0; i < p.length - 1; i++) if (p[i].v[nom]) { this.err("CS0136", "Une variable locale nommée '" + nom + "' ne peut pas être déclarée ici : ce nom est déjà utilisé dans une étendue englobante", j, "Choisis un autre nom, ou enlève le type pour réutiliser la variable existante."); break; }
        if (der.enfants[nom]) this.err("CS0136", "Une variable locale nommée '" + nom + "' ne peut pas être déclarée ici : ce nom est aussi déclaré dans le bloc qui l'entoure", der.enfants[nom], "Donne des noms différents, ou déclare la variable une seule fois avant le bloc.");
      }
      var v = { nom: nom, t: t, etage: p.length, case: ctx.nb++, id: ++this.ids, j: j, lu: false, assigne: false };
      der.v[nom] = v; ctx.toutes.push(v);
      for (i = 0; i < p.length - 1; i++) if (!p[i].enfants[nom]) p[i].enfants[nom] = j;
      return v;
    },
    chercher: function (nom) {
      for (var c = this.ctx, prof = 0; c; c = c.parent, prof++) for (var i = c.portees.length - 1; i >= 0; i--) if (c.portees[i].v[nom]) return { v: c.portees[i].v[nom], prof: prof };
      if (this.m.objets) { var mb = this.classe && this.membreDe(this.classe, nom); return mb ? { v: mb, prof: -1, membre: true } : null; }
      if (this.classe && this.classe.champs[nom]) return { v: this.classe.champs[nom], prof: -1 };
      return null;
    },
    /** Une fonction locale static ne voit ni les variables ni les fonctions non static de ce qui l'entoure. */
    horsStatic: function (nom, prof, j, quoi) {
      for (var c = this.ctx, i = 0; i < prof; c = c.parent, i++) if (c.meth && c.meth.stat)
        return this.err("CS8421", "Une fonction locale statique ne peut pas contenir de référence à '" + nom + "'", j, quoi === "m" ? "Ajoute static devant " + nom + " aussi." : "« " + nom + " » n'appartient pas à " + c.meth.nom + " : donne-lui sa valeur en paramètre.");
      return null;
    },
    methodesDe: function (nom) { // fonctions locales puis méthodes de la classe
      for (var c = this.ctx, prof = 0; c; c = c.parent, prof++) for (var i = c.portees.length - 1; i >= 0; i--) if (c.portees[i].m[nom]) return { l: c.portees[i].m[nom], prof: prof };
      if (this.m.objets) { var lm = this.classe ? this.methodesK(this.classe, nom) : []; return lm.length ? { l: lm, prof: -1 } : null; }
      if (this.classe && this.classe.methodes[nom]) return { l: this.classe.methodes[nom], prof: -1 };
      return null;
    },
    noms: function (quoi) { // noms visibles : "v" (variables) ou "m" (méthodes)
      var r = []; for (var c = this.ctx; c; c = c.parent) c.portees.forEach(function (p) { r = r.concat(Object.keys(p[quoi])); });
      if (this.m.objets) return this.classe ? r.concat(this.nomsMembres(this.classe, quoi)) : r;
      return this.classe ? r.concat(Object.keys(quoi === "v" ? this.classe.champs : this.classe.methodes)) : r;
    },
    /** Regarde un nom dans une autre classe : change le contexte le temps de f. */
    dansClasse: function (cl, f) {
      var a = this.classe, c = this.ctx, e = this.fl; this.classe = cl; this.ctx = new Contexte(null, "", "void"); this.ctx.portees.push(new Portee());
      try { return f.call(this); } finally { this.classe = a; this.ctx = c; this.fl = e; }
    },

    // ---------------------------------------------------------------- instructions
    pas: function (l, f) {
      var m = this.m, ctx = this.ctx, vis = null;
      if (this.enTete) return f; // départ d'un for : même étape que son premier test
      if (m.trace) {
        vis = []; ctx.portees.forEach(function (p) { Object.keys(p.v).forEach(function (n) { vis.push(p.v[n]); }); });
        return function (fr) { if (++m.pas > m.maxPas) m.infini(); m.l = l; if (m.arene) m.photographier(); m.noter(l, fr, vis, ctx); return f(fr); };
      }
      if (m.arene) return function (fr) { if (++m.pas > m.maxPas) m.infini(); m.l = l; m.photographier(); return f(fr); };
      return function (fr) { if (++m.pas > m.maxPas) m.infini(); m.l = l; return f(fr); };
    },
    entrer: function () { this.ctx.portees.push(new Portee()); },
    sortir: function () { this.ctx.portees.pop(); },
    suite: function (instrs) { // suite d'instructions (fonctions locales déclarées d'abord, compilées à la fin)
      var self = this, port = this.ctx.portees[this.ctx.portees.length - 1], locales = [], averti = false, corps = [];
      instrs.forEach(function (s) { if (s.k === "decl") s.vars.forEach(function (v) { port.futur[v.nom] = v.j; }); });
      instrs.forEach(function (s) {
        if (s.k !== "fonction") return;
        if (port.m[s.f.nom]) self.err("CS0128", "Une fonction locale nommée '" + s.f.nom + "' est déjà définie dans cette étendue", s.j, "Deux méthodes ne peuvent pas porter le même nom ici. (Dans une classe, la surcharge est permise.)");
        else locales.push(self.declarerMethode(port.m, s.f, null));
      });
      instrs.forEach(function (s) {
        if (s.k === "fonction") return;
        if (self.fl.mort && !averti && s.k !== "vide") { averti = true; self.warn("CS0162", "Code inaccessible détecté", s.j || { l: s.l, c: 1, f: 2 }, "Cette ligne ne sera jamais exécutée."); }
        corps.push(self.instr(s));
      });
      locales.forEach(function (x) { self.compilerCorps(x, self.ctx); });
      return corps;
    },
    enchainer: function (l) {
      if (l.length === 1) return l[0];
      if (l.length === 2) { var a = l[0], b = l[1]; return function (fr) { return a(fr) || b(fr); }; }
      return function (fr) { for (var i = 0; i < l.length; i++) { var r = l[i](fr); if (r) return r; } return NORMAL; };
    },
    bloc: function (b) { this.entrer(); var r = this.enchainer(this.suite(b.corps)); this.sortir(); return r; },
    corpsSeul: function (s) { // corps de if, while… (sa propre étendue)
      if (s.k === "vide" && /^(if|while|for|foreach)$/.test(s.suspect || "")) this.warn("CS0642", "Instruction vide peut-être erronée", s.j, "Ce point-virgule termine le " + s.suspect + " tout de suite : le bloc qui suit n'en dépend plus. Enlève-le.");
      this.entrer(); var f = this.instr(s); this.sortir(); return f;
    },
    condition: function (e, quoi) { // expression booléenne : { f, vrai, faux (états), cst }
      while (e.k === "paren") e = e.e;
      if (e.k === "un" && e.op === "!") { this.n("!"); var c = this.condition(e.e, "op!"), g = c.f; return { f: function (fr) { return !g(fr); }, vrai: c.faux, faux: c.vrai, cst: c.cst === undefined ? undefined : !c.cst }; }
      if (e.k === "bin" && (e.op === "&&" || e.op === "||")) {
        this.n(e.op);
        var et = e.op === "&&", a = this.condition(e.g, "op" + e.op); this.fl = copieE(et ? a.vrai : a.faux);
        var b = this.condition(e.d, "op" + e.op), fa = a.f, fb = b.f, cst;
        if (a.cst === !et) cst = !et; else if (a.cst === et && b.cst !== undefined) cst = b.cst;
        return et ? { f: function (fr) { return fa(fr) && fb(fr); }, vrai: b.vrai, faux: joindre(a.faux, b.faux), cst: cst }
          : { f: function (fr) { return fa(fr) || fb(fr); }, vrai: joindre(a.vrai, b.vrai), faux: b.faux, cst: cst };
      }
      var x = this.ex(e);
      if (x.t !== "bool" && x.t !== "erreur") {
        var op = quoi && quoi.slice(0, 2) === "op" ? quoi.slice(2) : "";
        if (op === "!") this.err("CS0023", "Impossible d'appliquer l'opérateur '!' à un opérande de type '" + x.t + "'", e.j, "! inverse une condition vraie ou fausse. Pense aux parenthèses : !(x > 3).");
        else if (op) this.err("CS0019", "Impossible d'appliquer l'opérateur '" + op + "' à un opérande de type '" + x.t + "'", e.j, "De chaque côté de " + op + ", il faut une comparaison complète : x > 0 " + op + " x < 10.");
        else this.err("CS0029", "Impossible de convertir implicitement le type '" + x.t + "' en 'bool'", e.j, e.k === "affect" ? "Pour comparer, utilise == (deux signes égal)." : "Une condition doit être vraie ou fausse : compare la valeur, par exemple avec == ou >.");
      }
      return { f: x.f, vrai: x.cst === false ? mortE() : copieE(this.fl), faux: x.cst === true ? mortE() : copieE(this.fl), cst: x.cst };
    },
    boucle: function (corps) { // compile un corps de boucle ; rend { f, coupes, suites }
      var ctx = this.ctx, s = { coupes: [], suites: [], boucle: true };
      ctx.sorties.push(s); this.boucles++;
      if (this.boucles > 1) this.n("boucle-imbriquee");
      s.f = this.corpsSeul(corps);
      this.boucles--; ctx.sorties.pop();
      return s;
    },
    joindreTous: function (etat, liste) { liste.forEach(function (c) { etat = joindre(etat, c); }); this.fl = etat; },
    instr: function (s) {
      var self = this, m = this.m;
      switch (s.k) {
        case "bloc": return this.bloc(s);
        case "vide": return function () { return NORMAL; };
        case "decl": return this.declaration(s);
        case "expr": { var xf = this.ex(s.e).f; return this.pas(s.l, function (fr) { xf(fr); return NORMAL; }); }
        case "if": {
          this.n("if");
          var c = this.condition(s.c), cf = c.f, tete = this.pas(s.l, function (fr) { return cf(fr); });
          this.fl = copieE(c.vrai);
          var a = this.corpsSeul(s.alors), fa = this.fl, b = null; this.fl = copieE(c.faux);
          if (s.sinon) { this.n(s.sinon.k === "if" ? "else if" : "else"); b = this.corpsSeul(s.sinon); }
          this.fl = joindre(fa, this.fl);
          return function (fr) { return tete(fr) ? a(fr) : b ? b(fr) : NORMAL; };
        }
        case "while": {
          this.n("while"); this.n("boucle");
          var cw = this.condition(s.c), test = this.pas(s.l, cw.f); this.fl = copieE(cw.vrai);
          var bw = this.boucle(s.corps), cb = bw.f; this.joindreTous(cw.faux, bw.coupes);
          return function (fr) { while (test(fr)) { var r = cb(fr); if (r === COUPE) break; if (r === RETOUR) return r; } return NORMAL; };
        }
        case "do": {
          this.n("do"); this.n("boucle");
          var bd = this.boucle(s.corps), db = bd.f; this.joindreTous(this.fl, bd.suites);
          var cd = this.condition(s.c), td = this.pas(s.lc, cd.f); this.joindreTous(cd.faux, bd.coupes);
          return function (fr) { do { var r = db(fr); if (r === COUPE) break; if (r === RETOUR) return r; } while (td(fr)); return NORMAL; };
        }
        case "for": {
          this.n("for"); this.n("boucle"); this.entrer();
          this.enTete = true; var inis = s.ini.map(function (x) { return self.instr(x); }); this.enTete = false;
          var co = s.c ? this.condition(s.c) : { f: function () { return true; }, vrai: copieE(this.fl), faux: mortE() }, tf = this.pas(s.l, co.f);
          this.fl = copieE(co.vrai);
          var bf = this.boucle(s.corps), corpsF = bf.f; this.joindreTous(this.fl, bf.suites);
          var incs = s.inc.map(function (x) { return self.ex(x.e).f; });
          this.joindreTous(co.faux, bf.coupes); this.sortir();
          return function (fr) {
            m.l = s.l; for (var k = 0; k < inis.length; k++) inis[k](fr);
            while (tf(fr)) { var r = corpsF(fr); if (r === COUPE) break; if (r === RETOUR) return r; m.l = s.l; for (var i = 0; i < incs.length; i++) incs[i](fr); }
            return NORMAL;
          };
        }
        case "foreach": {
          this.n("foreach"); this.n("boucle");
          var it = this.ex(s.it), te = estTab(it.t) ? elem(it.t) : it.t === "string" ? "char" : elemSuite(it.t) || "erreur", conv = null, suivie = !!elemSuite(it.t);
          if (te === "erreur" && it.t !== "erreur") this.err("CS1579", "L'instruction foreach ne peut pas fonctionner sur une valeur de type '" + it.t + "'", s.it.j, "foreach parcourt un tableau" + (m.objets ? ", une liste" : "") + " ou un texte. Pour compter, utilise for.");
          this.entrer(); var avant = copieE(this.fl), v = this.declarer(s.nom, s.t === "var" ? te : s.t, s.j);
          if (s.t !== "var" && te !== "erreur" && m.objets && !numerique(te) && te !== s.t) { var ca0 = this.castObjet(te, s.t); if (!ca0) this.err("CS0030", "Impossible de convertir le type '" + te + "' en '" + s.t + "'", s.j, "Cette collection contient des valeurs de type " + te + "."); else conv = ca0; }
          else if (s.t !== "var" && te !== "erreur") { if (implicite(te, s.t) < 0 && !(numerique(te) && numerique(s.t))) this.err("CS0030", "Impossible de convertir le type '" + te + "' en '" + s.t + "'", s.j, "Les cases contiennent des valeurs de type " + te + "."); conv = convertisseur(te, s.t); }
          v.ro = true; v.lu = true; this.fl.s.add(v.id);
          var pose = this.pas(s.l, function () { return NORMAL; }), be = this.boucle(s.corps), ce = be.f, itf = it.f, ca = v.case;
          this.sortir(); this.joindreTous(avant, be.coupes);
          return function (fr) {
            m.l = s.l; var o = itf(fr); if (o === null || o === undefined) throw nulRef();
            if (suivie) return parcourirSuite(o, function (x) { fr.v[ca] = conv ? conv(x) : x; pose(fr); return ce(fr); }, function () { m.l = s.l; });
            var txt = typeof o === "string", n = txt ? o.length : o.a.length;
            for (var i = 0; i < n; i++) { var x = txt ? o.charCodeAt(i) : o.a[i]; fr.v[ca] = conv ? conv(x) : x; pose(fr); var r = ce(fr); if (r === COUPE) break; if (r === RETOUR) return r; }
            return NORMAL;
          };
        }
        case "switch": return this.switchInstr(s);
        case "break": case "continue": {
          var so = this.ctx.sorties, cible = null;
          for (var i = so.length - 1; i >= 0; i--) if (s.k === "break" || so[i].boucle) { cible = so[i]; break; }
          if (!cible) { this.err("CS0139", "Aucune boucle englobante de laquelle sortir ou continuer", s.j, s.k + " s'utilise dans une boucle" + (s.k === "break" ? " ou un switch." : ".")); return function () { return NORMAL; }; }
          if (cible.boucle) this.n(s.k);
          (s.k === "break" ? cible.coupes : cible.suites).push(copieE(this.fl)); this.fl = mortE();
          var sig = s.k === "break" ? COUPE : SUITE; return this.pas(s.l, function () { return sig; });
        }
        case "return": {
          var tr = this.ctx.retour, e = null; this.n("return");
          if (s.e) {
            var ev = this.ex(s.e, tr === "void" ? null : tr);
            if (tr !== "void") { this.n("return-valeur"); e = this.vers(ev, tr, s.e).f; }
            else if (this.ctx.meth.nom === "<Main>") this.err("CS8089", "Le programme principal ne renvoie pas de valeur", s.j, "return valeur; s'écrit dans une méthode.");
            else this.err("CS0127", "Comme '" + this.signature(this.ctx.meth) + "' retourne void, un mot clé return ne doit pas être suivi d'une expression", s.j, "Remplace void par le type de la valeur renvoyée" + (ev.t !== "erreur" ? " : " + ev.t : "") + ".");
          } else if (tr !== "void") this.err("CS0126", "Un objet d'un type convertible en '" + tr + "' est requis", s.j, "La méthode " + this.ctx.nom + " doit renvoyer une valeur de type " + tr + ".");
          this.fl = mortE();
          return this.pas(s.l, function (fr) { m.ret = e ? e(fr) : undefined; return RETOUR; });
        }
        case "try": return this.essai(s);
        case "throw": {
          var et = s.e ? this.ex(s.e) : null; if (et && et.t !== "Exception" && et.t !== "erreur" && implicite(et.t, "Exception") < 0) this.err("CS0155", "Le type levé doit dériver de System.Exception", s.j, "throw new Exception(\"message\");");
          this.fl = mortE(); return this.pas(s.l, function (fr) { throw et ? et.f(fr) : m.excCourante || new ExceptionCs("Exception", ""); });
        }
      }
      this.err("CS1023", "L'instruction incorporée ne peut pas être une déclaration", s.j); return function () { return NORMAL; };
    },
    essai: function (s) {
      var self = this, m = this.m, avant = copieE(this.fl), corps = this.bloc(s.corps), fin = this.fl, ff = null; this.n("try");
      var att = s.attrapes.map(function (c) {
        self.fl = copieE(avant); self.entrer(); var v = null;
        var perso = REG && REG.types[c.t] && implicite(c.t, "Exception") >= 0;
        if (!perso && (!TYPES_AUTRES[c.t] || !/Exception$/.test(c.t))) self.err("CS0246", "Le nom de type '" + c.t + "' est introuvable", c.j, "Les exceptions courantes : FormatException, DivideByZeroException, IndexOutOfRangeException, ou Exception pour toutes.");
        if (c.nom) { v = self.declarer(c.nom, perso ? c.t : "Exception", c.jn); v.lu = true; self.fl.s.add(v.id); }
        var f = self.bloc(c.corps); self.sortir(); fin = joindre(fin, self.fl);
        return { t: c.t, v: v, f: f };
      });
      this.fl = fin; if (s.fin) ff = this.bloc(s.fin);
      return function (fr) {
        var r = NORMAL, prof = m.prof;
        try { r = corps(fr); } catch (e) {
          if (!(e instanceof ExceptionCs) || e.nom === "StackOverflowException") throw e;
          var a = att.filter(function (x) { return x.t === "Exception" || x.t === e.nom || (x.t === "ArgumentException" && /^Argument/.test(e.nom)) || (e.c && derive(e.c, x.t)); })[0];
          if (!a) { if (ff) ff(fr); throw e; }
          m.prof = prof; m.excCourante = e; if (a.v) fr.v[a.v.case] = e; r = a.f(fr);
        }
        if (ff) { var ret = m.ret, rr = ff(fr); if (rr) r = rr; else m.ret = ret; }
        return r;
      };
    },
    declaration: function (s) {
      var self = this, m = this.m;
      return this.enchainer(s.vars.map(function (d) {
        var t = s.t, e = null;
        if (t === "var") {
          t = "erreur";
          if (!d.ini) self.err("CS0818", "Les variables implicitement typées doivent être initialisées", d.j, "Avec var, C# devine le type grâce à la valeur : donne-la tout de suite.");
          else if (d.ini.k === "init") self.err("CS0820", "Impossible d'initialiser une variable implicitement typée avec un initialiseur de tableau", d.j, "Écris le type : int[] " + d.nom + " = { … };");
          else { e = self.ex(d.ini); if (e.t === "null" || e.t === "void") self.err("CS0815", "Impossible d'assigner " + e.t + " à une variable implicitement typée", d.j, e.t === "void" ? "Cette méthode ne renvoie rien : on ne peut pas ranger son résultat." : ""); else t = e.t; }
        } else if (d.ini) e = self.vers(self.ex(d.ini, t), t, d.ini);
        if (estTab(t)) self.n(rang(t) > 1 ? "tableau2d" : "tableau");
        // « int x = x + 1 » : la variable n'est visible qu'après son initialisation
        var v = self.declarer(d.nom, t, d.j); self.n("decl:" + t);
        if (s.cst) {
          self.n("const"); v.estCst = true;
          if (!e) self.err("CS0145", "Un champ const requiert qu'une valeur soit fournie", d.j);
          else if (e.cst === undefined && e.t !== "erreur") self.err("CS0133", "L'expression assignée à '" + d.nom + "' doit être une constante", d.ini.j, "La valeur d'une constante doit être connue avant l'exécution.");
          else v.cst = e.cst;
        }
        if (e) { v.assigne = true; self.fl.s.add(v.id); if (m.objets && e.cst === undefined) v.lu = true; /* CS0219 : seulement pour une valeur constante */ } else self.fl.s.delete(v.id);
        var c = v.case, ef = e && e.f;
        return self.pas(s.l, function (fr) { fr.v[c] = ef ? ef(fr) : undefined; return NORMAL; });
      }));
    },
    motif: function (p, t, deja) { // motif d'un case → fonction (valeur) → bool ; constantes déjà vues dans « deja »
      var a, b;
      switch (p.k) {
        case "tout": return function () { return true; };
        case "ou": a = this.motif(p.a, t, deja); b = this.motif(p.b, t, deja); return function (v, fr) { return a(v, fr) || b(v, fr); };
        case "et": a = this.motif(p.a, t); b = this.motif(p.b, t); return function (v, fr) { return a(v, fr) && b(v, fr); };
        case "non": a = this.motif(p.a, t); return function (v, fr) { return !a(v, fr); };
        case "type": return this.motifType(p, t);
      }
      var e = this.ex(p.e, t), cst;
      if (e.t === "erreur" || t === "erreur") return RIEN;
      if (e.cst === undefined && e.t !== "null" && e.t !== "ConsoleColor") { this.err("CS0150", "Une valeur constante est attendue", p.j, "Après case, écris une valeur fixe : case 3: ou case \"oui\":"); return RIEN; }
      if (implicite(e.t, t) < 0) { this.err("CS0029", "Impossible de convertir implicitement le type '" + e.t + "' en '" + t + "'", p.j, "Le case doit avoir le même type que la valeur testée (" + t + ")."); return RIEN; }
      var ev = this.vers(e, t, p.e); cst = ev.cst !== undefined ? ev.cst : ev.f({ v: [] });
      if (p.k === "rel") { if (!numerique(t)) { this.err("CS8781", "Les motifs relationnels ne peuvent pas être utilisés pour une valeur de type '" + t + "'", p.j); return RIEN; } var cmp = comparateur(p.op, t); return function (v) { return cmp(v, cst); }; }
      if (deja) { var cle = cst === null ? "null" : texteDe(t)(cst); if (deja[cle]) this.err("CS0152", "L'instruction switch contient plusieurs étiquettes case avec la valeur '" + cle + "'", p.j); deja[cle] = 1; }
      if (t === "decimal") return function (v) { return decCmp(v, cst) === 0; };
      return function (v) { return v === cst; };
    },
    switchInstr: function (s) {
      var self = this, e = this.ex(s.e), ef = e.f, vus = vide(), base = copieE(this.fl), sortie = { coupes: [], suites: [] }, aDefaut = false; this.n("switch");
      var tete = this.pas(s.l, function (fr) { return ef(fr); });
      this.ctx.sorties.push(sortie); this.entrer();
      var secs = s.sections.map(function (sec) {
        self.fl = copieE(base);
        if (sec.defaut) { aDefaut = true; self.n("default"); }
        var ms = sec.motifs.map(function (x) { self.n("case"); var f = self.motif(x.m, e.t, x.garde ? null : vus), g = x.garde ? self.condition(x.garde).f : null; return function (v, fr) { return f(v, fr) && (!g || g(fr)); }; });
        var corps = self.enchainer(self.suite(sec.corps));
        if (!self.fl.mort) self.err("CS0163", "Le contrôle ne peut pas passer d'une étiquette case à une autre", sec.j, "Termine chaque case par break;");
        return { ms: ms, corps: corps, defaut: sec.defaut };
      });
      this.sortir(); this.ctx.sorties.pop();
      this.joindreTous(aDefaut ? mortE() : base, sortie.coupes);
      var defaut = secs.filter(function (x) { return x.defaut; })[0];
      return function (fr) {
        var v = tete(fr), choisi = null;
        for (var i = 0; i < secs.length && !choisi; i++) for (var k = 0; k < secs[i].ms.length; k++) if (secs[i].ms[k](v, fr)) { choisi = secs[i]; break; }
        choisi = choisi || defaut; if (!choisi) return NORMAL;
        var r = choisi.corps(fr); return r === COUPE ? NORMAL : r;
      };
    },

    // ---------------------------------------------------------------- conversions d'expressions
    /** Convertit implicitement e vers le type t, ou signale l'erreur. */
    vers: function (e, t, node) {
      if (e.t === t || e.t === "erreur" || t === "erreur") return e;
      var j = node && node.j, conseil = "";
      if (this.m.objets && (estRef(t) || estRef(e.t) || estEnum(t) || estEnum(e.t)) && implicite(e.t, t) < 0) conseil = this.conseilObjet(e.t, t);
      if (e.t === "void") return this.err("CS0029", "Impossible de convertir implicitement le type 'void' en '" + t + "'", j, "Cette méthode ne renvoie rien (void) : elle n'a pas de résultat à utiliser.");
      if (implicite(e.t, t) >= 0) {
        var c = convertisseur(e.t, t), f = e.f; if (!c) return { t: t, f: f, cst: e.cst };
        if (e.cst !== undefined) { var k = c(e.cst); return { t: t, f: function () { return k; }, cst: k }; }
        return { t: t, f: function (fr) { return c(f(fr)); } };
      }
      if (numerique(e.t) && numerique(t)) {
        if (node && node.k === "lit" && e.t === "double" && (t === "decimal" || t === "float")) return this.err("CS0664", "Un littéral de type double ne peut pas être converti implicitement en type '" + t + "'", j, "Ajoute le suffixe " + (t === "decimal" ? "m : " + node.v + "m" : "f : " + node.v + "f") + ".");
        return this.err("CS0266", "Impossible de convertir implicitement le type '" + e.t + "' en '" + t + "'. Une conversion explicite existe (un cast est-il manquant ?)", j, t === "int" && (e.t === "double" || e.t === "decimal" || e.t === "float") ? "Un int n'a pas de décimales : déclare la variable en " + e.t + ", ou coupe les décimales avec (int)." : "Écris la conversion : (" + t + ").");
      }
      if (conseil) { /* conseil déjà trouvé */ }
      else if (e.t === "string" && t === "char") conseil = "Un char s'écrit entre apostrophes : 'A'.";
      else if (e.t === "string" && numerique(t)) conseil = "Console.ReadLine() et les textes ne sont pas des nombres : convertis avec " + t + ".Parse(…).";
      else if (e.t === "string" && t === "bool") conseil = "Un bool vaut true ou false, sans guillemets.";
      else if (t === "string" && e.t === "char") conseil = "Mets des guillemets \"…\" pour un texte, ou ajoute .ToString().";
      else if (estTab(t) && !estTab(e.t)) conseil = "Il faut un tableau entier ici, pas une seule valeur.";
      else if (estTab(e.t) && !estTab(t)) conseil = "C'est tout un tableau : précise la case voulue avec [ ].";
      else if (t === "string") conseil = "Ajoute .ToString(), ou utilise un texte interpolé $\"{…}\".";
      else if (t === "bool") conseil = "Un bool vaut true ou false.";
      if (this.m.objets && (this.castObjet(e.t, t) || (estEnum(t) && e.t === "int") || (estEnum(e.t) && numerique(t)))) return this.err("CS0266", "Impossible de convertir implicitement le type '" + e.t + "' en '" + t + "'. Une conversion explicite existe (un cast est-il manquant ?)", j, conseil);
      return this.err("CS0029", "Impossible de convertir implicitement le type '" + e.t + "' en '" + t + "'", j, conseil);
    },

    // ---------------------------------------------------------------- expressions : { t, f, cst? }
    ex: function (e, cible) {
      var self = this;
      switch (e.k) {
        case "paren": return this.ex(e.e, cible);
        case "lit": {
          var v = e.v; if (e.t === "int" && v === 2147483648) { var g = BigInt(v); return { t: "long", f: function () { return g; }, cst: g }; }
          return { t: e.t, f: function () { return v; }, cst: v === null ? undefined : v };
        }
        case "interp": {
          this.n("interp");
          var ps = e.parties.map(function (p) {
            if (p.e === undefined) return function () { return p.txt; };
            var x = self.ex(p.e); if (x.t === "void") self.err("CS0029", "Impossible de convertir implicitement le type 'void' en 'string'", p.e.j, "Cette méthode ne renvoie rien (void).");
            if (p.align && !/^-?\d+$/.test(p.align)) self.err("CS0150", "Une valeur constante est attendue après la virgule", p.e.j, "Après la virgule, donne une largeur : {prix,8}.");
            if (p.format) self.n("format");
            var fx = x.f, t = x.t, al = Number(p.align || 0), fmt = p.format, tx = texteDe(t);
            return function (fr) { return aligner(fmt ? formater(fx(fr), t, fmt) : tx(fx(fr)), al); };
          });
          return { t: "string", f: function (fr) { var s = ""; for (var i = 0; i < ps.length; i++) s += ps[i](fr); return s; } };
        }
        case "nom": return this.exNom(e);
        case "un": return this.exUnaire(e);
        case "bin": return this.exBinaire(e);
        case "cond": {
          this.n("ternaire");
          var c = this.condition(e.c), cf = c.f; this.fl = copieE(c.vrai); var a = this.ex(e.a, cible), ea = this.fl; this.fl = copieE(c.faux); var b = this.ex(e.b, cible); this.fl = joindre(ea, this.fl);
          var t = a.t === "erreur" || b.t === "erreur" ? "erreur" : implicite(b.t, a.t) >= 0 ? a.t : implicite(a.t, b.t) >= 0 ? b.t : cible && implicite(a.t, cible) >= 0 && implicite(b.t, cible) >= 0 ? cible : null;
          if (!t) return this.err("CS0173", "Impossible de déterminer le type de l'expression conditionnelle : il n'existe pas de conversion entre '" + a.t + "' et '" + b.t + "'", e.j, "Les deux valeurs (avant et après les deux-points) doivent avoir le même type.");
          var fa = this.vers(a, t).f, fb = this.vers(b, t).f; return { t: t, f: function (fr) { return cf(fr) ? fa(fr) : fb(fr); } };
        }
        case "affect": return this.exAffect(e);
        case "incdec": {
          var lv = this.cibleDe(e.e, true); if (lv.t === "erreur") return lv; this.n(e.op);
          if (!numerique(lv.t)) return this.err("CS0023", "Impossible d'appliquer l'opérateur '" + e.op + "' à un opérande de type '" + lv.t + "'", e.j);
          var d = e.op === "++" ? 1 : -1, tt = lv.t, D = tt === "long" ? BigInt(d) : tt === "decimal" ? new Dec(BigInt(d), 0) : d, av = e.avant, mod = lv.modifier;
          var plus = tt === "int" ? function (v) { return (v + d) | 0; } : tt === "char" ? function (v) { return (v + d) & 65535; } : arith("+", tt);
          return { t: tt, f: function (fr) { return mod(fr, function (v) { return plus(v, D); }, av); } };
        }
        case "this": if (!this.enInstance()) return this.err(this.classe ? "CS0026" : "CS0027", "Le mot clé 'this' n'est pas valide ici", e.j, this.classe ? "this désigne l'objet en cours : une méthode static n'en a pas." : "this s'utilise à l'intérieur d'une classe."); this.n("this"); return { t: this.classe.nom, f: function (fr) { return fr.o; } };
        case "as": case "siNonNul": case "tempo": return this.exObjet(e);
        case "cast": {
          var x = this.ex(e.e); if (x.t === "erreur") return x; this.n("cast"); this.n("cast:" + e.t);
          if (this.m.objets && !(numerique(x.t) && numerique(e.t))) { var co = this.castObjet(x.t, e.t); if (co) { var xo = x.f; return { t: e.t, f: function (fr) { return co(xo(fr)); }, cst: x.cst !== undefined && (estEnum(e.t) || estEnum(x.t)) ? x.cst : undefined }; } }
          if (!(numerique(x.t) && numerique(e.t)) && implicite(x.t, e.t) < 0) return this.err("CS0030", "Impossible de convertir le type '" + x.t + "' en '" + e.t + "'", e.j, x.t === "string" && numerique(e.t) ? "Un cast ne transforme pas un texte en nombre : utilise " + e.t + ".Parse(…)." : e.t === "string" ? "Utilise .ToString()." : "");
          var cv = convertisseur(x.t, e.t), xf = x.f; if (!cv) return { t: e.t, f: xf, cst: x.cst };
          return { t: e.t, f: function (fr) { return cv(xf(fr)); }, cst: x.cst === undefined ? undefined : cv(x.cst) };
        }
        case "nouveau": return this.exNouveau(e, cible);
        case "init":
          if (cible && estTab(cible)) return this.initTableau(e, cible, null);
          if (cible && this.m.objets && /^List</.test(cible)) return this.creerSuite(cible, [], e.els.map(function (x) { return { els: [x], j: x.j }; }), e.j);
          return this.err(cible ? "CS0622" : "CS9176", cible ? "Une liste de valeurs ne peut servir qu'à un type tableau ('" + cible + "' n'en est pas un)" : "Il n'existe pas de type cible pour cette liste de valeurs", e.j, cible && cible !== "erreur" ? "Ajoute des crochets au type : " + cible + "[]." : "");
        case "index": { var li = this.exIndex(e); return { t: li.t, f: li.f }; }
        case "membre": return this.exMembre(e);
        case "appel": return this.exAppel(e);
        case "depuisFin": return this.err("CS1525", "'^' n'est pas valide ici", e.j, "^1 (le dernier) ne s'utilise qu'entre crochets : t[^1]. Pour une puissance : Math.Pow(x, 2).");
        case "is": { var ei = this.ex(e.e), mo = this.motif(e.m, ei.t), fe = ei.f; return { t: "bool", f: function (fr) { return !!mo(fe(fr), fr); } }; }
        case "switchExpr": {
          var se = this.ex(e.e), sf = se.f, base = copieE(this.fl), tr = null, ts = texteDe(se.t); this.n("switch");
          var bras = e.bras.map(function (br) { self.fl = copieE(base); var mm = self.motif(br.m, se.t), g = br.garde ? self.condition(br.garde).f : null, y = self.ex(br.e, cible); if (!tr || implicite(tr, y.t) > 0) tr = y.t; return { m: mm, g: g, e: y, n: br.e }; });
          this.fl = base; if (cible && bras.every(function (b) { return implicite(b.e.t, cible) >= 0; })) tr = cible;
          bras.forEach(function (b) { b.f = self.vers(b.e, tr || "erreur", b.n).f; });
          return { t: tr || "erreur", f: function (fr) { var v = sf(fr); for (var i = 0; i < bras.length; i++) if (bras[i].m(v, fr) && (!bras[i].g || bras[i].g(fr))) return bras[i].f(fr); throw new ExceptionCs("SwitchExpressionException", "Aucun cas du switch ne correspond à la valeur " + ts(v) + "."); } };
        }
      }
      throw new Error("expression inconnue " + e.k);
    },
    exNom: function (e) {
      var r = this.chercher(e.nom), m = this.m;
      if (!r) return this.nomInconnu(e);
      if (r.membre) return this.accesImplicite(r.v, e.j, true, false);
      var v = r.v, c = v.case, prof = r.prof, nom = v.nom; v.lu = true;
      if (v.estCst) { this.n("const-lue"); var k = v.cst; return k === undefined ? { t: "erreur", f: RIEN } : { t: v.t, f: function () { return k; }, cst: k }; }
      if (prof > 0) { var hs = this.horsStatic(nom, prof, e.j, "v"); if (hs) return hs; }
      if (prof === -1) { if (!v.stat) return this.err("CS0120", "Une référence d'objet est requise pour le champ non statique '" + nom + "'", e.j, "Ajoute static devant la déclaration de " + nom + "."); return { t: v.t, f: function () { return m.champs[c]; } }; }
      if (prof === 0) {
        if (!this.fl.mort && !this.fl.s.has(v.id)) {
          this.fl.s.add(v.id);
          if (v.t !== "erreur") return this.err("CS0165", "Utilisation d'une variable locale non assignée '" + nom + "'", e.j, "Donne-lui une valeur avant de l'utiliser" + (v.assigne ? ", dans tous les cas possibles" : "") + " : par exemple " + v.t + " " + nom + " = " + (v.t === "string" ? "\"\"" : v.t === "bool" ? "false" : estTab(v.t) ? "new " + v.t.replace("[]", "[10]").replace("[,]", "[3, 3]") : "0") + ";");
        }
        return v.ref ? { t: v.t, f: function (fr) { return fr.v[c].lire(); } } : { t: v.t, f: function (fr) { return fr.v[c]; } };
      }
      return { t: v.t, f: function (fr) { for (var i = 0; i < prof; i++) fr = fr.p; var x = fr.v[c]; if (x === undefined) throw new ExceptionCs("InvalidOperationException", "La variable '" + nom + "' n'a pas encore de valeur.", "Appelle la méthode après avoir donné une valeur à " + nom + ", ou donne-la en paramètre."); return v.ref ? x.lire() : x; } };
    },
    nomInconnu: function (e) {
      for (var i = this.ctx.portees.length - 1; i >= 0; i--) if (this.ctx.portees[i].futur[e.nom]) return this.err("CS0841", "Impossible d'utiliser la variable locale '" + e.nom + "' avant sa déclaration", e.j, "Déclare-la plus haut dans le programme.");
      if (this.methodesDe(e.nom)) return this.err("CS0428", "Impossible de convertir le groupe de méthodes '" + e.nom + "' en valeur", e.j, "Pour appeler la méthode, ajoute des parenthèses : " + e.nom + "().");
      var p = proche(e.nom, this.noms("v").concat(CLASSES_CONNUES, ["true", "false"])), conseil;
      if (this.ctx.portees.some(function (q) { return q.enfants[e.nom]; })) conseil = "Elle a été déclarée dans un bloc { } et n'existe plus ici : déclare-la avant le bloc.";
      else if (p) conseil = "Voulais-tu écrire « " + p + " » ?" + (p.toLowerCase() === e.nom.toLowerCase() ? " C# distingue les majuscules des minuscules." : "");
      else conseil = "Déclare la variable avant de l'utiliser, ou mets des guillemets si c'est un texte.";
      return this.err("CS0103", "Le nom '" + e.nom + "' n'existe pas dans le contexte actuel", e.j, conseil);
    },
    exUnaire: function (e) {
      if (e.op === "!") { var c = this.condition(e); this.fl = joindre(c.vrai, c.faux); return { t: "bool", f: c.f, cst: c.cst }; }
      if (e.op === "-" && e.e.k === "lit" && e.e.t === "int" && e.e.v === 2147483648) return { t: "int", f: function () { return -2147483648; }, cst: -2147483648 };
      var x = this.ex(e.e), t = x.t, f = x.f, g; if (t === "erreur") return x;
      if (!numerique(t) || (e.op === "~" && t !== "int" && t !== "long" && t !== "char")) return this.err("CS0023", "Impossible d'appliquer l'opérateur '" + e.op + "' à un opérande de type '" + t + "'", e.j);
      if (t === "char") t = "int";
      if (e.op === "+") g = function (v) { return v; };
      else if (e.op === "~") g = function (v) { return ~v; };
      else g = t === "int" ? function (v) { return (-v) | 0; } : t === "decimal" ? function (v) { return new Dec(-v.m, v.s); } : function (v) { return -v; };
      return { t: t, f: function (fr) { return g(f(fr)); }, cst: x.cst === undefined ? undefined : g(x.cst) };
    },
    exBinaire: function (e) {
      var op = e.op, a, b;
      if (op === "&&" || op === "||") { var c = this.condition(e); this.fl = joindre(c.vrai, c.faux); return { t: "bool", f: c.f, cst: c.cst }; }
      a = this.ex(e.g);
      if (op === "??") {
        var av = copieE(this.fl); b = this.ex(e.d, a.t); this.fl = av;
        if (a.t !== "erreur" && a.t !== "string" && !estTab(a.t) && !(REG && estRef(a.t))) return this.err("CS0019", "Impossible d'appliquer l'opérateur '??' à des opérandes de type '" + a.t + "' et '" + b.t + "'", e.j);
        var a0 = a.f, b0 = this.vers(b, a.t, e.d).f; return { t: a.t, f: function (fr) { var v = a0(fr); return v === null ? b0(fr) : v; } };
      }
      b = this.ex(e.d); this.n("op:" + op);
      return this.binaire(op, a, b, e.j);
    },
    binaire: function (op, a, b, j) {
      var ta = a.t, tb = b.t, fa = a.f, fb = b.f, r, self = this, cmp = /^(==|!=|<|>|<=|>=)$/.test(op), csts = a.cst !== undefined && b.cst !== undefined;
      if (ta === "erreur" || tb === "erreur") return { t: cmp ? "bool" : "erreur", f: RIEN };
      function refus(conseil) { return self.err("CS0019", "Impossible d'appliquer l'opérateur '" + op + "' aux opérandes de type '" + ta + "' et '" + tb + "'", j, conseil); }
      if (ta === "void" || tb === "void") return refus("Une méthode void ne renvoie rien : on ne peut pas l'utiliser dans un calcul ou un texte.");
      if (op === "+" && (ta === "string" || tb === "string")) {
        var sa = texteDe(ta), sb = texteDe(tb); this.n("concat");
        return { t: "string", f: function (fr) { return sa(fa(fr)) + sb(fb(fr)); }, cst: csts ? sa(a.cst) + sb(b.cst) : undefined };
      }
      if (cmp) this.n("comparaison");
      if (numerique(ta) && numerique(tb)) {
        var t = ta === "decimal" || tb === "decimal" ? "decimal" : ta === "double" || tb === "double" ? "double" : ta === "float" || tb === "float" ? "float" : ta === "long" || tb === "long" ? "long" : "int";
        if (t === "decimal" && /^(double|float)$/.test(ta === "decimal" ? tb : ta)) return refus("decimal et double ne se mélangent pas : ajoute m aux nombres (2.5m) ou convertis avec (decimal).");
        if (op === "<<" || op === ">>") {
          if (tb !== "int" || (ta !== "int" && ta !== "long")) return refus("");
          if (ta === "int") return { t: ta, f: op === "<<" ? function (fr) { return fa(fr) << fb(fr); } : function (fr) { return fa(fr) >> fb(fr); } };
          return { t: ta, f: function (fr) { var v = fa(fr), n = BigInt(fb(fr) & 63); return op === "<<" ? BigInt.asIntN(64, v << n) : v >> n; } };
        }
        if (/^[&|^]$/.test(op) && t !== "int" && t !== "long") return refus(op === "^" ? "En C#, ^ n'est pas la puissance : utilise Math.Pow(x, 2)." : "");
        var ca = convertisseur(ta, t), cb = convertisseur(tb, t), ga = ca ? function (fr) { return ca(fa(fr)); } : fa, gb = cb ? function (fr) { return cb(fb(fr)); } : fb, g = cmp ? comparateur(op, t) : arith(op, t);
        r = { t: cmp ? "bool" : t, f: function (fr) { return g(ga(fr), gb(fr)); } };
        if (t === "int") { // chemins rapides
          if (op === "+") r.f = function (fr) { return (ga(fr) + gb(fr)) | 0; }; else if (op === "-") r.f = function (fr) { return (ga(fr) - gb(fr)) | 0; };
          else if (op === "<") r.f = function (fr) { return ga(fr) < gb(fr); }; else if (op === "==") r.f = function (fr) { return ga(fr) === gb(fr); };
        }
        if ((op === "/" || op === "%") && t !== "double" && t !== "float" && b.cst !== undefined && texteDe(tb)(b.cst).replace(/[0,]/g, "") === "" && tb !== "char") return this.err("CS0020", "Division par la constante zéro", j, "");
        if (csts) { try { r.cst = g(ca ? ca(a.cst) : a.cst, cb ? cb(b.cst) : b.cst); } catch (x) { /* débordement de decimal : signalé à l'exécution */ } }
        return r;
      }
      if (REG && ta === tb && cmp && estEnum(ta)) { var ge = comparateur(op, "int"); return { t: "bool", f: function (fr) { return ge(fa(fr), fb(fr)); } }; }
      if (op === "==" || op === "!=") {
        if (implicite(ta, tb) >= 0 || implicite(tb, ta) >= 0) {
          var eg = op === "=="; return { t: "bool", f: eg ? function (fr) { return fa(fr) === fb(fr); } : function (fr) { return fa(fr) !== fb(fr); }, cst: csts ? (a.cst === b.cst) === eg : undefined };
        }
        var s = ta === "string" || tb === "string", ch = ta === "char" || tb === "char";
        return refus(s && ch ? "Compare un char avec un char ('A') et un string avec un string (\"A\")." : s ? "Un texte ne se compare pas à un nombre : convertis-le d'abord avec int.Parse(…)." : ta === "bool" || tb === "bool" ? "Une comparaison à trois (a == b == c) s'écrit en deux : a == b && b == c." : "");
      }
      if (ta === "bool" && tb === "bool" && /^[&|^]$/.test(op)) return { t: "bool", f: function (fr) { var x = fa(fr), y = fb(fr); return op === "&" ? x && y : op === "|" ? x || y : x !== y; } };
      if ((ta === "bool" || tb === "bool") && cmp) return refus("Une double comparaison comme 0 < x < 10 s'écrit en deux morceaux : 0 < x && x < 10.");
      if (ta === "string" || tb === "string") return refus(cmp ? "< et > ne marchent pas sur les textes : utilise string.Compare(a, b), ou convertis en nombre avec int.Parse(…)." : "Un texte n'est pas un nombre : convertis-le avec int.Parse(…) ou double.Parse(…).");
      return refus("");
    },
    // --- cibles d'assignation : { t, ecrire(fr, v), modifier(fr, g, avant) } ; « lit » : la valeur actuelle est lue aussi (+=, ++, ref)
    cibleDe: function (e, lit) {
      while (e.k === "paren") e = e.e;
      var m = this.m;
      if (e.k === "nom") {
        var r = this.chercher(e.nom); if (!r) return this.nomInconnu(e);
        if (r.membre) return this.accesImplicite(r.v, e.j, lit, true);
        var v = r.v, c = v.case, prof = r.prof;
        if (v.estCst) return this.err("CS0131", "La partie gauche d'une assignation doit être une variable : '" + e.nom + "' est une constante", e.j, "Une constante ne change jamais. Enlève const si la valeur doit évoluer.");
        if (v.ro) return this.err("CS1656", "Impossible d'assigner à '" + e.nom + "', car il s'agit d'une variable d'itération foreach", e.j, "Dans un foreach, on lit seulement. Pour modifier les cases, utilise for et t[i].");
        if (prof > 0) { var hs = this.horsStatic(e.nom, prof, e.j, "v"); if (hs) return hs; }
        if (lit || (prof === -1 && !v.stat)) { var lu = this.exNom(e); if (lu.t === "erreur") return lu; }
        v.assigne = true; if (prof === 0) this.fl.s.add(v.id);
        if (prof === -1) return { t: v.t, ecrire: function (fr, x) { m.champs[c] = x; }, modifier: function (fr, g, avant) { var a = m.champs[c], n = g(a); m.champs[c] = n; return avant ? n : a; } };
        var cadre = function (fr) { for (var i = 0; i < prof; i++) fr = fr.p; return fr.v; };
        if (v.ref) return { t: v.t, ecrire: function (fr, x) { cadre(fr)[c].ecrire(x); }, modifier: function (fr, g, avant) { var o = cadre(fr)[c], a = o.lire(), n = g(a); o.ecrire(n); return avant ? n : a; } };
        return { t: v.t, ecrire: prof === 0 ? function (fr, x) { fr.v[c] = x; } : function (fr, x) { cadre(fr)[c] = x; }, modifier: function (fr, g, avant) { var k = cadre(fr), a = k[c], n = g(a); k[c] = n; return avant ? n : a; } };
      }
      if (e.k === "index") { var x = this.exIndex(e); if (x.t !== "erreur" && !x.ecrire) return this.err("CS0200", "Impossible d'assigner à 'string.this[int]' : cet indexeur est en lecture seule", e.j, "On ne peut pas changer une lettre d'un texte : construis un nouveau texte."); return x; }
      if (e.k === "membre") {
        if (e.o.k === "nom" && e.o.nom === "Console") {
          if (e.nom === "ForegroundColor" || e.nom === "BackgroundColor") { var avant = e.nom === "ForegroundColor"; this.n("couleur"); return { t: "ConsoleColor", ecrire: function (fr, z) { if (avant) m.coul = z; else m.fond = z; }, modifier: RIEN }; }
          if (e.nom === "Title") return { t: "string", ecrire: RIEN, modifier: RIEN };
          if (e.nom === "CursorVisible") return { t: "bool", ecrire: RIEN, modifier: RIEN };
        }
        if (e.o.k === "nom" && !this.chercher(e.o.nom) && this.classes[e.o.nom] && this.classes[e.o.nom].champs[e.nom]) return this.dansClasse(this.classes[e.o.nom], function () { return this.cibleDe({ k: "nom", nom: e.nom, j: e.j }, lit); });
        if (this.m.objets) { var am = this.accesPoint(e, lit, true); if (am) return am; }
        var o = this.exMembre(e); if (o.t === "erreur") return o;
        return this.err("CS0200", "Impossible d'assigner à la propriété '" + e.nom + "' : elle est en lecture seule", e.j, e.nom === "Length" ? "La taille d'un tableau ne change pas : crée un nouveau tableau plus grand." : "");
      }
      this.ex(e);
      return this.err("CS0131", "La partie gauche d'une assignation doit être une variable, une propriété ou un indexeur", e.j, "À gauche du =, il faut le nom de la variable qui reçoit la valeur ; le calcul se place à droite.");
    },
    typeCible: function (e) { // type attendu à droite d'une assignation (pour new() et les listes de valeurs)
      while (e.k === "paren") e = e.e;
      if (e.k === "nom") { var r = this.chercher(e.nom); return r ? r.v.t : null; }
      if (e.k === "index") { var t = this.typeCible(e.o); return t && estTab(t) ? elem(t) : t && generique(t) ? generique(t).a.slice(-1)[0] : null; }
      if (e.k === "membre" && this.m.objets) return this.typeMembre(e);
      return null;
    },
    exAffect: function (e) {
      if (e.op === "=") {
        if (e.g.k === "nom" && e.g.nom === "_" && !this.chercher("_")) return this.ex(e.d);
        var d = this.ex(e.d, this.typeCible(e.g)), c = this.cibleDe(e.g, false);
        if (c.t === "erreur") return c;
        var df = this.vers(d, c.t, e.d).f, ec = c.ecrire, prep = c.preparer;
        if (prep) return { t: c.t, f: function (fr) { var p = prep(fr), v = df(fr); p(v); return v; } };
        return { t: c.t, f: function (fr) { var v = df(fr); ec(fr, v); return v; } };
      }
      var op = e.op.slice(0, -1), g = this.cibleDe(e.g, true), dr = this.ex(e.d); if (g.t === "erreur") return g;
      this.n(e.op);
      if (op === "??") { var nd = this.vers(dr, g.t, e.d).f; return { t: g.t, f: function (fr) { return g.modifier(fr, function (a) { return a === null ? nd(fr) : a; }, true); } }; }
      var pile = [], res = this.binaire(op, { t: g.t, f: function () { return pile[pile.length - 1]; } }, dr, e.j), conv = null, rf = res.f;
      if (res.t === "erreur") return res;
      if (res.t !== g.t) {
        if (implicite(res.t, g.t) < 0 && !(numerique(res.t) && numerique(g.t) && implicite(dr.t, g.t) >= 0)) return this.vers(res, g.t, { j: e.j });
        conv = convertisseur(res.t, g.t);
      }
      return { t: g.t, f: function (fr) { return g.modifier(fr, function (a) { pile.push(a); var x = rf(fr); pile.pop(); return conv ? conv(x) : x; }, true); } };
    },
    exIndex: function (e) {
      var self = this, o = this.ex(e.o), of = o.f, n = e.i.length, m = this.m;
      var idx = e.i.map(function (a) {
        if (!a.e) return { f: RIEN };
        var fin = a.e.k === "depuisFin", x = self.ex(fin ? a.e.e : a.e), f = x.f;
        if (x.t === "long") return { f: function (fr) { return Number(f(fr)); }, fin: fin };
        if (self.m.objets && /^Dictionary</.test(o.t)) { var tk = generique(o.t).a[0]; if (x.t !== "erreur" && implicite(x.t, tk) < 0) { self.err("CS1503", "Argument 1 : conversion impossible de '" + x.t + "' en '" + tk + "'", a.e.j, "Les clés de ce dictionnaire sont de type " + tk + "."); return { f: RIEN }; } return { f: self.vers(x, tk, a.e).f }; }
        return { f: self.vers(x, "int", a.e).f, fin: fin };
      });
      if (o.t === "erreur") return o;
      if (o.t === "string") {
        if (n !== 1) return this.err("CS1501", "Un texte n'a qu'un seul indice", e.j);
        var i0 = idx[0]; this.n("index-texte");
        return { t: "char", f: function (fr) { var s = of(fr), i = i0.f(fr); if (s === null) throw nulRef(); if (i0.fin) i = s.length - i; if (i < 0 || i >= s.length) throw new ExceptionCs("IndexOutOfRangeException", "L'index se trouve en dehors des limites du texte.", "Indice " + i + " demandé, mais " + (s.length ? "les indices vont de 0 à " + (s.length - 1) : "le texte est vide") + "."); return s.charCodeAt(i); } };
      }
      if (this.m.objets && generique(o.t)) return this.exIndexSuite(o, e, idx[0]);
      if (!estTab(o.t)) return this.err("CS0021", "Impossible d'appliquer l'indexation avec [] à une expression de type '" + o.t + "'", e.j, "Seuls les tableaux et les textes ont des cases numérotées.");
      var r = rang(o.t);
      if (r !== n) return this.err("CS0022", "Nombre d'index incorrects dans [], " + r + " attendu(s)", e.j, r === 2 ? "Ce tableau a deux dimensions : t[ligne, colonne]." : r === 1 ? "Ce tableau n'a qu'une dimension : t[i]." : "");
      this.n("index" + r);
      function tab(fr) { var t = of(fr); if (t === null || t === undefined) throw nulRef(); return t; }
      function place(t, vals) { for (var q = 0, p = 0; q < r; q++) { var i = idx[q].fin ? t.d[q] - vals[q] : vals[q]; if (i < 0 || i >= t.d[q]) throw horsLimites(i, t, q); p = p * t.d[q] + i; } return p; }
      function indices(fr) { return idx.map(function (x) { return x.f(fr); }); }
      var a0 = idx[0].f, b0 = idx[1] && idx[1].f, loc = function (t, fr) { return place(t, indices(fr)); };
      if (r === 1 && !idx[0].fin) loc = function (t, fr) { var i = a0(fr); if (i < 0 || i >= t.a.length) throw horsLimites(i, t, 0); return i; };
      if (r === 2) loc = function (t, fr) { var i = a0(fr), k = b0(fr); if (i < 0 || i >= t.d[0]) throw horsLimites(i, t, 0); if (k < 0 || k >= t.d[1]) throw horsLimites(k, t, 1); return i * t.d[1] + k; };
      return { t: elem(o.t),
        f: function (fr) { var t = tab(fr); return t.a[loc(t, fr)]; },
        ecrire: function (fr, v) { var t = tab(fr); t.a[loc(t, fr)] = v; },
        preparer: function (fr) { var t = tab(fr), vals = indices(fr), l = m.l; return function (v) { m.l = l; t.a[place(t, vals)] = v; }; },
        modifier: function (fr, g, avant) { var t = tab(fr), p = loc(t, fr), x = t.a[p], n2 = g(x); t.a[p] = n2; return avant ? n2 : x; } };
    },
    exNouveau: function (e, cible) {
      var self = this, m = this.m, t = e.t;
      if (e.deduit) {
        var te = null; e.init.els.forEach(function (x) { var y = self.ex(x); if (y.t === "erreur") te = "erreur"; else if (!te || implicite(te, y.t) > 0) te = y.t; });
        return this.initTableau(e.init, tabDe(te || "erreur"), null);
      }
      if (!t) { t = cible; if (t !== "Random" && !(this.m.objets && t && (REG.types[t] || generique(t)))) return this.err("CS8754", "Il n'existe pas de type cible pour 'new()'", e.j, "Écris le type : new Random()."); }
      if (this.m.objets && !estTab(t) && (REG.types[t] || generique(t) || t === "object")) return this.nouvelObjet(t, e);
      if (estTab(t)) {
        this.n(rang(t) > 1 ? "new-tableau2d" : "new-tableau");
        var dims = e.dims ? e.dims.map(function (x) { return self.vers(self.ex(x), "int", x); }) : null;
        if (e.init) return this.initTableau(e.init, t, dims);
        var el = elem(t), def = valeurDefaut(el);
        return { t: t, f: function (fr) {
          var n = 1, d = dims.map(function (x) { var k = x.f(fr); if (k < 0) throw new ExceptionCs("OverflowException", "L'opération arithmétique a provoqué un dépassement de capacité.", "La taille d'un tableau ne peut pas être négative (" + k + ")."); n *= k; return k; });
          if (n > 5000000) throw new ExceptionCs("OutOfMemoryException", "Mémoire insuffisante.", "Ce tableau est bien trop grand.");
          m.pas += n / 50; return new Tableau(el, d, new Array(n).fill(def));
        } };
      }
      var args = e.args.map(function (a) { return a.e ? self.ex(a.e) : { t: "erreur", f: RIEN }; }), n0 = e.args[0] && e.args[0].e;
      if (t === "Random") { this.n("Random"); var gr = args[0] ? this.vers(args[0], "int", n0).f : null; return { t: "Random", f: function (fr) { return m.nouveauRandom(gr ? gr(fr) : null); } }; }
      if (/^Argument.*Exception$/.test(t) && args.length && this.m.objets) return this.exceptionArgument(t, args);
      if (/Exception$/.test(t)) { var msg = args[0] ? this.vers(args[0], "string", n0).f : function () { return "Une exception de type '" + t + "' a été levée."; }; return { t: "Exception", f: function (fr) { return new ExceptionCs(t, msg(fr)); } }; }
      return this.err("CS1729", "'" + t + "' ne contient pas de constructeur utilisable ici", e.j, "Pour une variable simple, écris juste la valeur : " + t + " x = …;");
    },
    initTableau: function (e, t, dims) {
      var self = this, r = rang(t), el = elem(t), plats = [], forme = [];
      (function visiter(n, niv) {
        if (forme[niv] === undefined) forme[niv] = n.els.length;
        else if (forme[niv] !== n.els.length) self.err("CS0847", "Un initialiseur de tableau d'une longueur de '" + forme[niv] + "' est attendu", n.j, "Toutes les lignes d'un tableau à deux dimensions ont le même nombre de colonnes.");
        n.els.forEach(function (x) {
          if (niv < r - 1) { if (x.k !== "init") self.err("CS0846", "Un initialiseur de tableau imbriqué est attendu", x.j, "Chaque ligne d'un tableau à deux dimensions s'écrit entre accolades : { { 1, 2 }, { 3, 4 } }."); else visiter(x, niv + 1); }
          else if (x.k === "init" && !estTab(el)) self.err("CS0623", "Les initialiseurs de tableau imbriqués ne conviennent pas à un tableau de type '" + t + "'", x.j, "Pour un tableau à deux dimensions, le type est " + el + "[,].");
          else plats.push(self.vers(self.ex(x, el), el, x).f);
        });
      })(e, 0);
      while (forme.length < r) forme.push(0);
      if (dims) dims.forEach(function (d, i) {
        if (d.t === "erreur") return;
        if (d.cst === undefined) self.err("CS0150", "Une valeur constante est attendue", e.j, "Avec une liste de valeurs, laisse les crochets vides.");
        else if (d.cst !== forme[i]) self.err("CS0847", "Un initialiseur de tableau d'une longueur de '" + d.cst + "' est attendu", e.j, "Tu annonces " + d.cst + " case(s) mais tu donnes " + forme[i] + " valeur(s).");
      });
      return { t: t, f: function (fr) { return new Tableau(el, forme.slice(), plats.map(function (f) { return f(fr); })); } };
    },

    // ---------------------------------------------------------------- membres et appels
    /** Objet à gauche du point : enlève « System. » ; rend le nom d'une classe connue ou null. */
    classeDe: function (o) {
      while (o.k === "membre" && o.o.k === "nom" && o.o.nom === "System") o = { k: "nom", nom: o.nom, j: o.j };
      return o.k === "nom" && !this.chercher(o.nom) ? ALIAS[o.nom] || o.nom : null;
    },
    exMembre: function (e) {
      var nom = e.nom, m = this.m;
      if (m.objets) { var am = this.accesPoint(e, true, false); if (am) return am; }
      var cl = this.classeDe(e.o);
      if (cl && this.classes[cl]) {
        if (this.classes[cl].champs[nom]) return this.dansClasse(this.classes[cl], function () { return this.exNom({ k: "nom", nom: nom, j: e.j }); });
        return this.err("CS0117", "'" + cl + "' ne contient pas de définition pour '" + nom + "'", e.j);
      }
      if (cl && STATIQUES[cl]) {
        var s = STATIQUES[cl], props = s.props || {}, pr;
        if (cl === "ConsoleColor") {
          if (COULEURS.indexOf(nom) >= 0) return { t: "ConsoleColor", f: function () { return nom; } };
          pr = proche(nom, COULEURS); return this.err("CS0117", "'ConsoleColor' ne contient pas de définition pour '" + nom + "'", e.j, pr ? "Voulais-tu écrire « " + pr + " » ?" : "Couleurs : " + COULEURS.join(", ") + ".");
        }
        if (possede(props, nom)) { this.n("lit:" + cl + "." + nom); var pf = props[nom][1]; return { t: props[nom][0], f: function () { return pf(m); }, cst: props[nom][2] ? pf(m) : undefined }; }
        if (possede(s.m, nom)) return this.err("CS0428", "Impossible de convertir le groupe de méthodes '" + cl + "." + nom + "' en valeur", e.j, "Ajoute des parenthèses pour appeler la méthode : " + cl + "." + nom + "(…).");
        pr = proche(nom, Object.keys(s.m).concat(Object.keys(props)));
        return this.err("CS0117", "'" + cl + "' ne contient pas de définition pour '" + nom + "'", e.j, pr ? "Voulais-tu écrire « " + pr + " » ?" + (pr.toLowerCase() === nom.toLowerCase() ? " Les majuscules comptent." : "") : "");
      }
      var x = this.ex(e.o), f = x.f, t = x.t; if (t === "erreur") return x;
      if (nom === "Length" && (t === "string" || estTab(t))) { this.n("Length"); return { t: "int", f: function (fr) { var v = f(fr); if (v === null || v === undefined) throw nulRef(); return t === "string" ? v.length : v.a.length; } }; }
      if (nom === "Rank" && estTab(t)) return { t: "int", f: function () { return rang(t); } };
      if (nom === "Message" && t === "Exception") return { t: "string", f: function (fr) { return f(fr).message; } };
      if (nom === "KeyChar" && t === "ConsoleKeyInfo") return { t: "char", f: function (fr) { return f(fr).charCodeAt(0); } };
      var meths = estTab(t) ? { GetLength: 1 } : INSTANCE[t] || {};
      if (possede(meths, nom) || nom === "ToString") return this.err("CS0428", "Impossible de convertir le groupe de méthodes '" + nom + "' en valeur", e.j, "Ajoute des parenthèses : ." + nom + "().");
      return this.membreInconnu(t, nom, e.j);
    },
    membreInconnu: function (t, nom, j) {
      if (REG && !estTab(t) && (REG.types[t] || generique(t))) return this.membreObjetInconnu(t, nom, j);
      var tab = estTab(t), dispo = tab ? ["Length", "GetLength", "Rank", "Clone"] : (t === "string" ? ["Length"] : []).concat(Object.keys(INSTANCE[t] || {}), "ToString"), p = proche(nom, dispo), conseil;
      if (/^(count|length|lenght|size|taille)$/i.test(nom) && (tab || t === "string")) conseil = "La taille s'écrit .Length.";
      else if (tab && /^(Sum|Average|Max|Min|ToList|ToArray|Where|Select|OrderBy|Reverse|First|Last|Any|All|Distinct|Contains)$/.test(nom)) conseil = "Cet outil tout fait n'est pas disponible ici : écris la boucle toi-même, c'est tout l'intérêt !";
      else conseil = p ? "Voulais-tu écrire « " + p + " » ?" : "";
      return this.err("CS1061", "'" + t + "' ne contient pas de définition pour '" + nom + "'", j, conseil);
    },
    /** Évalue les arguments : [{ t, f, cst, mode, cible, node, j, nom }] ; t = "?" : type décidé par la méthode appelée. */
    lireArgs: function (args) {
      var self = this;
      return args.map(function (a) {
        var r = { t: "?", f: RIEN, mode: a.mode, node: a.e, j: a.j, nom: a.nom };
        if (a.decl) { // out int x, out _
          if (a.decl.t !== "var") r.t = a.decl.t;
          if (a.decl.nom === "_") { r.cible = { ecrire: RIEN }; return r; }
          var v = self.declarer(a.decl.nom, r.t, a.decl.j), c = v.case; v.assigne = v.lu = true; self.fl.s.add(v.id);
          r.aFixer = v; r.cible = { ecrire: function (fr, x) { fr.v[c] = x; }, lire: function (fr) { return fr.v[c]; } }; return r;
        }
        if (a.mode) {
          if (a.e.k === "nom" && a.e.nom === "_" && !self.chercher("_")) { r.cible = { ecrire: RIEN }; return r; }
          var ci = self.cibleDe(a.e, a.mode === "ref"); r.t = ci.t; if (ci.t === "erreur") return r;
          if (ci.prop) { self.err("CS0206", "Une propriété ne peut pas être passée en tant que paramètre de sortie ou de référence", a.j, "Range d'abord la valeur dans une variable."); r.t = "erreur"; return r; }
          var lec = a.e.k === "index" ? ci.f : self.ex(a.e).f; r.cible = { ecrire: ci.ecrire, lire: lec }; return r;
        }
        if (a.e.k === "init" || (a.e.k === "nouveau" && !a.e.t && !a.e.deduit)) { /* le type dépend de la méthode choisie */ r.differe = true; return r; }
        var x = self.ex(a.e); r.t = x.t; r.f = x.f; r.cst = x.cst; return r;
      });
    },
    exAppel: function (e) {
      var f = e.f, nom, args;
      while (f.k === "paren") f = f.e;
      if (f.k === "nom") {
        nom = f.nom; var loc = this.methodesDe(nom); args = this.lireArgs(e.args);
        if (loc && loc.prof > 0 && !loc.l[0].stat) { var hs = this.horsStatic(nom, loc.prof, f.j, "m"); if (hs) return hs; }
        if (loc) return this.appelUtilisateur(loc.l, args, e, loc.prof);
        if (this.chercher(nom)) return this.err("CS0149", "Nom de méthode attendu : '" + nom + "' est une variable", f.j, "Pour lire une case, utilise des crochets : " + nom + "[0].");
        var p = proche(nom, this.noms("m"));
        return this.err("CS0103", "Le nom '" + nom + "' n'existe pas dans le contexte actuel", f.j, possede(DEBUT_OUBLIE, nom) ? "Il manque le début : " + DEBUT_OUBLIE[nom] + "." : p ? "Voulais-tu écrire « " + p + " » ?" : "Aucune méthode ne porte ce nom : écris-la, ou vérifie l'orthographe.");
      }
      if (f.k !== "membre") { this.ex(f); return this.err("CS0149", "Nom de méthode attendu", e.j, "Pour multiplier, écris le signe * : 2 * (a + b)."); }
      if (this.m.objets) { var ao = this.appelObjet(e, f); if (ao) return ao; }
      nom = f.nom; var o = f.o, cl = this.classeDe(o);
      if (o.k === "membre" && o.nom === "Shared" && this.classeDe(o.o) === "Random") { o = { k: "nouveau", t: "Random", args: [], j: o.j }; cl = null; }
      args = this.lireArgs(e.args);
      if (cl && this.classes[cl]) { var mu = this.classes[cl].methodes[nom]; return mu ? this.appelUtilisateur(mu, args, e, -1) : this.err("CS0117", "'" + cl + "' ne contient pas de définition pour '" + nom + "'", f.j); }
      if (cl && STATIQUES[cl]) {
        if (!possede(STATIQUES[cl].m, nom)) return this.exMembre(f);
        this.n("appel:" + cl + "." + nom);
        var spec = STATIQUES[cl].m[nom];
        return typeof spec === "function" ? spec.call(this, args, f) : this.appelNatif(cl + "." + nom, spec, args, e, null);
      }
      if (cl && (HORS_PROGRAMME[cl] || /^(File|DateTime|Regex|Enumerable|Stopwatch|Task)$/.test(cl))) return this.err("ATELIER", "« " + cl + " » n'est pas disponible dans cet atelier", o.j);
      var x = this.ex(o), xf = x.f, t = x.t; if (t === "erreur") return x;
      if (t === "void") return this.err("CS0023", "Impossible d'appliquer l'opérateur '.' à un opérande de type 'void'", f.j, "Cette méthode ne renvoie rien (void).");
      if (nom === "ToString") { this.n("appel:ToString"); var ft = args[0] ? this.vers(args[0], "string", args[0].node).f : null, tx = texteDe(t); return { t: "string", f: function (fr) { var y = xf(fr); if (y === null) throw nulRef(); return ft ? formater(y, t, ft(fr)) : tx(y); } }; }
      if (nom === "Equals" && args.length === 1) return this.binaire("==", x, args[0], f.j);
      if (estTab(t)) {
        if (nom === "GetLength") {
          this.n("GetLength"); if (args.length !== 1) return this.err("CS1501", "Aucune surcharge pour la méthode 'GetLength' n'accepte " + args.length + " argument(s)", f.j, "GetLength(0) : nombre de lignes ; GetLength(1) : nombre de colonnes.");
          var g = this.vers(args[0], "int", args[0].node).f;
          return { t: "int", f: function (fr) { var y = xf(fr), d = g(fr); if (!y) throw nulRef(); if (d < 0 || d >= y.d.length) throw new ExceptionCs("IndexOutOfRangeException", "L'index se trouve en dehors des limites du tableau.", "GetLength(0) : lignes ; GetLength(1) : colonnes. Un tableau à une dimension n'a que GetLength(0)."); return y.d[d]; } };
        }
        if (nom === "Clone") return { t: t, f: function (fr) { var y = xf(fr); if (!y) throw nulRef(); return new Tableau(y.el, y.d, y.a.slice()); } };
        return this.membreInconnu(t, nom, f.j);
      }
      if (!INSTANCE[t] || !possede(INSTANCE[t], nom)) return this.membreInconnu(t, nom, f.j);
      this.n("appel:" + t + "." + nom);
      return this.appelNatif(t + "." + nom, INSTANCE[t][nom], args, e, xf);
    },
    /** Choisit la surcharge parmi [{ p: [types], modes?, min?, noms? }], ou signale l'erreur et rend null. */
    choisir: function (nomAff, cands, args, j, ctor) {
      var meilleur = null, mc = 1e9, court = nomAff.replace(/\(.*$/, "").split(".").pop();
      function bonNombre(c) { return args.length <= c.p.length && args.length >= (c.min === undefined ? c.p.length : c.min); }
      cands.filter(bonNombre).forEach(function (c) {
        for (var i = 0, cout = 0; i < args.length; i++) {
          var a = args[i], mode = c.modes ? c.modes[i] || "" : ""; if ((a.mode || "") !== mode) return;
          if (a.t === "?") { cout += 0.5; continue; }
          var k = mode ? (a.t === c.p[i] || a.t === "erreur" ? 0 : -1) : implicite(a.t, c.p[i]); if (k < 0) return; cout += k;
        }
        if (cout < mc) { mc = cout; meilleur = c; }
      });
      if (meilleur || args.some(function (a) { return a.t === "erreur"; })) return meilleur;
      var c0 = cands[0], bon = cands.filter(bonNombre)[0];
      if (!bon) {
        if (cands.length === 1 && args.length < c0.p.length && c0.noms) this.err("CS7036", "Aucun argument spécifié ne correspond au paramètre requis '" + c0.noms[args.length] + "' de '" + nomAff + "'", j, "Cette méthode attend " + c0.p.length + " valeur(s) : " + c0.p.map(function (t, i) { return t + " " + c0.noms[i]; }).join(", ") + ".");
        else if (ctor) this.err("CS1729", "'" + court + "' ne contient pas de constructeur qui accepte " + args.length + " argument" + (args.length > 1 ? "s" : ""), j, "Constructeurs disponibles : " + cands.map(function (c) { return court + "(" + c.p.map(function (t, i) { return t + " " + c.noms[i]; }).join(", ") + ")"; }).join(" ; ") + ".");
        else this.err("CS1501", "Aucune surcharge pour la méthode '" + court + "' n'accepte " + args.length + " argument" + (args.length > 1 ? "s" : ""), j, cands.length > 1 ? "" : c0.p.length ? "Elle attend " + c0.p.length + " valeur(s)." : "Cette méthode ne reçoit rien : laisse les parenthèses vides.");
        return null;
      }
      for (var i = 0; i < args.length; i++) {
        var mo = bon.modes ? bon.modes[i] || "" : "", a = args[i], v = bon.p[i];
        if ((a.mode || "") !== mo) { this.err(mo ? "CS1620" : "CS1615", mo ? "L'argument " + (i + 1) + " doit être passé avec le mot clé '" + mo + "'" : "L'argument " + (i + 1) + " ne peut pas être passé avec le mot clé '" + a.mode + "'", a.j); return null; }
        if (a.t !== "?" && (mo ? a.t !== v : implicite(a.t, v) < 0)) {
          this.err("CS1503", "Argument " + (i + 1) + " : conversion impossible de '" + a.t + "' en '" + v + "'", a.j, a.t === "string" && numerique(v) ? "Convertis le texte avec " + v + ".Parse(…)." : a.t === "void" ? "Cette méthode ne renvoie rien (void) : appelle-la seule sur sa ligne." : estTab(v) && !estTab(a.t) ? "Il faut donner le tableau entier, sans crochets." : estTab(a.t) && !estTab(v) ? "Donne une seule case : " + ((a.node && a.node.nom) || "t") + "[i]." : ""); return null;
        }
      }
      this.err("CS1503", "Les arguments ne conviennent à aucune version de '" + court + "'", j); return null;
    },
    finirArg: function (a, t) { // argument → fonction de valeur convertie au type t
      if (a.aFixer && a.aFixer.t === "?") a.aFixer.t = t;
      if (a.mode) return RIEN;
      return this.vers(a.differe ? this.ex(a.node, t) : a, t, a.node).f;
    },
    appelNatif: function (nomAff, cands, args, e, of) {
      var self = this, m = this.m, c = this.choisir(nomAff, cands, args, e.f.j || e.j);
      if (!c) { args.forEach(function (a, i) { if (a.aFixer && a.aFixer.t === "?") a.aFixer.t = cands[0].p[i] || "erreur"; }); return { t: cands.every(function (x) { return x.r === cands[0].r; }) ? cands[0].r : "erreur", f: RIEN }; }
      var fs = args.map(function (a, i) { return self.finirArg(a, c.p[i]); }), fn = c.f, der = args[args.length - 1], sortie = der && der.mode ? der.cible : null;
      return { t: c.r, f: function (fr) {
        var v = [], o; if (of) { o = of(fr); if (o === null || o === undefined) throw nulRef(); v.push(o); }
        for (var i = 0; i < fs.length; i++) v.push(fs[i](fr));
        if (sortie) v[v.length - 1] = function (x) { sortie.ecrire(fr, x); };
        return fn.apply(m, v);
      } };
    },
    /** cible (objets) : { f: fr → objet (absent = objet en cours ou static), sup: appel base.X, ctor } */
    appelUtilisateur: function (liste, args, e, prof, cible) {
      var self = this, m = this.m, j = e.f.j || e.j, ps = liste[0].params;
      this.n("appel:" + liste[0].nom); this.n("appel-methode");
      if (this.ctx.meth && liste.indexOf(this.ctx.meth) >= 0) this.n("recursion");
      if (args.some(function (a) { return a.nom; })) { // arguments nommés : remis dans l'ordre des paramètres
        var range = [], faux = false;
        args.forEach(function (a, i) { if (!a.nom) { range[i] = a; return; } var k = ps.findIndex(function (p) { return p.nom === a.nom; }); if (k < 0) { faux = true; self.err("CS1739", "La méthode '" + liste[0].nom + "' n'a pas de paramètre nommé '" + a.nom + "'", a.j); } else range[k] = a; });
        for (var q = 0; q < range.length && !faux; q++) if (!range[q]) { if (ps[q].valDef) range[q] = { t: ps[q].t, f: ps[q].valDef, mode: "" }; else { faux = true; this.err("CS7036", "Aucun argument spécifié ne correspond au paramètre requis '" + ps[q].nom + "'", j); } }
        if (faux) return { t: "erreur", f: RIEN };
        args = range;
      }
      var c = this.choisir(this.signature(liste[0]), liste.map(function (x) { return { x: x, ctor: x.ctor, p: x.params.map(function (p) { return p.t; }), modes: x.params.map(function (p) { return p.mode; }), noms: x.params.map(function (p) { return p.nom; }), min: x.params.filter(function (p) { return !p.valDef; }).length }; }), args, j, liste[0].ctor);
      if (!c) return { t: liste.length === 1 && liste[0].t !== "void" ? liste[0].t : "erreur", f: RIEN };
      var x = c.x, versObjet = null;
      if (this.m.objets && x.cl) { versObjet = this.recepteur(x, j, cible); if (versObjet === false) return { t: x.t, f: RIEN }; }
      else if (!x.stat && x.cl) this.err("CS0120", "Une référence d'objet est requise pour la méthode non statique '" + this.signature(x) + "'", j, "Ajoute le mot static devant la déclaration de " + x.nom + ".");
      var fs = x.params.map(function (p, i) { return args[i] ? self.finirArg(args[i], p.t) : p.valDef; }), nb = fs.length, refs = x.params.map(function (p, i) { return p.mode && args[i] ? args[i].cible : null; });
      if (versObjet) return { t: x.t, f: function (fr) {
        var o = versObjet.f(fr), v = new Array(nb); for (var i = 0; i < nb; i++) v[i] = refs[i] ? refDe(refs[i], fr) : fs[i](fr);
        if (o === null || o === undefined) throw nulRef(true);
        return m.appeler(versObjet.slot && o.c.vt[versObjet.slot] || x, v, null, o);
      } };
      return { t: x.t, f: function (fr) {
        var v = new Array(nb), p = null, k; for (var i = 0; i < nb; i++) v[i] = refs[i] ? refDe(refs[i], fr) : fs[i](fr);
        if (prof >= 0) for (p = fr, k = 0; k < prof; k++) p = p.p;
        return m.appeler(x, v, p);
      } };
    },
  };
  function refDe(cible, fr) { return { lire: function () { return cible.lire ? cible.lire(fr) : undefined; }, ecrire: function (v) { cible.ecrire(fr, v); } }; }
  function aligner(s, n) { return n > 0 ? s.padStart(n) : n < 0 ? s.padEnd(-n) : s; }
  var DEBUT_OUBLIE = { WriteLine: "Console.WriteLine(…)", Write: "Console.Write(…)", ReadLine: "Console.ReadLine()", print: "Console.WriteLine(…)", printf: "Console.WriteLine(…)", input: "Console.ReadLine()", Sqrt: "Math.Sqrt(…)", Pow: "Math.Pow(…)", Parse: "int.Parse(…)", Sort: "Array.Sort(…)" };

  function comparateur(op, t) {
    if (t === "decimal") { var g = comparateur(op, "int"); return function (a, b) { return g(decCmp(a, b), 0); }; }
    return { "==": function (a, b) { return a === b; }, "!=": function (a, b) { return a !== b; }, "<": function (a, b) { return a < b; }, ">": function (a, b) { return a > b; }, "<=": function (a, b) { return a <= b; }, ">=": function (a, b) { return a >= b; } }[op];
  }
  function arith(op, t) {
    if (t === "decimal") return function (a, b) { return decOp(op, a, b); };
    if (t === "int") return { "+": function (a, b) { return (a + b) | 0; }, "-": function (a, b) { return (a - b) | 0; }, "*": Math.imul, "/": function (a, b) { if (b === 0) throw divZero(); return (a / b) | 0; }, "%": function (a, b) { if (b === 0) throw divZero(); return (a % b) | 0; }, "&": function (a, b) { return a & b; }, "|": function (a, b) { return a | b; }, "^": function (a, b) { return a ^ b; } }[op];
    if (t === "long") return function (a, b) { if ((op === "/" || op === "%") && b === B0) throw divZero(); return BigInt.asIntN(64, op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : op === "/" ? a / b : op === "%" ? a % b : op === "&" ? a & b : op === "|" ? a | b : a ^ b); };
    var g = { "+": function (a, b) { return a + b; }, "-": function (a, b) { return a - b; }, "*": function (a, b) { return a * b; }, "/": function (a, b) { return a / b; }, "%": function (a, b) { return a % b; } }[op];
    return t === "float" ? function (a, b) { return Math.fround(g(a, b)); } : g;
  }

  // =====================================================================================================
  // Bibliothèque (Console, Math, Convert, Array, string, char, Random…)
  // S(paramètres, retour, fonction) : dans la fonction, « this » est la machine.
  // Une entrée peut aussi être une fonction (args, f) appelée à la compilation, avec « this » = le compilateur.
  // =====================================================================================================
  function S(p, r, f) { return { p: p, r: r, f: f }; }
  function pairProche(v) { var f = Math.floor(v), d = v - f; return d < 0.5 ? f : d > 0.5 ? f + 1 : f % 2 === 0 ? f : f + 1; }
  function arrondi(v, n, loin) { if (!isFinite(v)) return v; var p = Math.pow(10, n), x = v * p, r = loin ? (x < 0 ? -Math.floor(-x + 0.5) : Math.floor(x + 0.5)) : pairProche(x); return r / p; }
  function decEntier(d, sens) { var u = p10(d.s), q = d.m / u; if (sens && d.m % u !== B0 && (sens > 0) === (d.m > B0)) q += BigInt(sens); return new Dec(q, 0); }
  function comparerTextes(a, b) { return a === b ? 0 : a === null ? -1 : b === null ? 1 : Math.sign(a.localeCompare(b, "fr")); }
  function compEl(t) { return t === "string" ? comparerTextes : t === "decimal" ? decCmp : function (a, b) { return a < b ? -1 : a > b ? 1 : 0; }; }
  var TYPES_CALC = ["int", "long", "float", "double", "decimal"];
  function choixNum(sens) { return TYPES_CALC.map(function (t) { var c = compEl(t); return S([t, t], t, function (a, b) { return c(a, b) * sens >= 0 ? a : b; }); }); }
  function d1(f) { return [S(["double"], "double", f)]; }
  function lireS(t) { return [S(["string"], t, function (s) { return lireValeur(s, t); })]; }
  function essayer(t) {
    var o = S(["string", t], "bool", function (s, sortie) {
      var v = null;
      if (s !== null) v = t === "int" || t === "long" ? lireEntier(s, t) : t === "bool" ? (/^\s*true\s*$/i.test(s) ? true : /^\s*false\s*$/i.test(s) ? false : null) : t === "char" ? (s.length === 1 ? s.charCodeAt(0) : null) : lireReel(s, t);
      var ok = v !== null && v !== "trop"; sortie(ok ? v : valeurDefaut(t)); return ok;
    });
    o.modes = ["", "out"]; return [o];
  }
  function ecrireConsole(fin) {
    return function (args, f) {
      var mac = this.m, a0 = args[0];
      if (!args.length) return fin ? { t: "void", f: function () { mac.ecrire("\n"); } } : this.err("CS1501", "Aucune surcharge pour la méthode 'Write' n'accepte 0 argument", f.j);
      if (args.some(function (a) { return a.t === "erreur"; })) return { t: "void", f: RIEN };
      if (a0.t === "void" || a0.differe) return this.err("CS1503", "Argument 1 : conversion impossible de '" + (a0.differe ? "liste de valeurs" : "void") + "' en 'string'", a0.j, a0.differe ? "" : "Cette méthode ne renvoie rien (void) : appelle-la seule sur sa ligne, sans Console.WriteLine.");
      if (args.length === 1) {
        var t = a0.t, af = a0.f, tx = t === "char[]" ? function (v) { return v === null ? "" : String.fromCharCode.apply(null, v.a); } : texteDe(t);
        if (elemSuite(t)) this.warn("ATELIER", "Afficher une liste entière ne montre que son type (System…)", a0.j, "Parcours la liste avec foreach, ou utilise string.Join(\", \", liste).");
        if (REG && REG.types[t] && REG.types[t].genre === "class" && !REG.types[t].exc && !this.aToString(REG.types[t])) this.warn("ATELIER", "Afficher cet objet ne montre que le nom de sa classe (" + t + ")", a0.j, "Affiche ses propriétés, ou écris dans la classe : public override string ToString() { return …; }");
        if (estTab(t) && t !== "char[]") this.warn("ATELIER", "Afficher un tableau entier ne montre que son type (System…)", a0.j, "Parcours le tableau avec une boucle, ou utilise string.Join(\", \", tableau).");
        return { t: "void", f: function (fr) { mac.ecrire(tx(af(fr)) + fin); } };
      }
      if (a0.t !== "string") return this.err("CS1503", "Argument 1 : conversion impossible de '" + a0.t + "' en 'string'", a0.j, "En C#, on n'enchaîne pas les valeurs avec des virgules : utilise $\"…{variable}…\" ou le signe +.");
      if (typeof a0.cst === "string" && !/\{\d/.test(a0.cst)) this.warn("ATELIER", "Les valeurs après la virgule ne seront pas affichées", args[1].j, "En C#, utilise un texte interpolé $\"…{variable}…\" ou le signe + pour assembler.");
      var g = formatComposite(args); return { t: "void", f: function (fr) { mac.ecrire(g(fr) + fin); } };
    };
  }
  function formatComposite(args) {
    var a0 = args[0].f, reste = args.slice(1);
    return function (fr) {
      var vals = reste.map(function (a) { return a.f(fr); });
      return a0(fr).replace(/\{\{|\}\}|\{(\d+)(?:,(-?\d+))?(?::([^}]*))?\}/g, function (tout, n, al, fmt) {
        if (tout === "{{") return "{"; if (tout === "}}") return "}";
        if (n >= vals.length) throw new ExceptionCs("FormatException", "L'index (base zéro) doit être supérieur ou égal à zéro et inférieur à la taille de la liste des arguments.", "{" + n + "} demande une valeur de plus. {0} désigne la première.");
        return aligner(formater(vals[n], reste[n].t, fmt || ""), Number(al || 0));
      });
    };
  }
  function convertir(t) {
    return function (args, f) {
      if (args.length !== 1) return this.err("CS1501", "Aucune surcharge pour la méthode '" + f.nom + "' n'accepte " + args.length + " argument(s)", f.j);
      var a = args[0], de = a.t, af = a.f; if (de === "erreur" || de === t) return { t: t, f: af };
      if (t === "string") { var tx = texteDe(de); return { t: t, f: function (fr) { return tx(af(fr)); } }; }
      if (de === "string") return { t: t, f: function (fr) { var s = af(fr); return s === null && t !== "char" ? valeurDefaut(t) : lireValeur(s, t); } };
      if (de === "bool" && numerique(t) && t !== "char") { var cb = convertisseur("int", t); return { t: t, f: function (fr) { var v = af(fr) ? 1 : 0; return cb ? cb(v) : v; } }; }
      if (t === "bool" && numerique(de)) return { t: t, f: function (fr) { return Number(de === "decimal" ? decNombre(af(fr)) : af(fr)) !== 0; } };
      if (!numerique(de) || !numerique(t)) return this.err("CS1503", "Argument 1 : conversion impossible de '" + de + "' en '" + t + "'", a.j);
      var c = convertisseur(de, t), arrondir = (t === "int" || t === "long") && (de === "double" || de === "float" || de === "decimal"), max = t === "int" ? 2147483648 : 9223372036854775808;
      return { t: t, f: function (fr) { // Convert.ToInt32 ARRONDIT (au pair), contrairement au cast
        var v = af(fr);
        if (arrondir) { v = de === "decimal" ? decArrondi(v, 0, false) : pairProche(v); var n = de === "decimal" ? decNombre(v) : v; if (!(n < max && n >= -max)) throw new ExceptionCs("OverflowException", "La valeur était trop grande ou trop petite pour un " + NOMS_NET[t] + "."); }
        return c ? c(v) : v;
      } };
    };
  }
  /** Array.X(tableau, …) : faire(t, …autres valeurs, comparateur) ; autres : types des arguments suivants ("el" = type des cases). */
  function surTableau(nom, retour, autres, faire) {
    return function (args, f) {
      var self = this, a = args[0], g = a && a.f;
      if (args.length !== autres.length + 1) return this.err("CS1501", "Aucune surcharge pour la méthode '" + nom + "' n'accepte " + args.length + " argument(s)", f.j);
      if (a.t === "erreur") return a;
      if (!estTab(a.t) || (rang(a.t) !== 1 && nom !== "Clear")) return this.err("CS1503", "Argument 1 : conversion impossible de '" + a.t + "' en 'Array'", a.j, "Donne un tableau à une dimension.");
      var el = elem(a.t), c = compEl(el), fs = autres.map(function (t, i) { return self.vers(args[i + 1], t === "el" ? el : t === "tab" ? a.t : t, args[i + 1].node).f; });
      return { t: retour, f: function (fr) { var t = g(fr); if (!t) throw nulRef(); return faire.apply(null, [t].concat(fs.map(function (h) { return h(fr); }), [c, el])); } };
    };
  }
  function assembler(separe) { // string.Join (séparateur d'abord) et string.Concat
    return function (args, f) {
      if (separe && args.length < 2) return this.err("CS1501", "Aucune surcharge pour la méthode 'Join' n'accepte " + args.length + " argument(s)", f.j, "string.Join(\", \", tableau)");
      if (args.some(function (a) { return a.t === "erreur"; })) return { t: "string", f: RIEN };
      var tx = args.map(function (a) { return texteDe(a.t); }), sep = separe ? function (fr) { return tx[0](args[0].f(fr)); } : function () { return ""; }, reste = args.slice(separe ? 1 : 0), dec = separe ? 1 : 0;
      if (reste.length === 1 && (estTab(reste[0].t) || elemSuite(reste[0].t))) {
        if (estTab(reste[0].t) && rang(reste[0].t) > 1) return this.err("ATELIER", "string.Join n'accepte qu'un tableau à une dimension", reste[0].j, "Pour un tableau à deux dimensions, utilise deux boucles for.");
        var te = texteDe(elemSuite(reste[0].t) || elem(reste[0].t)), tf = reste[0].f; return { t: "string", f: function (fr) { var t = tf(fr); if (!t) throw nulRef(); return t.a.map(te).join(sep(fr)); } };
      }
      return { t: "string", f: function (fr) { return reste.map(function (a, i) { return tx[i + dec](a.f(fr)); }).join(sep(fr)); } };
    };
  }
  function refuser(msg, conseil) { return function (args, f) { return this.err("ATELIER", msg, f.j, conseil); }; }
  function cst(t, v) { return [t, function () { return v; }, true]; }
  function testCar(f) { return [S(["char"], "bool", function (c) { return f(String.fromCharCode(c)); })]; }
  function estLettre(c) { return c.toLowerCase() !== c.toUpperCase(); }
  function estChiffre(c) { return /[0-9]/.test(c); }
  function dansConsole(nom) { return S([], "void", function () { this[nom](); }); }
  var STATIQUES = {
    Console: {
      m: { WriteLine: ecrireConsole("\n"), Write: ecrireConsole(""),
        ReadLine: [S([], "string", function () { return this.lireLigne(); })],
        ReadKey: [S([], "ConsoleKeyInfo", function () { return this.lireTouche(); }), S(["bool"], "ConsoleKeyInfo", function () { return this.lireTouche(); })],
        Clear: [dansConsole("effacer")], ResetColor: [S([], "void", function () { this.coul = ""; this.fond = ""; })],
        Beep: [S([], "void", function () { this.bip(800, 200); }), S(["int", "int"], "void", function (f, d) { this.bip(f, d); })],
        SetCursorPosition: refuser("SetCursorPosition n'est pas disponible dans cet atelier", "Efface tout avec Console.Clear() puis redessine."),
        Read: refuser("Console.Read n'est pas disponible dans cet atelier", "Utilise Console.ReadLine().") },
      props: { ForegroundColor: ["ConsoleColor", function (m) { return m.coul || "Gray"; }], BackgroundColor: ["ConsoleColor", function (m) { return m.fond || "Black"; }], WindowWidth: ["int", function () { return 80; }], WindowHeight: ["int", function () { return 25; }] },
    },
    ConsoleColor: { m: {} },
    Random: { m: {} },
    MidpointRounding: { m: {}, props: { AwayFromZero: ["MidpointRounding", function () { return true; }], ToEven: ["MidpointRounding", function () { return false; }] } },
    Environment: { m: { Exit: [S(["int"], "void", function () { throw FIN_DOUCE; })] }, props: { NewLine: ["string", function () { return "\n"; }] } },
    Thread: { m: { Sleep: [S(["int"], "void", function (ms) { this.dormir(ms); })] } },
    Math: {
      m: { Sqrt: d1(Math.sqrt), Cbrt: d1(Math.cbrt), Sin: d1(Math.sin), Cos: d1(Math.cos), Tan: d1(Math.tan), Atan: d1(Math.atan), Exp: d1(Math.exp), Log10: d1(Math.log10), Log: d1(Math.log),
        Pow: [S(["double", "double"], "double", Math.pow)], Min: choixNum(-1), Max: choixNum(1), Sign: [S(["double"], "int", Math.sign)],
        Abs: TYPES_CALC.map(function (t) { return S([t], t, t === "decimal" ? function (v) { return new Dec(absB(v.m), v.s); } : function (v) { return v < 0 ? -v : v; }); }),
        Floor: [S(["double"], "double", Math.floor), S(["decimal"], "decimal", function (d) { return decEntier(d, -1); })],
        Ceiling: [S(["double"], "double", Math.ceil), S(["decimal"], "decimal", function (d) { return decEntier(d, 1); })],
        Truncate: [S(["double"], "double", Math.trunc), S(["decimal"], "decimal", function (d) { return decEntier(d, 0); })],
        Round: [S(["double"], "double", function (v) { return arrondi(v, 0, false); }), S(["double", "int"], "double", function (v, n) { return arrondi(v, n, false); }), S(["double", "MidpointRounding"], "double", function (v, l) { return arrondi(v, 0, l); }), S(["double", "int", "MidpointRounding"], "double", arrondi),
          S(["decimal"], "decimal", function (d) { return decArrondi(d, 0, false); }), S(["decimal", "int"], "decimal", function (d, n) { return decArrondi(d, n, false); }), S(["decimal", "int", "MidpointRounding"], "decimal", decArrondi)] },
      props: { PI: cst("double", Math.PI), E: cst("double", Math.E) },
    },
    Convert: { m: { ToInt32: convertir("int"), ToInt64: convertir("long"), ToDouble: convertir("double"), ToSingle: convertir("float"), ToDecimal: convertir("decimal"), ToString: convertir("string"), ToChar: convertir("char"), ToBoolean: convertir("bool") } },
    int: { m: { Parse: lireS("int"), TryParse: essayer("int") }, props: { MaxValue: cst("int", 2147483647), MinValue: cst("int", -2147483648) } },
    long: { m: { Parse: lireS("long"), TryParse: essayer("long") }, props: { MaxValue: cst("long", MAX_LONG), MinValue: cst("long", -MAX_LONG - B1) } },
    double: { m: { Parse: lireS("double"), TryParse: essayer("double"), IsNaN: [S(["double"], "bool", function (v) { return v !== v; })] }, props: { MaxValue: cst("double", Number.MAX_VALUE), MinValue: cst("double", -Number.MAX_VALUE), NaN: cst("double", NaN), PositiveInfinity: cst("double", Infinity), NegativeInfinity: cst("double", -Infinity) } },
    float: { m: { Parse: lireS("float"), TryParse: essayer("float") }, props: { MaxValue: cst("float", 3.4028234663852886e38) } },
    decimal: { m: { Parse: lireS("decimal"), TryParse: essayer("decimal") } },
    bool: { m: { Parse: lireS("bool"), TryParse: essayer("bool") } },
    char: {
      m: { Parse: lireS("char"), TryParse: essayer("char"), IsDigit: testCar(estChiffre), IsNumber: testCar(estChiffre), IsLetter: testCar(estLettre), IsLetterOrDigit: testCar(function (c) { return estChiffre(c) || estLettre(c); }),
        IsUpper: testCar(function (c) { return c !== c.toLowerCase(); }), IsLower: testCar(function (c) { return c !== c.toUpperCase(); }), IsWhiteSpace: testCar(function (c) { return /\s/.test(c); }), IsPunctuation: testCar(function (c) { return /[!-#%-*,-/:;?@[-\]_{}«»…’]/.test(c); }),
        ToUpper: [S(["char"], "char", function (c) { var u = String.fromCharCode(c).toUpperCase(); return u.length === 1 ? u.charCodeAt(0) : c; })], ToLower: [S(["char"], "char", function (c) { return String.fromCharCode(c).toLowerCase().charCodeAt(0); })] },
    },
    string: {
      m: { IsNullOrEmpty: [S(["string"], "bool", function (s) { return !s; })], IsNullOrWhiteSpace: [S(["string"], "bool", function (s) { return !s || !s.trim(); })],
        Compare: [S(["string", "string"], "int", comparerTextes), S(["string", "string", "bool"], "int", function (a, b, c) { return c ? comparerTextes(a && a.toLowerCase(), b && b.toLowerCase()) : comparerTextes(a, b); })],
        Join: assembler(true), Concat: assembler(false),
        Format: function (args, f) { if (!args.length || args[0].t !== "string") return this.err("CS1503", "Le premier argument de string.Format doit être un texte", f.j); return { t: "string", f: formatComposite(args) }; } },
      props: { Empty: cst("string", "") },
    },
    Array: {
      m: { Sort: surTableau("Sort", "void", [], function (t, c) { t.a.sort(c); }), Reverse: surTableau("Reverse", "void", [], function (t) { t.a.reverse(); }),
        IndexOf: surTableau("IndexOf", "int", ["el"], function (t, x, c, el) { return t.a.findIndex(function (y) { return el === "decimal" ? decCmp(x, y) === 0 : y === x; }); }),
        Fill: surTableau("Fill", "void", ["el"], function (t, x) { t.a.fill(x); }), Clear: surTableau("Clear", "void", [], function (t, c, el) { t.a.fill(valeurDefaut(el)); }),
        Copy: surTableau("Copy", "void", ["tab", "int"], function (s, d, n) { if (!d) throw nulRef(); if (n > s.a.length || n > d.a.length) throw new ExceptionCs("ArgumentException", "Le tableau source ou de destination n'est pas assez long."); for (var i = 0; i < n; i++) d.a[i] = s.a[i]; }),
        Resize: refuser("Array.Resize n'est pas disponible dans cet atelier", "Crée un tableau plus grand et recopie les cases avec une boucle.") },
    },
  };
  function borne(s, d, n) { if (d < 0 || n < 0 || d + n > s.length) throw new ExceptionCs("ArgumentOutOfRangeException", "L'index et la longueur doivent faire référence à un emplacement situé dans la chaîne.", "Le texte a " + s.length + " caractère(s)" + (s.length ? " (indices 0 à " + (s.length - 1) + ")" : "") + "."); }
  function texteOuCar(r, f) { return [S(["string"], r, f), S(["char"], r, function (s, c) { return f(s, String.fromCharCode(c)); })]; }
  function tabTextes(a) { return new Tableau("string", [a.length], a); }
  function complete(f) { return [S(["int"], "string", function (s, n) { return s[f](n); }), S(["int", "char"], "string", function (s, n, c) { return s[f](n, String.fromCharCode(c)); })]; }
  function txt(f) { return [S([], "string", f)]; }
  var INSTANCE = {
    string: {
      ToUpper: txt(function (s) { return s.toUpperCase(); }), ToLower: txt(function (s) { return s.toLowerCase(); }), Trim: txt(function (s) { return s.trim(); }), TrimStart: txt(function (s) { return s.replace(/^\s+/, ""); }), TrimEnd: txt(function (s) { return s.replace(/\s+$/, ""); }),
      Substring: [S(["int"], "string", function (s, d) { borne(s, d, 0); return s.slice(d); }), S(["int", "int"], "string", function (s, d, n) { borne(s, d, n); return s.substr(d, n); })],
      Remove: [S(["int"], "string", function (s, d) { borne(s, d, 0); return s.slice(0, d); }), S(["int", "int"], "string", function (s, d, n) { borne(s, d, n); return s.slice(0, d) + s.slice(d + n); })],
      Insert: [S(["int", "string"], "string", function (s, d, x) { borne(s, d, 0); return s.slice(0, d) + x + s.slice(d); })],
      IndexOf: texteOuCar("int", function (s, x) { return s.indexOf(x); }), LastIndexOf: texteOuCar("int", function (s, x) { return s.lastIndexOf(x); }),
      Contains: texteOuCar("bool", function (s, x) { return s.indexOf(x) >= 0; }), StartsWith: texteOuCar("bool", function (s, x) { return s.slice(0, x.length) === x; }), EndsWith: texteOuCar("bool", function (s, x) { return x === "" || s.slice(-x.length) === x; }),
      Replace: [S(["string", "string"], "string", function (s, a, b) { return s.split(a).join(b || ""); }), S(["char", "char"], "string", function (s, a, b) { return s.split(String.fromCharCode(a)).join(String.fromCharCode(b)); })],
      PadLeft: complete("padStart"), PadRight: complete("padEnd"),
      Split: [S([], "string[]", function (s) { return tabTextes(s.split(/\s/)); })].concat(texteOuCar("string[]", function (s, x) { return tabTextes(s.split(x)); })),
      ToCharArray: [S([], "char[]", function (s) { return new Tableau("char", [s.length], s.split("").map(function (c) { return c.charCodeAt(0); })); })],
    },
    Random: {
      Next: [S([], "int", function (r) { return Math.floor(r.tirer() * 2147483647); }), S(["int"], "int", function (r, n) { if (n < 0) throw new ExceptionCs("ArgumentOutOfRangeException", "'maxValue' doit être supérieur à zéro."); return Math.floor(r.tirer() * n); }),
        S(["int", "int"], "int", function (r, a, b) { if (a > b) throw new ExceptionCs("ArgumentOutOfRangeException", "'minValue' ne peut pas être supérieur à maxValue.", "Next(min, max) : le plus petit d'abord."); return a + Math.floor(r.tirer() * (b - a)); })],
      NextDouble: [S([], "double", function (r) { return r.tirer(); })],
    },
  };
  TYPES_CALC.concat("char", "string").forEach(function (t) { INSTANCE[t] = INSTANCE[t] || {}; INSTANCE[t].CompareTo = [S([t], "int", compEl(t))]; });

  // =====================================================================================================
  // Objets (planète POO) : types, mémoire et compilation des classes
  // =====================================================================================================
  function Objet() { this.c = null; this.id = 0; this.v = []; }        // c : classe, id : numéro (#1, #2…), v : valeurs des attributs
  function Suite(t, a) { this.t = t; this.a = a; this.ver = 0; this.id = 0; }  // List<T>
  function Dico(t) { this.t = t; this.m = new Map(); this.ver = 0; this.id = 0; } // Dictionary<K, V>
  function Paire(k, v) { this.k = k; this.v2 = v; }
  function Boite(t, v) { this.t = t; this.v = v; }                      // valeur simple rangée dans un object
  function estEnum(t) { return !!(REG && REG.types[t] && REG.types[t].genre === "enum"); }
  function generique(t) { // "Dictionary<string,int>" → { g: "Dictionary", a: ["string", "int"] }
    var m = /^(List|Dictionary|KeyValuePair)<(.*)>$/.exec(t || ""); if (!m) return null;
    for (var a = [], prof = 0, d = 0, i = 0, x = m[2]; i <= x.length; i++) { var c = x[i]; if (c === "<") prof++; else if (c === ">") prof--; if (i === x.length || (c === "," && !prof && !/\[,*$/.test(x.slice(0, i)))) { a.push(x.slice(d, i)); d = i + 1; } }
    return { g: m[1], a: a };
  }
  function elemSuite(t) { var g = generique(t); return !g || g.g === "KeyValuePair" ? null : g.g === "List" ? g.a[0] : "KeyValuePair<" + g.a.join(",") + ">"; }
  function estRef(t) { return t === "string" || t === "object" || t === "Exception" || t === "Random" || t === "null" || estTab(t) || /^(List|Dictionary)</.test(t) || !!(REG && REG.types[t] && REG.types[t].genre !== "enum"); }
  /** La classe k descend-elle du type nommé t (classe, interface ou exception) ? */
  function derive(k, t) {
    for (var c = k; c; c = c.parent) { if (c.nom === t || (c.exc && (c.exc === t || t === "Exception"))) return true; if (c.ifaces.some(function (i) { return derive(i, t); })) return true; }
    return false;
  }
  function impliciteObjet(de, vers) {
    if (vers === "object") return de === "void" ? -1 : 9;
    var k = REG.types[de]; if (!k || k.genre === "enum") return -1;
    for (var c = k, n = 0; c; c = c.parent, n++) { if (c.nom === vers) return n; if (c.exc === vers || (c.exc && vers === "Exception")) return n + 1; }
    return derive(k, vers) ? 5 : -1;
  }
  function estInstance(v, t) {
    if (v === null || v === undefined) return false;
    if (t === "object") return true;
    if (v instanceof Boite) return v.t === t;
    if (typeof v === "string") return t === "string";
    if (v instanceof Suite || v instanceof Dico) return v.t === t;
    if (v instanceof ExceptionCs && !v.c) return t === "Exception" || v.nom === t;
    return v.c ? derive(v.c, t) : v instanceof Tableau;
  }
  function nomDeValeur(v) { return v.c ? v.c.nom : v instanceof Boite ? v.t : typeof v === "string" ? "string" : v.t || v.nom || "object"; }
  function parcourirSuite(o, corps, avancer) { // foreach sur une liste ou un dictionnaire : interdit de les modifier pendant le parcours
    var ver = o.ver, l = o instanceof Dico ? Array.from(o.m).map(function (x) { return new Paire(x[0], x[1]); }) : o.a;
    for (var i = 0; ; i++) {
      if (o.ver !== ver) { avancer(); throw new ExceptionCs("InvalidOperationException", "La collection a été modifiée ; l'opération d'énumération peut ne pas s'exécuter.", "On ne peut ni ajouter ni enlever pendant un foreach. Utilise une boucle for (à l'envers pour enlever)."); }
      if (i >= l.length) return NORMAL;
      var r = corps(l[i]); if (r === COUPE) return NORMAL; if (r === RETOUR) return r;
    }
  }
  function nomNet(t) { var k = NOMS_NET[t]; return k ? "System." + k : t; }
  function texteObjet(t) { // affichage d'une valeur de type t (ToString)
    var k = REG.types[t], g = generique(t), m = REG.m;
    if (k && k.genre === "enum") return function (v) { return possede(k.noms, v) ? k.noms[v] : String(v); };
    if (g && g.g === "KeyValuePair") { var a = texteDe(g.a[0]), b = texteDe(g.a[1]); return function (v) { return "[" + a(v.k) + ", " + b(v.v2) + "]"; }; }
    if (g) { var n = "System.Collections.Generic." + g.g + "`" + g.a.length + "[" + g.a.map(nomNet).join(",") + "]"; return function (v) { return v === null ? "" : n; }; }
    if (t === "Type") return function (v) { return v.nom; };
    if (t === "object" || k) return function (v) { return m.texteDeValeur(v); };
    return null;
  }

  var RACINE = { "ToString()": ["TS", "string"], "Equals(object)": ["EQ", "bool"], "GetHashCode()": ["GH", "int"] }; // ce que tout objet reçoit de la classe object
  function cle(x) { return x.nom + "(" + x.params.map(function (p) { return p.t; }).join(",") + ")"; }
  function acces(mods, defaut) { return mods["public"] ? "public" : mods["protected"] ? "protected" : mods["private"] ? "private" : mods["internal"] ? "public" : defaut; }

  var CompilerObjets = {
    programmeObjets: function (prog) {
      var self = this, m = this.m, liste = [], T = REG.types;
      prog.classes.forEach(function (c) {
        if (T[c.nom]) { self.err("CS0101", "L'espace de noms '<global namespace>' contient déjà une définition pour '" + c.nom + "'", c.j, "Deux classes ne peuvent pas porter le même nom."); return; }
        var k = T[c.nom] = { nom: c.nom, genre: c.genre, ast: c, j: c.j, parent: null, exc: "", ifaces: [], abs: !!c.mods["abstract"], sealed: !!c.mods["sealed"], stat: !!c.mods["static"], champs: vide(), props: vide(), methodes: vide(), ctors: [], nb: 0, defauts: [], inits: [], vt: vide(), attributs: [], valeurs: vide(), noms: vide() };
        self.n(c.genre); self.n(c.genre + ":" + c.nom); if (k.abs) self.n("classe-abstraite"); if (k.stat) self.n("classe-static"); liste.push(k);
      });
      this.classes = T; this.ctx = new Contexte(null, "", "void"); this.ctx.portees.push(new Portee());
      liste.forEach(function (k) { if (k.genre === "enum") self.valeursEnum(k); });
      liste.forEach(function (k) { if (k.genre !== "enum") self.bases(k); });
      liste.forEach(function (k) { for (var c = k.parent, n = 0; c; c = c.parent) if (c === k || ++n > 50) { self.err("CS0146", "Dépendance circulaire de classe de base impliquant '" + k.nom + "'", k.j, "Une classe ne peut pas être sa propre ancêtre."); k.parent = null; break; } });
      var faits = vide(), ordre = [];
      (function visiter(l) { l.forEach(function (k) { if (faits[k.nom]) return; faits[k.nom] = 1; visiter(k.ifaces); if (k.parent) visiter([k.parent]); ordre.push(k); }); })(liste.filter(function (k) { return k.genre !== "enum"; }));
      ordre.forEach(function (k) { self.membres(k); });
      ordre.forEach(function (k) { self.tableVirtuelle(k); });
      // constantes d'abord : elles servent dans tout le reste
      function champsDe(f) { ordre.forEach(function (k) { self.classe = k; k.attributs.forEach(function (ch) { if (f(ch)) self.valeurDepart(k, ch); }); }); }
      champsDe(function (ch) { return ch.estCst; }); champsDe(function (ch) { return !ch.estCst; });
      this.classe = null; this.ctx = null;
      m.types = liste; m.ordre = ordre;
      this.pointEntree(prog, liste);
      ordre.forEach(function (k) {
        self.classe = k;
        k.ctors.forEach(function (x) { self.compilerCorps(x, null); });
        Object.keys(k.props).forEach(function (n) { [k.props[n].get, k.props[n].set].forEach(function (x) { if (x && x.corps) self.compilerCorps(x, null); }); });
        Object.keys(k.methodes).forEach(function (n) { k.methodes[n].forEach(function (x) { if (x.corps) self.compilerCorps(x, null); }); });
      });
      m.methodes = this.toutesMethodes;
    },
    pointEntree: function (prog, liste) {
      var self = this, m = this.m, mains = [], mal = null;
      if (prog.instr.length) {
        m.principale = { nom: "<Main>", nomAff: "<Main>", params: [], t: "void", corps: { k: "bloc", l: 1, corps: prog.instr, fin: 0 }, stat: true };
        this.compilerCorps(m.principale, null); return;
      }
      liste.forEach(function (k) { mains = mains.concat(k.methodes.Main || []); });
      if (mains.length && mains[0].stat) { m.principale = mains[0]; return; }
      prog.classes.forEach(function (c) { c.methodes.forEach(function (a) { if (a.nom.toLowerCase() === "main") mal = a; }); });
      m.principale = null;
      self.err("CS5001", "Le programme ne contient pas de méthode 'Main' statique appropriée pour un point d'entrée", mal ? mal.j : { l: 1, c: 1, f: 2 }, mal ? (mal.nom === "Main" ? "Ajoute static devant void Main()." : "Main prend une majuscule.") : "Tes classes sont des plans : écris au-dessus d'elles le programme principal qui crée les objets.");
    },
    valeursEnum: function (k) {
      var self = this, suiv = 0;
      k.ast.valeurs.forEach(function (v) {
        if (possede(k.valeurs, v.nom) || k.valeurs[v.nom] !== undefined) self.err("CS0102", "Le type '" + k.nom + "' contient déjà une définition pour '" + v.nom + "'", v.j);
        if (v.e) { var e = self.vers(self.ex(v.e, "int"), "int", v.e); if (e.cst === undefined) { if (e.t !== "erreur") self.err("CS0133", "L'expression assignée à '" + v.nom + "' doit être une constante", v.j); } else suiv = e.cst; }
        k.valeurs[v.nom] = suiv; if (k.noms[suiv] === undefined) k.noms[suiv] = v.nom; suiv++;
      });
      k.noms = Object.assign({}, k.noms);
    },
    bases: function (k) {
      var self = this, T = REG.types;
      k.ast.bases.forEach(function (b, i) {
        var p = T[b.v];
        if (!p && /Exception$/.test(b.v) && TYPES_AUTRES[b.v] && k.genre === "class") { k.exc = b.v; self.n("heritage"); self.n("exception-perso"); return; }
        if (!p && b.v === "object") return;
        if (!p) {
          if (/^(IComparable|IDisposable|IEnumerable|ICloneable|IEquatable)$/.test(b.v)) { self.err("ATELIER", "L'interface « " + b.v + " » n'est pas disponible dans cet atelier", b.j, "Écris ta propre interface."); return; }
          var pr = proche(b.v, Object.keys(T)); self.err("CS0246", "Le nom de type ou d'espace de noms '" + b.v + "' est introuvable", b.j, pr ? "Voulais-tu écrire « " + pr + " » ?" : "Après les deux-points, on met le nom de la classe mère."); return;
        }
        if (p.genre === "enum") { self.err("CS0527", "Le type '" + b.v + "' ne peut pas servir de base", b.j, "Une énumération n'est pas une classe."); return; }
        if (p.genre === "interface") { k.ifaces.push(p); self.n("implemente"); self.n("implemente:" + p.nom); return; }
        if (k.genre === "interface") { self.err("CS0527", "Le type '" + b.v + "' dans la liste des interfaces n'est pas une interface", b.j); return; }
        if (k.parent || k.exc) { self.err("CS1721", "La classe '" + k.nom + "' ne peut pas avoir plusieurs classes de base : '" + (k.parent ? k.parent.nom : k.exc) + "' et '" + b.v + "'", b.j, "En C#, une classe a UNE seule classe mère, mais elle peut avoir plusieurs interfaces."); return; }
        if (i > 0) self.err("CS1722", "La classe de base '" + b.v + "' doit précéder toutes les interfaces", b.j, "La classe mère s'écrit en premier.");
        if (p.stat) { self.err("CS0709", "'" + k.nom + "' : impossible de dériver de la classe static '" + b.v + "'", b.j); return; }
        if (p.sealed) { self.err("CS0509", "'" + k.nom + "' : impossible de dériver du type sealed '" + b.v + "'", b.j, "sealed interdit l'héritage."); return; }
        k.parent = p; self.n("heritage"); self.n("herite:" + p.nom);
      });
    },
    /** Déclare les attributs, propriétés, méthodes et constructeurs d'une classe. */
    membres: function (k) {
      var self = this, m = this.m, c = k.ast, defaut = k.genre === "interface" ? "public" : "private", P = k.parent;
      this.classe = k; if (P) { k.nb = P.nb; k.defauts = P.defauts.slice(); k.exc = k.exc || P.exc; }
      function libre(n, j, methode) {
        if (k.champs[n] || k.props[n] || (!methode && k.methodes[n])) self.err("CS0102", "Le type '" + k.nom + "' contient déjà une définition pour '" + n + "'", j, "Chaque membre a son propre nom. (nom et Nom sont deux noms différents.)");
      }
      function place(ch) { if (ch.stat) { ch.case = m.nbChamps++; } else { if (k.stat) self.err("CS0708", "'" + ch.nom + "' : impossible de déclarer des membres d'instance dans une classe static", ch.j, "Ajoute static, ou enlève static devant class."); ch.case = k.nb++; k.defauts[ch.case] = valeurDefaut(ch.t); } k.attributs.push(ch); }
      function typeOk(t, j) { if (t === "var") self.err("CS0825", "Le mot clé contextuel 'var' ne peut apparaître que dans une déclaration de variable locale", j, "Un attribut annonce son vrai type : int, string…"); }
      c.champs.forEach(function (a) {
        libre(a.nom, a.j); typeOk(a.t, a.j); if (a.t === "var") a.t = "erreur";
        var ch = { genre: "champ", nom: a.nom, t: a.t, stat: a.stat, estCst: a.cst, cst: undefined, ro: a.ro, acces: acces(a.mods, defaut), cl: k, ast: a, j: a.j, lu: true }; k.champs[a.nom] = ch; place(ch);
        self.n("attribut"); self.n("attribut-" + ch.acces); if (a.stat && !a.cst) self.n("static-attribut"); if (a.ro) self.n("readonly"); if (a.cst) self.n("const");
        if (P && !a.mods["new"]) { var h = self.membreDe(P, a.nom); if (h && h.acces !== "private") self.warn("CS0108", "'" + k.nom + "." + a.nom + "' masque le membre hérité '" + h.cl.nom + "." + a.nom + "'", a.j, "La classe mère a déjà « " + a.nom + " » : enlève cette ligne et utilise celui dont tu hérites."); }
      });
      c.props.forEach(function (a) {
        libre(a.nom, a.j); typeOk(a.t, a.j); if (a.t === "var") a.t = "erreur";
        var p = { genre: "prop", nom: a.nom, t: a.t, stat: a.stat, auto: a.auto, acces: acces(a.mods, defaut), cl: k, ast: a, j: a.j, lu: true, get: null, set: null, mods: a.mods };
        k.props[a.nom] = p; if (p.auto) place(p); else if (a.ini) self.err("CS8050", "Seules les propriétés implémentées automatiquement peuvent avoir des initialiseurs", a.j);
        self.n("propriete"); self.n("propriete:" + a.nom); self.n(p.auto ? "propriete-auto" : "propriete-code");
        function acc(o, nom, params, t) { if (!o) return null; return { nom: nom + a.nom, nomAff: k.nom + "." + a.nom + " (" + nom.slice(0, 3) + ")", j: o.j, t: t, params: params, corps: o.corps, stat: a.stat, cl: k, mods: a.mods, acces: acces(o.mods, p.acces), propre: o.mods["private"] || o.mods["protected"], f: null, init: o.init, prop: p }; }
        p.get = acc(a.get, "get_", [], a.t); p.set = acc(a.set, "set_", [{ t: a.t, nom: "value", j: a.set && a.set.j, mode: "" }], "void");
        if (p.auto) {
          var i = p.case, st = p.stat; // accesseurs automatiques
          p.get.f = st ? function () { m.ret = m.champs[i]; return RETOUR; } : function (fr) { m.ret = fr.o.v[i]; return RETOUR; };
          if (p.set) p.set.f = st ? function (fr) { m.champs[i] = fr.v[0]; return NORMAL; } : function (fr) { fr.o.v[i] = fr.v[0]; return NORMAL; };
        }
        if (p.set && p.set.acces === "private" && p.acces !== "private") self.n("set-prive");
      });
      c.methodes.forEach(function (a) {
        libre(a.nom, a.j, true); if (k.stat && !a.stat) self.err("CS0708", "'" + a.nom + "' : impossible de déclarer des membres d'instance dans une classe static", a.j, "Ajoute static devant la méthode.");
        var x = self.declarerMethode(k.methodes, a, k); x.acces = acces(a.mods, defaut);
        if (a.nom !== "Main") { self.n("methode-" + (a.stat ? "static" : "objet")); self.n("methode-" + x.acces); }
      });
      if (k.genre === "interface") return;
      c.ctors.forEach(function (a) {
        if (k.stat) self.err("CS0710", "Les classes static ne peuvent pas avoir de constructeurs d'instance", a.j);
        var t = vide(); t[a.nom] = k.ctors; var n0 = self.toutesMethodes.length, x = self.declarerMethode(t, a, k); self.toutesMethodes.length = n0;
        x.ctor = true; x.init = a.init; x.acces = acces(a.mods, "private"); x.nomAff = "constructeur " + k.nom;
        self.n("constructeur"); if (a.params.length) self.n("constructeur-params"); if (a.init) self.n("constructeur-" + a.init.sorte);
      });
      if (!k.ctors.length && !k.stat) k.ctors.push({ nom: k.nom, nomAff: "constructeur " + k.nom, j: k.j, t: "void", params: [], corps: { k: "bloc", l: k.j.l, corps: [], fin: k.j.l }, ctor: true, auto: true, init: null, acces: k.abs ? "protected" : "public", cl: k, mods: {} });
    },
    /** virtual, override, abstract, interfaces : quelle version d'une méthode chaque classe utilise-t-elle ? */
    tableVirtuelle: function (k) {
      var self = this, P = k.parent, tout = [];
      Object.keys(k.methodes).forEach(function (n) { tout = tout.concat(k.methodes[n]); });
      Object.keys(k.props).forEach(function (n) { [k.props[n].get, k.props[n].set].forEach(function (x) { if (x) tout.push(x); }); });
      if (P) for (var s in P.vt) k.vt[s] = P.vt[s];
      function cherche(x) { for (var c = P; c; c = c.parent) { var y = /^[gs]et_/.test(x.nom) && x.prop ? (c.props[x.prop.nom] || {})[x.nom.slice(0, 3)] : (c.methodes[x.nom] || []).filter(function (z) { return cle(z) === cle(x); })[0]; if (y) return y; } return null; }
      tout.forEach(function (x) {
        var mo = x.mods || {}, nom = x.prop ? x.prop.nom : self.signature(x), b = cherche(x), r = !x.prop && RACINE[cle(x)], quoi = x.prop ? "propriété" : "méthode", conseil;
        x.virt = !!(mo["virtual"] || mo["override"] || mo["abstract"] || k.genre === "interface"); x.abs = !!mo["abstract"] || k.genre === "interface"; x.id = x.id || "v" + (++self.ids);
        if (mo["virtual"]) self.n("virtual"); if (mo["override"]) self.n("override"); if (mo["abstract"]) self.n("abstract");
        if (k.genre === "interface") { x.slot = "I" + x.id; return; }
        if (mo["abstract"] && !k.abs) self.err("CS0513", "'" + k.nom + "." + nom + "' est abstraite, mais elle est contenue dans la classe non abstraite '" + k.nom + "'", x.j, "Écris abstract class " + k.nom + ".");
        if (x.virt && x.acces === "private") self.err("CS0621", "'" + k.nom + "." + nom + "' : les membres virtuels ou abstraits ne peuvent pas être privés", x.j, "Mets public (ou protected) devant " + (mo["override"] ? "override" : mo["virtual"] ? "virtual" : "abstract") + ".");
        if (mo["override"]) {
          if (!b && !r) {
            var noms = P ? self.nomsMembres(P, x.prop ? "v" : "m") : [], pr = proche(x.prop ? x.prop.nom : x.nom, noms.concat("ToString"));
            conseil = !P && !k.exc ? "La classe " + k.nom + " n'a pas de classe mère : ajoute « : ClasseMere », ou enlève override." : pr ? "Voulais-tu écrire « " + pr + " » ?" : "La classe mère n'a pas cette " + quoi + " : vérifie le nom et les paramètres.";
            self.err("CS0115", "'" + k.nom + "." + nom + "' : aucune " + quoi + " appropriée n'a été trouvée pour la substitution", x.j, conseil); return;
          }
          if (b) {
            if (!b.virt) { self.err("CS0506", "'" + k.nom + "." + nom + "' : impossible de substituer le membre hérité '" + b.cl.nom + "." + nom + "', car il n'est pas marqué virtual, abstract ou override", x.j, "Ajoute virtual dans la classe " + b.cl.nom + "."); return; }
            if (b.mods["sealed"]) self.err("CS0239", "'" + k.nom + "." + nom + "' : impossible de substituer un membre sealed", x.j);
            if (b.t !== x.t) self.err(x.prop ? "CS1715" : "CS0508", "'" + k.nom + "." + nom + "' : le type doit être '" + b.t + "' pour correspondre au membre substitué", x.j, "Garde exactement la même première ligne que dans " + b.cl.nom + ".");
            if (b.acces !== x.acces) self.err("CS0507", "'" + k.nom + "." + nom + "' : impossible de modifier les modificateurs d'accès (" + b.acces + ") du membre hérité", x.j, "Écris " + b.acces + " override.");
            x.slot = b.slot; x.base = b;
          } else { x.slot = r[0]; if (x.t !== r[1]) self.err("CS0508", "'" + k.nom + "." + nom + "' : le type de retour doit être '" + r[1] + "'", x.j, "public override string ToString()"); if (x.acces !== "public") self.err("CS0507", "'" + k.nom + "." + nom + "' : impossible de modifier les modificateurs d'accès (public) du membre hérité", x.j, "Écris public override."); }
          k.vt[x.slot] = x; return;
        }
        if (x.virt) { x.slot = x.id; k.vt[x.slot] = x; }
        if ((b && b.acces !== "private") || (r && !x.stat)) {
          if (mo["new"]) return;
          var bv = r ? true : b.virt, bn = b ? b.cl.nom : "object";
          self.warn(bv ? "CS0114" : "CS0108", "'" + k.nom + "." + nom + "' masque le membre hérité '" + bn + "." + nom + "'" + (bv ? ". Pour substituer ce membre, ajoutez le mot clé override" : ""), x.j, bv ? "Ajoute override : sinon, ta version sera ignorée quand l'objet est vu comme un " + bn + "." : "Pour remplacer la méthode de " + bn + ", mets virtual dans " + bn + " et override ici.");
        }
      });
      // tout ce qui est abstrait doit être écrit dans une classe normale
      if (k.genre === "class" && !k.abs) for (var q in k.vt) if (k.vt[q].abs && k.vt[q].cl !== k) { var a = k.vt[q]; this.err("CS0534", "'" + k.nom + "' n'implémente pas le membre abstrait hérité '" + a.cl.nom + "." + (a.prop ? a.prop.nom + "." + a.nom.slice(0, 3) : this.signature(a)) + "'", k.j, "Écris dans " + k.nom + " : public override " + (a.prop ? a.t + " " + a.prop.nom : a.t + " " + this.signature(a)) + " …"); }
      if (k.genre !== "class") return;
      var vues = [];
      (function voir(l) { l.forEach(function (i) { if (vues.indexOf(i) < 0) { vues.push(i); voir(i.ifaces); } }); })((function () { for (var l = [], c = k; c; c = c.parent) l = l.concat(c.ifaces); return l; })());
      vues.forEach(function (i) {
        var att = []; Object.keys(i.methodes).forEach(function (n) { att = att.concat(i.methodes[n]); }); Object.keys(i.props).forEach(function (n) { [i.props[n].get, i.props[n].set].forEach(function (x) { if (x) att.push(x); }); });
        att.forEach(function (x) {
          var y = null, nom = x.prop ? x.prop.nom : self.signature(x);
          for (var c = k; c && !y; c = c.parent) y = x.prop ? (c.props[x.prop.nom] || {})[x.nom.slice(0, 3)] : (c.methodes[x.nom] || []).filter(function (z) { return cle(z) === cle(x); })[0];
          if (!y) self.err("CS0535", "'" + k.nom + "' n'implémente pas le membre d'interface '" + i.nom + "." + nom + "'", k.j, "Une classe qui signe le contrat " + i.nom + " doit écrire : public " + (x.prop ? x.prop.t : x.t) + " " + nom + (x.prop ? " { get; }" : "") + ".");
          else if (y.acces !== "public") self.err("CS0737", "'" + k.nom + "' n'implémente pas le membre d'interface '" + i.nom + "." + nom + "' : il n'est pas public", k.j, "Ajoute public devant " + (x.prop ? x.prop.nom : x.nom) + ".");
          else if (y.t !== x.t) self.err("CS0738", "'" + k.nom + "' n'implémente pas le membre d'interface '" + i.nom + "." + nom + "' : le type de retour devrait être '" + x.t + "'", k.j);
          else { k.vt[x.slot] = y; if (y.slot && k.vt[y.slot]) k.vt[x.slot] = k.vt[y.slot]; }
        });
      });
    },
    valeurDepart: function (k, ch) { // = valeur, à la déclaration d'un attribut ou d'une propriété
      var m = this.m, ini = ch.ast.ini, e = null, d = valeurDefaut(ch.t), i = ch.case;
      this.ctx = new Contexte(null, k.nom, "void"); this.ctx.portees.push(new Portee()); this.fl = new Etat(new Set(), false); this.enDepart = true;
      if (ini) e = this.vers(this.ex(ini, ch.t), ch.t, ini);
      this.enDepart = false;
      if (ch.estCst) { if (!e) this.err("CS0145", "Un champ const requiert qu'une valeur soit fournie", ch.j); else if (e.cst === undefined) { if (e.t !== "erreur") this.err("CS0133", "L'expression assignée à '" + ch.nom + "' doit être une constante", ini.j); } else ch.cst = e.cst; }
      if (ch.stat) m.initChamps.push(function () { m.champs[i] = d; });
      if (ch.stat && e) m.initStat.push(function () { m.champs[i] = e.f({ v: [], p: null, o: null }); });
      if (!ch.stat && e) k.inits.push(function (o) { o.v[i] = e.f({ v: [], p: null, o: null }); });
    },
    /** Début d'un constructeur : valeurs de départ, puis constructeur de la classe mère (ou : this(…)). */
    teteConstructeur: function (x) {
      var self = this, m = this.m, k = x.cl, ini = x.init, appel = null, P = k.parent;
      this.enTeteCtor = true;
      if (ini) {
        var args = this.lireArgs(ini.args);
        if (ini.sorte === "base" && !P) {
          if (k.exc) { var fa = args[0] ? this.vers(args[0], "string", args[0].node).f : null; appel = function (fr) { if (fa) fr.o.message = fa(fr); }; }
          else if (args.length) this.err("CS1729", "'object' ne contient pas de constructeur qui accepte " + args.length + " argument(s)", ini.j, "La classe " + k.nom + " n'a pas de classe mère : enlève : base(…).");
        } else {
          var cible = ini.sorte === "this" ? k : P, liste = ini.sorte === "this" ? k.ctors.filter(function (y) { return y !== x; }) : P.ctors;
          if (!liste.length) this.err("CS0516", "Le constructeur '" + k.nom + "' ne peut pas s'appeler lui-même", ini.j);
          else { var a = this.appelUtilisateur(liste, args, { f: { j: ini.j }, j: ini.j }, -1, { f: function (fr) { return fr.o; }, ctor: true, interne: true }); appel = a.f; void cible; }
        }
      } else if (P) {
        var sans = P.ctors.filter(function (y) { return y.params.every(function (p) { return p.def; }); })[0];
        if (!sans) { var y0 = P.ctors[0]; this.err("CS7036", "Aucun argument spécifié ne correspond au paramètre requis '" + y0.params[0].nom + "' de '" + this.signature(y0) + "'", x.j, "La classe mère " + P.nom + " a besoin de valeurs : " + (x.auto ? "écris un constructeur dans " + k.nom + " qui les transmet avec : base(…)." : "ajoute : base(" + y0.params.map(function (p) { return p.nom; }).join(", ") + ") après les parenthèses.")); }
        else { if (sans.acces === "private") this.err("CS0122", "'" + self.signature(sans) + "' est inaccessible en raison de son niveau de protection", x.j); appel = function (fr) { m.appeler(sans, sans.params.map(function (p) { return p.valDef(fr); }), null, fr.o); }; }
      }
      this.enTeteCtor = false;
      var inits = ini && ini.sorte === "this" ? [] : k.inits;
      return function (fr) { for (var i = 0; i < inits.length; i++) inits[i](fr.o); if (appel) appel(fr); };
    },

    // ---------------------------------------------------------------- recherche des membres
    enInstance: function () { if (this.enDepart || this.enTeteCtor) return false; for (var c = this.ctx; c; c = c.parent) if (c.meth && c.meth.cl) return !c.meth.stat; return false; },
    parAutrui: function (mb, base) { return mb.acces === "protected" && !!base && !!base.t && !base.soi && this.classe !== mb.cl && !!this.classe && !!REG.types[base.t] && !derive(REG.types[base.t], this.classe.nom); },
    enConstructeurDe: function (k) { return !!(this.ctx && this.ctx.meth && this.ctx.meth.ctor && this.ctx.meth.cl === k); },
    membreDe: function (k, nom) {
      for (var c = k; c; c = c.parent) { if (c.champs[nom]) return c.champs[nom]; if (c.props[nom]) return c.props[nom]; if (c.genre === "interface") for (var i = 0; i < c.ifaces.length; i++) { var r = this.membreDe(c.ifaces[i], nom); if (r) return r; } }
      return null;
    },
    methodesK: function (k, nom) { // les plus proches d'abord ; une méthode redéfinie n'est comptée qu'une fois
      var l = [], vus = vide();
      (function voir(c) { for (; c; c = c.parent) { (c.methodes[nom] || []).forEach(function (x) { if (!vus[cle(x)]) { vus[cle(x)] = 1; l.push(x); } }); if (c.genre === "interface") c.ifaces.forEach(voir); } })(k);
      return l;
    },
    nomsMembres: function (k, quoi) { var r = []; for (var c = k; c; c = c.parent) r = r.concat(quoi === "m" ? Object.keys(c.methodes) : Object.keys(c.champs).concat(Object.keys(c.props))); return r; },
    aToString: function (k) { if (k.genre === "interface" || k.abs) return true; for (var c = k; c; c = c.parent) if ((c.methodes.ToString || []).some(function (x) { return !x.params.length; })) return true; return Object.keys(REG.types).some(function (n) { var d = REG.types[n]; return d !== k && d.genre === "class" && derive(d, k.nom) && (d.methodes.ToString || []).length; }); },
    accesOk: function (cl, a) { return a === "public" || this.classe === cl || (a === "protected" && !!this.classe && derive(this.classe, cl.nom)); },
    refusAcces: function (cl, nom, a, j) {
      return this.err("CS0122", "'" + cl.nom + "." + nom + "' est inaccessible en raison de son niveau de protection", j, a === "protected" ? "protected : seules la classe " + cl.nom + " et ses classes dérivées y ont accès." : "« " + nom + " » est privé (private, ou aucun mot devant) : seul le code de la classe " + cl.nom + " y a accès. Passe par une méthode ou une propriété publique.");
    },
    sansObjet: function (cl, nom, j, methode) {
      if (this.enDepart || this.enTeteCtor) return this.err(this.enDepart ? "CS0236" : "CS0120", this.enDepart ? "Un initialiseur de champ ne peut pas faire référence au membre non statique '" + cl.nom + "." + nom + "'" : "Une référence d'objet est requise pour le membre non statique '" + cl.nom + "." + nom + "'", j, "L'objet n'est pas encore construit à cet endroit : fais ce calcul dans le constructeur.");
      return this.err("CS0120", "Une référence d'objet est requise pour " + (methode ? "la méthode non statique" : "la propriété ou le champ non statique") + " '" + cl.nom + "." + nom + "'", j, this.classe ? "Une méthode static n'a pas d'objet en cours. Enlève static, ou crée un objet : " + cl.nom + " x = new …" : cl.nom + " est le plan, pas un objet. Crée d'abord un objet avec new, puis écris nomDeLObjet." + nom + ".");
    },
    /** Quel objet reçoit l'appel ? null : méthode static ; false : erreur déjà signalée. */
    recepteur: function (x, j, cible) {
      if (!this.accesOk(x.cl, x.acces) && !(cible && cible.interne && x.acces !== "private")) { this.refusAcces(x.cl, x.nom + (x.ctor ? "(…)" : ""), x.acces, j); return false; }
      if (x.ctor) return { f: cible.f, slot: null };
      if (this.parAutrui(x, cible)) { this.err("CS1540", "Impossible d'accéder au membre protégé '" + x.cl.nom + "." + x.nom + "' par l'intermédiaire d'un qualificateur de type '" + cible.t + "'", j, "protected : une classe dérivée utilise ce membre sur ELLE-MÊME."); return false; }
      if (x.stat) { if (cible && cible.f && !cible.sup) { this.err("CS0176", "Le membre '" + x.cl.nom + "." + x.nom + "' n'est pas accessible avec une référence d'instance ; qualifiez-le avec un nom de type", j, "Une méthode static s'appelle sur la classe : " + x.cl.nom + "." + x.nom + "(…)."); return false; } return null; }
      if (cible && cible.type) { this.sansObjet(x.cl, x.nom, j, true); return false; }
      if (!cible || !cible.f) { if (!this.enInstance()) { this.sansObjet(x.cl, x.nom, j, true); return false; } return { f: function (fr) { return fr.o; }, slot: x.slot }; }
      if (cible.sup && x.abs) { this.err("CS0205", "Impossible d'appeler un membre de base abstrait : '" + x.cl.nom + "." + this.signature(x) + "'", j, "La classe mère n'a pas écrit de code pour cette méthode."); return false; }
      return { f: cible.f, slot: cible.sup ? null : x.slot };
    },
    accesImplicite: function (mb, j, lit, ecrit) {
      if (mb.stat) return this.acceder(mb, null, j, lit, ecrit);
      if (!this.enInstance()) return this.sansObjet(mb.cl, mb.nom, j);
      return this.acceder(mb, { f: function (fr) { return fr.o; }, soi: true }, j, lit, ecrit);
    },
    /** Attribut ou propriété : { t, f, ecrire, modifier, preparer } ; base = { f, soi, sup, init } ou null (static). */
    acceder: function (mb, base, j, lit, ecrit) {
      var m = this.m, i = mb.case, st = mb.stat, of = base && base.f, plein = mb.cl.nom + "." + mb.nom, soi = !base || base.soi, dansCtor = soi && this.enConstructeurDe(mb.cl) && !st, get, set;
      if (!this.accesOk(mb.cl, mb.acces)) return this.refusAcces(mb.cl, mb.nom, mb.acces, j);
      if (this.parAutrui(mb, base)) return this.err("CS1540", "Impossible d'accéder au membre protégé '" + plein + "' par l'intermédiaire d'un qualificateur de type '" + base.t + "'", j, "protected : une classe dérivée utilise ce membre sur ELLE-MÊME, pas sur un autre " + base.t + ".");
      this.n(ecrit ? "ecrit:" + mb.nom : "lit:" + mb.nom);
      if (mb.estCst) { if (ecrit) return this.err("CS0131", "La partie gauche d'une assignation doit être une variable : '" + mb.nom + "' est une constante", j, "Une constante ne change jamais."); var k = mb.cst; return k === undefined ? { t: "erreur", f: RIEN } : { t: mb.t, f: function () { return k; }, cst: k }; }
      function obj(fr) { var o = of(fr); if (o === null || o === undefined) throw nulRef(true); return o; }
      if (mb.genre === "champ") {
        if (ecrit && mb.ro && !dansCtor) return this.err(st ? "CS0198" : "CS0191", "Un champ readonly ne peut pas être assigné (sauf dans un constructeur ou un initialiseur)", j, "readonly : « " + mb.nom + " » reçoit sa valeur à la construction, puis ne change plus.");
        get = function (o) { return o.v[i]; }; set = function (o, v) { o.v[i] = v; };
        if (st) { get = function () { return m.champs[i]; }; set = function (o, v) { m.champs[i] = v; }; }
      } else {
        if (lit && !mb.get) return this.err("CS0154", "Impossible d'utiliser la propriété '" + plein + "' dans ce contexte, car il lui manque l'accesseur get", j, "Cette propriété s'écrit mais ne se lit pas.");
        if (lit && !this.accesOk(mb.cl, mb.get.acces)) return this.err("CS0271", "Impossible d'utiliser la propriété '" + plein + "' dans ce contexte, car l'accesseur get n'est pas accessible", j);
        if (ecrit && !mb.set && !(mb.auto && (dansCtor || (st && !this.ctx.meth)))) return this.err("CS0200", "Impossible d'assigner à la propriété ou à l'indexeur '" + plein + "' : il est en lecture seule", j, "Cette propriété n'a pas de set : sa valeur se décide dans la classe" + (mb.auto ? ", dans le constructeur" : "") + ".");
        if (ecrit && mb.set && mb.set.init && !dansCtor && !(base && base.init)) return this.err("CS8852", "La propriété init-only '" + plein + "' peut uniquement être assignée dans un initialiseur d'objet ou un constructeur", j, "init : la valeur se donne à la création, puis ne change plus.");
        if (ecrit && mb.set && !this.accesOk(mb.cl, mb.set.acces)) return this.err("CS0272", "Impossible d'utiliser la propriété '" + plein + "' dans ce contexte, car l'accesseur set n'est pas accessible", j, "Le set est " + mb.set.acces + " : de l'extérieur, on lit " + mb.nom + " mais on ne le change pas. Utilise une méthode de la classe.");
        var direct = mb.auto && !(mb.get && mb.get.virt), slotG = base && !base.sup && mb.get && mb.get.slot, slotS = base && !base.sup && mb.set && mb.set.slot, xg = mb.get, xs = mb.set;
        if (ecrit && !mb.set) { set = function (o, v) { o.v[i] = v; }; }
        else if (direct) set = st ? function (o, v) { m.champs[i] = v; } : function (o, v) { o.v[i] = v; };
        else set = function (o, v) { m.appeler(slotS && o.c.vt[slotS] || xs, [v], null, o); };
        if (direct) get = st ? function () { return m.champs[i]; } : function (o) { return o.v[i]; };
        else get = function (o) { return m.appeler(slotG && o.c.vt[slotG] || xg, [], null, o); };
        if (soi && !mb.auto && this.ctx && this.ctx.meth && this.ctx.meth.prop === mb && (this.ctx.meth === mb.get ? lit : ecrit)) this.warn("ATELIER", "La propriété " + mb.nom + " s'utilise elle-même : elle tournerait en rond sans fin", j, "Range la valeur dans un attribut privé, par exemple " + mb.nom.charAt(0).toLowerCase() + mb.nom.slice(1) + " (en minuscule).");
      }
      if (st) return { t: mb.t, f: function () { return get(null); }, ecrire: function (fr, v) { set(null, v); }, modifier: function (fr, g, avant) { var a = get(null), n = g(a); set(null, n); return avant ? n : a; } };
      return { t: mb.t, prop: mb.genre === "prop", f: function (fr) { return get(obj(fr)); }, ecrire: function (fr, v) { set(obj(fr), v); },
        preparer: function (fr) { var o = of(fr), l = m.l; return function (v) { m.l = l; if (o === null || o === undefined) throw nulRef(true); set(o, v); }; },
        modifier: function (fr, g, avant) { var o = obj(fr), a = get(o), n = g(a); set(o, n); return avant ? n : a; } };
    },
    /** Type à gauche d'un point : { k } si c'est le NOM d'un type (Robot.Nombre), sinon null. Gère « Etat Etat » (propriété qui porte le nom de son type). */
    nomDeType: function (o, membre) {
      if (o.k !== "nom" || !REG.types[o.nom]) return null;
      var k = REG.types[o.nom], r = this.chercher(o.nom); if (!r) return k;
      if (r.v.t !== o.nom) return null;
      return k.genre === "enum" ? (k.valeurs[membre] !== undefined ? k : null) : ((this.membreDe(k, membre) || {}).stat || this.methodesK(k, membre).some(function (x) { return x.stat; }) ? k : null);
    },
    /** x.Membre avec des objets ; null : pas concerné (Console, tableaux, textes…). */
    accesPoint: function (e, lit, ecrit) {
      var nom = e.nom, k, mb, p;
      if (e.o.k === "base") {
        if (!this.enInstance() || !this.classe) return this.err("CS1511", "Le mot clé 'base' n'est pas valide dans une méthode static", e.o.j);
        this.n("base"); k = this.classe.parent; mb = k && this.membreDe(k, nom);
        if (!mb) return this.classe.exc && nom === "Message" ? { t: "string", f: function (fr) { return fr.o.message; } } : this.err("CS0117", "'" + (k ? k.nom : "object") + "' ne contient pas de définition pour '" + nom + "'", e.j);
        return this.acceder(mb, { f: function (fr) { return fr.o; }, soi: true, sup: true }, e.j, lit, ecrit);
      }
      k = this.nomDeType(e.o, nom);
      if (k) {
        if (k.genre === "enum") {
          if (k.valeurs[nom] === undefined) { p = proche(nom, Object.keys(k.valeurs)); return this.err("CS0117", "'" + k.nom + "' ne contient pas de définition pour '" + nom + "'", e.j, (p ? "Voulais-tu écrire « " + p + " » ? " : "") + "Valeurs possibles : " + Object.keys(k.valeurs).join(", ") + "."); }
          if (ecrit) return this.err("CS0131", "La partie gauche d'une assignation doit être une variable, une propriété ou un indexeur", e.j);
          var v = k.valeurs[nom]; this.n("enum-valeur"); return { t: k.nom, f: function () { return v; }, cst: v };
        }
        mb = this.membreDe(k, nom);
        if (!mb) { if (this.methodesK(k, nom).length) return this.err("CS0428", "Impossible de convertir le groupe de méthodes '" + nom + "' en valeur", e.j, "Ajoute des parenthèses pour appeler la méthode : " + nom + "()."); p = proche(nom, this.nomsMembres(k, "v")); return this.err("CS0117", "'" + k.nom + "' ne contient pas de définition pour '" + nom + "'", e.j, p ? "Voulais-tu écrire « " + p + " » ?" : ""); }
        if (!mb.stat) return this.accesOk(mb.cl, mb.acces) ? this.sansObjet(k, nom, e.j) : this.refusAcces(mb.cl, nom, mb.acces, e.j);
        this.n("static-lu"); return this.acceder(mb, null, e.j, lit, ecrit);
      }
      if (this.classeDe(e.o)) return null;
      var x = this.ex(e.o), f = x.f, t = x.t, g = generique(t); if (t === "erreur") return x;
      k = REG.types[t];
      if (k && k.genre !== "enum") {
        mb = this.membreDe(k, nom);
        if (mb && mb.stat) return this.err("CS0176", "Le membre '" + mb.cl.nom + "." + nom + "' n'est pas accessible avec une référence d'instance ; qualifiez-le avec un nom de type", e.j, "« " + nom + " » est static : il appartient à la classe. Écris " + mb.cl.nom + "." + nom + ".");
        if (mb && !ecrit) this.n("attribut-lu"); // objet.Attribut lu (et non modifié)
        if (mb) return this.acceder(mb, { f: f, t: t, soi: e.o.k === "this" }, e.j, lit, ecrit);
        if (k.exc && nom === "Message") return { t: "string", f: function (fr) { var o = f(fr); if (!o) throw nulRef(true); return o.message; } };
        if (this.methodesK(k, nom).length || nom === "ToString") return this.err("CS0428", "Impossible de convertir le groupe de méthodes '" + nom + "' en valeur", e.j, "Ajoute des parenthèses pour appeler la méthode : ." + nom + "().");
        return this.membreObjetInconnu(t, nom, e.j);
      }
      if (g) {
        var lire = { "List.Count": ["int", function (o) { return o.a.length; }], "Dictionary.Count": ["int", function (o) { return o.m.size; }], "Dictionary.Keys": ["List<" + g.a[0] + ">", function (o) { return new Suite("List<" + g.a[0] + ">", Array.from(o.m.keys())); }], "Dictionary.Values": ["List<" + g.a[1] + ">", function (o) { return new Suite("List<" + g.a[1] + ">", Array.from(o.m.values())); }], "KeyValuePair.Key": [g.a[0], function (o) { return o.k; }], "KeyValuePair.Value": [g.a[1], function (o) { return o.v2; }] }[g.g + "." + nom];
        if (lire) { if (ecrit) return this.err("CS0200", "Impossible d'assigner à la propriété '" + g.g + "." + nom + "' : elle est en lecture seule", e.j, "La taille change toute seule avec Add et Remove."); this.n(nom); return { t: lire[0], f: function (fr) { var o = f(fr); if (o === null || o === undefined) throw nulRef(true); return lire[1](o); } }; }
        return this.membreObjetInconnu(t, nom, e.j);
      }
      if (t === "Type" && nom === "Name") return { t: "string", f: function (fr) { return f(fr).nom; } };
      if (t === "object" || k) return this.membreObjetInconnu(t, nom, e.j);
      return null;
    },
    typeMembre: function (e) { // type d'un membre, sans rien signaler ni compter
      var err = this.erreurs, av = this.avert, co = this.compte, fl = copieE(this.fl), r; this.erreurs = []; this.avert = []; this.compte = {};
      try { r = this.accesPoint(e, false, false); } finally { this.erreurs = err; this.avert = av; this.compte = co; this.fl = fl; }
      return r && r.t !== "erreur" ? r.t : null;
    },
    membreObjetInconnu: function (t, nom, j) {
      var k = REG.types[t], g = generique(t), dispo, conseil = "", self = this;
      if (g) {
        dispo = (g.g === "KeyValuePair" ? ["Key", "Value"] : ["Count"]).concat(g.g === "Dictionary" ? ["Keys", "Values"] : [], Object.keys(this.methodesSuite(t)));
        if (/^(length|size|taille|count)$/i.test(nom)) conseil = "Le nombre d'éléments d'une liste s'écrit .Count (et .Length pour un tableau).";
        else if (/^(Sum|Average|Max|Min|Where|Select|OrderBy|OrderByDescending|First|FirstOrDefault|Last|Any|All|Distinct|ToList|Find|FindAll|Exists|ForEach)$/.test(nom)) conseil = "Cet outil tout fait n'est pas disponible ici : écris la boucle toi-même, c'est tout l'intérêt !";
      } else if (k) {
        dispo = this.nomsMembres(k, "v").concat(this.nomsMembres(k, "m"), "ToString");
        Object.keys(REG.types).some(function (n) { var d = REG.types[n]; if (d !== k && d.genre === "class" && derive(d, t) && (self.membreDe(d, nom) || self.methodesK(d, nom).length)) { conseil = "« " + nom + " » existe dans " + n + ", mais la variable est de type " + t + " : teste avec if (x is " + n + " y), ou place le membre dans " + t + "."; return true; } return false; });
      } else dispo = ["ToString"];
      var p = proche(nom, dispo); if (!conseil) conseil = p ? "Voulais-tu écrire « " + p + " » ?" + (p.toLowerCase() === nom.toLowerCase() ? " C# distingue les majuscules des minuscules." : "") : k ? "La classe " + t + " n'a pas ce membre : ajoute-le, ou vérifie son nom." : "";
      return this.err("CS1061", "'" + t + "' ne contient pas de définition pour '" + nom + "'", j, conseil);
    },
    /** Appel x.Methode(…) avec des objets ; null : pas concerné. */
    appelObjet: function (e, f) {
      var nom = f.nom, o = f.o, k, l, self = this, m = this.m, args;
      if (o.k === "base") {
        if (!this.enInstance() || !this.classe) return this.err("CS1511", "Le mot clé 'base' n'est pas valide dans une méthode static", o.j);
        this.n("base"); k = this.classe.parent; l = k ? this.methodesK(k, nom) : []; args = this.lireArgs(e.args);
        if (l.length) return this.appelUtilisateur(l, args, e, -1, { f: function (fr) { return fr.o; }, sup: true });
        if (nom === "ToString" && !args.length) return { t: "string", f: function (fr) { return fr.o.c.nom; } };
        return this.err("CS0117", "'" + (k ? k.nom : "object") + "' ne contient pas de définition pour '" + nom + "'", f.j);
      }
      k = this.nomDeType(o, nom);
      if (k) {
        l = this.methodesK(k, nom); args = this.lireArgs(e.args);
        if (!l.length) { var p = proche(nom, this.nomsMembres(k, "m")); return this.err("CS0117", "'" + k.nom + "' ne contient pas de définition pour '" + nom + "'", f.j, p ? "Voulais-tu écrire « " + p + " » ?" : ""); }
        this.n("appel-static"); return this.appelUtilisateur(l, args, e, -1, { type: true });
      }
      if (this.classeDe(o)) return null;
      var err0 = this.erreurs.length, x = this.ex(o), xf = x.f, t = x.t, g = generique(t); if (t === "erreur") { if (this.erreurs.length === err0) return x; this.lireArgs(e.args); return x; }
      k = REG.types[t];
      if (!k && !g && t !== "object" && t !== "Type") { if (nom === "GetType") return this.typeReel(xf, t); return null; }
      args = this.lireArgs(e.args);
      if (nom === "GetType" && !args.length) return this.typeReel(xf, t);
      if (g) {
        var ms = this.methodesSuite(t);
        if (possede(ms, nom)) { this.n("appel:" + g.g + "." + nom); if (typeof ms[nom] === "function") return ms[nom].call(this, args, f); return this.appelNatif(t + "." + nom, ms[nom], args, e, xf); }
        if (nom !== "ToString") return this.membreObjetInconnu(t, nom, f.j);
      }
      l = k && k.genre !== "enum" ? this.methodesK(k, nom) : [];
      if (l.length) return this.appelUtilisateur(l, args, e, -1, { f: xf, t: t, soi: o.k === "this" });
      if (nom === "ToString" && !args.length) { this.n("appel:ToString"); var tx = texteDe(t); return { t: "string", f: function (fr) { var y = xf(fr); if (y === null) throw nulRef(true); return tx(y); } }; }
      if (nom === "Equals" && args.length === 1) { var b = this.vers(args[0], estRef(t) ? "object" : t, args[0].node).f; return { t: "bool", f: function (fr) { var y = xf(fr); if (y === null) throw nulRef(true); return m.egaux(y, b(fr)); } }; }
      if (nom === "GetHashCode" && !args.length) return { t: "int", f: function (fr) { var y = xf(fr); if (y === null) throw nulRef(true); return y.c && y.c.vt.GH ? m.appeler(y.c.vt.GH, [], null, y) : (y.id || 1) * 7919; } };
      var mb = k && this.membreDe(k, nom);
      if (mb) return this.err("CS1955", "Membre '" + mb.cl.nom + "." + nom + "' qui ne peut pas être appelé et utilisé comme une méthode", f.j, "« " + nom + " » est un" + (mb.genre === "prop" ? "e propriété" : " attribut") + " : enlève les parenthèses.");
      void self; return this.membreObjetInconnu(t, nom, f.j);
    },
    typeReel: function (xf, t) { this.n("GetType"); return { t: "Type", f: function (fr) { var y = xf(fr); if (y === null) throw nulRef(true); return { nom: estRef(t) ? nomDeValeur(y) : NOMS_NET[t] || t }; } }; },
    exObjet: function (e) {
      var self = this;
      if (e.k === "tempo") { var pile = e.pile; return { t: e.t || "erreur", f: function () { return pile[pile.length - 1]; } }; }
      if (e.k === "as") {
        var a = this.ex(e.e), t = e.t, af = a.f; this.n("as"); if (a.t === "erreur") return a;
        if (!estRef(t)) return this.err("CS0077", "L'opérateur as doit être utilisé avec un type référence ('" + t + "' est un type valeur)", e.j, "Pour les nombres, utilise un cast : (" + t + ")x.");
        if (!this.castObjet(a.t, t) && a.t !== t && a.t !== "null") return this.err("CS0039", "Impossible de convertir le type '" + a.t + "' en '" + t + "'", e.j, "Ces deux types n'ont aucun lien d'héritage.");
        return { t: t, f: function (fr) { var v = af(fr); return estInstance(v, t) ? v : null; } };
      }
      var o = this.ex(e.o), of = o.f; if (o.t === "erreur") return o; // x?.Suite
      if (!estRef(o.t)) return this.err("CS0023", "Impossible d'appliquer l'opérateur '?' à un opérande de type '" + o.t + "'", e.j, "Seule une référence peut valoir null.");
      e.tempo.t = o.t; this.n("?."); var s = this.ex(e.suite), sf = s.f, p2 = e.tempo.pile; void self;
      if (s.t !== "void" && s.t !== "erreur" && !estRef(s.t)) return this.err("ATELIER", "« ?. » suivi d'une valeur de type " + s.t + " n'est pas disponible dans cet atelier", e.j, "Teste d'abord : if (x != null).");
      return { t: s.t, f: function (fr) { var v = of(fr); if (v === null) return null; p2.push(v); try { return sf(fr); } finally { p2.pop(); } } };
    },
    // ---------------------------------------------------------------- conversions entre types d'objets
    /** Cast de → vers : fonction de conversion, ou null s'il est impossible. */
    castObjet: function (de, vers) {
      if (de === vers) return function (v) { return v; };
      if ((estEnum(de) && /^(int|long)$/.test(vers)) || (estEnum(vers) && de === "int")) return vers === "long" ? function (v) { return BigInt(v); } : function (v) { return v; };
      if (implicite(de, vers) >= 0 && !numerique(de)) { var c = convertisseur(de, vers); return c || function (v) { return v; }; }
      if (de === "object" && !estRef(vers)) return function (v) { if (v === null) throw nulRef(true); if (!estInstance(v, vers)) throw mauvaisCast(v, vers); return v.v; };
      var a = REG.types[de], b = REG.types[vers], ok = de === "object" || (de === "Exception" && b && b.exc) || (a && b && a.genre !== "enum" && b.genre !== "enum" && (derive(b, de) || (a.genre === "interface" && !b.sealed) || (b.genre === "interface" && !a.sealed)));
      return ok ? function (v) { if (v !== null && !estInstance(v, vers)) throw mauvaisCast(v, vers); return v; } : null;
    },
    conseilObjet: function (de, vers) {
      var a = REG.types[de], b = REG.types[vers];
      if (a && b && derive(b, de)) return "Tout " + vers + " est un " + de + ", mais un " + de + " n'est pas toujours un " + vers + " : teste avec if (x is " + vers + " y).";
      if (b && b.genre === "enum") return "Écris la valeur avec son type : " + vers + "." + Object.keys(b.valeurs)[0] + ".";
      if (a && /^List</.test(vers)) return "Il faut toute une liste. Pour y ranger un seul objet : liste.Add(objet).";
      if (/^List</.test(de) && b) return "C'est toute une liste : précise l'élément avec [ ] ou parcours-la avec foreach.";
      if (b && de === "string") return "Un " + vers + " est un objet : crée-le avec new " + vers + "(…).";
      if (a && vers === "string") return "Un objet n'est pas un texte : utilise une de ses propriétés, ou .ToString().";
      if (a && a.genre === "class" && numerique(vers)) return "C'est tout un objet : choisis une de ses propriétés avec un point.";
      return "";
    },
    motifType: function (p, t) {
      var ty = p.t, self = this, v = null, c; this.n("is"); this.n("is:" + ty);
      if (t !== "erreur" && t !== ty && !this.castObjet(t, ty) && implicite(t, ty) < 0) this.err("CS8121", "Une expression de type '" + t + "' ne peut pas être gérée par un modèle de type '" + ty + "'", p.j, "Un " + t + " ne sera jamais un " + ty + " : ces types n'ont aucun lien.");
      if (p.nom) { v = self.declarer(p.nom, ty, p.jn); v.lu = v.assigne = true; this.fl.s.add(v.id); c = v.case; }
      var valeur = !estRef(ty), boite = t === "object";
      return function (x, fr) { var ok = estRef(t) ? estInstance(x, ty) : t === ty; if (ok && v) fr.v[c] = valeur && boite ? x.v : x; return ok; };
    },
    // ---------------------------------------------------------------- création
    nouvelObjet: function (t, e) {
      var self = this, m = this.m, k = REG.types[t], g = generique(t), j = e.jt || e.j;
      if (k) {
        if (k.genre === "enum") return this.err("CS1729", "Une énumération ne se crée pas avec new", j, "Écris directement " + t + "." + Object.keys(k.valeurs)[0] + ".");
        if (k.genre === "interface" || k.abs) return this.err("CS0144", "Impossible de créer une instance du type abstrait ou de l'interface '" + t + "'", j, k.genre === "interface" ? "Une interface est un contrat : crée un objet d'une classe qui le respecte." : "Une classe abstraite sert seulement de base : crée un objet d'une de ses classes dérivées.");
        if (k.stat) return this.err("CS0712", "Impossible de créer une instance de la classe static '" + t + "'", j, "Utilise directement " + t + ".Membre.");
        this.n("new"); this.n("new:" + t);
        var pile = [], a = this.appelUtilisateur(k.ctors, this.lireArgs(e.args), { f: { j: j }, j: j }, -1, { f: function () { return pile[pile.length - 1]; }, ctor: true }), af = a.f;
        var cree = function (fr) { var o = m.creer(k); pile.push(o); try { af(fr); } finally { pile.pop(); } if (!e.contenu) o.nait = false; return o; };
        return e.contenu ? this.remplir(t, cree, e.contenu) : { t: t, f: cree };
      }
      if (t === "object") return { t: t, f: function () { return m.numeroter(new Objet()); } };
      this.n("new:" + g.g); if (g.g === "KeyValuePair") return this.err("ATELIER", "On lit les KeyValuePair, on ne les crée pas ici", j);
      return this.creerSuite(t, this.lireArgs(e.args), e.contenu || [], j);
    },
    remplir: function (t, cree, contenu) { // new Robot { Nom = "R2", Vie = 3 }
      var self = this, k = REG.types[t], pile = [], base = { f: function () { return pile[pile.length - 1]; }, init: true }; this.n("initialiseur");
      var poses = contenu.map(function (c) {
        if (!c.nom) { self.err("CS0747", "Déclarateur de membre d'initialiseur non valide", c.j || contenu.j, "Entre les accolades : Propriete = valeur, séparées par des virgules."); return RIEN; }
        var mb = self.membreDe(k, c.nom); if (!mb) { var p = proche(c.nom, self.nomsMembres(k, "v")); self.err("CS0117", "'" + t + "' ne contient pas de définition pour '" + c.nom + "'", c.j, p ? "Voulais-tu écrire « " + p + " » ?" : ""); return RIEN; }
        var x = self.acceder(mb, base, c.j, false, true); if (x.t === "erreur") return RIEN;
        var v = self.vers(self.ex(c.e, x.t), x.t, c.e).f; return function (fr) { x.ecrire(fr, v(fr)); };
      });
      return { t: t, f: function (fr) { var o = cree(fr); pile.push(o); try { poses.forEach(function (p) { p(fr); }); } finally { pile.pop(); } o.nait = false; return o; } };
    },
    creerSuite: function (t, args, contenu, j) { // new List<int> { 1, 2 }, new Dictionary<string, int> { ["a"] = 1 }
      var self = this, m = this.m, g = generique(t), T = g.a[0], src = null;
      if (args.length > 1) return this.err("CS1729", "'" + t + "' ne contient pas de constructeur qui accepte " + args.length + " arguments", j);
      if (args.length && args[0].t !== "int" && args[0].t !== "erreur") { if (g.g === "List" && (args[0].t === t || args[0].t === tabDe(T))) src = args[0].f; else return this.err("CS1503", "Argument 1 : conversion impossible de '" + args[0].t + "' en 'int'", args[0].j, "new " + t + "() crée une liste vide."); }
      var elems = contenu.map(function (c) {
        if (g.g === "List") {
          if (!c.els || c.els.length !== 1) { self.err("CS1501", "Aucune surcharge pour la méthode 'Add' n'accepte " + (c.els ? c.els.length : 2) + " arguments", c.j || j, "Sépare les éléments par des virgules : { a, b, c }."); return null; }
          return { v: self.vers(self.ex(c.els[0], T), T, c.els[0]).f };
        }
        var kv = c.cle ? [c.cle, c.e] : c.els || []; if (kv.length !== 2) { self.err("CS7036", "Aucun argument spécifié ne correspond au paramètre requis 'value'", c.j || j, "Chaque ligne a une clé et une valeur : { \"clé\", valeur }."); return null; }
        return { k: self.vers(self.ex(kv[0], T), T, kv[0]).f, v: self.vers(self.ex(kv[1], g.a[1]), g.a[1], kv[1]).f, remplace: !!c.cle };
      }).filter(function (x) { return x; });
      return { t: t, f: function (fr) {
        var o = m.numeroter(g.g === "List" ? new Suite(t, src ? src(fr).a.slice() : []) : new Dico(t));
        elems.forEach(function (x) { if (g.g === "List") o.a.push(x.v(fr)); else { var c = x.k(fr); if (!x.remplace && o.m.has(c)) throw cleDouble(c, T); o.m.set(c, x.v(fr)); } });
        return o;
      } };
    },
    exceptionArgument: function (t, args) {
      var seul = /^Argument(Null|OutOfRange)/.test(t), fs = args.map(function (a) { return this.vers(a, "string", a.node).f; }, this), par = seul ? fs[0] : fs[1], msg = seul ? fs[1] : fs[0], defaut = /Null/.test(t) ? "La valeur ne peut pas être null." : "L'argument spécifié n'était pas dans les limites de la plage des valeurs valides.";
      return { t: "Exception", f: function (fr) { return new ExceptionCs(t, (msg ? msg(fr) : defaut) + (par ? " (Paramètre '" + par(fr) + "')" : "")); } };
    },
    exIndexSuite: function (o, e, idx) {
      var m = this.m, of = o.f, g = generique(o.t), nf = idx.f, fin = idx.fin, K = texteDe(g.a[0]);
      if (e.i.length !== 1) return this.err("CS1501", "Aucune surcharge pour la méthode 'this' n'accepte " + e.i.length + " arguments", e.j);
      function suite(fr) { var s = of(fr); if (s === null || s === undefined) throw nulRef(true); return s; }
      if (g.g === "KeyValuePair") return this.err("CS0021", "Impossible d'appliquer l'indexation avec [] à une expression de type '" + o.t + "'", e.j, "Utilise .Key et .Value.");
      if (g.g === "Dictionary") {
        this.n("index-dico"); var lireD = function (s, k) { if (k === null) throw new ExceptionCs("ArgumentNullException", "La valeur ne peut pas être null. (Paramètre 'key')"); if (!s.m.has(k)) throw new ExceptionCs("KeyNotFoundException", "La clé donnée '" + K(k) + "' n'était pas présente dans le dictionnaire.", "Teste d'abord avec ContainsKey."); return s.m.get(k); };
        return { t: g.a[1], f: function (fr) { return lireD(suite(fr), nf(fr)); }, ecrire: function (fr, v) { var s = suite(fr), k = nf(fr); if (!s.m.has(k)) s.ver++; s.m.set(k, v); },
          preparer: function (fr) { var s = suite(fr), k = nf(fr); return function (v) { if (!s.m.has(k)) s.ver++; s.m.set(k, v); }; }, modifier: function (fr, f, avant) { var s = suite(fr), k = nf(fr), a = lireD(s, k), n = f(a); s.m.set(k, n); return avant ? n : a; } };
      }
      this.n("index-liste");
      function place(s, i) { if (fin) i = s.a.length - i; if (i < 0 || i >= s.a.length) throw horsListe(i, s.a.length); return i; }
      return { t: g.a[0], f: function (fr) { var s = suite(fr); return s.a[place(s, nf(fr))]; }, ecrire: function (fr, v) { var s = suite(fr), i = place(s, nf(fr)); s.a[i] = v; s.ver++; },
        preparer: function (fr) { var s = suite(fr), i = nf(fr), l = m.l; return function (v) { m.l = l; s.a[place(s, i)] = v; s.ver++; }; }, modifier: function (fr, f, avant) { var s = suite(fr), i = place(s, nf(fr)), a = s.a[i], n = f(a); s.a[i] = n; s.ver++; return avant ? n : a; } };
    },
    methodesSuite: function (t) {
      if (REG.suites[t]) return REG.suites[t];
      var g = generique(t), T = g.a[0], V = g.a[1], m = this.m, r = {};
      function trouver(o, x) { return o.a.findIndex(function (y) { return m.egaux(y, x, T); }); }
      if (g.g === "List") {
        r = {
          Add: [S([T], "void", function (o, x) { o.a.push(x); o.ver++; if (o.a.length > 200000) throw new ExceptionCs("OutOfMemoryException", "Mémoire insuffisante.", "Cette liste grandit sans fin : vérifie ta boucle."); })],
          AddRange: [S([t], "void", function (o, x) { if (!x) throw new ExceptionCs("ArgumentNullException", "La valeur ne peut pas être null."); o.a = o.a.concat(x.a); o.ver++; }), S([tabDe(T)], "void", function (o, x) { o.a = o.a.concat(x.a); o.ver++; })],
          Insert: [S(["int", T], "void", function (o, i, x) { if (i < 0 || i > o.a.length) throw horsListe(i, o.a.length); o.a.splice(i, 0, x); o.ver++; })],
          Remove: [S([T], "bool", function (o, x) { var i = trouver(o, x); if (i < 0) return false; o.a.splice(i, 1); o.ver++; return true; })],
          RemoveAt: [S(["int"], "void", function (o, i) { if (i < 0 || i >= o.a.length) throw horsListe(i, o.a.length); o.a.splice(i, 1); o.ver++; })],
          Clear: [S([], "void", function (o) { o.a = []; o.ver++; })], Contains: [S([T], "bool", function (o, x) { return trouver(o, x) >= 0; })], IndexOf: [S([T], "int", trouver)],
          Reverse: [S([], "void", function (o) { o.a.reverse(); o.ver++; })], ToArray: [S([], tabDe(T), function (o) { return new Tableau(T, [o.a.length], o.a.slice()); })],
          Sort: function (args, f) { return this.err("ATELIER", "Sort ne sait pas comparer deux objets « " + T + " »", f.j, "Écris toi-même le tri, en comparant une propriété."); },
        };
        if (numerique(T) || T === "string" || estEnum(T)) r.Sort = [S([], "void", function (o) { o.a.sort(compEl(T)); o.ver++; })];
      } else if (g.g === "Dictionary") {
        r = {
          Add: [S([T, V], "void", function (o, k, v) { if (k === null) throw new ExceptionCs("ArgumentNullException", "La valeur ne peut pas être null. (Paramètre 'key')"); if (o.m.has(k)) throw cleDouble(k, T); o.m.set(k, v); o.ver++; })],
          ContainsKey: [S([T], "bool", function (o, k) { return o.m.has(k); })], ContainsValue: [S([V], "bool", function (o, v) { return Array.from(o.m.values()).some(function (y) { return m.egaux(y, v, V); }); })],
          Remove: [S([T], "bool", function (o, k) { return o.m.delete(k); })], Clear: [S([], "void", function (o) { o.m.clear(); o.ver++; })],
          TryGetValue: [S([T, V], "bool", function (o, k, sortie) { var ok = o.m.has(k); sortie(ok ? o.m.get(k) : valeurDefaut(V)); return ok; })],
        };
        r.TryGetValue[0].modes = ["", "out"];
      }
      return (REG.suites[t] = r);
    },
  };
  Object.keys(CompilerObjets).forEach(function (k) { Compilateur.prototype[k] = CompilerObjets[k]; });
  function mauvaisCast(v, vers) { return new ExceptionCs("InvalidCastException", "Impossible d'effectuer un cast d'un objet de type '" + nomDeValeur(v) + "' en type '" + vers + "'.", "Vérifie le vrai type avant : if (x is " + vers + " y) { … }"); }
  function horsListe(i, n) { return new ExceptionCs("ArgumentOutOfRangeException", "L'index était hors limites. Il ne doit pas être négatif et doit être inférieur à la taille de la collection. (Paramètre 'index')", "Indice " + i + " demandé, mais " + (n ? "les indices vont de 0 à " + (n - 1) : "la liste est vide") + "."); }
  function cleDouble(k, T) { return new ExceptionCs("ArgumentException", "Un élément avec la même clé a déjà été ajouté. Clé : " + texteDe(T)(k), "Chaque clé est unique. Pour remplacer la valeur : dico[clé] = valeur;"); }

  // =====================================================================================================
  // Machine
  // =====================================================================================================
  var MAX_SORTIE = 60000, MAX_TEMPS = 180000, MAX_PROF = 2500, MAX_ETAPES = 3000;
  function Machine(code, options) {
    options = options || {};
    this.scenario = options.scenario || {}; this.entrees = (this.scenario.entrees || []).map(String);
    this.interactif = !!options.interactif; this.trace = !!options.trace; this.maxPas = options.maxPas || 5000000;
    this.graine0 = options.graine || this.scenario.graine || 20261; this.nbChamps = 0;
    this.erreurs = []; this.avertissements = []; this.erreur = null; this.compte = {}; this.methodes = []; this.principale = null; this.initChamps = []; this.initStat = [];
    this.objets = !!options.objets; this.arene = options.arene || null; this.types = []; this.ordre = [];
    REG = this.reg = this.objets ? { types: vide(), m: this, suites: vide() } : null;
    this.remettre();
    try {
      var c = new Compilateur(this), arbre;
      if (options.test === undefined) arbre = analyser(String(code), this.objets ? {} : null);
      else { // le programme principal est remplacé par un test ; les classes et les méthodes de l'élève restent
        var noms = nomsTypes(decouper(String(options.test)), nomsTypes(decouper(String(code)))), essai = analyser(String(options.test), { types: noms });
        arbre = analyser(String(code), { types: noms });
        arbre.instr = arbre.instr.filter(function (s) { return s.k === "fonction"; }).concat(essai.instr); arbre.classes = arbre.classes.concat(essai.classes);
      }
      if (!arbre.instr.length && !arbre.classes.length) { this.vide = true; return; }
      c.programme(arbre); this.compte = c.compte; commentees(String(code), c.toutesMethodes, this.compte);
      this.erreurs = c.erreurs.sort(function (a, b) { return a.ligne - b.ligne || a.col - b.col; }); this.avertissements = c.avert.sort(function (a, b) { return a.ligne - b.ligne; });
    } catch (e) { if (!(e instanceof ErreurCs)) throw e; this.erreurs = [e]; }
    if (this.erreurs.length) this.erreur = this.erreurs[0];
  }
  Machine.prototype = {
    remettre: function () {
      this.pas = 0; this.l = 0; this.prof = 0; this.t = 0; this.champs = []; this.evenements = []; this.lue = 0; this.coul = ""; this.fond = ""; this.nbRandom = 0;
      this.nbObj = 0; this.crees = []; this.pile = []; this.images = []; this.derniereImage = "";
      this.termine = false; this.attenteSaisie = null; this.etapes = []; this.traceCoupee = false; this.ret = undefined; this.cadre = null; this.invites = {}; this.lignesSaisies = {}; this.sortie = "";
    },
    /** Exécute le programme depuis le début, jusqu'à la fin, une erreur ou une saisie manquante. */
    executer: function () {
      if (this.erreurs.length || this.vide) return this;
      this.remettre(); this.erreur = null;
      var self = this;
      this.garder(function () {
        self.initChamps.forEach(function (f) { f(); }); self.initStat.forEach(function (f) { f(); });
        self.appeler(self.principale, self.principale.params.map(function () { return tabTextes([]); }), null);
      });
      if (this.arene) this.photographier();
      if (this.trace && this.termine && this.cadre) this.noter(0, this.cadre, this.principale.vars.filter(function (v) { return v.etage === 1; }), this.principale.ctx, true);
      return this;
    },
    garder: function (f) {
      REG = this.reg;
      try { f(); this.termine = true; } catch (e) {
        if (e === SUSPENS) return;
        if (e === FIN_DOUCE) { this.termine = true; return; }
        if (e instanceof RangeError) e = pileePleine();
        if (e instanceof ExceptionCs) { this.erreur = new ErreurCs("", "Exception non gérée. " + (e.c ? "" : "System.") + e.nom + " : " + e.message, this.l, 1, 0, e.conseil); return; }
        if (e instanceof ErreurCs) { this.erreur = e; return; }
        throw e;
      }
    },
    appeler: function (x, args, parent, o) {
      if (++this.prof > MAX_PROF) throw pileePleine();
      var fr = { v: args, p: parent, o: o || (parent ? parent.o : null) }, l = this.l; if (x === this.principale) this.cadre = fr;
      if (this.trace) { this.pile.length = this.prof; this.pile[this.prof] = { fr: fr, x: x }; }
      this.ret = undefined; x.f(fr); this.prof--; this.l = l; return this.ret;
    },
    // --- objets
    numeroter: function (o) { o.id = ++this.nbObj; return o; },
    creer: function (k) {
      var o = k.exc ? new ExceptionCs(k.nom, "Une exception de type '" + k.nom + "' a été levée.") : new Objet();
      o.c = k; o.v = k.defauts.slice(); this.numeroter(o); o.nait = true; if (this.arene && this.crees.length < 200) this.crees.push(o); return o;
    },
    texteDeValeur: function (v) { // ToString() du vrai type de l'objet
      if (v === null || v === undefined) return "";
      if (v instanceof Boite) return texteDe(v.t)(v.v);
      if (typeof v === "string") return v;
      if (v instanceof Suite || v instanceof Dico) return texteDe(v.t)(v);
      if (v instanceof Tableau) return "System." + (NOMS_NET[v.el] || v.el) + "[]";
      if (v.c && v.c.vt.TS) { var r = this.appeler(v.c.vt.TS, [], null, v); return r === null ? "" : r; }
      return v.c ? v.c.nom + (v.c.exc ? ": " + v.message : "") : v instanceof ExceptionCs ? "System." + v.nom + ": " + v.message : "System.Object";
    },
    egaux: function (a, b, t) {
      if (t === "decimal") return decCmp(a, b) === 0;
      if (a instanceof Boite && b instanceof Boite) return a.t === b.t && memes(a.v, b.v, a.t);
      if (a && a.c && a.c.vt.EQ && b !== null) return this.appeler(a.c.vt.EQ, [b], null, a);
      return a === b;
    },
    /** Tous les objets encore reliés au programme (variables, attributs static), pour le pas à pas. */
    memoire: function () {
      var vus = [], file = [], self = this;
      function voir(v) { if (v === null || v === undefined || typeof v !== "object") return; if (v instanceof Boite || v instanceof Paire) { voir(v.v2); return; } if (v instanceof Tableau) { if (estRef(v.el) && v.el !== "string") v.a.forEach(voir); return; } if (!v.id || vus.indexOf(v) >= 0 || vus.length >= 40) return; vus.push(v); file.push(v); }
      for (var i = 1; i <= this.prof && i < this.pile.length; i++) { var c = this.pile[i]; if (c.x.vars) c.x.vars.forEach(function (z) { var v = c.fr.v[z.case]; if (z.ref && v) { try { v = v.lire(); } catch (e) { v = null; } } voir(v); }); voir(c.fr.o); }
      if (this.prof < 1 && this.cadre) this.principale.vars.forEach(function (z) { voir(self.cadre.v[z.case]); });
      this.ordre.forEach(function (k) { k.attributs.forEach(function (a) { if (a.stat && !a.estCst) voir(self.champs[a.case]); }); });
      while (file.length) { var o = file.shift(); if (o instanceof Suite) o.a.forEach(voir); else if (o instanceof Dico) o.m.forEach(voir); else if (o.v) o.v.forEach(voir); }
      return vus.sort(function (a, b) { return a.id - b.id; }).map(function (o) {
        if (o instanceof Suite) { var T = generique(o.t).a[0]; return { id: o.id, c: o.t, liste: o.a.slice(0, 30).map(function (x) { return apercu(x, T); }), n: o.a.length }; }
        if (o instanceof Dico) { var g = generique(o.t); return { id: o.id, c: o.t, champs: Array.from(o.m).slice(0, 30).map(function (x) { return [cellule(apercu(x[0], g.a[0])), apercu(x[1], g.a[1]), ""]; }) }; }
        var ch = []; for (var k = o.c; k; k = k.parent) ch = k.attributs.filter(function (a) { return !a.stat; }).map(function (a) { return [a.nom, apercu(o.v[a.case], a.t), a.acces]; }).concat(ch);
        return { id: o.id, c: o.c ? o.c.nom : "object", champs: ch };
      });
    },
    statiques: function () { var self = this, r = []; this.ordre.forEach(function (k) { var l = k.attributs.filter(function (a) { return a.stat && !a.estCst; }); if (l.length) r.push({ c: k.nom, champs: l.map(function (a) { return [a.nom, apercu(self.champs[a.case], a.t), a.acces]; }) }); }); return r; },
    /** Arène : photo des objets placés sur la grille, à chaque instruction qui les a changés. */
    photographier: function () {
      if (this.images.length >= 600) return;
      var A = this.arene, l = [];
      this.crees.forEach(function (o) {
        if (o.nait) return; // constructeur pas encore terminé
        for (var k = o.c, r = null; k && !r; k = k.parent) r = possede(A.roles, k.nom) ? A.roles[k.nom] : null; if (!r) return;
        function lire(nom) { for (var c = o.c; c; c = c.parent) { var a = nom && (c.champs[nom] || c.props[nom]); if (a && !a.stat && a.case !== undefined) return o.v[a.case]; } return undefined; }
        function lireAussi(nom) { var v = lire(nom); return v === undefined && nom ? lire(nom[0].toLowerCase() + nom.slice(1)) : v; } // propriété écrite sur un attribut privé : X et x
        var x = Number(lireAussi(r.x || "X")), y = Number(lireAussi(r.y || "Y")); if (x !== x || y !== y) return;
        var ic = lireAussi(r.symbole), vie = lireAussi(r.vie), nom = lireAussi(r.nom);
        l.push({ id: o.id, i: typeof ic === "string" && ic ? ic : r.icone || "🤖", x: x, y: y, v: vie === undefined ? null : Number(vie), n: typeof nom === "string" ? nom : o.c.nom });
      });
      var cl = JSON.stringify(l); if (cl === this.derniereImage) return;
      this.derniereImage = cl; this.images.push({ o: l, ev: this.evenements.length, l: this.l, et: this.etapes.length }); // et : étape du pas à pas
    },
    infini: function () { throw new ErreurCs("", "Le programme tourne sans fin : il a été arrêté.", this.l, 1, 0, "Une boucle ne se termine jamais. Vérifie que la condition finit par devenir fausse (oublié i++ ?)."); },
    noter: function (l, fr, vis, ctx, fin) {
      if (this.etapes.length >= MAX_ETAPES) { this.traceCoupee = true; return; }
      var vars = [];
      for (var i = 0; i < vis.length; i++) { var v = vis[i], x = fr.v[v.case]; if (v.ref && x) x = x.lire(); if (x !== undefined && v.t !== "erreur") vars.push({ nom: v.nom, t: v.t, v: apercu(x, v.t) }); }
      if (this.objets && fr.o && !fin) vars.unshift({ nom: "this", t: fr.o.c.nom, v: { ref: fr.o.id, c: fr.o.c.nom } });
      this.etapes.push({ tas: this.objets ? this.memoire() : null, stat: this.objets ? this.statiques() : null, l: l, ou: ctx.nom === "<Main>" ? "programme principal" : ctx.nom, prof: this.prof, vars: vars, ev: this.evenements.length, fin: !!fin });
    },
    // --- console
    ecrire: function (s) {
      s = String(s).replace(/\0/g, " ").replace(/\r\n?/g, "\n"); if (!s) return;
      if (this.t > MAX_TEMPS) throw FIN_DOUCE;
      if (this.sortie.length > MAX_SORTIE) this.infini();
      this.sortie += s;
      var d = this.evenements[this.evenements.length - 1];
      if (!this.trace && d && d.txt !== undefined && !d.saisie && d.t === this.t && d.coul === this.coul && d.fond === this.fond && d.txt.length < 2000) d.txt += s;
      else this.evenements.push({ t: this.t, txt: s, coul: this.coul, fond: this.fond });
    },
    effacer: function () { this.evenements.push({ t: this.t, efface: true }); },
    bip: function (f, d) { this.evenements.push({ t: this.t, son: f, duree: d }); this.dormir(d); },
    dormir: function (ms) { this.t += Math.max(0, ms); this.pas += 20; if (this.t > MAX_TEMPS) throw FIN_DOUCE; },
    lireLigne: function () {
      if (this.lue >= this.entrees.length) { this.attenteSaisie = { type: "ligne" }; throw SUSPENS; }
      var s = this.entrees[this.lue++], ls = this.sortie.split("\n"), n = ls.length - 1;
      this.lignesSaisies[n] = true; if (ls[n] === "" && n > 0 && !this.lignesSaisies[n - 1]) this.invites[n - 1] = true; // la question posée avec WriteLine
      this.evenements.push({ t: this.t, txt: s + "\n", saisie: true }); this.sortie += s + "\n"; return s;
    },
    lireTouche: function () {
      if (!this.interactif) return "\r";
      if (this.lue >= this.entrees.length) { this.attenteSaisie = { type: "touche" }; throw SUSPENS; }
      return this.entrees[this.lue++] || "\r";
    },
    donnerSaisie: function (s) { this.entrees.push(String(s)); return this.executer(); },
    lignesSortie: function () { var l = this.sortie.split("\n"); if (l[l.length - 1] === "") l.pop(); return l; },
    nouveauRandom: function (graine) {
      var h = (graine === null ? this.graine0 + 7919 * ++this.nbRandom : Math.imul(graine, 26544357) + 101) >>> 0;
      return { tirer: function () { h = (h + 0x6d2b79f5) >>> 0; var z = Math.imul(h ^ (h >>> 15), h | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) / 4294967296; } };
    },
  };
  function pileePleine() { return new ExceptionCs("StackOverflowException", "Dépassement de la pile.", "Une méthode s'appelle elle-même sans jamais s'arrêter."); }
  function cellule(x) { return typeof x === "string" ? x : x.ref ? "→ #" + x.ref : "{ " + x.c.join(", ") + " }"; }
  /** Valeur montrée par le pas à pas : texte, ou { d: dimensions, c: cases } pour un tableau. */
  function apercu(v, t) {
    if (v === null || v === undefined) return "null";
    if (REG) {
      if (estEnum(t)) return t + "." + texteDe(t)(v);
      if (v instanceof Boite) return apercu(v.v, v.t);
      if (v instanceof Paire) return texteDe(t)(v);
      if (v.id) return { ref: v.id, c: v.c ? v.c.nom : v.t };
      if (typeof v === "string") return "\"" + v + "\"";
      if (t === "Random") return "(générateur)";
      if (v instanceof ExceptionCs) return v.nom;
    }
    if (estTab(t)) { var el = elem(t); return { d: v.d, c: v.a.slice(0, 200).map(function (y) { var x = apercu(y, el); return cellule(x); }) }; }
    if (t === "string") return "\"" + v + "\"";
    if (t === "char") return v === 0 ? "'\\0'" : "'" + String.fromCharCode(v) + "'";
    if (t === "bool") return v ? "true" : "false";
    return texteDe(t)(v);
  }

  // =====================================================================================================
  // Vérification d'une réponse
  // =====================================================================================================
  function executer(code, options) { return new Machine(code, options).executer(); }
  function depuisJson(v, t) {
    if (v === null || v === undefined) return null;
    if (estTab(t)) {
      var el = elem(t), r = rang(t), d = [], a = [];
      if (!Array.isArray(v)) return null;
      (function parcourir(x, n) { d[n] = x.length; x.forEach(function (y) { if (n < r - 1) parcourir(y, n + 1); else a.push(depuisJson(y, el)); }); })(v, 0);
      while (d.length < r) d.push(0); return new Tableau(el, d, a);
    }
    if (t === "char") return typeof v === "string" ? v.charCodeAt(0) : v;
    if (t === "long") return BigInt(v); if (t === "decimal") return decDe(String(v)); if (t === "float") return Math.fround(v);
    return v;
  }
  function memes(a, b, t) {
    if (a === null || b === null || a === undefined) return a === b;
    if (estTab(t)) { var el = elem(t); return a.d.join() === b.d.join() && a.a.every(function (x, i) { return memes(x, b.a[i], el); }); }
    if (t === "decimal") return decCmp(a, b) === 0;
    if (t === "double" || t === "float") return Math.abs(a - b) <= (t === "float" ? 1e-5 : 1e-9) * Math.max(1, Math.abs(b)) || (a !== a && b !== b);
    return a === b;
  }
  /** Le type convient-il à la valeur JSON attendue ? (nombre, texte, booléen, tableau) */
  function typeConvient(t, v) {
    if (v === null) return true;
    if (Array.isArray(v)) return estTab(t) && (!v.length || typeConvient(rang(t) === 2 ? t.replace("[,]", "[]") : elem(t), v[0]));
    if (typeof v === "boolean") return t === "bool";
    if (typeof v === "string") return t === "string" || (t === "char" && v.length === 1);
    return numerique(t) && t !== "char" && (/^(double|float|decimal)$/.test(t) || v === Math.floor(v));
  }
  function egalJson(val, t, att) { return val !== undefined && typeConvient(t, att) && memes(val, depuisJson(att, t), t); }
  function litteral(v, t) {
    if (v === undefined) return "rien";
    var x = apercu(v, t); if (typeof x === "string") return x; if (x.ref) return "un objet " + x.c;
    if (x.d.length !== 2) return "{ " + x.c.join(", ") + " }";
    for (var l = [], i = 0; i < x.d[0]; i++) l.push("{ " + x.c.slice(i * x.d[1], (i + 1) * x.d[1]).join(", ") + " }");
    return "{ " + l.join(", ") + " }";
  }
  function normLigne(s, casse) { var t = String(s).replace(/\s+/g, " ").trim(); return casse ? t.toLowerCase() : t; }
  /** Les lignes attendues sont les dernières affichées ; les lignes de saisie, les questions posées juste avant une saisie et les lignes vides sont ignorées. */
  function sortieCorrespond(m, v) {
    var lignes = m.lignesSortie().map(function (l) { return normLigne(l, v.ignorerCasse); }), att = (v.attendu || []).map(function (l) { return normLigne(l, v.ignorerCasse); }).filter(function (l) { return l; });
    if (v.contient) return att.every(function (a) { return lignes.some(function (l) { return l.indexOf(a) >= 0; }); });
    function ignorable(i) { return m.lignesSaisies[i] || m.invites[i] || lignes[i] === ""; }
    var j = att.length - 1, i = lignes.length - 1;
    for (; i >= 0 && j >= 0; i--) { if (!m.lignesSaisies[i] && lignes[i] === att[j]) j--; else if (!ignorable(i)) return false; }
    if (j >= 0) return false;
    if (v.exact || !att.length) for (; i >= 0; i--) if (!ignorable(i)) return false;
    return true;
  }
  function verifier(tache, reponse, opts) {
    opts = opts || {};
    var code = String(reponse && typeof reponse === "object" ? reponse.code || "" : reponse || "").slice(0, 20000);
    var maxPas = opts.maxPas || 2000000, objets = !!(tache.objets || opts.objets), prem = new Machine(code, { maxPas: maxPas, objets: objets });
    if (prem.vide) return { ok: false, vide: true, resultats: [], message: "Le programme est vide." };
    // Une classe demandée seule se corrige sans programme principal
    if (objets && prem.erreurs.length === 1 && prem.erreur.code === "CS5001") prem = new Machine(code, { maxPas: maxPas, objets: true, test: ";" });
    if (prem.erreurs.length) { var n = prem.erreurs.length; return { ok: false, resultats: [], erreur: prem.erreur.texte(), message: "Le programme ne compile pas (" + n + " erreur" + (n > 1 ? "s" : "") + "). " + prem.erreur.texte() }; }
    var cache = {}, struct = prem.compte;
    function lancer(sc) { var k = JSON.stringify(sc || {}); if (!cache[k]) cache[k] = executer(code, { scenario: sc || {}, maxPas: maxPas, objets: objets }); return cache[k]; }
    var resultats = (tache.verifs || []).map(function (v) {
      var ok = false, detail = "", m;
      if (v.type === "structure") { var nb = struct[v.contient] || 0; ok = nb >= (v.min === undefined ? (v.max === undefined ? 1 : 0) : v.min) && (v.max === undefined || nb <= v.max); }
      else if (v.type === "fonction") { var r = verifierFonction(v, function () { return executer(code, { scenario: v.scenario || {}, maxPas: maxPas, objets: objets }); }, prem, opts); ok = r.ok; detail = r.detail; }
      else if (v.type === "classe") { REG = prem.reg; detail = verifierClasse(v, prem); ok = !detail; }
      else if (v.type === "refus") {
        m = new Machine(code, { test: v.code, objets: true }); ok = m.erreurs.some(function (e) { return (v.erreurs || ["CS0122"]).indexOf(e.code) >= 0; });
        if (!ok) detail = m.erreurs.length ? m.erreurs[0].message : opts.detail ? "ce code devrait être refusé par le compilateur : " + v.code.split("\n").pop().trim() : "";
      }
      else if (v.type === "test") {
        m = new Machine(code, { test: v.code, objets: true, scenario: v.scenario || {}, maxPas: maxPas });
        if (m.erreurs.length) detail = "ta classe ne s'utilise pas comme demandé : " + m.erreurs[0].message + (opts.detail && m.erreurs[0].conseil ? " 💡 " + m.erreurs[0].conseil : "");
        else {
          m.executer();
          if (m.erreur) detail = "pendant le test : " + m.erreur.message;
          else if (m.attenteSaisie) detail = "ta classe attend une réponse au clavier : elle doit utiliser ses paramètres, pas ReadLine";
          else { ok = sortieCorrespond(m, { attendu: v.attendu, exact: true }); if (!ok && opts.detail) detail = "le test affiche : " + (m.lignesSortie().filter(function (l) { return l.trim(); }).slice(0, 8).join(" / ") || "(rien)") + ", on attend : " + (v.attendu || []).join(" / "); }
        }
      }
      else if (v.type === "arene") {
        m = executer(code, { scenario: v.scenario || {}, maxPas: maxPas, objets: true, arene: tache.arene });
        detail = m.erreur ? m.erreur.texte() : m.attenteSaisie ? "le programme attend une réponse au clavier" : bilanArene(m.images, tache.arene).manque; ok = !detail;
      }
      else {
        m = lancer(v.scenario);
        if (m.erreur) detail = m.erreur.texte();
        else if (m.attenteSaisie) detail = "le programme attend encore une réponse au clavier : il pose trop de questions, ou une boucle ne s'arrête pas";
        else if (v.type === "sansErreur") ok = true;
        else if (v.type === "sortie") {
          ok = sortieCorrespond(m, v);
          if (!ok && opts.detail) detail = "le programme affiche : " + (m.lignesSortie().filter(function (l, i) { return !m.lignesSaisies[i] && l.trim(); }).slice(-6).join(" / ") || "(rien)");
        } else if (v.type === "variable") {
          var va = m.principale.vars.filter(function (x) { return x.nom === v.nom; }).pop(), val = va && m.cadre ? (va.estCst ? va.cst : m.cadre.v[va.case]) : undefined;
          if (!va) { var pr = proche(v.nom, m.principale.vars.map(function (x) { return x.nom; })); detail = "il n'y a pas de variable « " + v.nom + " »" + (pr ? " (tu as écrit « " + pr + " »)" : ""); }
          else if (v.typ && va.t !== v.typ) detail = "« " + v.nom + " » est de type " + va.t;
          else if (v.valeur === undefined) ok = val !== undefined;
          else { ok = egalJson(val, va.t, v.valeur); if (!ok && opts.detail) detail = val === undefined ? "« " + v.nom + " » n'a pas de valeur" : "« " + v.nom + " » vaut " + litteral(val, va.t); }
        }
      }
      return { ok: ok, message: v.message || "Une vérification n'est pas réussie.", detail: detail, garde: !!v.garde };
    });
    var rates = resultats.filter(function (r) { return !r.ok; });
    var premiere = Object.keys(cache).map(function (k) { return cache[k].erreur; }).filter(function (e) { return e; })[0];
    return { ok: !rates.length && resultats.length > 0, resultats: resultats, erreur: premiere ? premiere.texte() : "", message: rates.length ? rates[0].message + (rates[0].detail && opts.detail ? " (" + rates[0].detail + ")" : "") : "" };
  }
  /**
   * Bilan d'une mission dans l'arène. Le décor porte un rôle : { x, y, i, r: "mur" (interdit) | "cristal" (à ramasser) | "but" (à occuper à la fin) }.
   * Un déplacement en ligne droite passe par toutes les cases intermédiaires. Rend { pris: [indices des cristaux, dans l'ordre], manque }.
   */
  function bilanArene(images, arene) {
    var decor = arene.decor || [], l = arene.largeur || 10, h = arene.hauteur || 6, pris = [], manque = "", avant = {}, fin = images.length ? images[images.length - 1].o : [];
    function passer(o, x, y) {
      if (!manque && (x < 0 || y < 0 || x >= l || y >= h)) manque = o.n + " sort de l'arène (" + x + " ; " + y + ")";
      decor.forEach(function (d, i) { if (d.x !== x || d.y !== y) return; if (d.r === "mur" && !manque) manque = o.n + " percute " + d.i + " en (" + x + " ; " + y + ")"; if (d.r === "cristal" && pris.indexOf(i) < 0) pris.push(i); });
    }
    images.forEach(function (im) {
      im.o.forEach(function (o) {
        var a = avant[o.id] || o, n = Math.max(Math.abs(o.x - a.x), Math.abs(o.y - a.y)), droit = o.x === a.x || o.y === a.y;
        for (var i = droit && n ? 1 : n; i <= n; i++) passer(o, n && droit ? a.x + (o.x - a.x) / n * i : o.x, n && droit ? a.y + (o.y - a.y) / n * i : o.y);
        avant[o.id] = o;
      });
    });
    var reste = decor.filter(function (d, i) { return d.r === "cristal" && pris.indexOf(i) < 0; });
    if (!manque && reste.length) manque = "il reste " + reste.length + " objet" + (reste.length > 1 ? "s" : "") + " à ramasser " + reste[0].i;
    decor.forEach(function (d) { if (!manque && d.r === "but" && !fin.some(function (o) { return o.x === d.x && o.y === d.y; })) manque = "personne n'est sur " + d.i + " en (" + d.x + " ; " + d.y + ") à la fin"; });
    return { pris: pris, manque: manque };
  }
  var ACCES = { "public": "public", "private": "privé (private)", "protected": "protected" };
  /** Compare une classe de l'élève à la description attendue ; rend "" si tout convient, sinon ce qui manque. */
  function verifierClasse(v, m) {
    var k = m.reg.types[v.nom], d = "", noms = Object.keys(m.reg.types), p;
    if (!k) { p = proche(v.nom, noms); return "il n'y a pas de " + (v.genre === "interface" ? "interface" : v.genre === "enum" ? "enum" : "classe") + " « " + v.nom + " »" + (p ? " (tu as écrit « " + p + " »)" : ""); }
    if (k.genre !== (v.genre || "class")) return "« " + v.nom + " » doit être une " + (v.genre || "class");
    if (v.abstraite !== undefined && k.abs !== v.abstraite) return "la classe " + v.nom + (v.abstraite ? " doit être abstraite" : " ne doit pas être abstraite");
    if (v.parent !== undefined && (k.parent ? k.parent.nom : k.exc || "") !== v.parent) return v.parent ? v.nom + " doit hériter de " + v.parent : v.nom + " ne doit pas avoir de classe mère";
    (v.interfaces || []).forEach(function (i) { if (!d && !derive(k, i)) d = v.nom + " doit respecter l'interface " + i; });
    (v.valeurs || []).forEach(function (n) { if (!d && k.valeurs[n] === undefined) d = "il manque la valeur « " + n + " » dans " + v.nom; });
    (v.membres || []).forEach(function (a) {
      if (d) return;
      var x, ps = a.params && a.params.join(", ");
      if (a.g === "constructeur") {
        x = k.ctors.filter(function (c) { return !c.auto && (!a.params || c.params.map(function (q) { return q.t; }).join(", ") === ps); })[0];
        if (!x) { d = k.ctors[0] && !k.ctors[0].auto ? "il faut un constructeur " + v.nom + "(" + ps + ")" : "il manque le constructeur de " + v.nom + (a.params ? " (" + ps + ")" : ""); return; }
      } else if (a.g === "methode") {
        var l = k.methodes[a.nom] || []; x = l.filter(function (c) { return !a.params || c.params.map(function (q) { return q.t; }).join(", ") === ps; })[0];
        if (!x) { p = proche(a.nom, Object.keys(k.methodes)); d = l.length ? "les paramètres de " + a.nom + " ne conviennent pas : (" + ps + ") attendu" : "il manque la méthode « " + a.nom + " »" + (p ? " (tu as écrit « " + p + " »)" : ""); return; }
      } else {
        x = a.g === "champ" ? k.champs[a.nom] : a.g === "propriete" ? k.props[a.nom] : k.champs[a.nom] || k.props[a.nom];
        if (!x) { p = proche(a.nom, Object.keys(k.champs).concat(Object.keys(k.props))); d = a.g === "propriete" && k.champs[a.nom] ? "« " + a.nom + " » doit être une propriété (avec { get; … })" : a.g === "champ" && k.props[a.nom] ? "« " + a.nom + " » doit être un simple attribut, pas une propriété" : "il manque " + (a.g === "propriete" ? "la propriété" : "l'attribut") + " « " + a.nom + " »" + (p ? " (tu as écrit « " + p + " »)" : ""); return; }
        if (a.ecriture && !d) { var w = x.genre === "champ" ? x.acces : x.set ? x.set.acces : "aucune"; if (w !== a.ecriture) { d = "« " + a.nom + " » : " + (a.ecriture === "aucune" ? "il ne faut pas de set" : a.ecriture === "private" ? "le set doit être privé (private set)" : "il faut un set public"); return; } }
      }
      var nom = a.g === "constructeur" ? "le constructeur" : "« " + a.nom + " »";
      if (a.t && x.t !== a.t) d = nom + " doit être de type " + a.t + " (il est de type " + x.t + ")";
      else if (a.acces && x.acces !== a.acces) d = nom + " doit être " + ACCES[a.acces];
      else if (a.stat !== undefined && !!x.stat !== a.stat) d = nom + (a.stat ? " doit être static" : " ne doit pas être static");
    });
    return d;
  }
  function verifierFonction(v, lancer, prem, opts) {
    var memeNom = prem.methodes.filter(function (x) { return x.nom === v.nom; }), detail = "";
    if (!memeNom.length) { var p = proche(v.nom, prem.methodes.map(function (x) { return x.nom; })); return { ok: false, detail: "la méthode « " + v.nom + " » n'existe pas" + (p ? " (tu as écrit « " + p + " » : chaque lettre compte)" : "") }; }
    var idx = prem.methodes.findIndex(function (x) { return x.nom === v.nom && (!v.params || x.params.map(function (p) { return p.t; }).join() === v.params.join()); });
    if (idx < 0) return { ok: false, detail: "les paramètres de « " + v.nom + " » ne conviennent pas" + (opts.detail ? " : il faut (" + v.params.join(", ") + ")" : "") };
    if (v.retour && prem.methodes[idx].t !== v.retour) return { ok: false, detail: "« " + v.nom + " » est de type " + prem.methodes[idx].t + (opts.detail ? ", il faut " + v.retour : "") };
    function lignes(l) { return l.map(function (x) { return normLigne(x); }).filter(function (x) { return x; }).join("\n"); }
    var m = lancer(); // le programme principal tourne d'abord (champs, variables utilisées par la méthode)
    var x = m.methodes[idx], ps = x.params, cadre = m.cadre || { v: [], p: null };
    var ok = (v.appels || []).every(function (a) {
      var args = a.args || [], bon = true;
      if (args.length !== ps.length) { detail = "« " + v.nom + " » a " + ps.length + " paramètre(s)" + (opts.detail ? ", il en faut " + args.length : ""); return false; }
      if (!args.every(function (y, i) { return typeConvient(ps[i].t, y) || (typeof y === "number" && numerique(ps[i].t)); })) { detail = "les paramètres de « " + v.nom + " » n'ont pas le bon type"; return false; }
      var vals = args.map(function (y, i) { return depuisJson(y, ps[i].t); }), res, appel = v.nom + "(" + vals.map(function (y, i) { return ps[i].mode === "out" ? "out …" : litteral(y, ps[i].t); }).join(", ") + ")";
      m.pas = 0; m.prof = 0; m.erreur = null; m.sortie = ""; m.t = 0; m.lignesSaisies = {}; m.invites = {}; m.attenteSaisie = null; m.entrees = (a.entrees || []).map(String); m.lue = 0;
      m.garder(function () { res = m.appeler(x, vals.map(function (y, i) { return ps[i].mode ? { lire: function () { return vals[i]; }, ecrire: function (z) { vals[i] = z; } } : y; }), x.cl ? null : cadre); });
      if (m.erreur) { detail = "l'appel " + appel + " s'arrête : " + m.erreur.message; return false; }
      if (m.attenteSaisie) { detail = "l'appel " + appel + " attend une réponse au clavier : la méthode doit utiliser ses paramètres, pas ReadLine"; return false; }
      if (a.retour !== undefined) {
        bon = x.t !== "void" && egalJson(res, x.t, a.retour);
        if (!bon) detail = x.t === "void" ? "« " + v.nom + " » est void : elle ne renvoie rien" : appel + " renvoie " + litteral(res, x.t) + (opts.detail && typeConvient(x.t, a.retour) ? " au lieu de " + litteral(depuisJson(a.retour, x.t), x.t) : "");
      }
      if (bon && a.sortie) { bon = lignes(m.lignesSortie()) === lignes(a.sortie); if (!bon) detail = appel + " affiche : " + (m.lignesSortie().slice(0, 6).join(" / ") || "(rien)"); }
      if (bon && a.apres) bon = Object.keys(a.apres).every(function (i) { var o = egalJson(vals[i], ps[i].t, a.apres[i]); if (!o) detail = "après l'appel " + appel + ", « " + ps[i].nom + " » contient " + litteral(vals[i], ps[i].t); return o; });
      return bon;
    });
    return { ok: ok, detail: detail };
  }

  /** Diagramme de classes d'un programme compilé avec l'option « objets ». */
  function diagramme(m) {
    REG = m.reg;
    return (m.types || []).map(function (k) {
      if (k.genre === "enum") return { nom: k.nom, genre: "enum", valeurs: Object.keys(k.valeurs), attributs: [], methodes: [], liens: [] };
      var ms = []; k.ctors.forEach(function (x) { if (!x.auto) ms.push(x); }); Object.keys(k.methodes).forEach(function (n) { ms = ms.concat(k.methodes[n]); });
      var liens = []; k.attributs.forEach(function (a) { var t = a.t.replace(/\[.*$/, ""), g = generique(a.t), n = g ? g.a[g.a.length - 1] : t; if (REG.types[n] && REG.types[n].genre !== "enum" && n !== k.nom) liens.push({ vers: n, nom: a.nom, plusieurs: !!g || estTab(a.t) }); });
      return { nom: k.nom, genre: k.genre, abs: k.abs, stat: k.stat, parent: k.parent ? k.parent.nom : k.exc, ifaces: k.ifaces.map(function (i) { return i.nom; }), liens: liens,
        attributs: Object.keys(k.champs).map(function (n) { return k.champs[n]; }).concat(Object.keys(k.props).map(function (n) { return k.props[n]; })).map(function (a) { return { nom: a.nom, t: a.t, acces: a.acces, stat: a.stat, prop: a.genre === "prop", lecture: a.genre === "prop" && (!a.set || a.set.acces === "private") }; }),
        methodes: ms.map(function (x) { return { nom: x.nom, ctor: !!x.ctor, t: x.t, params: x.params.map(function (p) { return p.nom + " : " + p.t; }), acces: x.acces, stat: x.stat, abs: !!x.abs, virt: !!(x.mods && (x.mods["virtual"] || x.mods["override"])) }; }) };
    });
  }

  var AstroCsharp = {
    Machine: Machine, bilanArene: bilanArene, diagramme: diagramme, executer: executer, verifier: verifier,
    structure: function (code, options) { return new Machine(code, options).compte; },
    COULEURS: COULEURS,
  };
  root.AstroCsharp = AstroCsharp;
  if (typeof module !== "undefined" && module.exports) module.exports = AstroCsharp;
})(typeof globalThis !== "undefined" ? globalThis : this);
