// projet.js — Tableau de bord d'un projet d'équipe (galaxie des 4e ; unité 4 du référentiel : projet collaboratif).
// Un outil collaboratif simulé, comme ceux qu'une équipe utilise en ligne : la liste des tâches (phase, responsable, état),
// le planning par séance et le journal de bord (les traces du travail). Aucune vraie équipe derrière : tout se passe dans la page.
//   t.membres = [{ id, nom, icone, atouts: [...] }]
//   t.taches  = [{ id, nom, duree (en séances), atout (compétence utile), apres: [ids des tâches à finir avant] }]
//   t.vues    = parmi taches, planning, journal ; t.champs = parmi phase, qui, etat (réglages visibles dans la vue des tâches)
//   t.seances = nombre de séances du planning ; t.depart = état de départ ; t.genres = genres de notes proposés au journal
//   t.controle = { titre, cahier: [{ id, texte }], produit: { langage, code, monde, capteurs } } : vue « Contrôle final ». L'élève lance le
//   produit de l'équipe dans le simulateur (programme en lecture seule), puis donne son verdict pour chaque exigence du cahier des charges.
// Réponse : { taches: { id: { phase: 0|1|2|null, qui, seance, etat: afaire|encours|fini } }, journal: [{ genre, tache, texte }],
//             controle: { idExigence: "ok" | "ko" } (seulement s'il y a un contrôle, et dès le premier verdict) }
// (corrigée par TheorieEngine, type « projet »). Tout se fait au clic ou au clavier.
import { el, chargerCss } from "../../../noyau/js/outils.js";
import { Atelier } from "./atelier.js";

export const PHASES = ["Préparation", "Développement", "Clôture"];
const ETATS = [["afaire", "À faire"], ["encours", "En cours"], ["fini", "Terminé"]];
const GENRES = [["avancement", "📈 État d'avancement"], ["probleme", "⚠️ Problème rencontré"], ["decision", "🤝 Décision de l'équipe"], ["source", "©️ Source utilisée"], ["bilan", "🔎 Bilan du projet"]];
const VUES = { taches: "📋 Tâches", planning: "📅 Planning", journal: "📓 Journal de bord", controle: "✅ Contrôle final" };
const VERDICTS = [["ok", "✅ Respectée"], ["ko", "❌ Non respectée"]];
const LETTRES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const copie = (x) => JSON.parse(JSON.stringify(x));
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;

export class TableauProjet {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.lectureSeule = lectureSeule; this.verrou = lectureSeule;
    this.membres = t.membres || []; this.taches = t.taches || [];
    this.champs = t.champs || ["phase", "qui", "etat"];
    this.controle = t.controle && Array.isArray(t.controle.cahier) && t.controle.cahier.length ? t.controle : null;
    this.vues = (Array.isArray(t.vues) ? t.vues : Object.keys(VUES)).filter((v) => VUES[v] && (v !== "controle" || this.controle));
    this.seances = Math.max(1, Math.min(12, Number(t.seances) || 6));
    this.genres = GENRES.filter(([g]) => !t.genres || t.genres.includes(g));
    this.vue = this.vues[0];
    this.etat = this.completer(t.depart);
    this.brouillon = { genre: this.genres[0][0], tache: "", texte: "" };
    this.avancement = el("span", { className: "proj-avancement" });
    this.equipe = el("div", { className: "proj-equipe" });
    this.onglets = el("div", { className: "gt-onglets proj-onglets", role: "tablist" });
    this.corps = el("div", { className: "proj-corps" });
    this.statut = el("div", { className: "expl-statut", role: "status" });
    // Le produit à contrôler garde sa place hors de la zone redessinée : son simulateur ne doit pas être reconstruit à chaque clic
    this.atelier = null; this.montage = null;
    this.zoneProduit = el("div", { className: "proj-produit", hidden: true });
    if (this.controle && this.vues.includes("controle")) {
      const p = this.controle.produit || {};
      this.atelier = new Atelier({ langage: p.langage || "makecode", depart: p.code || "", monde: p.monde || {}, capteurs: p.capteurs }, { lectureSeule: true });
      this.zoneProduit.append(
        el("p", { className: "proj-aide" }, "Lance le produit de l'équipe, observe-le et relis son programme. Chaque exigence du cahier des charges est-elle respectée ? Donne ton verdict, point par point."),
        el("p", { className: "proj-produit-titre" }, "🔎 Le produit à contrôler : " + (this.controle.titre || "le programme de l'équipe")), this.atelier.noeud);
    }
    this.noeud = el("div", { className: "fenetre proj" + (lectureSeule ? " proj-lecture" : "") },
      el("div", { className: "fenetre-barre" }, el("span", { className: "fenetre-titre" }, "🛰️ " + (t.nomProjet || "Tableau de mission") + " · espace de l'équipe"), this.avancement),
      this.equipe, this.onglets, this.zoneProduit, this.corps, el("div", { className: "gt-pied proj-pied" }, this.statut));
    this.dire("Tout ce que l'équipe règle ici est enregistré et visible par tous ses membres.");
    this.dessiner();
  }

  // ------------------------------------------------------------------ état
  completer(v) {
    const src = (v && typeof v === "object" && v.taches) || {}, taches = {};
    this.taches.forEach((x) => {
      const d = src[x.id] || {};
      taches[x.id] = { phase: [0, 1, 2].includes(d.phase) ? d.phase : null, qui: this.membres.some((m) => m.id === d.qui) ? d.qui : "", seance: Number.isInteger(d.seance) && d.seance >= 1 && d.seance <= this.seances ? d.seance : null, etat: ETATS.some(([e]) => e === d.etat) ? d.etat : "afaire" };
    });
    const journal = (Array.isArray(v && v.journal) ? v.journal : []).filter((n) => n && typeof n === "object").slice(0, 30).map((n) => ({ genre: String(n.genre || ""), tache: String(n.tache || ""), texte: String(n.texte || "").slice(0, 300) }));
    if (!this.controle) return { taches, journal };
    const verdicts = (v && typeof v === "object" && v.controle) || {}, controle = {};
    this.controle.cahier.forEach((x) => { if (verdicts[x.id] === "ok" || verdicts[x.id] === "ko") controle[x.id] = verdicts[x.id]; });
    return { taches, journal, controle };
  }
  /** Sans verdict, la réponse garde la forme d'un tableau sans contrôle (comme le moteur de correction). */
  valeur() { const e = copie(this.etat); if (e.controle && !Object.keys(e.controle).length) delete e.controle; return e; }
  /** Prépare le simulateur du produit à contrôler (une seule fois, quand la vue « Contrôle final » s'affiche). */
  monter(tout) {
    if (!this.atelier || (!tout && this.vue !== "controle")) return Promise.resolve();
    this.montage = this.montage || chargerCss("modules/programmation/css/programmation.css").then(() => this.atelier.monter());
    return this.montage;
  }
  detruire() { if (this.atelier) this.atelier.detruire(); }
  restaurer(v) { if (v && typeof v === "object") { this.etat = this.completer(v); this.dessiner(); } }
  verrouiller(oui) { this.verrou = oui || this.lectureSeule; this.dessiner(); }
  reinitialiser() { this.etat = this.completer(this.t.depart); this.brouillon.texte = ""; this.dire("Le tableau est revenu à son état de départ."); this.dessiner(); }
  dire(texte) { this.statut.textContent = texte; }
  membre(id) { return this.membres.find((m) => m.id === id) || null; }
  rang(id) { return this.membres.findIndex((m) => m.id === id); }
  charges() { const c = Object.fromEntries(this.membres.map((m) => [m.id, 0])); this.taches.forEach((x) => { const q = this.etat.taches[x.id].qui; if (c[q] !== undefined) c[q] += Number(x.duree) || 1; }); return c; }
  change() { this.dessiner(); this.onChange(); }

  // ------------------------------------------------------------------ actions
  regler(id, champ, valeur) {
    const e = this.etat.taches[id], x = this.taches.find((y) => y.id === id);
    if (!e || this.verrou) return;
    if (champ === "phase") { e.phase = valeur === "" || valeur === null ? null : Number(valeur); this.dire(e.phase === null ? `« ${x.nom} » n'a plus de phase.` : `« ${x.nom} » est rangée dans la phase ${e.phase + 1}, ${PHASES[e.phase]}.`); }
    if (champ === "qui") { e.qui = valeur || ""; const m = this.membre(e.qui); this.dire(m ? `${m.nom} est responsable de « ${x.nom} ».` : `« ${x.nom} » n'a plus de responsable.`); }
    if (champ === "etat") { e.etat = valeur; this.dire(`« ${x.nom} » : ${ETATS.find(([k]) => k === valeur)[1].toLowerCase()}.`); }
    if (champ === "seance") { e.seance = valeur === null || e.seance === valeur ? null : Number(valeur); this.dire(e.seance === null ? `« ${x.nom} » n'est plus au planning.` : `« ${x.nom} » commence à la séance ${e.seance}` + ((x.duree || 1) > 1 ? ` et dure ${x.duree} séances.` : ".")); }
    this.change();
  }
  ajouterNote(genre, tache, texte) {
    texte = String(texte || "").trim().slice(0, 300);
    if (this.verrou) return false;
    if (texte.length < 3) { this.dire("Écris d'abord ta note : une phrase qui dit ce qui s'est passé."); return false; }
    if (this.etat.journal.length >= 30) { this.dire("Le journal est plein : supprime une note."); return false; }
    this.etat.journal.push({ genre, tache: tache || "", texte });
    this.brouillon.texte = "";
    this.dire("Note ajoutée au journal de bord : toute l'équipe peut la lire.");
    this.change();
    return true;
  }
  supprimerNote(i) { if (this.verrou) return; this.etat.journal.splice(i, 1); this.dire("Note supprimée."); this.change(); }
  /** Verdict du contrôle final pour une exigence : « ok », « ko », ou rien pour l'effacer (second clic sur le même bouton). */
  juger(id, verdict) {
    const x = this.controle && this.controle.cahier.find((y) => y.id === id);
    if (!x || this.verrou) return;
    const c = { ...this.etat.controle };
    if (c[id] === verdict || !verdict) delete c[id]; else c[id] = verdict;
    this.etat = this.completer({ ...this.etat, controle: c });
    const n = this.controle.cahier.indexOf(x) + 1, v = this.etat.controle[id];
    this.dire(v ? `Exigence ${n} : ${v === "ok" ? "respectée" : "non respectée"}.` : `Exigence ${n} : verdict effacé.`);
    this.change();
  }

  // ------------------------------------------------------------------ dessin
  dessiner() {
    // Le dessin est refait à chaque réglage : on rend ensuite le focus à la même commande (clavier)
    const actif = this.noeud && this.noeud.contains(document.activeElement) ? document.activeElement : null, d = actif ? actif.dataset : {};
    const hote = actif && actif.closest("[data-tache]");
    const exigence = actif && actif.closest("[data-exigence]");
    const cle = d.verdict && exigence ? `[data-exigence="${exigence.dataset.exigence}"] [data-verdict="${d.verdict}"]`
      : d.seance && hote ? `[data-tache="${hote.dataset.tache}"] [data-seance="${d.seance}"]` : d.champ ? `[data-champ="${d.champ}"]` + (d.tache ? `[data-tache="${d.tache}"]` : "") : d.vue ? `[data-vue="${d.vue}"]` : "";
    this.redessiner();
    const suite = cle && this.noeud.querySelector(cle);
    if (suite && !suite.disabled) suite.focus({ preventScroll: true });
  }
  redessiner() {
    const finies = this.taches.filter((x) => this.etat.taches[x.id].etat === "fini").length;
    this.avancement.textContent = this.champs.includes("etat") || finies ? `${finies} / ${this.taches.length} terminée${finies > 1 ? "s" : ""}` : "";
    this.dessinerEquipe();
    this.onglets.hidden = this.vues.length < 2;
    this.onglets.replaceChildren(...this.vues.map((v) => el("button", { type: "button", role: "tab", className: "gt-onglet" + (v === this.vue ? " actif" : ""), "aria-selected": String(v === this.vue), dataset: { vue: v },
      onclick: () => { this.vue = v; this.dessiner(); } }, VUES[v])));
    this.zoneProduit.hidden = this.vue !== "controle";
    if (this.vue === "controle" && this.noeud.isConnected) this.monter();
    this.corps.replaceChildren(...{ taches: () => this.vueTaches(), planning: () => this.vuePlanning(), journal: () => this.vueJournal(), controle: () => this.vueControle() }[this.vue]().filter(Boolean));
  }
  dessinerEquipe() {
    const ch = this.charges(), max = Math.max(1, ...Object.values(ch)), total = this.taches.reduce((s, x) => s + (Number(x.duree) || 1), 0);
    this.equipe.replaceChildren(...this.membres.map((m, i) => el("div", { className: "proj-membre", dataset: { membre: m.id } },
      el("span", { className: `proj-avatar proj-c${i % 5}`, "aria-hidden": "true" }, m.icone || "🧑‍🚀"),
      el("span", { className: "proj-membre-texte" }, el("strong", {}, m.nom), (m.atouts || []).length ? el("small", {}, "Atouts : " + m.atouts.join(", ")) : null,
        el("span", { className: "proj-charge", title: `Charge de ${m.nom}` }, el("span", { className: "proj-jauge", "aria-hidden": "true" }, el("span", { className: `proj-c${i % 5}`, style: `width:${Math.round(100 * ch[m.id] / Math.max(max, Math.ceil(total / Math.max(1, this.membres.length))))}%` })),
          el("small", { className: "proj-charge-texte" }, ch[m.id] ? `${pluriel(ch[m.id], "séance")} de travail` : "aucune tâche"))))));
  }
  lettre(x) { return LETTRES[this.taches.indexOf(x)] || "?"; }
  infos(x) {
    const avant = (x.apres || []).map((id) => this.taches.find((y) => y.id === id)).filter(Boolean);
    return el("p", { className: "proj-infos" },
      el("span", {}, "⏱ " + pluriel(Number(x.duree) || 1, "séance")),
      x.atout ? el("span", {}, "🎯 atout utile : " + x.atout) : null,
      avant.length ? el("span", {}, "⛓ après : " + avant.map((y) => `${this.lettre(y)} (${y.nom})`).join(", ")) : null);
  }
  liste(x, champ, nom, options, valeur) {
    return el("label", { className: "proj-reglage" }, el("span", {}, nom),
      el("select", { className: "proj-champ", disabled: this.verrou, dataset: { champ, tache: x.id }, onchange: (e) => this.regler(x.id, champ, e.target.value) },
        ...options.map(([v, texte]) => el("option", { value: v, selected: String(valeur) === String(v) }, texte))));
  }
  vueTaches() {
    return [el("ul", { className: "proj-taches" }, ...this.taches.map((x) => {
      const e = this.etat.taches[x.id], m = this.membre(e.qui);
      return el("li", { className: "proj-tache proj-etat-" + e.etat, dataset: { tache: x.id } },
        el("div", { className: "proj-tache-titre" }, el("span", { className: "proj-lettre" + (m ? ` proj-c${this.rang(m.id) % 5}` : ""), "aria-hidden": "true" }, this.lettre(x)), el("strong", {}, x.nom)),
        this.infos(x),
        el("div", { className: "proj-reglages" },
          this.champs.includes("phase") ? this.liste(x, "phase", "Phase", [["", "à choisir…"], ...PHASES.map((p, i) => [i, `${i + 1}. ${p}`])], e.phase === null ? "" : e.phase) : e.phase !== null ? el("span", { className: "proj-fixe" }, `Phase ${e.phase + 1} · ${PHASES[e.phase]}`) : null,
          this.champs.includes("qui") ? this.liste(x, "qui", "Responsable", [["", "à choisir…"], ...this.membres.map((mm) => [mm.id, mm.nom])], e.qui) : m ? el("span", { className: "proj-fixe" }, `${m.icone || "🧑‍🚀"} ${m.nom}`) : null,
          this.champs.includes("etat") ? this.liste(x, "etat", "État", ETATS, e.etat) : null));
    }))];
  }
  vuePlanning() {
    const n = this.seances, tete = Array.from({ length: n }, (_, i) => i + 1);
    const lignes = this.taches.map((x) => {
      const e = this.etat.taches[x.id], m = this.membre(e.qui), duree = Number(x.duree) || 1, fin = e.seance === null ? null : e.seance + duree - 1;
      return el("li", { className: "proj-ligne", dataset: { tache: x.id } },
        el("div", { className: "proj-tache-titre" }, el("span", { className: "proj-lettre" + (m ? ` proj-c${this.rang(m.id) % 5}` : ""), "aria-hidden": "true" }, this.lettre(x)), el("strong", {}, x.nom), m ? el("small", {}, `${m.icone || "🧑‍🚀"} ${m.nom}`) : null),
        this.infos(x),
        el("div", { className: "proj-cases", role: "group", "aria-label": `Séance de début de « ${x.nom} »` }, ...tete.map((s) => {
          const pris = e.seance !== null && s >= e.seance && s <= fin;
          return el("button", { type: "button", className: "proj-case" + (pris ? ` pris proj-c${m ? this.rang(m.id) % 5 : 5}` : "") + (s === e.seance ? " debut" : ""), disabled: this.verrou, "aria-pressed": String(s === e.seance),
            "aria-label": `Séance ${s}` + (pris ? " (occupée par cette tâche)" : ""), dataset: { seance: s }, onclick: () => this.regler(x.id, "seance", s) }, String(s));
        }), fin !== null && fin > n ? el("span", { className: "proj-depasse" }, `→ finit à la séance ${fin}`) : null));
    });
    // Qui travaille à quelle séance : une lettre par tâche, pour repérer d'un coup d'œil les séances trop chargées
    const occupe = (m, s) => this.taches.filter((x) => { const e = this.etat.taches[x.id]; return e.qui === m.id && e.seance !== null && s >= e.seance && s <= e.seance + (Number(x.duree) || 1) - 1; }).map((x) => this.lettre(x)).join(" ");
    const bilan = el("div", { className: "defilement-horizontal" }, el("table", { className: "proj-bilan" },
      el("caption", {}, "Qui travaille à chaque séance ?"),
      el("thead", {}, el("tr", {}, el("th", { scope: "col" }, "Séance"), ...tete.map((s) => el("th", { scope: "col" }, String(s))))),
      el("tbody", {}, ...this.membres.map((m, i) => el("tr", {}, el("th", { scope: "row" }, `${m.icone || "🧑‍🚀"} ${m.nom}`), ...tete.map((s) => { const o = occupe(m, s); return el("td", { className: o ? `proj-c${i % 5}` : "" }, o); }))))));
    return [el("p", { className: "proj-aide" }, `Clique sur la séance où chaque tâche commence (le projet dure ${pluriel(n, "séance")}). Clique une seconde fois pour l'enlever du planning.`), el("ul", { className: "proj-taches proj-planning" }, ...lignes), bilan];
  }
  vueJournal() {
    const nomTache = (id) => { const x = this.taches.find((y) => y.id === id); return x ? `${this.lettre(x)} · ${x.nom}` : "Tout le projet"; };
    const notes = this.etat.journal.length ? el("ul", { className: "proj-notes" }, ...this.etat.journal.map((n, i) => el("li", { className: "proj-note", dataset: { genre: n.genre } },
      el("div", { className: "proj-note-tete" }, el("strong", {}, (GENRES.find(([g]) => g === n.genre) || [0, "📝 Note"])[1]), el("small", {}, nomTache(n.tache))),
      el("p", {}, n.texte),
      this.verrou ? null : el("button", { type: "button", className: "expl-outil proj-oter", "aria-label": "Supprimer cette note", onclick: () => this.supprimerNote(i) }, "🗑 Supprimer"))))
      : el("p", { className: "proj-aide" }, "Le journal de bord est vide. Chaque note est une trace : elle dit où en est le projet, ce qui a été décidé et d'où viennent les ressources utilisées.");
    if (this.verrou) return [notes];
    const texte = el("textarea", { className: "proj-champ proj-texte", rows: 3, maxLength: 300, placeholder: "Ta note, en une ou deux phrases…", "aria-label": "Texte de la note", oninput: (e) => { this.brouillon.texte = e.target.value; } });
    texte.value = this.brouillon.texte;
    texte.setAttribute("spellcheck", "false");
    const formulaire = el("form", { className: "proj-formulaire", onsubmit: (e) => { e.preventDefault(); this.ajouterNote(this.brouillon.genre, this.brouillon.tache, this.brouillon.texte); } },
      el("div", { className: "proj-reglages" },
        el("label", { className: "proj-reglage" }, el("span", {}, "Genre de note"), el("select", { className: "proj-champ", dataset: { champ: "genre" }, onchange: (e) => { this.brouillon.genre = e.target.value; } },
          ...this.genres.map(([g, nom]) => el("option", { value: g, selected: g === this.brouillon.genre }, nom)))),
        el("label", { className: "proj-reglage" }, el("span", {}, "Tâche concernée"), el("select", { className: "proj-champ", dataset: { champ: "tacheNote" }, onchange: (e) => { this.brouillon.tache = e.target.value; } },
          el("option", { value: "", selected: !this.brouillon.tache }, "Tout le projet"), ...this.taches.map((x) => el("option", { value: x.id, selected: x.id === this.brouillon.tache }, `${this.lettre(x)} · ${x.nom}`))))),
      texte, el("button", { type: "submit", className: "expl-outil proj-ajouter" }, "➕ Ajouter au journal"));
    return [notes, formulaire];
  }

  /** Contrôle final : la fiche de contrôle, une ligne par exigence du cahier des charges (le produit est affiché juste au-dessus). */
  vueControle() {
    const cahier = this.controle.cahier, verdicts = this.etat.controle, faits = cahier.filter((x) => verdicts[x.id]).length;
    return [el("p", { className: "proj-produit-titre" }, "📋 La fiche de contrôle : le cahier des charges, point par point"),
      el("ol", { className: "proj-exigences" }, ...cahier.map((x, i) => el("li", { className: "proj-exigence" + (verdicts[x.id] ? " proj-verdict-" + verdicts[x.id] : ""), dataset: { exigence: x.id } },
        el("div", { className: "proj-tache-titre" }, el("span", { className: "proj-lettre", "aria-hidden": "true" }, String(i + 1)), el("strong", {}, x.texte)),
        el("div", { className: "proj-verdicts", role: "group", "aria-label": `Verdict pour l'exigence ${i + 1}` }, ...VERDICTS.map(([v, nom]) =>
          el("button", { type: "button", className: "proj-verdict" + (verdicts[x.id] === v ? " actif" : ""), disabled: this.verrou, "aria-pressed": String(verdicts[x.id] === v), dataset: { verdict: v }, onclick: () => this.juger(x.id, v) }, nom)))))),
      el("p", { className: "proj-aide proj-controle-bilan" }, `${pluriel(faits, "exigence")} contrôlée${faits > 1 ? "s" : ""} sur ${cahier.length}.` + (faits === cahier.length ? " Contrôle terminé : le bilan du produit peut s'écrire." : ""))];
  }

  // ------------------------------------------------------------------ démonstrations des leçons
  /** Étape : { action: onglet (valeur) | regler (tache, champ, valeur) | note (genre, tache, texte) | lancer (le produit) | verdict (exigence, verdict) }. */
  async jouerPas(p, signal, attendre) {
    const montrer = (vue) => { if (this.vues.includes(vue) && this.vue !== vue) { this.vue = vue; this.dessiner(); } };
    const pointer = (sel) => { const n = this.noeud.querySelector(sel); if (n) { n.classList.add("proj-pointe"); n.scrollIntoView && n.scrollIntoView({ block: "nearest" }); } };
    const libre = this.verrou; this.verrou = false;
    try {
      if (p.action === "onglet") montrer(p.valeur);
      else if (p.action === "regler") { montrer(p.champ === "seance" ? "planning" : "taches"); this.regler(p.tache, p.champ, p.valeur); }
      else if (p.action === "note") { montrer("journal"); this.etat.journal.push({ genre: p.genre, tache: p.tache || "", texte: String(p.note || p.texte || "") }); this.dire("Note ajoutée au journal de bord : toute l'équipe peut la lire."); }
      else if (p.action === "lancer" && this.atelier) { montrer("controle"); await this.monter(true); this.atelier.lancer(); this.dire("Le produit est lancé : on observe, sans rien corriger pour l'instant."); }
      else if (p.action === "verdict" && this.controle) { montrer("controle"); this.juger(p.exigence, p.verdict); }
    } finally { this.verrou = libre; this.dessiner(); }
    // Le vol se regarde en entier, quelle que soit la vitesse de la démonstration : on attend la fin du programme (une minute au plus)
    if (p.action === "lancer" && this.atelier) for (let i = 0; i < 300 && this.atelier.noeud.classList.contains("en-cours") && !(signal && signal.annule); i++) await new Promise((ok) => setTimeout(ok, 200));
    if (p.action === "verdict") pointer(`.proj-exigence[data-exigence="${p.exigence}"]`);
    if (p.action === "regler") pointer(p.champ === "seance" ? `.proj-ligne[data-tache="${p.tache}"]` : `.proj-tache[data-tache="${p.tache}"]`);
    if (p.action === "note") pointer(".proj-note:last-child");
  }
}

/** Fabrique pour activites.js (type « projet »). */
export function activiteProjet(t, opts) {
  const p = new TableauProjet(t, { onChange: opts.onChange });
  return { noeud: p.noeud, valeur: () => p.valeur(), restaurer: (v) => p.restaurer(v), verrouiller: (oui) => p.verrouiller(oui), reinitialiser: () => p.reinitialiser(), monter: () => p.monter(), detruire: () => p.detruire(), projet: p };
}
