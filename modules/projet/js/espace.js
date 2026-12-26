// espace.js — Outil de gestion de projet de la planète « Projet » des 5e : tableau à quatre colonnes (À faire, En cours, En test,
// Fait), diagramme de Gantt avec rappels, journal de bord. Le même composant sert :
//   - aux exercices et aux démonstrations (type « espace », corrigé par AstroProjet) : tout reste dans la page ;
//   - au vrai projet de l'équipe (equipe.js) : chaque geste devient une opération envoyée au serveur (option onOp).
// Tout se fait au clic ou au clavier ; glisser une carte d'une colonne à l'autre est un plus.
import { el } from "../../../noyau/js/outils.js";

export const COLONNES = [["afaire", "À faire", "📥"], ["encours", "En cours", "🔧"], ["entest", "En test", "🧪"], ["fait", "Fait", "✅"]];
export const GENRES = [["avancement", "📈 État d'avancement"], ["probleme", "⚠️ Problème rencontré"], ["decision", "🤝 Décision de l'équipe"], ["test", "🧪 Résultat d'un test"], ["source", "©️ Source utilisée"], ["bilan", "🔎 Bilan"]];
const VUES = { tableau: "🗂️ Tableau", gantt: "📊 Gantt", journal: "📓 Journal de bord" };
const LETTRES = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const moteur = () => window.AstroProjet;

export class EspaceProjet {
  /** options : onChange, lectureSeule, projet (projet partagé, espace d'équipe), onOp(op), etiquette(seance) → texte sous le numéro. */
  constructor(t, { onChange = () => {}, lectureSeule = false, projet = null, onOp = null, etiquette = null } = {}) {
    this.t = t; this.onChange = onChange; this.lectureSeule = lectureSeule; this.verrou = lectureSeule; this.onOp = onOp; this.etiquette = etiquette;
    this.membres = t.membres || [];
    this.champs = t.champs || ["qui", "testeur", "etat", "seance", "rappel"];
    this.vues = (t.vues || Object.keys(VUES)).filter((v) => VUES[v]);
    this.genres = GENRES.filter(([g]) => !t.genres || t.genres.includes(g));
    this.vue = this.vues[0]; this.outil = this.champs.includes("seance") ? "seance" : "rappel";
    this.brouillon = { genre: this.genres[0][0], tache: "", texte: "" };
    this.p = projet || this.depuis(t.depart);
    this.avancement = el("div", { className: "esp-avancement" });
    this.equipe = el("div", { className: "esp-equipe" });
    this.onglets = el("div", { className: "esp-onglets", role: "tablist" });
    this.corps = el("div", { className: "esp-corps" });
    this.statut = el("div", { className: "expl-statut", role: "status" }, "Tout ce que l'équipe règle ici est visible par tous ses membres.");
    this.noeud = el("div", { className: "fenetre esp" },
      onOp ? null : el("div", { className: "fenetre-barre" }, el("span", { className: "fenetre-titre" }, "🗂️ " + (t.nomProjet || "Notre projet")), this.avancement),
      this.equipe, this.onglets, this.corps, el("div", { className: "esp-pied" }, this.statut));
    if (onOp) this.equipe.before(this.avancement);
    this.observateur = window.ResizeObserver ? new ResizeObserver(() => this.fleches()) : null;
    this.dessiner();
  }
  // ------------------------------------------------------------------ état
  depuis(v) {
    const p = moteur().creerProjet(this.t.nomProjet || "Projet"), src = (v && v.taches) || {};
    p.seances = this.t.seances || 6;
    p.taches = (this.t.taches || []).map((x) => ({ ...x }));
    p.taches.forEach((x) => { p.etat[x.id] = moteur().etatTache(src[x.id]); });
    p.journal = ((v && Array.isArray(v.journal) && v.journal) || []).map((n) => ({ genre: String(n.genre || ""), tache: String(n.tache || ""), texte: String(n.texte || "") }));
    return p;
  }
  remplacer(projet, membres) { this.p = projet; if (membres) this.membres = membres; this.dessiner(); }
  valeur() { return JSON.parse(JSON.stringify({ taches: this.p.etat, journal: this.p.journal.map(({ genre, tache, texte }) => ({ genre, tache, texte })) })); }
  restaurer(v) { if (v && typeof v === "object") { this.p = this.depuis(v); this.dessiner(); } }
  verrouiller(oui) { this.verrou = oui || this.lectureSeule; this.dessiner(); }
  reinitialiser() { this.p = this.depuis(this.t.depart); this.dessiner(); }
  detruire() { if (this.observateur) this.observateur.disconnect(); }
  dire(texte) { this.statut.textContent = texte; }
  membre(id) { return this.membres.find((m) => m.id === id) || null; }
  couleur(id) { const i = this.membres.findIndex((m) => m.id === id); return "esp-c" + (i < 0 ? "x" : i % 5); }
  lettre(x) { return LETTRES[this.p.taches.indexOf(x)] || "?"; }
  e(x) { return this.p.etat[x.id] || moteur().etatTache({}); }

  agir(op, message) {
    if (this.verrou) return false;
    if (this.onOp) { const err = this.onOp(op); if (err) { this.dire(err); return false; } } else {
      const err = moteur().appliquer(this.p, op, { qui: "", le: "", membres: this.membres });
      if (err) { this.dire(err); return false; }
    }
    if (message) this.dire(message);
    this.dessiner(); this.onChange();
    return true;
  }
  regler(x, champ, valeur) {
    const nom = `« ${x.nom} »`, m = this.membre(valeur);
    const message = champ === "etat" ? `${nom} passe dans la colonne ${COLONNES.find(([k]) => k === valeur)[1]}.`
      : champ === "qui" ? (m ? `${m.nom} est responsable de ${nom}.` : `${nom} n'a plus de responsable.`)
      : champ === "testeur" ? (m ? `${m.nom} testera ${nom}.` : `${nom} n'a plus de testeur.`)
      : champ === "seance" ? (valeur ? `${nom} commence à la séance ${valeur}` + (x.duree > 1 ? ` et finit à la séance ${valeur + x.duree - 1}.` : ".") : `${nom} n'est plus au planning.`)
      : valeur ? `Rappel posé pour ${nom} à la séance ${valeur}.` : `Rappel de ${nom} retiré.`;
    return this.agir({ type: "regler", tache: x.id, champ, valeur }, message);
  }

  // ------------------------------------------------------------------ dessin
  dessiner() {
    const actif = this.noeud && this.noeud.contains(document.activeElement) ? document.activeElement.dataset.cle : "";
    const defile = this.corps.querySelector(".esp-gantt-cadre"), gauche = defile ? defile.scrollLeft : 0;
    this.redessiner();
    const d2 = this.corps.querySelector(".esp-gantt-cadre"); if (d2) d2.scrollLeft = gauche;
    if (actif) { const n = [...this.noeud.querySelectorAll("[data-cle]")].find((x) => x.dataset.cle === actif); if (n && !n.disabled) n.focus({ preventScroll: true }); }
  }
  redessiner() {
    const etat = { taches: this.p.etat }, pc = moteur().avancement(this.p, etat);
    this.avancement.replaceChildren(el("span", { className: "esp-jauge", role: "progressbar", "aria-label": "Avancement du projet", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(pc) }, el("span", { style: `width:${pc}%` })), el("strong", {}, `${pc} %`));
    this.avancement.hidden = !this.p.taches.length || this.t.sansAvancement;
    const ch = moteur().charges({ membres: this.membres, taches: this.p.taches }, etat), max = Math.max(1, ...Object.values(ch));
    this.equipe.replaceChildren(...this.membres.map((m) => el("div", { className: "esp-membre", dataset: { membre: m.id } },
      el("span", { className: "esp-avatar " + this.couleur(m.id), "aria-hidden": "true" }, m.icone || "🧑‍🚀"),
      el("span", { className: "esp-membre-texte" }, el("strong", {}, m.nom), (m.atouts || []).length ? el("small", {}, "Atouts : " + m.atouts.join(", ")) : null,
        el("span", { className: "esp-charge", "aria-hidden": "true" }, el("span", { className: this.couleur(m.id), style: `width:${Math.round(100 * ch[m.id] / max)}%` })),
        el("small", {}, ch[m.id] ? pluriel(ch[m.id], "séance") + " de travail" : "aucune tâche")))));
    this.onglets.hidden = this.vues.length < 2;
    this.onglets.replaceChildren(...this.vues.map((v) => el("button", { type: "button", role: "tab", className: "esp-onglet" + (v === this.vue ? " actif" : ""), "aria-selected": String(v === this.vue), dataset: { vue: v, cle: "vue-" + v }, onclick: () => { this.vue = v; this.dessiner(); } }, VUES[v])));
    if (this.observateur) this.observateur.disconnect();
    this.corps.replaceChildren(...{ tableau: () => this.vueTableau(), gantt: () => this.vueGantt(), journal: () => this.vueJournal() }[this.vue]().filter(Boolean));
    if (this.vue === "gantt") { const g = this.corps.querySelector(".esp-gantt"); if (g && this.observateur) this.observateur.observe(g); requestAnimationFrame(() => this.fleches()); }
  }
  pastille(x) { return el("span", { className: "esp-lettre " + this.couleur(this.e(x).qui), "aria-hidden": "true" }, this.lettre(x)); }
  avant(x) { const a = (x.apres || []).map((id) => this.p.taches.find((y) => y.id === id)).filter(Boolean); return a.length ? "⛓ après " + a.map((y) => this.lettre(y)).join(", ") : ""; }
  choixMembre(x, champ, titre) {
    const v = this.e(x)[champ], m = this.membre(v);
    if (!this.champs.includes(champ)) return m ? el("span", { className: "esp-fixe" }, `${titre} : ${m.nom}`) : null;
    return el("label", { className: "esp-reglage" }, el("span", {}, titre),
      el("select", { className: "esp-champ", disabled: this.verrou, dataset: { champ, tache: x.id, cle: champ + x.id }, onchange: (ev) => this.regler(x, champ, ev.target.value) },
        el("option", { value: "", selected: !v }, "à choisir…"), ...this.membres.map((mm) => el("option", { value: mm.id, selected: mm.id === v }, mm.nom))));
  }
  carte(x) {
    const e = this.e(x), i = COLONNES.findIndex(([k]) => k === e.etat), bouge = this.champs.includes("etat") && !this.verrou;
    const carte = el("li", { className: "esp-carte", draggable: bouge, dataset: { tache: x.id } },
      el("div", { className: "esp-carte-titre" }, this.pastille(x), el("strong", {}, x.nom)),
      el("p", { className: "esp-infos" }, el("span", {}, "⏱ " + pluriel(x.duree || 1, "séance")), x.atout ? el("span", {}, "🎯 " + x.atout) : null, this.avant(x) ? el("span", {}, this.avant(x)) : null, e.seance ? el("span", {}, `📊 S${e.seance}` + (x.duree > 1 ? ` à S${e.seance + x.duree - 1}` : "")) : null, e.rappel ? el("span", {}, `⏰ S${e.rappel}`) : null),
      this.choixMembre(x, "qui", "Responsable"), this.choixMembre(x, "testeur", "Testeur"),
      this.champs.includes("etat") ? el("div", { className: "esp-deplacer" },
        el("button", { type: "button", className: "expl-outil", disabled: this.verrou || i === 0, "aria-label": `Reculer « ${x.nom} »`, dataset: { recule: x.id, cle: "r" + x.id }, onclick: () => this.regler(x, "etat", COLONNES[i - 1][0]) }, "◀"),
        el("button", { type: "button", className: "expl-outil", disabled: this.verrou || i === 3, "aria-label": `Avancer « ${x.nom} »`, dataset: { avance: x.id, cle: "a" + x.id }, onclick: () => this.regler(x, "etat", COLONNES[i + 1][0]) }, i < 3 ? `${COLONNES[i + 1][1]} ▶` : "▶")) : null,
      this.t.edition ? this.t.edition(x) : null);
    if (bouge) carte.addEventListener("dragstart", (ev) => { ev.dataTransfer.setData("text/plain", x.id); ev.dataTransfer.effectAllowed = "move"; });
    return carte;
  }
  vueTableau() {
    if (!this.p.taches.length) return [el("p", { className: "esp-aide" }, "Aucune tâche pour l'instant.")];
    return [el("div", { className: "esp-colonnes" }, ...COLONNES.map(([k, nom, icone]) => {
      const cartes = this.p.taches.filter((x) => this.e(x).etat === k);
      const col = el("section", { className: "esp-colonne esp-col-" + k, dataset: { colonne: k }, "aria-label": nom },
        el("h4", {}, el("span", {}, `${icone} ${nom}`), el("span", { className: "esp-compte" }, String(cartes.length))),
        el("ul", {}, ...cartes.map((x) => this.carte(x))));
      if (this.champs.includes("etat")) {
        col.addEventListener("dragover", (ev) => { if (!this.verrou) { ev.preventDefault(); col.classList.add("survol"); } });
        col.addEventListener("dragleave", () => col.classList.remove("survol"));
        col.addEventListener("drop", (ev) => { ev.preventDefault(); col.classList.remove("survol"); const x = this.p.taches.find((y) => y.id === ev.dataTransfer.getData("text/plain")); if (x && this.e(x).etat !== k) this.regler(x, "etat", k); });
      }
      return col;
    }))];
  }
  vueGantt() {
    if (!this.p.taches.length) return [el("p", { className: "esp-aide" }, "Aucune tâche à planifier pour l'instant.")];
    const n = this.p.seances, s = Array.from({ length: n }, (_, i) => i + 1), auj = this.t.aujourdhui;
    const peutDebut = this.champs.includes("seance"), peutRappel = this.champs.includes("rappel"), modifiable = !this.verrou && (peutDebut || peutRappel);
    const outils = peutDebut && peutRappel ? el("div", { className: "esp-outils", role: "group", "aria-label": "Que pose un clic ?" }, el("span", {}, "Un clic pose :"),
      ...[["seance", "▬ le début de la tâche"], ["rappel", "⏰ un rappel"]].map(([o, nom]) => el("button", { type: "button", className: "expl-outil" + (this.outil === o ? " actif" : ""), "aria-pressed": String(this.outil === o), disabled: this.verrou, dataset: { outil: o, cle: "o" + o }, onclick: () => { this.outil = o; this.dessiner(); } }, nom))) : null;
    const champ = peutDebut && peutRappel ? this.outil : peutDebut ? "seance" : "rappel";
    const jalons = this.t.jalons || [];
    const grille = el("table", { className: "esp-gantt" },
      el("thead", {}, el("tr", {}, el("th", { scope: "col", className: "esp-gantt-nom" }, "Tâche"), ...s.map((k) => el("th", { scope: "col", className: k === auj ? "auj" : "" }, "S" + k, this.etiquette ? el("small", {}, this.etiquette(k)) : null, k === auj ? el("small", {}, "ici") : null)))),
      el("tbody", {}, ...this.p.taches.map((x) => {
        const e = this.e(x), fin = e.seance ? e.seance + (x.duree || 1) - 1 : 0, m = this.membre(e.qui);
        return el("tr", { dataset: { tache: x.id }, className: "esp-ligne-" + e.etat },
          el("th", { scope: "row", className: "esp-gantt-nom" }, el("span", { className: "esp-carte-titre" }, this.pastille(x), el("span", {}, x.nom)), el("small", {}, [pluriel(x.duree || 1, "séance"), this.avant(x), m ? m.nom : ""].filter(Boolean).join(" · "))),
          ...s.map((k) => {
            const pris = e.seance && k >= e.seance && k <= fin;
            return el("td", { className: k === auj ? "auj" : "" }, el(modifiable ? "button" : "span", { type: modifiable ? "button" : undefined, className: "esp-case" + (pris ? ` pris ${this.couleur(e.qui)}` : "") + (k === e.seance ? " debut" : "") + (pris && k === fin ? " fin" : ""), dataset: { seance: String(k), cle: `g${x.id}-${k}` },
              "aria-label": `Séance ${k}` + (pris ? ", occupée" : "") + (e.rappel === k ? ", rappel" : ""), onclick: modifiable ? () => this.regler(x, champ, e[champ] === k ? null : k) : undefined }, e.rappel === k ? "⏰" : ""));
          }));
      }), jalons.length ? el("tr", { className: "esp-jalons" }, el("th", { scope: "row", className: "esp-gantt-nom" }, "Jalons"), ...s.map((k) => { const j = jalons.find((y) => y.seance === k); return el("td", { className: k === auj ? "auj" : "" }, j ? el("span", { className: "esp-jalon", title: j.nom }, "◆") : null); })) : null));
    const depasse = this.p.taches.filter((x) => this.e(x).seance && this.e(x).seance + (x.duree || 1) - 1 > n);
    return [outils, el("div", { className: "esp-gantt-cadre defilement-horizontal" }, el("div", { className: "esp-gantt-pose" }, grille)),
      jalons.length ? el("p", { className: "esp-aide" }, "◆ " + jalons.map((j) => `S${j.seance} : ${j.nom}`).join(" · ")) : null,
      depasse.length ? el("p", { className: "esp-alerte" }, "⚠️ " + depasse.map((x) => `« ${x.nom} » finit à la séance ${this.e(x).seance + x.duree - 1}`).join(", ") + ` : après la fin du projet (séance ${n}).`) : null,
      modifiable ? el("p", { className: "esp-aide" }, champ === "seance" ? "Clique sur la séance où la tâche commence. Un second clic sur la même séance l'enlève." : "Clique sur la séance du rappel. Un second clic l'enlève.") : null];
  }
  /** Flèches des dépendances : de la fin d'une tâche au début de celle qui l'attend (rouge si l'ordre n'est pas respecté). */
  fleches() {
    const pose = this.corps.querySelector(".esp-gantt-pose"); if (!pose) return;
    pose.querySelectorAll("svg").forEach((x) => x.remove());
    const NS = "http://www.w3.org/2000/svg", r0 = pose.getBoundingClientRect(); if (!r0.width) return;
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "esp-fleches"); svg.setAttribute("width", pose.scrollWidth); svg.setAttribute("height", pose.scrollHeight); svg.setAttribute("aria-hidden", "true");
    const cellule = (id, k) => { const n = pose.querySelector(`tr[data-tache="${id}"] [data-seance="${k}"]`); if (!n) return null; const r = n.getBoundingClientRect(); return { g: r.left - r0.left, d: r.right - r0.left, y: r.top - r0.top + r.height / 2 }; };
    this.p.taches.forEach((x) => (x.apres || []).forEach((id) => {
      const a = this.p.taches.find((y) => y.id === id); if (!a || !this.e(a).seance || !this.e(x).seance) return;
      const fin = this.e(a).seance + (a.duree || 1) - 1, de = cellule(id, fin), vers = cellule(x.id, this.e(x).seance); if (!de || !vers) return;
      const ok = this.e(x).seance > fin, c = document.createElementNS(NS, "path"), dy = vers.y > de.y ? 1 : -1, x1 = de.d - 3, x2 = vers.g + 9;
      c.setAttribute("d", x2 >= x1 ? `M${x1} ${de.y} H${x2} V${vers.y - dy * 13} m-4 ${-dy * 5} l4 ${dy * 5} l4 ${-dy * 5}` : `M${x1} ${de.y} v${dy * 17} H${x2} V${vers.y - dy * 13} m-4 ${-dy * 5} l4 ${dy * 5} l4 ${-dy * 5}`);
      c.setAttribute("class", ok ? "" : "faux"); svg.append(c);
    }));
    pose.append(svg);
  }
  vueJournal() {
    const nomTache = (id) => { const x = this.p.taches.find((y) => y.id === id); return x ? `${this.lettre(x)} · ${x.nom}` : "Tout le projet"; };
    const notes = this.p.journal.length ? el("ul", { className: "esp-notes" }, ...this.p.journal.map((n, i) => ({ n, i })).reverse().map(({ n, i }) => el("li", { className: "esp-note", dataset: { genre: n.genre } },
      el("div", { className: "esp-note-tete" }, el("strong", {}, (GENRES.find(([g]) => g === n.genre) || [0, "📝 Note"])[1]), el("small", {}, nomTache(n.tache)), n.le ? el("small", {}, `${n.auteur || "Équipe"}, ${new Date(n.le).toLocaleDateString("fr-BE", { day: "numeric", month: "short" })}`) : null),
      el("p", {}, n.texte), this.verrou || this.onOp ? null : el("button", { type: "button", className: "expl-outil", "aria-label": "Supprimer cette note", onclick: () => { this.p.journal.splice(i, 1); this.dessiner(); this.onChange(); } }, "🗑 Supprimer"))))
      : el("p", { className: "esp-aide" }, "Le journal de bord est vide. Chaque note est une trace datée : avancement, problème, décision, résultat d'un test, source utilisée.");
    if (this.verrou) return [notes];
    const texte = el("textarea", { className: "esp-champ", rows: 3, maxLength: 300, placeholder: "Ta note, en une ou deux phrases…", "aria-label": "Texte de la note", dataset: { cle: "note" }, oninput: (ev) => { this.brouillon.texte = ev.target.value; } });
    texte.value = this.brouillon.texte; texte.setAttribute("spellcheck", "false");
    return [el("form", { className: "esp-formulaire", onsubmit: (ev) => { ev.preventDefault(); const b = this.brouillon, txt = b.texte; b.texte = ""; if (!this.agir({ type: "note", genre: b.genre, tache: b.tache, texte: txt }, "Note ajoutée au journal de bord.")) b.texte = txt; } },
      el("div", { className: "esp-reglages" },
        el("label", { className: "esp-reglage" }, el("span", {}, "Genre de note"), el("select", { className: "esp-champ", dataset: { champ: "genre", cle: "genre" }, onchange: (ev) => { this.brouillon.genre = ev.target.value; } }, ...this.genres.map(([g, nom]) => el("option", { value: g, selected: g === this.brouillon.genre }, nom)))),
        el("label", { className: "esp-reglage" }, el("span", {}, "Tâche concernée"), el("select", { className: "esp-champ", dataset: { champ: "tacheNote", cle: "tacheNote" }, onchange: (ev) => { this.brouillon.tache = ev.target.value; } }, el("option", { value: "", selected: !this.brouillon.tache }, "Tout le projet"), ...this.p.taches.map((x) => el("option", { value: x.id, selected: x.id === this.brouillon.tache }, `${this.lettre(x)} · ${x.nom}`))))),
      texte, el("button", { type: "submit", className: "expl-outil esp-ajouter" }, "➕ Ajouter au journal")), notes];
  }
  // ------------------------------------------------------------------ démonstrations : { action: onglet | regler | note, … }
  async jouerPas(p) {
    const montrer = (v) => { if (this.vues.includes(v)) this.vue = v; }, verrou = this.verrou;
    this.verrou = false;
    try {
      const x = this.p.taches.find((y) => y.id === p.tache);
      if (p.action === "onglet") { montrer(p.valeur); this.dessiner(); }
      else if (p.action === "regler" && x) { montrer(p.champ === "seance" || p.champ === "rappel" ? "gantt" : "tableau"); this.regler(x, p.champ, p.valeur); }
      else if (p.action === "note") { montrer("journal"); this.agir({ type: "note", genre: p.genre, tache: p.tache || "", texte: p.note }, "Note ajoutée au journal de bord."); }
    } finally { this.verrou = verrou; this.dessiner(); }
    const n = p.action === "note" ? this.noeud.querySelector(".esp-note") : p.tache ? this.noeud.querySelector(`.esp-corps [data-tache="${p.tache}"]`) : null;
    if (n) n.classList.add("esp-pointe");
  }
}
export function activiteEspace(t, opts) {
  const p = new EspaceProjet(t, { onChange: opts.onChange });
  return { noeud: p.noeud, valeur: () => p.valeur(), restaurer: (v) => p.restaurer(v), verrouiller: (oui) => p.verrouiller(oui), reinitialiser: () => p.reinitialiser(), detruire: () => p.detruire(), espace: p };
}
