// recette.js — Activité « recette » : essayer un produit, puis remplir sa fiche de contrôle (un verdict par critère du cahier des
// charges ; un critère non conforme demande un constat). Correction : AstroProjet.
import { el } from "../../../noyau/js/outils.js";
import { creerProduit } from "./produits.js";

export class Recette {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.verrou = lectureSeule; this.etat = {};
    this.fiche = el("ul", { className: "rec-criteres" });
    this.hote = el("div", { className: "rec-produit" }, creerProduit(t.produit));
    this.noeud = el("div", { className: "fenetre esp rec" }, el("div", { className: "fenetre-barre" }, el("span", { className: "fenetre-titre" }, "🔎 Contrôle du produit : " + (t.nomProjet || "le produit"))),
      el("div", { className: "rec-zones" }, el("section", { "aria-label": "Le produit" }, el("h4", {}, "Le produit à essayer"), this.hote), el("section", { "aria-label": "La fiche de contrôle" }, el("h4", {}, "La fiche de contrôle"), this.fiche)));
    this.dessiner();
  }
  valeur() { return JSON.parse(JSON.stringify(this.etat)); }
  restaurer(v) { if (v && typeof v === "object") { this.etat = window.AstroProjet ? window.AstroProjet.nettoyer(this.t, v) : { ...v }; this.dessiner(); } }
  verrouiller(oui) { this.verrou = oui; this.dessiner(); }
  reinitialiser() { this.etat = {}; this.hote.replaceChildren(creerProduit(this.t.produit)); this.dessiner(); }
  juger(id, v, c = null) { if (this.verrou) return; this.etat[id] = { v, c: v === "non" ? c : null }; this.dessiner(); this.onChange(); }
  dessiner() {
    const d = document.activeElement && this.fiche.contains(document.activeElement) ? document.activeElement.dataset : {};
    this.fiche.replaceChildren(...this.t.criteres.map((c, i) => {
      const e = this.etat[c.id] || {};
      return el("li", { className: "rec-critere" + (e.v ? " " + e.v : ""), dataset: { critere: c.id } }, el("p", {}, el("strong", {}, `${i + 1}. `), c.texte),
        el("div", { className: "rec-verdicts", role: "group", "aria-label": `Verdict du critère ${i + 1}` }, ...[["ok", "✔ Conforme"], ["non", "✘ Non conforme"]].map(([v, nom]) => el("button", { type: "button", className: "expl-outil" + (e.v === v ? " actif" : ""), "aria-pressed": String(e.v === v), disabled: this.verrou, dataset: { verdict: v, de: c.id }, onclick: () => this.juger(c.id, v, e.c === undefined ? null : e.c) }, nom))),
        e.v === "non" ? el("label", { className: "esp-reglage" }, el("span", {}, "Constat"), el("select", { className: "esp-champ", disabled: this.verrou, dataset: { constat: c.id }, onchange: (ev) => this.juger(c.id, "non", ev.target.value === "" ? null : Number(ev.target.value)) },
          el("option", { value: "", selected: e.c === null || e.c === undefined }, "qu'as-tu observé ?"), ...this.t.constats.map((x, k) => el("option", { value: k, selected: e.c === k }, x)))) : null);
    }));
    const sel = d.verdict ? `[data-verdict="${d.verdict}"][data-de="${d.de}"]` : d.constat ? `[data-constat="${d.constat}"]` : "", n = sel && this.fiche.querySelector(sel);
    if (n) n.focus({ preventScroll: true });
  }
  async jouerPas(p, signal, attendre) {
    if (p.action === "cliquer") for (const s of [].concat(p.cible)) { const b = this.hote.querySelector(s); if (b) { b.classList.add("esp-pointe"); b.click(); } if (attendre && !(signal && signal.annule)) await attendre(350); }
    if (p.action === "juger") { const v = this.verrou; this.verrou = false; this.juger(p.critere, p.v, p.c === undefined ? null : p.c); this.verrou = v; this.dessiner(); const n = this.fiche.querySelector(`[data-critere="${p.critere}"]`); if (n) n.classList.add("esp-pointe"); }
  }
}
export function activiteRecette(t, opts) {
  const r = new Recette(t, { onChange: opts.onChange });
  return { noeud: r.noeud, valeur: () => r.valeur(), restaurer: (v) => r.restaurer(v), verrouiller: (oui) => r.verrouiller(oui), reinitialiser: () => r.reinitialiser(), recette: r };
}
