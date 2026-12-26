// canevas.js — Activité « canevas » : ranger des fiches dans les rubriques d'un cahier des charges, écarter les mauvaises.
// On choisit une fiche, puis sa rubrique (clic ou clavier) ; le glisser-déposer est un plus. Correction : AstroProjet.
import { el } from "../../../noyau/js/outils.js";
import { melanger } from "../../theorie/js/activites.js";

export class Canevas {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.verrou = lectureSeule; this.etat = {}; this.choisie = null;
    this.ordre = melanger(t.fiches, t.id + "|fiches");
    this.reserve = el("div", { className: "can-reserve", role: "group", "aria-label": "Fiches à ranger" });
    this.feuille = el("div", { className: "can-feuille" });
    this.statut = el("div", { className: "expl-statut", role: "status" }, "Choisis une fiche, puis clique sur sa rubrique.");
    this.noeud = el("div", { className: "fenetre can" }, el("div", { className: "fenetre-barre" }, el("span", { className: "fenetre-titre" }, "📋 Cahier des charges : " + (t.nomProjet || "le projet"))), this.reserve, this.feuille, el("div", { className: "esp-pied" }, this.statut));
    this.dessiner();
  }
  valeur() { return { ...this.etat }; }
  restaurer(v) { if (v && typeof v === "object") { this.etat = {}; this.t.fiches.forEach((f) => { if (Object.prototype.hasOwnProperty.call(v, f.id) && (v[f.id] === "" || this.t.rubriques.some((r) => r.id === v[f.id]))) this.etat[f.id] = v[f.id]; }); this.dessiner(); } }
  verrouiller(oui) { this.verrou = oui; this.dessiner(); }
  reinitialiser() { this.etat = {}; this.choisie = null; this.dessiner(); }
  poser(id, rubrique) {
    if (this.verrou || !id) return;
    if (rubrique === null) delete this.etat[id]; else this.etat[id] = rubrique;
    this.choisie = null;
    const r = this.t.rubriques.find((x) => x.id === rubrique);
    this.statut.textContent = rubrique === null ? "Fiche reprise." : r ? `Fiche rangée dans « ${r.nom} ».` : "Fiche écartée du cahier des charges.";
    this.dessiner(); this.onChange();
  }
  fiche(f) {
    const n = el("button", { type: "button", className: "can-fiche" + (this.choisie === f.id ? " choisie" : ""), disabled: this.verrou, draggable: !this.verrou, "aria-pressed": String(this.choisie === f.id), dataset: { fiche: f.id },
      onclick: (e) => { e.stopPropagation(); this.choisie = this.choisie === f.id ? null : f.id; this.dessiner(); } }, f.texte);
    n.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", f.id); });
    return n;
  }
  dessiner() {
    const actif = document.activeElement && this.noeud.contains(document.activeElement) ? document.activeElement.dataset : {};
    const reste = this.ordre.filter((f) => !Object.prototype.hasOwnProperty.call(this.etat, f.id));
    this.reserve.replaceChildren(...(reste.length ? reste.map((f) => this.fiche(f)) : [el("p", { className: "esp-aide" }, "Toutes les fiches sont rangées. Relis ton cahier, puis vérifie.")]));
    if (this.choisie && Object.prototype.hasOwnProperty.call(this.etat, this.choisie)) this.reserve.append(el("button", { type: "button", className: "expl-outil", onclick: () => this.poser(this.choisie, null) }, "↩ Reprendre la fiche choisie"));
    const rubrique = (r, classe = "") => {
      const n = el("section", { className: "can-rubrique " + classe + (this.choisie ? " cible" : ""), dataset: { rubrique: r.id } },
        el("button", { type: "button", className: "can-titre", disabled: this.verrou, dataset: { poser: r.id }, onclick: () => (this.choisie ? this.poser(this.choisie, r.id) : (this.statut.textContent = "Choisis d'abord une fiche.")) }, el("strong", {}, `${r.icone || "▫️"} ${r.nom}`), r.aide ? el("small", {}, r.aide) : null),
        ...this.t.fiches.filter((f) => this.etat[f.id] === r.id).map((f) => this.fiche(f)));
      n.addEventListener("dragover", (e) => { if (!this.verrou) e.preventDefault(); });
      n.addEventListener("drop", (e) => { e.preventDefault(); const id = e.dataTransfer.getData("text/plain"); if (this.t.fiches.some((f) => f.id === id)) this.poser(id, r.id); });
      return n;
    };
    this.feuille.replaceChildren(...this.t.rubriques.map((r) => rubrique(r)), this.t.sansRebut ? "" : rubrique({ id: "", icone: "🗑️", nom: "À écarter", aide: "trop vague ou sans rapport" }, "can-rebut"));
    const suite = actif.fiche ? `[data-fiche="${actif.fiche}"]` : actif.poser !== undefined ? `[data-poser="${actif.poser}"]` : "";
    const n = suite && this.noeud.querySelector(suite); if (n) n.focus({ preventScroll: true });
  }
  async jouerPas(p) {
    if (p.action !== "poser") return;
    const v = this.verrou; this.verrou = false; this.poser(p.fiche, p.rubrique); this.verrou = v; this.dessiner();
    const n = this.noeud.querySelector(`[data-fiche="${p.fiche}"]`); if (n) n.classList.add("esp-pointe");
  }
}
export function activiteCanevas(t, opts) {
  const c = new Canevas(t, { onChange: opts.onChange });
  return { noeud: c.noeud, valeur: () => c.valeur(), restaurer: (v) => c.restaurer(v), verrouiller: (oui) => c.verrouiller(oui), reinitialiser: () => c.reinitialiser(), canevas: c };
}
