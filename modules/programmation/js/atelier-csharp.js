// atelier-csharp.js — Activité « programme » en C# (planètes C# des 5e et POO des 6e) : l'éditeur, la console, la liste d'erreurs et le pas à pas.
// Même mode d'emploi que Atelier (atelier.js) : noeud, valeur(), restaurer(), verrouiller(), monter(), detruire(), lancer(), arreter().
//   - la liste d'erreurs se met à jour pendant la frappe, avec les vrais codes du compilateur (CS1002…) et un conseil ;
//   - ▶ Exécuter lance le programme dans la console (couleurs, pauses, sons, réponses au clavier) ;
//   - 👣 Pas à pas montre la ligne en cours et les variables ; les tableaux sont dessinés case par case.
//   - option « objets » (planète POO) : le pas à pas dessine les objets en mémoire, 📐 Diagramme montre le plan des classes pendant
//     la frappe, et « arene » fait vivre les objets sur une grille (dessins : objets.js).
// La correction rejoue le programme dans le même moteur (AstroCsharp.verifier), côté serveur pour les formatifs.
import { el, chargerScript } from "../../../noyau/js/outils.js";
import { bip } from "./simulateur.js";
import { dessinerMemoire, dessinerDiagramme, pastille, Arene } from "./objets.js";

const chargerMoteur = () => chargerScript("modules/programmation/js/moteur/astro-csharp.js");
let cm = null;
const chargerCodeMirror = () => (cm = cm || chargerScript("vendor/codemirror/codemirror.js").then(() => window.CodeMirrorBundle));

// Couleurs de la console (noms de ConsoleColor)
const TEINTES = { Black: "#0c0c0c", DarkBlue: "#3b5bdb", DarkGreen: "#13a10e", DarkCyan: "#3a96dd", DarkRed: "#d13438", DarkMagenta: "#b14ac4", DarkYellow: "#c19c00", Gray: "#cccccc", DarkGray: "#8a8a8a", Blue: "#6f9dff", Green: "#16c60c", Cyan: "#61d6d6", Red: "#ff6b74", Magenta: "#e07be0", Yellow: "#f9f1a5", White: "#ffffff" };

// Autocomplétion : [étiquette, texte inséré, genre]
const MOTS = [
  ["cw", "Console.WriteLine();", "function"], ...["Console.WriteLine()", "Console.Write()", "Console.ReadLine()", "Console.ReadKey()", "Console.Clear()", "Console.ResetColor()", "int.Parse()", "int.TryParse()", "double.Parse()", "double.TryParse()", "Convert.ToInt32()", "Convert.ToDouble()",
    "Math.Sqrt()", "Math.Pow()", "Math.Round()", "Math.Abs()", "Math.Min()", "Math.Max()", "Array.Sort()", "Array.Reverse()", "string.Join()", "Thread.Sleep()"].map((x) => [x, x, "function"]),
  ...["Console.ForegroundColor = ConsoleColor.Green;", "new Random()"].map((x) => [x, x, "function"]),
  ...["Length", "GetLength()", "ToUpper()", "ToLower()", "ToString()", "Substring()", "Contains()", "Replace()", "Split()", "Trim()", "Next()"].map((x) => [x, x, "property"]),
  ..."int double decimal string char bool var const static void return true false null new if else switch case default break continue while do for foreach in try catch ref out".split(" ").map((x) => [x, x, "keyword"]),
];

// Mots et modèles de code de la planète POO ; « ctor » et « prop » s'écrivent en entier, comme dans un vrai éditeur
const MOTS_OBJETS = [
  ["prop", "public int Nom { get; set; }", "function"], ["propfull", "private int vie;\npublic int Vie\n{\n    get { return vie; }\n    set { vie = value; }\n}", "function"],
  ...["Add()", "Remove()", "RemoveAt()", "Insert()", "Clear()", "Count", "IndexOf()", "ContainsKey()", "TryGetValue()", "Keys", "Values", "Key", "Value"].map((x) => [x, x, "property"]),
  ...["new List<int>()", "new Dictionary<string, int>()"].map((x) => [x, x, "function"]),
  ..."class public private protected get set this base virtual override abstract interface enum readonly is as List Dictionary throw".split(" ").map((x) => [x, x, "keyword"]),
];
const DETAILS = { cw: "Console.WriteLine", prop: "propriété", propfull: "propriété complète", ctor: "constructeur" };

/** La console : texte coloré, saisie d'une ligne ou d'une touche. */
class ConsoleCs {
  constructor(hote) {
    this.sortie = el("pre", { className: "console-sortie", "aria-live": "polite" });
    this.champ = el("input", { type: "text", className: "console-champ", "aria-label": "Réponse au programme", autocomplete: "off", spellcheck: false });
    this.entree = el("button", { type: "submit", className: "bouton principal petit" }, "Entrée");
    this.ligneSaisie = el("form", { className: "console-saisie", hidden: true }, el("span", { "aria-hidden": "true" }, "›"), this.champ, this.entree);
    this.ligneSaisie.addEventListener("submit", (e) => { e.preventDefault(); this.repondre(this.touche ? "\r" : this.champ.value); });
    this.champ.addEventListener("keydown", (e) => { if (this.touche && this.surSaisie && (e.key.length === 1 || e.key === "Escape")) { e.preventDefault(); this.repondre(e.key.length === 1 ? e.key : "\x1b"); } });
    hote.append(el("div", { className: "console-python console-cs" }, el("div", { className: "console-titre" }, el("span", {}, "▸ Console"), el("small", {}, "sortie du programme")), this.sortie, this.ligneSaisie));
  }
  repondre(v) { if (!this.surSaisie) return; const f = this.surSaisie; this.champ.value = ""; this.ligneSaisie.hidden = true; this.surSaisie = null; f(v); }
  vider() { this.sortie.textContent = ""; this.ligneSaisie.hidden = true; this.surSaisie = null; this.champ.value = ""; }
  evenement(ev) {
    if (ev.efface) { this.sortie.textContent = ""; return; }
    if (ev.son) { bip(ev.son, ev.duree); return; }
    const s = el("span", { className: ev.saisie ? "console-saisie-txt" : "" }, ev.txt);
    if (ev.coul) s.style.color = TEINTES[ev.coul];
    if (ev.fond && ev.fond !== "Black") s.style.backgroundColor = TEINTES[ev.fond];
    this.sortie.append(s);
    this.sortie.scrollTop = this.sortie.scrollHeight;
  }
  demander(type, f, focus = true) {
    this.touche = type === "touche"; this.surSaisie = f; this.ligneSaisie.hidden = false;
    this.champ.placeholder = this.touche ? "Appuie sur une touche…" : "Tape ta réponse…"; this.entree.textContent = this.touche ? "Continuer" : "Entrée";
    if (focus) this.champ.focus({ preventScroll: true });
    this.sortie.scrollTop = this.sortie.scrollHeight;
  }
  note(texte) { this.sortie.append(el("span", { className: "console-fin" }, texte)); this.sortie.scrollTop = this.sortie.scrollHeight; }
}

/** Une variable du pas à pas ; les tableaux sont dessinés en cases numérotées, comme au tableau. */
function dessinerVariable(v, avant) {
  const change = !avant || JSON.stringify(avant.v) !== JSON.stringify(v.v), t = v.v;
  const tete = [el("b", {}, v.nom), el("small", {}, v.t)];
  if (t.ref) return el("div", { className: "cs-var" + (change ? " change" : "") }, ...tete, pastille(t));
  if (typeof t === "string") return el("div", { className: "cs-var" + (change ? " change" : "") }, ...tete, el("code", {}, t));
  const ch = (k) => (avant && avant.v.c && avant.v.c[k] !== t.c[k] ? "change" : "");
  let grille;
  if (t.d.length === 2) {
    const [l, c] = t.d;
    grille = el("table", { className: "cs-cases" },
      el("tr", {}, el("th", {}, ""), ...Array.from({ length: c }, (_, j) => el("th", {}, String(j)))),
      ...Array.from({ length: Math.min(l, Math.ceil(t.c.length / Math.max(1, c))) }, (_, i) => el("tr", {}, el("th", {}, String(i)), ...Array.from({ length: c }, (_, j) => el("td", { className: ch(i * c + j) }, t.c[i * c + j] ?? "")))));
  } else grille = el("table", { className: "cs-cases" }, el("tr", {}, ...t.c.map((_, i) => el("th", {}, String(i)))), el("tr", {}, ...t.c.map((x, i) => el("td", { className: ch(i) }, x))));
  return el("div", { className: "cs-var cs-var-tab" + (change ? " change" : "") }, ...tete, el("div", { className: "cs-defile", tabIndex: 0 }, grille));
}

export class AtelierCsharp {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.lectureSeule = lectureSeule; this.langage = "csharp"; this.objets = !!t.objets;
    this.texte = String(t.depart || ""); this.vue = null; this.machine = null; this.pas = null;
    const bouton = (texte, classe, f, titre) => el("button", { type: "button", className: "bouton " + classe + " petit", onclick: f, title: titre || "" }, texte);
    this.boutonLancer = bouton("▶ Exécuter", "principal ap-lancer", () => this.lancer());
    this.boutonArreter = bouton("■ Arrêter", "secondaire ap-arreter", () => this.arreter()); this.boutonArreter.disabled = true;
    this.boutonPas = bouton("👣 Pas à pas", "secondaire cs-pas", () => this.demarrerPas(), "Exécuter ligne par ligne en regardant les variables");
    this.boutonDepart = bouton("↺ Programme de départ", "secondaire", () => this.reprendreDepart());
    this.zoneEditeur = el("div", { className: "ap-editeur ap-editeur-csharp" });
    this.resume = el("span", { className: "cs-resume" }, "");
    this.liste = el("ul", { className: "cs-erreurs-liste" });
    this.panneauErreurs = el("div", { className: "cs-erreurs", "aria-live": "polite" }, el("div", { className: "cs-erreurs-titre" }, el("span", {}, "Liste d'erreurs"), this.resume), this.liste);
    this.position = el("span", { className: "cs-pas-pos" });
    this.nav = { debut: bouton("⏮", "secondaire", () => this.allerPas(0), "Retour au début"), avant: bouton("◀ Reculer", "secondaire", () => this.allerPas(this.pas.i - 1)), apres: bouton("Avancer ▶", "principal", () => this.avancerPas()), fin: bouton("⏭", "secondaire", () => this.allerPas(Infinity), "Aller à la fin ou à la prochaine saisie") };
    this.variables = el("div", { className: "cs-variables" });
    this.memoire = this.objets ? el("div", { className: "cs-memoire", tabIndex: 0 }) : null;
    this.panneauPas = el("div", { className: "cs-panneau-pas", hidden: true }, el("div", { className: "cs-pas-barre" }, ...Object.values(this.nav)), this.position, this.objets ? el("div", { className: "cs-sous-titre" }, "Variables") : null, this.variables, this.objets ? el("div", { className: "cs-sous-titre" }, "Objets en mémoire") : null, this.memoire);
    this.boutonPlan = this.objets ? bouton("📐 Diagramme", "secondaire cs-plan", () => this.basculerPlan(), "Montrer le plan des classes") : null;
    this.plan = el("div", { className: "cs-diagramme", hidden: true, tabIndex: 0 });
    this.arene = this.objets && t.arene ? new Arene(t.arene) : null;
    this.message = el("div", { className: "ap-message", "aria-live": "polite" });
    const sim = el("div", { className: "ap-sim" });
    this.console = new ConsoleCs(sim);
    this.noeud = el("div", { className: "atelier-prog langage-csharp" },
      el("div", { className: "ap-barre" }, this.boutonLancer, this.boutonPas, this.boutonArreter, this.boutonPlan, lectureSeule ? null : this.boutonDepart, el("span", { className: "ap-langage" }, "C#")),
      el("div", { className: "ap-corps" },
        el("div", { className: "cs-gauche" }, el("div", { className: "cs-onglet" }, el("span", {}, "Program.cs")), this.zoneEditeur, this.panneauErreurs),
        el("div", { className: "ap-droite" }, this.arene && this.arene.noeud, this.panneauPas, sim, this.plan, this.message)));
    this.noeud.classList.toggle("avec-arene", !!this.arene);
  }
  basculerPlan(oui = this.plan.hidden) {
    this.plan.hidden = !oui; this.boutonPlan.classList.toggle("actif", oui); this.boutonPlan.setAttribute("aria-pressed", String(oui));
    if (oui) this.dessinerPlan();
  }
  /** Tant que le code ne compile pas, le dernier plan correct reste affiché. */
  dessinerPlan(m = this.derniere) {
    if (this.plan.hidden || !m || !window.AstroCsharp) return;
    const types = m.vide ? [] : window.AstroCsharp.diagramme(m);
    if (types.length || m.vide || !m.erreurs.length || !this.plan.children.length) this.plan.replaceChildren(...dessinerDiagramme(types.filter((t) => t.nom !== "Program")));
  }
  montrerRecord() { /* pas de mission chronométrée en C# */ }

  async monter() {
    await chargerMoteur();
    const CM = this.CM = await chargerCodeMirror();
    const { EditorView, EditorState, Decoration, StateEffect, StateField, keymap, lineNumbers, highlightActiveLine, drawSelection, history, historyKeymap, defaultKeymap, indentWithTab,
      indentOnInput, bracketMatching, closeBrackets, closeBracketsKeymap, autocompletion, completionKeymap, syntaxHighlighting, HighlightStyle, tags, indentUnit, StreamLanguage, csharp, lintGutter, Compartment } = CM;
    const couleurs = HighlightStyle.define([
      { tag: tags.keyword, color: "#569cd6" }, { tag: [tags.string, tags.special(tags.string)], color: "#d69d85" }, { tag: tags.comment, color: "#6fae5c", fontStyle: "italic" },
      { tag: tags.number, color: "#b5cea8" }, { tag: [tags.bool, tags.null, tags.atom], color: "#569cd6" }, { tag: [tags.typeName, tags.standard(tags.variableName)], color: "#4ec9b0" },
      { tag: tags.definition(tags.variableName), color: "#dcdcaa" }, { tag: tags.variableName, color: "#c8e1f5" }, { tag: tags.operator, color: "#d4d4d4" }, { tag: tags.meta, color: "#9b9b9b" },
    ]);
    const completer = (ctx) => {
      // « ctor » écrit le constructeur de la classe où se trouve le curseur
      const classe = this.objets && [...ctx.state.doc.sliceString(0, ctx.pos).matchAll(/\bclass\s+(\w+)/g)].pop();
      const mots = this.objets ? [...MOTS, ...MOTS_OBJETS, ...(classe ? [["ctor", `public ${classe[1]}()\n{\n    \n}`, "function"]] : [])] : MOTS;
      const m = ctx.matchBefore(/[\w.]+/);
      if (!m || (m.from === m.to && !ctx.explicit)) return null;
      const debut = m.text.toLowerCase(), point = m.text.lastIndexOf(".");
      if (/^\d/.test(m.text)) return null;
      const noms = [...new Set(ctx.state.doc.toString().match(/[A-Za-z_\u00c0-\u024f]\w{2,}/g) || [])].filter((x) => x !== m.text && !mots.some((w) => w[0] === x));
      const options = mots.concat(point < 0 ? noms.map((x) => [x, x, "variable"]) : [])
        .filter((w) => (w[2] === "property" ? point >= 0 && w[0].toLowerCase().startsWith(debut.slice(point + 1)) : w[0].toLowerCase().startsWith(debut) || (point < 0 && w[0].split(".").pop().toLowerCase().startsWith(debut))))
        .map((w) => ({ label: w[0], detail: DETAILS[w[0]] || "", type: w[2], apply: (vue, _c, de, a) => {
          const d = w[2] === "property" ? de + point + 1 : de, par = w[1].endsWith("()") ? d + w[1].length - 1 : w[0] === "cw" ? d + w[1].length - 2 : d + w[1].length; // curseur entre les parenthèses
          vue.dispatch({ changes: { from: d, to: a, insert: w[1] }, selection: { anchor: par } });
        } }));
      return options.length ? { from: m.from, options, filter: false } : null;
    };
    this.effetLigne = StateEffect.define();
    const effet = this.effetLigne;
    const champLigne = StateField.define({
      create: () => Decoration.none,
      update(d, tr) { d = d.map(tr.changes); for (const e of tr.effects) if (e.is(effet)) d = e.value ? Decoration.set([Decoration.line({ class: "cs-ligne-pas" }).range(tr.state.doc.line(e.value).from)]) : Decoration.none; return d; },
      provide: (f) => EditorView.decorations.from(f),
    });
    this.lecture = new Compartment();
    this.vue = new EditorView({
      parent: this.zoneEditeur,
      state: EditorState.create({
        doc: this.texte,
        extensions: [lineNumbers(), highlightActiveLine(), drawSelection(), history(), indentOnInput(), bracketMatching(), closeBrackets(), indentUnit.of("    "), EditorState.tabSize.of(4),
          StreamLanguage.define(csharp), syntaxHighlighting(couleurs), autocompletion({ override: [completer] }), lintGutter(), champLigne,
          keymap.of([...closeBracketsKeymap, { key: "F5", preventDefault: true, run: () => { this.lancer(); return true; } }, ...completionKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
          this.lecture.of(EditorState.readOnly.of(this.lectureSeule || !!this.verrou)),
          EditorView.updateListener.of((u) => {
            if (!u.docChanged) return;
            this.texte = u.state.doc.toString(); this.message.replaceChildren();
            if (this.pas || this.machine) this.arreter();
            clearTimeout(this.minuteur); this.minuteur = setTimeout(() => { this.analyser(); this.onChange(); }, 600);
          }),
          EditorView.theme({ "&": { height: "100%", backgroundColor: "#0b1020", color: "#d4d4d4" }, ".cm-gutters": { backgroundColor: "#0e1628", color: "#64748b", border: "none" }, ".cm-activeLine": { backgroundColor: "#ffffff0d" }, ".cm-activeLineGutter": { backgroundColor: "#ffffff12" }, "&.cm-focused .cm-cursor": { borderLeftColor: "#7dd3fc" }, ".cm-scroller": { fontFamily: "var(--police-code, monospace)", fontSize: "14px" }, ".cm-tooltip": { backgroundColor: "#13223e", color: "#e2e8f0", maxWidth: "min(92vw, 460px)" } }, { dark: true }),
        ],
      }),
    });
    this.analyser();
  }

  code() { return this.vue ? this.vue.state.doc.toString() : this.texte; }
  valeur() { return { code: this.code() }; }
  restaurer(v) {
    if (!v || typeof v.code !== "string") return;
    this.texte = v.code;
    if (this.vue) { this.vue.dispatch({ changes: { from: 0, to: this.vue.state.doc.length, insert: v.code } }); this.analyser(); }
  }
  reprendreDepart() { this.restaurer({ code: String(this.t.depart || "") }); this.onChange(); }
  verrouiller(oui) {
    this.verrou = oui; this.boutonDepart.disabled = oui;
    if (this.vue) this.vue.dispatch({ effects: this.lecture.reconfigure(this.CM.EditorState.readOnly.of(oui || this.lectureSeule)) });
  }

  // ---------------------------------------------------------------- erreurs
  /** Compile sans exécuter et remplit la liste d'erreurs. */
  analyser() {
    if (!this.vue || !window.AstroCsharp) return null;
    const m = new window.AstroCsharp.Machine(this.code(), { objets: this.objets });
    this.derniere = m; this.dessinerPlan(m);
    const seule = this.objets && m.erreurs.length === 1 && m.erreurs[0].code === "CS5001"; // des classes, sans programme principal
    this.montrerErreurs(m.vide || seule ? [] : m.erreurs, m.vide ? [] : m.avertissements, seule ? "Classe correcte ! Pour la voir marcher, écris au-dessus d'elle un petit programme qui crée un objet." : undefined);
    return m;
  }
  montrerErreurs(erreurs, averts, info = "Aucun problème détecté : le programme peut être exécuté.") {
    const s = (n, mot) => n + " " + mot + (n > 1 ? "s" : "");
    this.resume.textContent = "⛔ " + s(erreurs.length, "erreur") + "  ⚠️ " + s(averts.length, "avertissement");
    this.panneauErreurs.classList.toggle("propre", !erreurs.length && !averts.length);
    const tout = [...erreurs.map((e) => [e, "error"]), ...averts.map((e) => [e, "warning"])];
    this.liste.replaceChildren(...(tout.length ? tout.slice(0, 12).map(([e, gravite]) => el("li", { className: "cs-erreur " + gravite },
      el("button", { type: "button", className: "cs-erreur-ligne", onclick: () => this.allerLigne(e.ligne), title: "Aller à la ligne " + e.ligne },
        el("span", { className: "cs-erreur-code" }, (gravite === "error" ? "⛔ " : "⚠️ ") + (e.code === "ATELIER" ? "Info" : e.code || "Arrêt")), el("span", { className: "cs-erreur-txt" }, e.message), el("span", { className: "cs-erreur-num" }, "ligne " + e.ligne)),
      e.conseil ? el("p", { className: "cs-conseil" }, "💡 " + e.conseil) : null)) : [el("li", { className: "cs-rien" }, info)]));
    if (!this.vue) return;
    const doc = this.vue.state.doc;
    const diags = tout.filter(([e]) => e.ligne >= 1 && e.ligne <= doc.lines).map(([e, severity]) => {
      const l = doc.line(e.ligne), from = Math.min(l.to, l.from + Math.max(0, (e.col || 1) - 1));
      return { from, to: Math.max(from, Math.min(l.to, l.from + Math.max((e.colFin || l.length + 1) - 1, e.col || 1))), severity, message: (e.code && e.code !== "ATELIER" ? e.code + " : " : "") + e.message + (e.conseil ? "\n💡 " + e.conseil : "") };
    }).sort((a, b) => a.from - b.from);
    this.vue.dispatch(this.CM.setDiagnostics(this.vue.state, diags));
  }
  allerLigne(n) {
    if (!this.vue || n < 1 || n > this.vue.state.doc.lines) return;
    this.vue.dispatch({ selection: { anchor: this.vue.state.doc.line(n).from }, effects: this.CM.EditorView.scrollIntoView(this.vue.state.doc.line(n).from, { y: "center" }) }); this.vue.focus();
  }
  surligner(n) {
    if (!this.vue) return;
    const effets = [this.effetLigne.of(n || null)];
    if (n) effets.push(this.CM.EditorView.scrollIntoView(this.vue.state.doc.line(n).from, { y: "nearest", yMargin: 40 }));
    this.vue.dispatch({ effects: effets });
  }

  // ---------------------------------------------------------------- exécution
  /** Compile avant de lancer ; rend la machine, ou null s'il y a des erreurs. */
  preparer(options) {
    this.arreter(); this.console.vider(); if (this.arene) this.arene.vider(); this.message.replaceChildren();
    const verif = this.analyser();
    if (!verif) return null;
    if (verif.vide) { this.message.append(el("p", { className: "ap-avert" }, "Le programme est vide.")); return null; }
    if (this.objets && verif.erreurs.length === 1 && verif.erreurs[0].code === "CS5001") { this.message.append(el("p", { className: "ap-avert" }, "Ta classe est correcte, mais aucun programme ne l'utilise. Écris au-dessus d'elle quelques lignes qui créent un objet avec new, puis relance.")); return null; }
    if (verif.erreurs.length) { this.message.append(el("p", { className: "ap-erreur" }, "La compilation a échoué : corrige d'abord la première erreur de la liste, puis relance.")); return null; }
    return new window.AstroCsharp.Machine(this.code(), { interactif: true, objets: this.objets, arene: this.t.arene, graine: 1 + Math.floor(Math.random() * 1e6), scenario: {}, ...options });
  }
  lancer() {
    const m = this.preparer({});
    if (!m) return;
    this.machine = m; this.joues = 0;
    this.noeud.classList.add("en-cours"); this.boutonArreter.disabled = false; this.boutonLancer.textContent = "↻ Relancer";
    m.executer();
    if (this.arene) { this.imageJouee = 0; this.jouerArene(); } else this.jouer(performance.now());
  }
  /** Arène : une image à la fois ; la console suit. */
  jouerArene() {
    const m = this.machine; if (!m) return;
    const im = m.images[this.imageJouee], limite = im ? im.ev : m.evenements.length;
    while (this.joues < limite) this.console.evenement(m.evenements[this.joues++]);
    if (im) { this.arene.montrer(im); this.imageJouee++; this.horloge = setTimeout(() => this.jouerArene(), this.arene.conf.rythme); return; }
    if (m.attenteSaisie) { this.console.demander(m.attenteSaisie.type, (v) => { m.donnerSaisie(v); this.jouerArene(); }, !this.lectureSeule); return; }
    this.arene.finir(); this.finir(m);
  }
  /** Affiche les événements au rythme du programme (Thread.Sleep), puis attend une réponse ou termine. */
  jouer(depart) {
    const m = this.machine;
    if (!m) return;
    const evs = m.evenements;
    while (this.joues < evs.length && evs[this.joues].t <= performance.now() - depart) this.console.evenement(evs[this.joues++]);
    const prochain = this.joues < evs.length ? evs[this.joues].t : m.t, reste = prochain - (performance.now() - depart);
    if (this.joues < evs.length || reste > 0) { this.horloge = setTimeout(() => this.jouer(depart), Math.max(0, Math.min(reste, 1000))); return; }
    if (m.attenteSaisie) { this.console.demander(m.attenteSaisie.type, (v) => { const t0 = m.t; m.donnerSaisie(v); this.jouer(performance.now() - t0); }, !this.lectureSeule); return; }
    this.finir(m);
  }
  finir(m) {
    this.machine = null; this.noeud.classList.remove("en-cours"); this.boutonArreter.disabled = true;
    if (m.erreur) this.montrerArret(m); else this.console.note("\n— Fin du programme —\n");
  }
  montrerArret(m) {
    this.console.note("\n— Programme arrêté —\n");
    this.message.replaceChildren(el("p", { className: "ap-erreur" }, "⚠️ " + m.erreur.texte()));
    this.montrerErreurs([m.erreur], m.avertissements);
  }
  arreter() {
    clearTimeout(this.horloge);
    if (this.machine && !this.pas) this.console.note("\n— Programme arrêté —\n");
    this.machine = null; this.console.ligneSaisie.hidden = true; this.console.surSaisie = null;
    if (this.pas) { this.pas = null; this.panneauPas.hidden = true; this.noeud.classList.remove("en-pas"); this.surligner(null); }
    this.noeud.classList.remove("en-cours"); this.boutonArreter.disabled = true;
  }

  // ---------------------------------------------------------------- pas à pas
  demarrerPas() {
    const m = this.preparer({ trace: true, maxPas: 400000 });
    if (!m) return;
    this.machine = m; this.pas = { i: 0 };
    this.panneauPas.hidden = false; this.noeud.classList.add("en-pas"); this.boutonArreter.disabled = false;
    m.executer(); this.allerPas(0);
  }
  avancerPas() { if (this.pas) this.allerPas(this.pas.i + 1); }
  allerPas(i) {
    const m = this.machine, p = this.pas;
    if (!m || !p) return;
    const der = m.etapes.length - 1;
    p.i = Math.max(0, Math.min(i, der));
    const e = m.etapes[p.i], avant = m.etapes[p.i - 1], bout = p.i === der, attend = bout && !!m.attenteSaisie, erreur = bout && m.erreur;
    // La console montre ce qui est affiché AVANT la ligne en cours ; tout, une fois au bout
    this.console.vider();
    (bout ? m.evenements : m.evenements.slice(0, e ? e.ev : 0)).forEach((ev) => { if (!ev.son) this.console.evenement(ev); });
    this.surligner(e && e.l);
    const precedent = avant && avant.ou === e.ou && avant.prof === e.prof ? avant.vars : [];
    this.variables.replaceChildren(...(e && e.vars.length ? e.vars.map((v) => dessinerVariable(v, precedent.find((x) => x.nom === v.nom))) : [el("p", { className: "cs-rien" }, "Pas encore de variable.")]));
    if (this.arene) this.arene.rejouer(m.images.filter((im) => im.et <= p.i || bout), bout && !attend);
    if (this.memoire && e) this.memoire.replaceChildren(...dessinerMemoire(e, avant));
    this.position.textContent = !e ? "" : (e.fin ? "Fin du programme" : `Étape ${p.i + 1} : ligne ${e.l}` + (e.ou === "programme principal" ? "" : `, dans ${e.ou}`)) + (m.traceCoupee && bout ? " (suite trop longue : exécute le programme)" : "");
    this.nav.debut.disabled = this.nav.avant.disabled = p.i === 0;
    this.nav.apres.disabled = this.nav.fin.disabled = bout;
    this.message.replaceChildren();
    if (attend) this.console.demander(m.attenteSaisie.type, (v) => { const k = p.i; m.donnerSaisie(v); this.allerPas(k + 1); }, !this.lectureSeule);
    if (erreur) this.message.replaceChildren(el("p", { className: "ap-erreur" }, "⚠️ " + m.erreur.texte()));
  }
  detruire() { clearTimeout(this.minuteur); this.arreter(); if (this.vue) this.vue.destroy(); }
}
