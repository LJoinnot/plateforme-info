// activites.js — Rendu interactif des activités des modules « Le matériel » et « Logiciels et systèmes ».
// Une activité = une tâche (voir moteur/theorie-engine.js). creerActivite(t, opts) renvoie :
//   { noeud, valeur(), restaurer(v), verrouiller(oui), monter() (promesse), detruire() }
// Le navigateur ne connaît les solutions que pour les entraînements (sans enjeu) ; les formatifs et les sommatifs
// arrivent sans elles (formatif : énoncé public ; sommatif : envoyé à l'ouverture).
// Tout se fait au clic ou au clavier (aucun glisser obligatoire) ; le glisser-déposer est un plus.
import { el, chargerCss } from "../../../noyau/js/outils.js";
import { Explorateur } from "./explorateur.js";
// Galaxie des 4e, compléments du référentiel : ordinateur simulé (comptes, droits, certificats, commandes)
import { activiteSysteme } from "../../securite/js/astrosysteme.js";
// … et logigramme à construire en entier, tableau de bord d'un projet d'équipe
import { activiteLogigramme } from "../../programmation/js/logigramme.js";
import { activiteProjet } from "../../programmation/js/projet.js";
import { frappe, raccourci, touche } from "../../clavier/js/activites-clavier.js";
import { activiteDocument } from "../../traitement-texte/js/astrotexte.js";
import { activiteDiaporama } from "../../presentations/js/astrodiapo.js";
import { activiteProgramme } from "../../programmation/js/atelier.js";
import "../../programmation/js/atelier-robot.js"; // langages « robot » et « robot-blocs » (planète Programmation des 3e)
import { activiteReseau } from "../../reseau/js/astroreseau.js";
import { activiteScene } from "../../unity/js/astrostudio.js";
import { bits, rj45, chemin, tableauJeu } from "../../reseau/js/jeux.js";
import { Gestionnaire } from "./processus.js";
import { octet, couleur, recherche, reglages, arbre } from "./activites-numerique.js";

// Mélange stable (même ordre à chaque affichage pour une même graine)
function hasard(texte) {
  let h = 2166136261;
  for (const c of String(texte)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
}
export function melanger(liste, graine) {
  const a = liste.slice(), r = hasard(graine);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const cacheSchemas = new Map();
export async function chargerSchema(url) {
  if (!cacheSchemas.has(url)) cacheSchemas.set(url, fetch(url, { cache: "no-cache" }).then((r) => (r.ok ? r.text() : "")).catch(() => ""));
  return cacheSchemas.get(url);
}
/** Insère un schéma (SVG ou fragment HTML du dépôt, jamais du contenu d'élève) dans un conteneur. */
export async function insererSchema(hote, url) {
  const texte = await chargerSchema(url);
  hote.innerHTML = texte;
  hote.querySelectorAll("script").forEach((s) => s.remove());
  const svg = hote.querySelector("svg");
  if (svg) { svg.setAttribute("role", "img"); svg.removeAttribute("width"); svg.removeAttribute("height"); }
  return hote;
}

// ---------------------------------------------------------------------------------------------------------- QCM
function qcm(t, opts) {
  const multiple = t.multiple || (t.bonnes && t.bonnes.length > 1);
  let choisis = [];
  const boutons = t.choix.map((c, i) => el("button", { type: "button", className: "choix", role: multiple ? "checkbox" : "radio", "aria-checked": "false", dataset: { i: String(i) } },
    el("span", { className: "choix-case", "aria-hidden": "true" }), el("span", { className: "choix-texte" }, c)));
  const maj = () => boutons.forEach((b, i) => { const on = choisis.includes(i); b.classList.toggle("choisi", on); b.setAttribute("aria-checked", String(on)); });
  boutons.forEach((b, i) => b.addEventListener("click", () => {
    if (api.verrou) return;
    choisis = multiple ? (choisis.includes(i) ? choisis.filter((x) => x !== i) : choisis.concat(i)) : [i];
    maj(); opts.onChange();
  }));
  const noeud = el("div", { className: "activite-qcm", role: multiple ? "group" : "radiogroup" },
    multiple ? el("p", { className: "petit aide-activite" }, "Plusieurs réponses sont possibles.") : null, ...boutons);
  const api = { noeud, verrou: false, valeur: () => choisis.slice().sort((a, b) => a - b), restaurer: (v) => { choisis = Array.isArray(v) ? v.filter((x) => Number.isInteger(x) && x < t.choix.length) : []; maj(); } };
  return api;
}

// --------------------------------------------------------------------------------------------------- Associer
function associer(t, opts) {
  const ordre = melanger(t.droite.map((_, i) => i), t.id + "|d");
  const selects = t.gauche.map((g, i) => {
    const s = el("select", { className: "champ", "aria-label": `Associer « ${g} »` }, el("option", { value: "" }, "— choisir —"), ...ordre.map((j) => el("option", { value: String(j) }, t.droite[j])));
    s.addEventListener("change", () => opts.onChange());
    return s;
  });
  const noeud = el("div", { className: "activite-associer" }, ...t.gauche.map((g, i) => el("div", { className: "associer-ligne" },
    el("span", { className: "associer-gauche" }, g), el("span", { className: "associer-fleche", "aria-hidden": "true" }, "⟶"), selects[i])));
  return {
    noeud,
    valeur: () => selects.map((s) => (s.value === "" ? null : Number(s.value))),
    restaurer: (v) => { if (Array.isArray(v)) selects.forEach((s, i) => { s.value = v[i] === null || v[i] === undefined ? "" : String(v[i]); }); },
    verrouiller: (oui) => selects.forEach((s) => { s.disabled = oui; }),
  };
}

// ------------------------------------------------------------------------------------------------------ Classer
function classer(t, opts) {
  let place = t.elements.map(() => null); // catégorie de chaque élément (null = pas encore placé)
  let selection = null;
  const ordre = melanger(t.elements.map((_, i) => i), t.id + "|e");
  const jetons = t.elements.map((e, i) => {
    const b = el("button", { type: "button", className: "jeton", draggable: true, dataset: { i: String(i) }, "aria-pressed": "false" }, e);
    b.addEventListener("click", () => { if (api.verrou) return; selection = selection === i ? null : i; dessiner(); });
    b.addEventListener("dragstart", (ev) => { if (api.verrou) return ev.preventDefault(); ev.dataTransfer.setData("text/plain", String(i)); selection = i; });
    return b;
  });
  const reserve = el("div", { className: "classer-reserve", "aria-label": "Éléments à classer" });
  const bacs = t.categories.map((c, k) => {
    const zone = el("div", { className: "classer-contenu" });
    const titre = el("button", { type: "button", className: "classer-titre" }, el("span", {}, c), el("small", { className: "classer-poser" }, "Placer ici"));
    const bac = el("div", { className: "classer-bac", dataset: { k: String(k) } }, titre, zone);
    const poser = (i) => { if (api.verrou || i === null) return; place[i] = k; selection = null; dessiner(); opts.onChange(); };
    titre.addEventListener("click", () => poser(selection));
    bac.addEventListener("click", (ev) => { if (ev.target === bac || ev.target === zone) poser(selection); });
    bac.addEventListener("dragover", (ev) => { ev.preventDefault(); bac.classList.add("survol"); });
    bac.addEventListener("dragleave", () => bac.classList.remove("survol"));
    bac.addEventListener("drop", (ev) => { ev.preventDefault(); bac.classList.remove("survol"); poser(Number(ev.dataTransfer.getData("text/plain"))); });
    return { bac, zone };
  });
  const remettre = () => { if (api.verrou || selection === null) return; place[selection] = null; selection = null; dessiner(); opts.onChange(); };
  reserve.addEventListener("click", (ev) => { if (ev.target === reserve) remettre(); });
  reserve.addEventListener("dragover", (ev) => ev.preventDefault());
  reserve.addEventListener("drop", (ev) => { ev.preventDefault(); selection = Number(ev.dataTransfer.getData("text/plain")); remettre(); });
  const aide = el("p", { className: "petit aide-activite" }, "Clique sur un élément, puis sur la bonne catégorie (ou fais-le glisser). Pour le reprendre, clique dessus puis sur cette zone.");
  function dessiner() {
    reserve.replaceChildren();
    bacs.forEach((b) => b.zone.replaceChildren());
    ordre.forEach((i) => {
      const j = jetons[i];
      j.classList.toggle("selectionne", selection === i);
      j.setAttribute("aria-pressed", String(selection === i));
      (place[i] === null ? reserve : bacs[place[i]].zone).append(j);
    });
    if (!reserve.children.length) reserve.append(el("span", { className: "classer-vide" }, "✔ Tout est placé"));
    bacs.forEach((b) => b.bac.classList.toggle("cible-possible", selection !== null));
  }
  dessiner();
  const noeud = el("div", { className: "activite-classer" }, aide, reserve, el("div", { className: "classer-bacs", style: `--n:${Math.min(t.categories.length, 4)}` }, ...bacs.map((b) => b.bac)));
  const api = {
    noeud, verrou: false,
    valeur: () => place.slice(),
    restaurer: (v) => { if (Array.isArray(v)) { place = t.elements.map((_, i) => (Number.isInteger(v[i]) && v[i] < t.categories.length ? v[i] : null)); dessiner(); } },
    verrouiller: (oui) => { api.verrou = oui; jetons.forEach((j) => { j.draggable = !oui; }); },
  };
  return api;
}

// ----------------------------------------------------------------------------------------------------- Ordonner
function ordonner(t, opts) {
  let ordre = t.elements.map((_, i) => i);
  const liste = el("ol", { className: "ordonner-liste" });
  let glisse = null;
  function bouger(pos, d) {
    const q = pos + d;
    if (api.verrou || q < 0 || q >= ordre.length) return;
    [ordre[pos], ordre[q]] = [ordre[q], ordre[pos]];
    dessiner(q, d < 0 ? "haut" : "bas"); opts.onChange();
  }
  function dessiner(focus, sens) {
    liste.replaceChildren(...ordre.map((i, pos) => {
      const haut = el("button", { type: "button", className: "bouton-mini", "aria-label": "Monter", disabled: pos === 0 || api.verrou }, "▲");
      const bas = el("button", { type: "button", className: "bouton-mini", "aria-label": "Descendre", disabled: pos === ordre.length - 1 || api.verrou }, "▼");
      haut.addEventListener("click", () => bouger(pos, -1));
      bas.addEventListener("click", () => bouger(pos, 1));
      const li = el("li", { className: "ordonner-item", draggable: !api.verrou, dataset: { i: String(i) } }, el("span", { className: "ordonner-num" }, String(pos + 1)), el("span", { className: "ordonner-texte" }, t.elements[i]), el("span", { className: "ordonner-boutons" }, haut, bas));
      li.addEventListener("dragstart", () => { glisse = pos; li.classList.add("glisse"); });
      li.addEventListener("dragend", () => li.classList.remove("glisse"));
      li.addEventListener("dragover", (ev) => ev.preventDefault());
      li.addEventListener("drop", (ev) => {
        ev.preventDefault();
        if (glisse === null || glisse === pos || api.verrou) return;
        const [x] = ordre.splice(glisse, 1); ordre.splice(pos, 0, x); glisse = null; dessiner(); opts.onChange();
      });
      return li;
    }));
    if (focus !== undefined) { const b = liste.children[focus].querySelector(sens === "haut" ? ".bouton-mini" : ".bouton-mini:last-child"); if (b && !b.disabled) b.focus(); else liste.children[focus].querySelector(".bouton-mini:not([disabled])")?.focus(); }
  }
  const api = {
    noeud: el("div", { className: "activite-ordonner" }, el("p", { className: "petit aide-activite" }, "Remets les étapes dans l'ordre avec les flèches ▲ ▼ (ou en les faisant glisser)."), liste),
    verrou: false,
    valeur: () => ordre.slice(),
    restaurer: (v) => { if (Array.isArray(v) && v.length === ordre.length && v.every((x) => ordre.includes(x))) { ordre = v.slice(); dessiner(); } },
    verrouiller: (oui) => { api.verrou = oui; dessiner(); },
  };
  dessiner();
  return api;
}

// ----------------------------------------------------------------------------------------------------- Étiqueter
function etiqueter(t, opts) {
  const image = el("div", { className: "etiqueter-schema", "aria-hidden": "true" });
  const reperes = el("div", { className: "etiqueter-reperes" });
  const ordreEt = melanger(t.etiquettes.map((_, i) => i), t.id + "|t");
  const selects = t.zones.map((z, k) => {
    const s = el("select", { className: "champ", "aria-label": `Repère ${k + 1}` }, el("option", { value: "" }, "— choisir —"), ...ordreEt.map((j) => el("option", { value: String(j) }, t.etiquettes[j])));
    s.addEventListener("change", () => { pins[k].classList.toggle("rempli", s.value !== ""); opts.onChange(); });
    s.addEventListener("focus", () => pins[k].classList.add("actif"));
    s.addEventListener("blur", () => pins[k].classList.remove("actif"));
    return s;
  });
  const pins = t.zones.map((z, k) => el("span", { className: "etiqueter-pin", style: `left:${z.x}%;top:${z.y}%` }, String(k + 1)));
  reperes.append(...pins);
  const cadre = el("div", { className: "etiqueter-cadre" }, image, reperes);
  const liste = el("ol", { className: "etiqueter-liste" }, ...selects.map((s, k) => el("li", {}, el("span", { className: "etiqueter-num" }, String(k + 1)), s)));
  return {
    noeud: el("div", { className: "activite-etiqueter" }, cadre, liste),
    monter: () => insererSchema(image, (opts.base || "") + t.schema),
    valeur: () => selects.map((s) => (s.value === "" ? null : Number(s.value))),
    restaurer: (v) => { if (Array.isArray(v)) selects.forEach((s, i) => { s.value = v[i] === null || v[i] === undefined ? "" : String(v[i]); pins[i].classList.toggle("rempli", s.value !== ""); }); },
    verrouiller: (oui) => selects.forEach((s) => { s.disabled = oui; }),
  };
}

// --------------------------------------------------------------------------------------------- Nombre et texte
function saisie(t, opts) {
  const champ = el("input", { type: "text", className: "champ champ-reponse", inputMode: t.type === "nombre" ? "decimal" : "text", autocomplete: "off", spellcheck: false, maxLength: 60, "aria-label": "Ta réponse" });
  champ.addEventListener("input", () => opts.onChange());
  return {
    noeud: el("div", { className: "activite-saisie" }, champ, t.unite ? el("span", { className: "unite" }, t.unite) : null),
    valeur: () => champ.value,
    restaurer: (v) => { if (typeof v === "string") champ.value = v; },
    verrouiller: (oui) => { champ.disabled = oui; },
  };
}

// ---------------------------------------------------------------------------------------------- Configurateur
function configurateur(t, opts) {
  const choix = {};
  const budget = t.budget;
  const total = el("strong", { className: "config-total" });
  const barre = el("div", { className: "config-resume", "aria-live": "polite" }, el("span", {}, "Total : "), total, budget ? el("span", { className: "petit" }, ` · budget : ${budget} €`) : null);
  const champs = t.colonnes || [];
  const groupes = t.categories.map((cat) => {
    const cartes = cat.options.map((o) => {
      const b = el("button", { type: "button", className: "config-option", role: "radio", "aria-checked": "false", dataset: { id: o.id } },
        el("span", { className: "config-nom" }, o.nom),
        el("span", { className: "config-specs" }, ...champs.filter((c) => o[c.attr] !== undefined && (!c.categories || c.categories.includes(cat.id))).map((c) => el("span", {}, `${c.libelle} : ${o[c.attr]}${c.unite ? " " + c.unite : ""}`))),
        o.prix !== undefined ? el("span", { className: "config-prix" }, `${o.prix} €`) : null);
      b.addEventListener("click", () => { if (api.verrou) return; choix[cat.id] = o.id; maj(); opts.onChange(); });
      return b;
    });
    return { cat, cartes, noeud: el("fieldset", { className: "config-categorie" }, el("legend", {}, cat.nom), el("div", { className: "config-options", role: "radiogroup", "aria-label": cat.nom }, ...cartes)) };
  });
  function maj() {
    let s = 0;
    groupes.forEach((g) => g.cartes.forEach((b) => {
      const on = choix[g.cat.id] === b.dataset.id;
      b.classList.toggle("choisi", on); b.setAttribute("aria-checked", String(on));
      if (on) s += Number(g.cat.options.find((o) => o.id === b.dataset.id).prix) || 0;
    }));
    total.textContent = `${s} €`;
    barre.classList.toggle("depasse", !!budget && s > budget);
  }
  maj();
  const api = {
    noeud: el("div", { className: "activite-config" }, ...groupes.map((g) => g.noeud), barre),
    verrou: false,
    valeur: () => Object.assign({}, choix),
    restaurer: (v) => { if (v && typeof v === "object") { Object.keys(choix).forEach((k) => delete choix[k]); t.categories.forEach((c) => { if (v[c.id] && c.options.some((o) => o.id === v[c.id])) choix[c.id] = v[c.id]; }); maj(); } },
    verrouiller: (oui) => { api.verrou = oui; },
  };
  return api;
}

// -------------------------------------------------------------------------------------- Simulateurs (fenêtres)
function explorateur(t, opts) {
  const hote = el("div", { className: "activite-simulateur" });
  const ex = new Explorateur(hote, { depart: t.depart, corbeille: t.corbeille, onChange: opts.onChange, extensions: !!t.extensions });
  const reinitialiser = () => ex.restaurer({ fichiers: t.depart, corbeille: t.corbeille || [] });
  let noeud = hote, remise = null;
  if (t.corbeille) {
    // Une corbeille vidée trop tôt ne se rattrape pas (c'est la leçon) : ce bouton remet cette seule activité comme au départ.
    remise = el("button", { type: "button", className: "bouton secondaire remise-depart", onclick: () => { reinitialiser(); ex.dire("Les fichiers sont revenus comme au départ."); if (opts.onChange) opts.onChange(); } }, "↺ Remettre les fichiers comme au départ");
    noeud = el("div", { className: "activite-avec-remise" }, hote, remise);
  }
  return { noeud, valeur: () => ex.etat(), restaurer: (v) => ex.restaurer(v), verrouiller: (oui) => { ex.verrouiller(oui); if (remise) remise.disabled = !!oui; }, reinitialiser, explorateur: ex };
}
function processus(t, opts) {
  const hote = el("div", { className: "activite-simulateur" });
  const g = new Gestionnaire(hote, { processus: t.processus, onChange: opts.onChange });
  return { noeud: hote, valeur: () => g.etat(), restaurer: (v) => g.restaurer(v), verrouiller: (oui) => g.verrouiller(oui), gestionnaire: g };
}

const TYPES = { qcm, associer, classer, ordonner, etiqueter, nombre: saisie, texte: saisie, configurateur, explorateur, processus, frappe, raccourci, touche, document: activiteDocument, diaporama: activiteDiaporama, programme: activiteProgramme, reseau: activiteReseau, scene: activiteScene, bits, rj45, chemin, tableau: tableauJeu, octet, couleur, recherche, reglages, arbre };
// Feuilles de style propres aux activités du clavier et du traitement de texte (chargées seulement si besoin)
const CSS_TYPES = { frappe: "modules/clavier/css/clavier.css", raccourci: "modules/clavier/css/clavier.css", touche: "modules/clavier/css/clavier.css", document: "modules/traitement-texte/css/astrotexte.css", diaporama: "modules/presentations/css/astrodiapo.css", programme: "modules/programmation/css/programmation.css", reseau: "modules/reseau/css/reseau.css", scene: "modules/unity/css/astrostudio.css", bits: "modules/reseau/css/reseau.css", rj45: "modules/reseau/css/reseau.css", chemin: "modules/reseau/css/reseau.css", tableau: "modules/reseau/css/reseau.css", ...Object.fromEntries(["octet", "couleur", "recherche", "reglages", "arbre"].map((x) => [x, "modules/theorie/css/numerique.css"])) };

/** opts : { onChange, base (dossier des schémas : « modules/materiel/contenu/ ») } */
export function creerActivite(t, opts = {}) {
  const fabrique = TYPES[t.type];
  const o = { onChange: opts.onChange || (() => {}), base: opts.base || "" };
  if (!fabrique) return { noeud: el("p", { className: "message-erreur" }, "Activité inconnue."), valeur: () => null, restaurer() {}, verrouiller() {} };
  if (CSS_TYPES[t.type]) chargerCss(CSS_TYPES[t.type]);
  const a = fabrique(t, o);
  if (!a.verrouiller) a.verrouiller = (oui) => { a.verrou = oui; };
  if (!a.monter) a.monter = () => Promise.resolve();
  return a;
}

/** Bloc complet d'une activité numérotée : consigne + activité + zone de retour. */
export function blocActivite(t, n, opts = {}) {
  const a = creerActivite(t, opts);
  const retour = el("div", { className: "activite-retour", "aria-live": "polite" });
  const noeud = el("section", { className: "carte activite activite-" + t.type, dataset: { tache: t.id } },
    el("h3", { className: "activite-consigne" }, el("span", { className: "activite-num" }, String(n)), el("span", {}, t.consigne),
      t.points && opts.points ? el("small", { className: "activite-points" }, `(${t.points} pt${t.points > 1 ? "s" : ""})`) : null),
    t.html ? el("div", { className: "activite-intro", html: t.html }) : null,
    a.noeud, retour);
  return { ...a, noeud, activite: a, retour, tache: t };
}

// Galaxie des 4e, compléments du référentiel (unités 4, 5 et 8) : types d'activité ajoutés ici, à part des deux listes ci-dessus
Object.assign(TYPES, { systeme: activiteSysteme, logigramme: activiteLogigramme, projet: activiteProjet });
Object.assign(CSS_TYPES, { systeme: "modules/securite/css/systeme.css", logigramme: "modules/programmation/css/logigramme.css", projet: "modules/programmation/css/projet.css" });

// Planète Projet des 5e (unité 9) : canevas du cahier des charges, tableau d'équipe avec Gantt, contrôle d'un produit, chantier à conduire
// Fabriques chargées à la demande : ces fichiers importent eux-mêmes ce module (melanger), et la plupart des exercices ne s'en servent pas.
for (const [type, fichier, nom] of [["canevas", "canevas", "activiteCanevas"], ["espace", "espace", "activiteEspace"], ["recette", "recette", "activiteRecette"], ["chantier", "chantier", "activiteChantier"]]) {
  CSS_TYPES[type] = "modules/projet/css/projet5.css";
  TYPES[type] = (t, opts) => {
    const hote = el("div", {});
    let vrai = null, attente = {};
    const api = {
      noeud: hote,
      monter: async () => {
        await chargerCss(CSS_TYPES[type]);
        const m = await import(`../../projet/js/${fichier}.js`);
        vrai = m[nom](t, opts); hote.replaceChildren(vrai.noeud);
        if (attente.valeur !== undefined) vrai.restaurer(attente.valeur);
        if (attente.verrou) vrai.verrouiller(true);
        if (attente.record) api.atelier.montrerRecord(attente.record);
      },
      valeur: () => (vrai ? vrai.valeur() : attente.valeur === undefined ? null : attente.valeur),
      restaurer: (v) => { if (vrai) vrai.restaurer(v); else attente.valeur = v; },
      verrouiller: (oui) => { if (vrai) vrai.verrouiller(oui); else attente.verrou = oui; },
      detruire: () => { if (vrai && vrai.detruire) vrai.detruire(); },
      atelier: { montrerRecord: (m) => { if (!vrai) attente.record = m; else if (vrai.atelier) vrai.atelier.montrerRecord(m); } },
    };
    return api;
  };
}
// … et plan de sauvegarde avec son banc d'essai (stratégie de sauvegarde, unité 8)
import { activiteSauvegarde } from "../../securite/js/sauvegarde.js";
Object.assign(TYPES, { sauvegarde: activiteSauvegarde });
Object.assign(CSS_TYPES, { sauvegarde: "modules/securite/css/sauvegarde.css" });
