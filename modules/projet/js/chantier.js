// chantier.js — Activité « chantier » : conduire un projet séance par séance, avec ses imprévus (absence, tâche plus longue…).
// À chaque séance, l'élève attribue une tâche à chaque membre, puis joue la séance. Le moteur AstroProjet rejoue tout depuis le
// début : le navigateur, la correction et le serveur donnent toujours le même résultat. Médaille selon la séance de livraison.
import { el } from "../../../noyau/js/outils.js";
import { COLONNES } from "./espace.js";

const NOMS_MEDAILLES = { or: "🥇 or", argent: "🥈 argent", bronze: "🥉 bronze" };
export class Chantier {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.verrou = lectureSeule; this.tours = []; this.choix = {}; this.record = "";
    this.barre = el("span", { className: "cha-seance" });
    this.corps = el("div", { className: "cha-corps" });
    this.noeud = el("div", { className: "fenetre esp cha" }, el("div", { className: "fenetre-barre" }, el("span", { className: "fenetre-titre" }, "🎮 " + (t.nomProjet || "Conduis le projet")), this.barre), this.corps);
    this.dessiner();
  }
  montrerRecord(m) { this.record = m; this.dessiner(); }
  valeur() { return JSON.parse(JSON.stringify({ tours: this.tours })); }
  restaurer(v) { if (v && Array.isArray(v.tours)) { this.tours = window.AstroProjet.nettoyer(this.t, v).tours; this.choix = {}; this.dessiner(); } }
  verrouiller(oui) { this.verrou = oui; this.dessiner(); }
  reinitialiser() { this.tours = []; this.choix = {}; this.dessiner(); }
  jouer() {
    if (this.verrou) return;
    this.tours.push({ ...this.choix }); this.choix = {}; this.dessiner(); this.onChange();
    const b = this.noeud.querySelector(".cha-jouer") || this.noeud.querySelector(".cha-annuler"); if (b) b.focus({ preventScroll: true });
  }
  dessiner() {
    const A = window.AstroProjet, t = this.t, s = A.simuler(t, { tours: this.tours }), n = s.seance + 1, nomT = (id) => t.taches.find((x) => x.id === id).nom, nomM = (id) => t.membres.find((m) => m.id === id).nom;
    this.barre.textContent = s.livre ? `Livré à la séance ${s.livre}` : s.termine ? "Délai dépassé" : `Séance ${n} sur ${t.seances}`;
    // Les événements de la séance qui commence modifient déjà ce que chacun peut faire : une séance « blanche » les fait apparaître.
    const vue = s.termine ? s : A.simuler({ ...t, seances: Number(t.seances) + 1 }, { tours: [...this.tours, {}] });
    const evs = s.termine ? [] : A.evenements(t, n);
    const cartes = el("ul", { className: "cha-taches" }, ...t.taches.map((x) => {
      const e = vue.taches[x.id], [, nom, icone] = COLONNES.find(([k]) => k === e.etat), pc = Math.round(100 * e.points / e.total);
      const attend = (x.apres || []).filter((id) => vue.taches[id].etat !== "fait");
      return el("li", { className: "cha-tache cha-" + e.etat, dataset: { tache: x.id } }, el("div", { className: "cha-tache-tete" }, el("strong", {}, x.nom), el("span", { className: "cha-etat" }, `${icone} ${nom}`)),
        el("span", { className: "esp-jauge", "aria-hidden": "true" }, el("span", { style: `width:${pc}%` })),
        el("small", {}, [`travail : ${e.points} / ${e.total}`, x.atout ? "🎯 " + x.atout : "", attend.length ? "⛓ attend : " + attend.map(nomT).join(", ") : "", e.auteur && e.etat !== "fait" ? "auteur : " + nomM(e.auteur) : ""].filter(Boolean).join(" · ")));
    }));
    const membres = s.termine ? null : el("div", { className: "cha-membres" }, ...t.membres.map((m) => {
      const dispo = A.disponibles(t, vue, m.id, n), abs = A.absent(t, m.id, n);
      if (!dispo.includes(this.choix[m.id])) delete this.choix[m.id];
      return el("label", { className: "cha-membre", dataset: { membre: m.id } }, el("span", {}, el("strong", {}, `${m.icone || "🧑‍🚀"} ${m.nom}`), el("small", {}, "Atouts : " + (m.atouts || []).join(", "))),
        el("select", { className: "esp-champ", disabled: this.verrou || abs, dataset: { choix: m.id }, onchange: (ev) => { if (ev.target.value) this.choix[m.id] = ev.target.value; else delete this.choix[m.id]; } },
          el("option", { value: "" }, abs ? "absent(e) cette séance" : dispo.length ? "ne fait rien" : "rien de disponible"),
          ...dispo.map((id) => el("option", { value: id, selected: this.choix[m.id] === id }, (vue.taches[id].etat === "entest" ? "🧪 Tester : " : A.force(t, m.id, id) === 2 ? "⚡ " : "🐢 ") + nomT(id)))));
    }));
    const med = s.livre ? A.medaille(t, s.livre) : null;
    this.corps.replaceChildren(...[
      t.medailles ? el("p", { className: "esp-aide" }, `Livrer en ${t.medailles.or} séances : 🥇. En ${t.medailles.argent} : 🥈. Avant la fin de la séance ${t.seances} : 🥉.` + (this.record ? ` Ta meilleure médaille : ${NOMS_MEDAILLES[this.record]}.` : "")) : null,
      ...evs.map((e) => el("p", { className: "cha-evenement", role: "status" }, (e.type === "absent" ? "🤒 " : "💥 ") + e.texte)),
      s.livre ? el("p", { className: "cha-fin ok", role: "status" }, `🎉 Projet livré à la séance ${s.livre}` + (med ? ` : médaille ${NOMS_MEDAILLES[med]} !` : " !")) : s.termine ? el("p", { className: "cha-fin", role: "status" }, "⏰ Le délai est passé et le projet n'est pas livré. Annule une ou plusieurs séances et change la répartition.") : null,
      cartes, membres,
      membres ? el("p", { className: "esp-aide" }, "⚡ a l'atout utile : 2 points de travail par séance. 🐢 ne l'a pas : 1 point. Une tâche finie doit encore être testée, par quelqu'un d'autre que son auteur.") : null,
      el("div", { className: "cha-actions" },
        s.termine ? null : el("button", { type: "button", className: "expl-outil cha-jouer", disabled: this.verrou, onclick: () => this.jouer() }, `▶ Jouer la séance ${n}`),
        this.tours.length ? el("button", { type: "button", className: "expl-outil cha-annuler", disabled: this.verrou, onclick: () => { this.tours.pop(); this.choix = {}; this.dessiner(); this.onChange(); } }, "↩ Annuler la dernière séance") : null,
        this.tours.length > 1 ? el("button", { type: "button", className: "expl-outil", disabled: this.verrou, onclick: () => { this.reinitialiser(); this.onChange(); } }, "↺ Tout rejouer") : null),
      s.journal.length ? el("details", { className: "cha-journal", open: true }, el("summary", {}, "Journal du chantier"), el("ul", {}, ...s.journal.slice().reverse().map((j) => el("li", {}, el("strong", {}, `S${j.seance} : `), [Object.entries(this.tours[j.seance - 1] || {}).map(([m, x]) => `${nomM(m)} sur « ${nomT(x)} »`).join(", ") || "personne n'a travaillé", ...j.notes].join(". ").replace(/\.\. /g, ". "))))) : null].filter(Boolean));
  }
  async jouerPas(p) {
    const v = this.verrou; this.verrou = false;
    if (p.action === "choisir") { this.choix[p.membre] = p.tache; } else if (p.action === "seance") { this.tours.push({ ...this.choix, ...(p.choix || {}) }); this.choix = {}; }
    this.verrou = v; this.dessiner();
    const n = p.membre && this.noeud.querySelector(`[data-membre="${p.membre}"]`); if (n) n.classList.add("esp-pointe");
  }
}
export function activiteChantier(t, opts) {
  const c = new Chantier(t, { onChange: opts.onChange });
  return { noeud: c.noeud, valeur: () => c.valeur(), restaurer: (v) => c.restaurer(v), verrouiller: (oui) => c.verrouiller(oui), reinitialiser: () => c.reinitialiser(), atelier: { montrerRecord: (m) => c.montrerRecord(m) }, chantier: c };
}
