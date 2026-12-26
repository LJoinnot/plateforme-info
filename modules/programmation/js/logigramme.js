// logigramme.js — Logigramme à construire (galaxie des 4e ; unité 5 du référentiel : écrire un algorithme en entier).
// Entre « Début » et « Fin », l'élève ajoute des symboles sur les flèches (bouton +) : traitement (rectangle), entrée ou
// sortie (parallélogramme), test « si… sinon » (losange à deux branches Oui / Non), boucle « tant que » (losange avec retour) et,
// si l'activité le propose (t.symboles), boucle sans fin « toujours » pour les programmes d'une carte ou d'un robot.
// Le texte de chaque symbole se choisit dans la banque de l'activité : t.banque = [{ id, texte, py, genre: action | es | test }].
// Le logigramme est traduit en Python (TheorieEngine.logigramme.compiler) : la traduction s'affiche à côté, s'exécute dans
// l'atelier (console Python ou carte simulée) et sert à la correction (type « logigramme », corrigé comme un programme).
// Réponse : { arbre: [{ k: action | es | si | tantque | toujours, v: id du texte, oui: [...], non: [...], corps: [...] }] }.
// Tout se fait au clic ou au clavier, sans glisser.
import { el, chargerCss } from "../../../noyau/js/outils.js";
import { creerAtelier } from "./atelier.js";

const SYMBOLES = {
  action: ["Action", "un calcul, une variable qui change, un ordre donné", "rectangle"],
  es: ["Entrée ou sortie", "lire une donnée, afficher un résultat", "parallélogramme"],
  si: ["Test : si… sinon", "deux chemins, Oui ou Non", "losange"],
  tantque: ["Boucle : tant que…", "on recommence tant que la réponse est Oui", "losange avec une flèche qui remonte"],
  toujours: ["Boucle : toujours", "on recommence sans fin (carte, robot)", "flèche qui remonte"],
};
const PAR_DEFAUT = ["action", "es", "si", "tantque"];
const copie = (x) => JSON.parse(JSON.stringify(x));
const memeChemin = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export class Logigramme {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.verrou = lectureSeule; this.lectureSeule = lectureSeule;
    this.banque = Object.fromEntries((t.banque || []).map((b) => [b.id, b]));
    this.symboles = (Array.isArray(t.symboles) ? t.symboles : PAR_DEFAUT).filter((k) => SYMBOLES[k]);
    this.arbre = copie((t.depart && t.depart.arbre) || []);
    this.selection = null; // { type: "noeud", chemin: [...], index } ou { type: "fleche", chemin: [...], position }
    this.zone = el("div", { className: "logi-zone defilement-horizontal", tabIndex: 0, role: "group", "aria-label": "Logigramme" });
    this.panneau = el("div", { className: "logi-panneau", "aria-live": "polite" });
    this.atelier = creerAtelier({ langage: ["makecode", "robot"].includes(t.langage) ? t.langage : "python", depart: "", monde: t.monde || {}, mondes: t.mondes, capteurs: t.capteurs }, { lectureSeule: true });
    this.noeud = el("div", { className: "logi" + (lectureSeule ? " logi-lecture" : "") },
      this.zone, this.panneau,
      el("div", { className: "logi-traduction" }, el("p", { className: "logi-titre-python" }, "🐍 Ton logigramme traduit en Python : exécute-le pour le tester."), this.atelier.noeud));
    this.dessiner();
  }
  async monter() { await chargerCss("modules/programmation/css/programmation.css"); await this.atelier.monter(); this.majCode(); }

  // ------------------------------------------------------------------ état
  valeur() { return { arbre: copie(this.arbre) }; }
  restaurer(v) { if (v && Array.isArray(v.arbre)) { this.arbre = window.TheorieEngine.logigramme.nettoyer(v).arbre; this.selection = null; this.dessiner(); this.majCode(); } }
  verrouiller(oui) { this.verrou = oui || this.lectureSeule; if (this.verrou) this.selection = null; this.dessiner(); }
  reinitialiser() { this.arbre = copie((this.t.depart && this.t.depart.arbre) || []); this.selection = null; this.dessiner(); this.majCode(); }
  /** Liste de symboles désignée par un chemin [index, "oui" | "non" | "corps", index, …]. */
  liste(chemin) { let l = this.arbre; for (let i = 0; i < chemin.length; i += 2) l = l[chemin[i]][chemin[i + 1]]; return l; }
  code() { return window.TheorieEngine.logigramme.compiler(this.t, this.arbre); }
  majCode() { const c = this.code(); this.atelier.arreter(); this.atelier.restaurer({ code: c.code || "# (logigramme vide)" }); this.atelier.effacerErreur(); }
  change() { this.dessiner(); this.majCode(); this.onChange(); }

  // ------------------------------------------------------------------ actions
  inserer(chemin, position, k) {
    const n = { k, v: "" };
    if (k === "si") { n.oui = []; n.non = []; }
    if (k === "tantque" || k === "toujours") n.corps = [];
    if (this.compter() >= 40) return;
    this.liste(chemin).splice(position, 0, n);
    this.selection = { type: "noeud", chemin, index: position };
    this.change();
  }
  compter(l = this.arbre) { return l.reduce((s, n) => s + 1 + this.compter(n.oui || []) + this.compter(n.non || []) + this.compter(n.corps || []), 0); }
  choisirTexte(id) { const s = this.selection; if (!s || s.type !== "noeud") return; this.liste(s.chemin)[s.index].v = id; this.change(); }
  changerForme() { const s = this.selection; if (!s || s.type !== "noeud") return; const n = this.liste(s.chemin)[s.index]; if (n.k === "action") n.k = "es"; else if (n.k === "es") n.k = "action"; this.change(); }
  supprimer() { const s = this.selection; if (!s || s.type !== "noeud") return; this.liste(s.chemin).splice(s.index, 1); this.selection = null; this.change(); }
  deplacer(sens) {
    const s = this.selection; if (!s || s.type !== "noeud") return;
    const l = this.liste(s.chemin), j = s.index + sens;
    if (j < 0 || j >= l.length) return;
    [l[s.index], l[j]] = [l[j], l[s.index]];
    this.selection = { ...s, index: j };
    this.change();
  }

  // ------------------------------------------------------------------ dessin
  dessiner() {
    this.zone.replaceChildren(el("div", { className: "logi-seq logi-racine" }, el("div", { className: "logi-borne" }, "Début"), ...this.sequence(this.arbre, []), el("div", { className: "logi-borne" }, "Fin")));
    this.dessinerPanneau();
  }
  sequence(liste, chemin) {
    const o = [];
    liste.forEach((n, i) => { o.push(this.fleche(chemin, i, false), this.symbole(n, chemin, i)); });
    o.push(this.fleche(chemin, liste.length, true));
    return o;
  }
  fleche(chemin, position, derniere) {
    const choisi = this.selection && this.selection.type === "fleche" && memeChemin(this.selection.chemin, chemin) && this.selection.position === position;
    return el("div", { className: "logi-fleche" + (derniere ? " derniere" : "") }, this.verrou ? null :
      el("button", { type: "button", className: "logi-plus" + (choisi ? " choisi" : ""), "aria-label": "Ajouter un symbole ici", title: "Ajouter un symbole ici", "aria-pressed": String(!!choisi), dataset: { chemin: chemin.join("."), position: String(position) },
        onclick: () => { this.selection = choisi ? null : { type: "fleche", chemin, position }; this.dessiner(); } }, "+"));
  }
  symbole(n, chemin, i) {
    const b = this.banque[n.v], test = n.k === "si" || n.k === "tantque";
    const choisi = this.selection && this.selection.type === "noeud" && memeChemin(this.selection.chemin, chemin) && this.selection.index === i;
    if (n.k === "toujours") return el("div", { className: "logi-boucle logi-toujours" },
      el("button", { type: "button", className: "logi-noeud logi-jonction" + (choisi ? " choisi" : ""), disabled: this.verrou, "aria-pressed": String(!!choisi), "aria-label": "Boucle : toujours", dataset: { symbole: n.k },
        onclick: () => { this.selection = choisi ? null : { type: "noeud", chemin, index: i }; this.dessiner(); } }, el("span", { className: "logi-texte" }, "↺ toujours")),
      el("span", { className: "logi-retour", "aria-hidden": "true" }, "▶"), el("div", { className: "logi-seq" }, ...this.sequence(n.corps, [...chemin, i, "corps"])));
    const bouton = el("button", { type: "button", className: `logi-noeud logi-${test ? "test" : n.k}` + (choisi ? " choisi" : "") + (b ? "" : " vide"), disabled: this.verrou, "aria-pressed": String(!!choisi),
      "aria-label": `${SYMBOLES[n.k][0]} : ${b ? b.texte : "texte à choisir"}`, dataset: { symbole: n.k }, onclick: () => { this.selection = choisi ? null : { type: "noeud", chemin, index: i }; this.dessiner(); } },
      el("span", { className: "logi-texte" }, b ? b.texte : "… ?"));
    if (n.k === "si") return el("div", { className: "logi-si" }, bouton, el("div", { className: "logi-branches" },
      el("div", { className: "logi-branche logi-oui" }, el("span", { className: "logi-etq" }, "Oui"), el("div", { className: "logi-seq" }, ...this.sequence(n.oui, [...chemin, i, "oui"]))),
      el("div", { className: "logi-branche logi-non" }, el("span", { className: "logi-etq" }, "Non"), el("div", { className: "logi-seq" }, ...this.sequence(n.non, [...chemin, i, "non"])))));
    if (n.k === "tantque") return el("div", { className: "logi-boucle" }, bouton, el("span", { className: "logi-etq logi-etq-oui" }, "Oui"), el("span", { className: "logi-etq logi-etq-non" }, "Non"),
      el("span", { className: "logi-retour", "aria-hidden": "true" }, "▶"), el("div", { className: "logi-seq" }, ...this.sequence(n.corps, [...chemin, i, "corps"])));
    return bouton;
  }
  dessinerPanneau() {
    const s = this.selection;
    if (this.lectureSeule) { this.panneau.replaceChildren(); return; }
    if (this.verrou) { this.panneau.replaceChildren(); return; }
    if (!s) {
      this.panneau.replaceChildren(el("p", { className: "logi-aide" }, this.arbre.length ? "Clique sur un + pour ajouter un symbole, ou sur un symbole pour changer son texte, le déplacer ou le supprimer." : "Le logigramme est vide. Clique sur le + entre Début et Fin pour ajouter ton premier symbole."));
      return;
    }
    if (s.type === "fleche") {
      this.panneau.replaceChildren(el("p", { className: "logi-aide" }, "Quel symbole ajouter ici ?"), el("div", { className: "logi-choix" }, ...this.symboles.map((k) => [k, SYMBOLES[k]]).map(([k, [nom, role]]) =>
        el("button", { type: "button", className: "logi-option", dataset: { ajouter: k }, onclick: () => this.inserer(s.chemin, s.position, k) },
          el("span", { className: `logi-mini logi-mini-${k}`, "aria-hidden": "true" }), el("span", { className: "logi-option-texte" }, el("strong", {}, nom), el("small", {}, role))))));
      return;
    }
    const n = this.liste(s.chemin)[s.index], test = n.k === "si" || n.k === "tantque", l = this.liste(s.chemin);
    const textes = n.k === "toujours" ? [] : (this.t.banque || []).filter((b) => (b.genre === "test") === test);
    this.panneau.replaceChildren(
      el("p", { className: "logi-aide" }, n.k === "toujours" ? "Boucle sans fin : tout ce qui est dans la boucle recommence, encore et encore. Ajoute des symboles dedans avec le +." : `${SYMBOLES[n.k][0]} (${SYMBOLES[n.k][2]}) : choisis son texte.`),
      el("div", { className: "logi-choix logi-textes" }, ...textes.map((b) => el("button", { type: "button", className: "logi-option logi-option-texte-seul" + (n.v === b.id ? " actif" : ""), "aria-pressed": String(n.v === b.id), dataset: { texte: b.id }, onclick: () => this.choisirTexte(b.id) }, b.texte))),
      el("div", { className: "logi-outils" },
        test || n.k === "toujours" ? null : el("button", { type: "button", className: "bouton secondaire petit", dataset: { outil: "forme" }, onclick: () => this.changerForme() }, n.k === "action" ? "▱ Changer en entrée ou sortie" : "▭ Changer en action"),
        el("button", { type: "button", className: "bouton secondaire petit", disabled: s.index === 0, dataset: { outil: "monter" }, onclick: () => this.deplacer(-1) }, "↑ Monter"),
        el("button", { type: "button", className: "bouton secondaire petit", disabled: s.index >= l.length - 1, dataset: { outil: "descendre" }, onclick: () => this.deplacer(1) }, "↓ Descendre"),
        el("button", { type: "button", className: "bouton secondaire petit logi-supprimer", dataset: { outil: "supprimer" }, onclick: () => this.supprimer() }, "🗑 Supprimer")));
  }

  // ------------------------------------------------------------------ démonstrations des leçons
  /** Étape de démonstration : { action: ajouter (chemin, position, symbole, id) | executer | saisir (valeur) | vider }. */
  async jouerPas(p, signal, attendre) {
    switch (p.action) {
      case "ajouter": {
        const chemin = p.chemin || [], position = p.position === undefined ? this.liste(chemin).length : p.position;
        this.liste(chemin).splice(position, 0, { k: p.symbole, v: "", ...(p.symbole === "si" ? { oui: [], non: [] } : p.symbole === "tantque" || p.symbole === "toujours" ? { corps: [] } : {}) });
        this.selection = { type: "noeud", chemin, index: position }; this.dessiner();
        await attendre(900); if (signal.annule) return;
        this.liste(chemin)[position].v = p.id || ""; this.selection = null; this.dessiner(); this.majCode();
        const tous = this.zone.querySelectorAll(".logi-noeud"); const n = [...tous].find((x) => x.textContent === (this.banque[p.id] || {}).texte && !x.dataset.vu);
        if (n) { n.dataset.vu = "1"; n.classList.add("logi-pointe"); n.scrollIntoView && n.scrollIntoView({ block: "nearest", inline: "nearest" }); }
        break;
      }
      case "vider": this.arbre = []; this.selection = null; this.dessiner(); this.majCode(); break;
      case "executer": this.atelier.lancer(); break;
      case "saisir": {
        const c = this.atelier.console;
        if (!c) break;
        for (let i = 0; i < 40 && c.ligneSaisie.hidden; i++) { if (signal.annule) return; await attendre(100); }
        if (c.ligneSaisie.hidden) break;
        c.champ.value = String(p.valeur); await attendre(700); if (signal.annule) return;
        c.ligneSaisie.requestSubmit ? c.ligneSaisie.requestSubmit() : c.ligneSaisie.dispatchEvent(new Event("submit", { cancelable: true }));
        break;
      }
    }
  }
  detruire() { this.atelier.detruire(); }
}

/** Fabrique pour activites.js (type « logigramme »). */
export function activiteLogigramme(t, opts) {
  chargerCss("modules/programmation/css/programmation.css");
  const g = new Logigramme(t, { onChange: opts.onChange });
  return { noeud: g.noeud, valeur: () => g.valeur(), restaurer: (v) => g.restaurer(v), verrouiller: (oui) => g.verrouiller(oui), reinitialiser: () => g.reinitialiser(), monter: () => g.monter(), detruire: () => g.detruire(), logigramme: g };
}
