// sauvegarde.js — Plan de sauvegarde (planète Sécurité, galaxie des 4e ; unité 8 du référentiel : choisir une stratégie de sauvegarde).
// L'élève décide, pour chaque donnée, QUOI copier, OÙ (sur quel support, dans quel lieu) et À QUEL RYTHME. Le banc d'essai fait
// ensuite subir quatre sinistres à son plan (fichier effacé par erreur, panne du disque, rançongiciel, incendie ou vol) et montre
// ce qui se récupère, depuis quel support, et combien de jours de travail seraient perdus. Aucun nom de marque.
//   t.donnees  = [{ id, nom, icone, taille (Go), change (jours entre deux modifications : 1, 7 ou 30 ; rien = ne change plus),
//                   precieux (false : se retélécharge, inutile de le sauvegarder), note }]
//   t.supports = [{ id, nom, icone, lieu ("sur place" | "ailleurs" | "en ligne"), capacite (Go), prix (crédits), rythmes [jours permis],
//                   manuel (copie lancée à la main), branche (toujours relié à l'ordinateur), miroir (synchronisation), versions, note }]
//   t.sinistres (par défaut les quatre), t.budget (crédits), t.medailles { or, argent } (mission budget : le plan le moins cher gagne),
//   t.regle321 (true : chaque donnée irremplaçable affiche où elle en est de la règle 3-2-1 ; un simple miroir ne compte pas)
// Réponse : { copies: { idDonnee: { idSupport: jours entre deux copies } } } (corrigée par TheorieEngine, type « sauvegarde »).
// Tout se règle au clic ou au clavier (listes déroulantes et boutons).
import { el } from "../../../noyau/js/outils.js";

const S = () => window.TheorieEngine.sauvegarde;
const RYTHMES = { 0: "en continu", 1: "chaque jour", 7: "chaque semaine", 30: "chaque mois" };
export const SINISTRES = {
  erreur: { icone: "🗑️", nom: "Fichier effacé par erreur", court: "Effacé", recit: "Tu as effacé le fichier d'origine par erreur, et tu t'en aperçois trop tard : la corbeille est déjà vidée." },
  panne: { icone: "💥", nom: "Panne du disque", court: "Panne", recit: "Le disque de l'ordinateur ne répond plus : tout ce qu'il contenait est perdu." },
  rancon: { icone: "🔒", nom: "Rançongiciel", court: "Rançon", recit: "Un rançongiciel a chiffré l'ordinateur, et tout ce qui lui était relié à ce moment-là." },
  lieu: { icone: "🔥", nom: "Incendie, inondation ou vol", court: "Incendie", recit: "Tout ce qui se trouvait sur place a disparu : l'ordinateur, et les supports rangés près de lui." },
};
const RAISONS = { erreur: "l'effacement y a été recopié aussitôt", rancon: "relié à l'ordinateur, il a été chiffré lui aussi", lieu: "il se trouvait sur place" };
const LIEUX = { "sur place": "📍 Sur place", ailleurs: "🧭 Dans un autre lieu", "en ligne": "☁️ En ligne" };
const MEDAILLES = { bronze: "🥉 de bronze", argent: "🥈 d'argent", or: "🥇 d'or" };
const copie = (x) => JSON.parse(JSON.stringify(x));
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const virgule = (x) => String(Math.round(x * 10) / 10).replace(".", ",");
/** Taille lisible : 0,5 → « 500 Mo », 40 → « 40 Go ». */
export const taille = (go) => (go > 0 && go < 1 ? `${Math.round(go * 1000)} Mo` : `${virgule(go)} Go`);
/** Ce que coûte la reprise depuis une copie vieille de « j » jours. Une donnée qui ne change plus se retrouve entière, quelle que soit la date de la copie. */
const perte = (j, donnee) => (j === 0 ? "sans rien perdre" : !donnee.change ? "sans rien perdre : cette donnée ne change plus" : j === 1 ? "au pire, 1 jour de travail perdu" : `au pire, ${j} jours de travail perdus`);

export class PlanSauvegarde {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.lectureSeule = lectureSeule; this.verrou = lectureSeule;
    this.donnees = t.donnees || []; this.supports = t.supports || [];
    this.sinistres = S().sinistres(t);
    this.etat = this.completer(t.depart);
    this.sinistre = null; // sinistre détaillé dans le banc d'essai
    this.record = el("span", { className: "sauv-record" });
    this.bandeauMission = t.medailles && !lectureSeule ? el("p", { className: "sauv-mission" },
      el("strong", {}, "🏁 Mission budget"), el("span", {}, "🥉 un plan qui tient"), el("span", {}, `🥈 ${t.medailles.argent} crédits au plus`), el("span", {}, `🥇 ${t.medailles.or} crédits au plus`), this.record) : null;
    this.compteurs = el("span", { className: "sauv-compteurs" });
    this.zoneSupports = el("ul", { className: "sauv-supports" });
    this.zoneDonnees = el("ul", { className: "sauv-donnees" });
    this.banc = el("section", { className: "sauv-banc" });
    this.statut = el("div", { className: "expl-statut", role: "status" });
    this.noeud = el("div", { className: "fenetre sauv" + (lectureSeule ? " sauv-lecture" : "") },
      el("div", { className: "fenetre-barre" }, el("span", { className: "fenetre-titre" }, "🛟 " + (t.nomPlan || "Plan de sauvegarde")), this.compteurs),
      this.bandeauMission,
      el("div", { className: "sauv-corps" },
        el("h4", { className: "sauv-titre" }, "1. Les supports disponibles"), this.zoneSupports,
        el("h4", { className: "sauv-titre" }, "2. Tes données : où les copier, et à quel rythme ?"), this.zoneDonnees,
        this.banc),
      el("div", { className: "gt-pied sauv-pied" }, this.statut));
    this.dire("Pour chaque donnée, choisis les supports qui en gardent une copie. Puis teste ton plan au banc d'essai.");
    this.dessiner();
  }

  // ------------------------------------------------------------------ état
  /** Rythmes permis par un support, du plus espacé au plus fréquent. */
  rythmes(s) { return (Array.isArray(s.rythmes) && s.rythmes.length ? s.rythmes : S().RYTHMES).filter((j) => RYTHMES[j] !== undefined).slice().sort((a, b) => b - a); }
  /** État complet et toujours rangé de la même façon : les données puis les supports, dans l'ordre de l'activité. */
  completer(v) {
    const src = (v && typeof v === "object" && v.copies) || {}, copies = {};
    this.donnees.forEach((d) => {
      const e = {};
      this.supports.forEach((s) => { const j = (src[d.id] || {})[s.id]; if (Number.isInteger(j) && this.rythmes(s).includes(j)) e[s.id] = j; });
      if (Object.keys(e).length) copies[d.id] = e;
    });
    return { copies };
  }
  valeur() { return copie(this.etat); }
  restaurer(v) { if (v && typeof v === "object") { this.etat = this.completer(v); this.dessiner(); } }
  verrouiller(oui) { this.verrou = oui || this.lectureSeule; this.dessiner(); }
  reinitialiser() { this.etat = this.completer(this.t.depart); this.sinistre = null; this.dire("Le plan est revenu à son état de départ."); this.dessiner(); }
  dire(texte) { this.statut.textContent = texte; }
  bilan() { return S().bilan(this.t, this.etat); }
  /** Jours de travail qu'on accepte de perdre pour cette donnée : le rythme auquel elle change (un mois si elle ne change plus). */
  tolerance(d) { return d.change || 30; }
  /** Meilleure médaille déjà gagnée (mission budget). */
  montrerRecord(niveau) {
    if (!this.bandeauMission) return;
    this.record.textContent = niveau && MEDAILLES[niveau] ? "Ton record : " + MEDAILLES[niveau] : "";
    this.record.dataset.niveau = niveau || "";
  }

  // ------------------------------------------------------------------ actions
  /** Règle la copie d'une donnée sur un support : jours entre deux copies, ou null pour ne pas la copier là. */
  regler(idDonnee, idSupport, jours) {
    const d = this.donnees.find((x) => x.id === idDonnee), s = this.supports.find((x) => x.id === idSupport);
    if (!d || !s || this.verrou) return;
    const e = copie(this.etat.copies);
    e[d.id] = e[d.id] || {};
    if (jours === null || jours === "" || !this.rythmes(s).includes(Number(jours))) delete e[d.id][s.id]; else e[d.id][s.id] = Number(jours);
    this.etat = this.completer({ copies: e });
    const j = (this.etat.copies[d.id] || {})[s.id];
    this.dire(j === undefined ? `« ${d.nom} » n'est plus copié sur « ${s.nom} ».` : `« ${d.nom} » : une copie ${RYTHMES[j]} sur « ${s.nom} ».`);
    const b = this.bilan();
    if (b.pleins.includes(s.id)) this.dire(`« ${s.nom} » est trop plein : ${taille(b.charges[s.id])} pour ${taille(s.capacite)} de place.`);
    this.dessiner(); this.onChange();
  }
  tester(id) {
    this.sinistre = this.sinistre === id ? null : id;
    if (this.sinistre) this.dire(`Banc d'essai : ${SINISTRES[id].nom.toLowerCase()}.`);
    this.dessiner();
  }

  // ------------------------------------------------------------------ dessin
  dessiner() {
    // Le dessin est refait à chaque réglage : on rend ensuite le focus à la même commande (clavier)
    const actif = this.noeud && this.noeud.contains(document.activeElement) ? document.activeElement : null, d = actif ? actif.dataset : {};
    const cle = d.support && d.donnee ? `select[data-donnee="${d.donnee}"][data-support="${d.support}"]` : d.sinistre ? `button[data-sinistre="${d.sinistre}"]` : "";
    this.redessiner();
    const suite = cle && this.noeud.querySelector(cle);
    if (suite && !suite.disabled) suite.focus({ preventScroll: true });
  }
  redessiner() {
    const b = this.bilan(), budget = Number(this.t.budget) || 0;
    this.compteurs.replaceChildren(
      el("span", { className: "sauv-compteur" + (budget && b.cout > budget ? " depasse" : ""), dataset: { compteur: "cout" } }, `💰 ${pluriel(b.cout, "crédit")}` + (budget ? ` sur ${budget}` : "")));
    this.zoneSupports.replaceChildren(...this.supports.map((s) => this.carteSupport(s, b)));
    this.zoneDonnees.replaceChildren(...this.donnees.map((x) => this.carteDonnee(x, b)));
    this.banc.replaceChildren(...this.vueBanc(b));
  }
  puces(...textes) { return el("p", { className: "sauv-puces" }, ...textes.filter(Boolean).map((x) => el("span", { className: "sauv-puce" }, x))); }
  carteSupport(s, b) {
    const charge = b.charges[s.id] || 0, cap = Number(s.capacite) || 0, plein = b.pleins.includes(s.id), utilise = b.utilises.includes(s.id);
    return el("li", { className: "sauv-carte sauv-support" + (utilise ? " utilise" : "") + (plein ? " plein" : ""), dataset: { support: s.id } },
      el("div", { className: "sauv-tete" }, el("span", { className: "sauv-icone", "aria-hidden": "true" }, s.icone || "💽"), el("strong", {}, s.nom),
        el("span", { className: "sauv-prix" }, s.prix ? pluriel(s.prix, "crédit") : "gratuit")),
      this.puces(LIEUX[S().lieu(s)], s.manuel ? "✋ Copie lancée à la main" : "🤖 Copie automatique",
        s.miroir ? "🔁 Synchronisé : tout changement est recopié aussitôt" : s.branche ? "🔌 Toujours relié à l'ordinateur" : "📴 Débranché après la copie",
        s.versions ? "🕓 Garde les anciennes versions" : null),
      s.note ? el("p", { className: "sauv-note" }, s.note) : null,
      el("div", { className: "sauv-jauge", "aria-hidden": "true" }, el("span", { style: `width:${cap ? Math.min(100, Math.round(100 * charge / cap)) : 0}%` })),
      el("small", { className: "sauv-charge" }, `${taille(charge)} utilisés sur ${taille(cap)}` + (plein ? " : trop plein !" : "")));
  }
  carteDonnee(x, b) {
    const copies = b.copies[x.id] || [];
    return el("li", { className: "sauv-carte sauv-donnee" + (copies.length ? " copiee" : ""), dataset: { donnee: x.id } },
      el("div", { className: "sauv-tete" }, el("span", { className: "sauv-icone", "aria-hidden": "true" }, x.icone || "📄"), el("strong", {}, x.nom), el("span", { className: "sauv-prix" }, taille(Number(x.taille) || 0))),
      this.puces(x.change ? `✏️ Modifié ${RYTHMES[x.change] || "régulièrement"}` : "🧊 Ne change plus", x.precieux === false ? "♻️ Se retélécharge" : "💎 Irremplaçable"),
      x.note ? el("p", { className: "sauv-note" }, x.note) : null,
      el("div", { className: "sauv-reglages" }, ...this.supports.map((s) => {
        const j = (this.etat.copies[x.id] || {})[s.id];
        return el("label", { className: "sauv-reglage" }, el("span", {}, `${s.icone || "💽"} ${s.nom}`),
          el("select", { className: "sauv-champ" + (j === undefined ? "" : " choisi"), disabled: this.verrou, dataset: { donnee: x.id, support: s.id }, onchange: (e) => this.regler(x.id, s.id, e.target.value === "" ? null : Number(e.target.value)) },
            el("option", { value: "", selected: j === undefined }, "pas de copie"), ...this.rythmes(s).map((r) => el("option", { value: String(r), selected: j === r }, RYTHMES[r]))));
      })),
      el("p", { className: "sauv-resume" }, this.resume(copies)), this.t.regle321 && x.precieux !== false ? this.badgeRegle(copies) : null);
  }
  resume(copies) {
    if (!copies.length) return "Aucune copie : cette donnée n'existe que sur l'ordinateur.";
    const miroirs = copies.length - S().regle321(copies).copies;
    return `${pluriel(copies.length, "copie")} en plus de l'original` + (miroirs ? `, dont ${miroirs > 1 ? miroirs + " simples miroirs" : "1 simple miroir"} (pas une vraie sauvegarde).` : ".");
  }
  /** Règle 3-2-1 (activités qui la demandent) : l'original, plus deux vraies sauvegardes, dont une hors du lieu de l'ordinateur. */
  badgeRegle(copies) {
    const r = S().regle321(copies);
    const texte = r.ok ? "✅ Règle 3-2-1 respectée" : "⏳ Règle 3-2-1 : " + (r.copies < 2 ? `il faut 2 vraies sauvegardes (${r.copies} pour l'instant)` : "il en faut une hors d'ici");
    return el("p", { className: "sauv-regle " + (r.ok ? "ok" : "attente"), dataset: { regle: r.ok ? "ok" : "attente" } }, texte);
  }
  /** Issue d'un sinistre pour une donnée : { jours, support } de la meilleure copie épargnée, ou null si tout est perdu. */
  issue(b, x, sinistre) {
    let mieux = null;
    (b.copies[x.id] || []).forEach((c) => { if (!S().detruit(c.support, sinistre) && (!mieux || c.jours < mieux.jours)) mieux = c; });
    return mieux;
  }
  vueBanc(b) {
    const precieuses = this.donnees.filter((x) => x.precieux !== false);
    let couvertes = 0;
    const lignes = this.donnees.map((x) => el("tr", { dataset: { donnee: x.id } }, el("th", { scope: "row" }, `${x.icone || "📄"} ${x.nom}`), ...this.sinistres.map((id) => {
      const m = this.issue(b, x, id), ok = !!m && m.jours <= this.tolerance(x);
      if (ok && x.precieux !== false) couvertes++;
      const classe = m ? (ok ? "ok" : "court") : x.precieux === false ? "neutre" : "perdu";
      const texte = m ? (ok ? "✅" : "⚠️") + (x.change ? ` ${m.jours} j` : "") : x.precieux === false ? "♻️" : "❌";
      const detail = m ? `${x.nom}, ${SINISTRES[id].nom.toLowerCase()} : récupéré, ${perte(m.jours, x)}` + (ok ? "." : " : c'est trop pour une donnée modifiée " + RYTHMES[this.tolerance(x)] + ".")
        : `${x.nom}, ${SINISTRES[id].nom.toLowerCase()} : perdu` + (x.precieux === false ? ", mais cela se retélécharge." : ".");
      return el("td", { className: "sauv-case " + classe, title: detail, dataset: { sinistre: id, issue: classe } }, texte, el("span", { className: "sauv-cache" }, " " + detail));
    })));
    const total = precieuses.length * this.sinistres.length;
    const matrice = el("div", { className: "defilement-horizontal" }, el("table", { className: "sauv-matrice" },
      el("caption", {}, total ? `Résistance du plan : ${couvertes} situation${couvertes > 1 ? "s" : ""} couverte${couvertes > 1 ? "s" : ""} sur ${total}` : "Résistance du plan"),
      el("thead", {}, el("tr", {}, el("th", { scope: "col" }, "Donnée"), ...this.sinistres.map((id) => el("th", { scope: "col", title: SINISTRES[id].nom }, el("span", { "aria-hidden": "true" }, SINISTRES[id].icone), el("small", {}, " " + SINISTRES[id].court))))),
      el("tbody", {}, ...lignes)));
    const legende = el("p", { className: "sauv-legende" }, "✅ récupéré à temps · ⚠️ récupéré, mais trop de jours perdus · ❌ perdu · ♻️ perdu, mais se retélécharge. Le nombre : les jours de travail perdus, au pire, pour une donnée qui change encore.");
    const boutons = el("div", { className: "sauv-sinistres", role: "group", "aria-label": "Sinistres à tester" }, ...this.sinistres.map((id) =>
      el("button", { type: "button", className: "sauv-sinistre" + (this.sinistre === id ? " actif" : ""), "aria-pressed": String(this.sinistre === id), dataset: { sinistre: id }, onclick: () => this.tester(id) },
        el("span", { "aria-hidden": "true" }, SINISTRES[id].icone), " " + SINISTRES[id].nom)));
    return [el("h4", { className: "sauv-titre" }, "3. Le banc d'essai : et si… ?"),
      el("p", { className: "sauv-aide" }, "Choisis un sinistre pour voir, support par support, ce que ton plan permet de récupérer."),
      boutons, this.sinistre ? this.rapport(b, this.sinistre) : null, matrice, legende].filter(Boolean);
  }
  rapport(b, id) {
    const x = SINISTRES[id], utilises = this.supports.filter((s) => b.utilises.includes(s.id));
    return el("div", { className: "sauv-rapport", dataset: { sinistre: id } },
      el("p", {}, el("strong", {}, `${x.icone} ${x.nom}. `), x.recit),
      utilises.length ? el("ul", { className: "sauv-liste" }, ...utilises.map((s) => { const perdu = S().detruit(s, id); return el("li", { className: perdu ? "perdu" : "intact", dataset: { support: s.id } }, `${s.icone || "💽"} ${s.nom} : ` + (perdu ? `perdu (${RAISONS[id]}).` : "intact.")); }))
        : el("p", { className: "sauv-alerte" }, "Ton plan ne contient encore aucune copie : il n'y a rien à récupérer."),
      el("ul", { className: "sauv-liste" }, ...this.donnees.map((d) => {
        const m = this.issue(b, d, id), ok = !!m && m.jours <= this.tolerance(d);
        return el("li", { className: m ? (ok ? "intact" : "court") : d.precieux === false ? "neutre" : "perdu", dataset: { donnee: d.id } },
          m ? `${ok ? "✅" : "⚠️"} ${d.nom} : récupéré depuis « ${m.support.nom} », ${perte(m.jours, d)}` + (ok ? "." : `. C'est trop : cette donnée est modifiée ${RYTHMES[this.tolerance(d)]}.`)
            : d.precieux === false ? `♻️ ${d.nom} : perdu, mais il suffit de le retélécharger.` : `❌ ${d.nom} : perdu. Aucune copie n'a survécu.`);
      })));
  }

  // ------------------------------------------------------------------ démonstrations des leçons
  /** Étape : { action: copier (donnee, support, jours) | retirer (donnee, support) | sinistre (id) }. */
  async jouerPas(p) {
    const pointer = (sel) => { const n = this.noeud.querySelector(sel); if (n) { n.classList.add("sauv-pointe"); n.scrollIntoView && n.scrollIntoView({ block: "nearest" }); } };
    const libre = this.verrou; this.verrou = false;
    try {
      if (p.action === "copier") this.regler(p.donnee, p.support, p.jours);
      else if (p.action === "retirer") this.regler(p.donnee, p.support, null);
      else if (p.action === "sinistre") { this.sinistre = p.id || null; if (this.sinistre) this.dire(`Banc d'essai : ${SINISTRES[p.id].nom.toLowerCase()}.`); }
    } finally { this.verrou = libre; this.dessiner(); }
    if (p.action === "copier" || p.action === "retirer") pointer(`.sauv-donnee[data-donnee="${p.donnee}"]`);
    if (p.action === "sinistre" && p.id) pointer(".sauv-rapport");
  }
}

/** Fabrique pour activites.js (type « sauvegarde »). */
export function activiteSauvegarde(t, opts) {
  const p = new PlanSauvegarde(t, { onChange: opts.onChange });
  return { noeud: p.noeud, valeur: () => p.valeur(), restaurer: (v) => p.restaurer(v), verrouiller: (oui) => p.verrouiller(oui), reinitialiser: () => p.reinitialiser(), atelier: p, plan: p };
}
