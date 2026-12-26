// activites-numerique.js — Activités interactives du numérique et du web (mêmes règles que activites.js) :
//   octet     : des interrupteurs 0/1 sous leurs poids (128, 64, 32…) pour écrire un nombre en binaire ;
//   couleur   : trois lampes rouge, verte et bleue qui se mélangent (synthèse additive), avec le code hexadécimal ;
//   recherche : un moteur de recherche simulé (opérateurs et options avancées) sur une petite collection de pages ;
//   reglages  : une page de paramètres (compte, navigateur) avec des interrupteurs et des listes de choix ;
//   arbre     : le plan d'un site, dessiné en accrochant chaque page sous une autre.
// Les noms affichés sont inventés. La correction est faite par moteur/theorie-engine.js.
import { el } from "../../../noyau/js/outils.js";

const hexa = (n) => n.toString(16).toUpperCase().padStart(2, "0");

// ---------------------------------------------------------------------------------------------------------- Octet
export function octet(t, opts) {
  const n = t.nbits || 8;
  let etat = Array(n).fill(0);
  const cases = etat.map((_, i) => {
    const poids = 2 ** (n - 1 - i);
    const b = el("button", { type: "button", className: "bit", role: "switch", "aria-checked": "false", "aria-label": `Bit de poids ${poids}` }, "0");
    b.addEventListener("click", () => { if (api.verrou) return; etat[i] = etat[i] ? 0 : 1; maj(); opts.onChange(); });
    return { poids, b, noeud: el("div", { className: "bit-colonne" }, t.poids === false ? null : el("span", { className: "bit-poids", "aria-hidden": "true" }, String(poids)), b) };
  });
  const somme = t.somme ? el("p", { className: "octet-somme", "aria-live": "polite" }) : null;
  function maj() {
    cases.forEach((c, i) => { c.b.textContent = String(etat[i]); c.b.classList.toggle("allume", !!etat[i]); c.b.setAttribute("aria-checked", String(!!etat[i])); });
    if (!somme) return;
    const allumes = cases.filter((_, i) => etat[i]).map((c) => c.poids);
    somme.textContent = allumes.length ? `${allumes.join(" + ")}${allumes.length > 1 ? " = " + allumes.reduce((a, x) => a + x, 0) : ""}` : "0";
  }
  const api = {
    noeud: el("div", { className: "activite-octet" }, el("p", { className: "petit aide-activite" }, "Clique sur un interrupteur pour passer de 0 à 1."), el("div", { className: "octet-rangee", style: `--n:${n}` }, ...cases.map((c) => c.noeud)), somme),
    verrou: false,
    valeur: () => etat.slice(),
    restaurer: (v) => { if (Array.isArray(v)) { etat = etat.map((_, i) => (v[i] === 1 ? 1 : 0)); maj(); } },
  };
  maj();
  return api;
}

// -------------------------------------------------------------------------------------------------------- Couleurs
export function couleur(t, opts) {
  const LAMPES = [["Rouge", "r"], ["Vert", "v"], ["Bleu", "b"]];
  const champs = LAMPES.map(([nom, id]) => {
    const curseur = el("input", { type: "range", min: 0, max: 255, step: 1, value: 0, "aria-label": `Lampe ${nom.toLowerCase()}, de 0 à 255` });
    const nombre = el("input", { type: "number", className: "champ couleur-nombre", min: 0, max: 255, step: 1, value: 0, "aria-label": `${nom}, valeur de 0 à 255` });
    const code = el("code", { className: "couleur-hexa" }, "00");
    const change = (source) => { const x = Math.max(0, Math.min(255, Math.round(Number(source.value) || 0))); curseur.value = x; if (source !== nombre || String(x) !== nombre.value) nombre.value = x; maj(); opts.onChange(); };
    curseur.addEventListener("input", () => change(curseur));
    nombre.addEventListener("input", () => { if (nombre.value !== "") change(nombre); });
    nombre.addEventListener("change", () => change(nombre));
    return { curseur, nombre, code, noeud: el("div", { className: `couleur-lampe lampe-${id}` }, el("span", { className: "couleur-nom" }, nom), curseur, nombre, t.hexa === false ? null : code) };
  });
  const pastille = el("div", { className: "couleur-ecran" });
  const code = t.hexa === false ? null : el("code", { className: "couleur-code" });
  const spots = ["r", "v", "b"].map((x) => el("span", { className: "spot spot-" + x }));
  const lire = () => champs.map((c) => Number(c.curseur.value));
  function maj() {
    const c = lire();
    pastille.style.background = `rgb(${c.join(",")})`;
    champs.forEach((x, i) => { x.code.textContent = hexa(c[i]); });
    if (code) code.textContent = "#" + c.map(hexa).join("");
    spots.forEach((s, i) => { s.style.background = `rgb(${c.map((x, k) => (k === i ? x : 0)).join(",")})`; });
  }
  maj();
  return {
    noeud: el("div", { className: "activite-couleur" },
      el("div", { className: "couleur-scene" },
        el("div", { className: "couleur-spots", "aria-hidden": "true" }, ...spots),
        t.cible ? el("figure", {}, el("div", { className: "couleur-ecran", style: `background:${t.cible}` }), el("figcaption", {}, "À imiter")) : null,
        el("figure", {}, pastille, el("figcaption", {}, "Ton mélange ", code))),
      el("div", { className: "couleur-lampes" }, ...champs.map((c) => c.noeud))),
    valeur: lire,
    restaurer: (v) => { if (Array.isArray(v)) { champs.forEach((c, i) => { c.curseur.value = c.nombre.value = Number(v[i]) || 0; }); maj(); } },
    verrouiller: (oui) => champs.forEach((c) => { c.curseur.disabled = c.nombre.disabled = oui; }),
  };
}

// ------------------------------------------------------------------------------------------------------- Recherche
const FORMATS = [["", "tous les formats"], ["page", "page web"], ["pdf", "document PDF"], ["image", "image"]];
export function recherche(t, opts) {
  const champ = el("input", { type: "text", className: "champ recherche-champ", autocomplete: "off", spellcheck: false, maxLength: 200, placeholder: "Tape ta recherche", "aria-label": "Recherche" });
  const site = el("input", { type: "text", className: "champ", autocomplete: "off", spellcheck: false, maxLength: 60, placeholder: "exemple : musee.exemple" });
  const annees = [...new Set(t.pages.map((p) => p.annee).filter(Boolean))].sort((a, b) => b - a);
  const depuis = el("select", { className: "champ" }, el("option", { value: "0" }, "n'importe quand"), ...annees.map((a) => el("option", { value: String(a) }, "depuis " + a)));
  const format = el("select", { className: "champ" }, ...FORMATS.map(([v, nom]) => el("option", { value: v }, nom)));
  const total = el("p", { className: "recherche-total petit", "aria-live": "polite" });
  const liste = el("ol", { className: "recherche-resultats" });
  const options = t.avancee ? el("details", { className: "recherche-avancee", open: true }, el("summary", {}, "Recherche avancée"),
    el("div", { className: "recherche-options" }, el("label", {}, el("span", {}, "Seulement sur le site"), site), el("label", {}, el("span", {}, "Date"), depuis), el("label", {}, el("span", {}, "Format"), format))) : null;
  let lance = "";
  const valeur = () => ({ requete: champ.value, site: t.avancee ? site.value : "", depuis: t.avancee ? Number(depuis.value) : 0, format: t.avancee ? format.value : "" });
  function chercher() {
    const v = valeur(), ids = window.TheorieEngine ? window.TheorieEngine.chercher(t.pages, v) : [];
    lance = JSON.stringify(v);
    total.textContent = !v.requete.trim() ? `${t.pages.length} pages connues. Lance une recherche.` : ids.length ? `${ids.length} résultat${ids.length > 1 ? "s" : ""} sur ${t.pages.length} pages` : "Aucun résultat : enlève un mot ou un filtre.";
    liste.replaceChildren(...ids.map((i) => {
      const p = t.pages[i];
      return el("li", {}, el("span", { className: "recherche-adresse" }, p.adresse), el("strong", { className: "recherche-titre" }, p.titre), el("span", { className: "recherche-texte" }, p.texte),
        el("span", { className: "recherche-meta petit" }, [p.annee, p.format && p.format !== "page" ? p.format.toUpperCase() : ""].filter(Boolean).join(" · ")));
    }));
  }
  const bouton = el("button", { type: "button", className: "bouton secondaire" }, "Chercher");
  bouton.addEventListener("click", chercher);
  // La réponse corrigée est la requête écrite : les résultats suivent la frappe pour que l'élève voie toujours ce qui sera corrigé.
  const suivre = () => { if (JSON.stringify(valeur()) !== lance) chercher(); opts.onChange(); };
  [champ, site].forEach((c) => { c.addEventListener("input", suivre); c.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); chercher(); } }); });
  [depuis, format].forEach((c) => c.addEventListener("change", suivre));
  return {
    noeud: el("div", { className: "activite-recherche" },
      el("div", { className: "sim-barre" }, el("strong", {}, "🔭 AstroCherche")),
      el("div", { className: "recherche-corps" }, el("div", { className: "recherche-ligne" }, champ, bouton), options, total, liste)),
    monter: async () => chercher(),
    valeur,
    restaurer: (v) => {
      if (!v || typeof v !== "object") return;
      champ.value = v.requete || ""; site.value = v.site || ""; depuis.value = String(v.depuis || 0); format.value = v.format || "";
      if (depuis.selectedIndex < 0) depuis.value = "0";
      chercher();
    },
    verrouiller: (oui) => [champ, site, depuis, format, bouton].forEach((c) => { c.disabled = oui; }),
  };
}

// -------------------------------------------------------------------------------------------------------- Réglages
export function reglages(t, opts) {
  const lignes = [];
  const groupes = t.groupes.map((g) => el("fieldset", { className: "reglages-groupe" }, el("legend", {}, g.titre), ...g.options.map((o) => {
    let commande;
    if (o.choix) {
      commande = el("select", { className: "champ", "aria-label": o.nom }, ...o.choix.map((c) => el("option", { value: c }, c)));
      commande.addEventListener("change", () => opts.onChange());
      lignes.push({ o, lire: () => commande.value, ecrire: (v) => { commande.value = v; }, commande });
    } else {
      commande = el("button", { type: "button", className: "bascule", role: "switch", "aria-label": o.nom }, el("span", { className: "bascule-rond", "aria-hidden": "true" }), el("span", { className: "bascule-etat" }));
      let v = false;
      const ecrire = (x) => { v = !!x; commande.setAttribute("aria-checked", String(v)); commande.classList.toggle("active", v); commande.lastChild.textContent = v ? "Activé" : "Désactivé"; };
      commande.addEventListener("click", () => { ecrire(!v); opts.onChange(); });
      lignes.push({ o, lire: () => v, ecrire, commande });
    }
    return el("div", { className: "reglages-ligne" }, el("div", { className: "reglages-nom" }, el("span", {}, o.nom), o.aide ? el("small", {}, o.aide) : null), commande);
  })));
  lignes.forEach((l) => l.ecrire(l.o.depart));
  return {
    noeud: el("div", { className: "activite-reglages" }, el("div", { className: "sim-barre" }, el("strong", {}, "⚙️ " + (t.cadre || "Paramètres"))), el("div", { className: "reglages-corps" }, ...groupes)),
    valeur: () => Object.fromEntries(lignes.map((l) => [l.o.id, l.lire()])),
    restaurer: (v) => { if (v && typeof v === "object") lignes.forEach((l) => { if (v[l.o.id] !== undefined) l.ecrire(v[l.o.id]); }); },
    verrouiller: (oui) => lignes.forEach((l) => { l.commande.disabled = oui; }),
  };
}

// ------------------------------------------------------------------------------------------------- Arbre d'un site
// Au clic ou au glisser : on choisit une page, puis la page sous laquelle l'accrocher. Une branche se déplace entière.
export function arbre(t, opts) {
  let parents = t.pages.map(() => null), choisie = null;
  const aide = el("p", { className: "petit aide-activite", "aria-live": "polite" });
  const reserve = el("div", { className: "arbre-reserve", role: "group", "aria-label": "Pages à placer" });
  const dessin = el("div", { className: "arbre-dessin" });
  const enfants = (i) => parents.map((p, k) => (p === i ? k : null)).filter((k) => k !== null);
  const dansBranche = (i, racine) => { for (let p = i, n = 0; p !== null && p >= 0 && n <= t.pages.length; p = parents[p], n++) if (p === racine) return true; return false; };
  const detacher = (i) => { enfants(i).forEach(detacher); parents[i] = null; };
  function accrocher(i, parent) {
    if (api.verrou || i === null) return;
    choisie = null;
    if (parent !== null && parent >= 0 && dansBranche(parent, i)) { dessiner(); aide.textContent = "Impossible : une page ne peut pas être sous elle-même."; return; }
    if (parent === null) detacher(i); else parents[i] = parent;
    dessiner(); opts.onChange();
  }
  function cliquer(i) {
    if (api.verrou) return;
    if (choisie !== null && choisie !== i && parents[i] !== null) { accrocher(choisie, i); return; }
    choisie = choisie === i ? null : i; dessiner();
  }
  const deposer = (noeud, parent) => {
    noeud.addEventListener("dragover", (e) => { if (!api.verrou) { e.preventDefault(); noeud.classList.add("survol"); } });
    noeud.addEventListener("dragleave", () => noeud.classList.remove("survol"));
    noeud.addEventListener("drop", (e) => { e.preventDefault(); e.stopPropagation(); noeud.classList.remove("survol"); accrocher(choisie, parent); });
    return noeud;
  };
  function bouton(i) {
    const b = el("button", { type: "button", className: "arbre-page" + (choisie === i ? " choisie" : ""), draggable: true, "aria-pressed": String(choisie === i), dataset: { page: String(i) } }, t.pages[i]);
    b.addEventListener("click", () => cliquer(i));
    b.addEventListener("dragstart", (e) => { if (api.verrou) { e.preventDefault(); return; } choisie = i; e.dataTransfer.setData("text/plain", t.pages[i]); e.dataTransfer.effectAllowed = "move"; });
    return parents[i] === null ? b : deposer(b, i);
  }
  const branche = (i) => { const e = enfants(i); return el("li", {}, bouton(i), e.length ? el("ul", {}, ...e.map(branche)) : null); };
  function dessiner() {
    const haut = enfants(-1), libres = t.pages.map((_, i) => i).filter((i) => parents[i] === null);
    reserve.replaceChildren(...(libres.length ? libres.map(bouton) : [el("span", { className: "petit" }, "Toutes les pages sont placées.")]));
    const racine = haut.length ? el("ul", { className: "arbre-racine" }, ...haut.map(branche)) : null;
    const place = el("button", { type: "button", className: "arbre-place" }, haut.length ? "Placer aussi tout en haut" : "Tout en haut de l'arbre");
    place.addEventListener("click", () => accrocher(choisie, -1));
    dessin.replaceChildren(...[!haut.length || choisie !== null ? deposer(place, -1) : null, racine].filter(Boolean));
    retirer.disabled = choisie === null || parents[choisie] === null || !!api.verrou;
    aide.textContent = choisie === null ? "Clique sur une page, puis sur la page sous laquelle elle va. Tu peux aussi la faire glisser." : `« ${t.pages[choisie]} » est choisie : clique sur la page du dessus${haut.length ? "" : ", ou sur « Tout en haut de l'arbre »"}.`;
  }
  const retirer = el("button", { type: "button", className: "bouton secondaire arbre-retirer" }, "Retirer de l'arbre");
  retirer.addEventListener("click", () => accrocher(choisie, null));
  const api = {
    noeud: el("div", { className: "activite-arbre" }, aide, reserve, dessin, retirer),
    verrou: false,
    valeur: () => parents.slice(),
    restaurer: (v) => {
      if (!Array.isArray(v)) return;
      const n = t.pages.length;
      parents = t.pages.map((_, i) => (Number.isInteger(v[i]) && v[i] >= -1 && v[i] < n && v[i] !== i ? v[i] : null));
      // Une branche qui ne remonte pas jusqu'en haut (boucle, parent retiré) redevient libre
      parents = parents.map((_, i) => { let p = i, k = 0; while (p !== null && p >= 0 && k++ <= n) p = parents[p]; return p === -1 ? parents[i] : null; });
      choisie = null; dessiner();
    },
    verrouiller: (oui) => { api.verrou = oui; if (oui) choisie = null; dessiner(); },
  };
  dessiner();
  return api;
}
