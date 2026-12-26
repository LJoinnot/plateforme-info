// jeux.js — Mini-jeux de la planète « Réseau » (galaxie des 6e), corrigés par AstroReseau.noterJeu (moteur partagé) :
//   bits    : cadenas binaire (allumer les bons bits pour ouvrir chaque serrure ; masques « /26 » ; ET logique)
//   rj45    : sertir une prise RJ45 fil par fil (T568A, T568B, câble croisé)
//   chemin  : guider un paquet de routeur en routeur par le chemin le moins coûteux (liaisons en panne possibles)
//   tableau : compléter un tableau (plan d'adressage, table de commutation, VLAN…), cases à écrire ou à choisir
// Chaque fabrique renvoie { noeud, valeur(), restaurer(v), verrouiller(oui) } comme les autres activités.
// Tout se fait au clic ou au clavier.
import { el } from "../../../noyau/js/outils.js";

const NS = "http://www.w3.org/2000/svg";
function s(nom, attrs = {}, ...enfants) {
  const n = document.createElementNS(NS, nom);
  Object.entries(attrs).forEach(([k, v]) => { if (v !== undefined && v !== null) n.setAttribute(k, v); });
  enfants.forEach((e) => n.append(e));
  return n;
}

// ------------------------------------------------------------------------------------------- cadenas binaire
/** t : { cibles: [nombre | "/k"], n: 8 | 32, somme: true (afficher la valeur), et: [[a, b], …] (ET logique : la cible est a ET b), ops: [["ET" | "OU", a, b] | ["NON", a]] } */
export function bits(t, opts) {
  const n = Number(t.n) || 8;
  const poids = Array.from({ length: Math.min(n, 8) }, (_, k) => 2 ** (Math.min(n, 8) - 1 - k));
  let etat = (t.cibles || []).map(() => "0".repeat(n));
  let verrou = false;
  const lignes = el("div", { className: "jb-serrures" });
  const libelle = (c, k) => {
    if (t.et && t.et[k]) return `${t.et[k][0]} ET ${t.et[k][1]}`;
    const o = (t.ops || [])[k];
    if (o) return o[0] === "NON" ? `NON ${o[1]}` : `${o[1]} ${o[0]} ${o[2]}`;
    return typeof c === "string" && c.startsWith("/") ? `le masque ${c}` : String(c);
  };
  const valeurOctets = (b) => (b.match(/.{1,8}/g) || []).map((o) => parseInt(o, 2)).join(".");
  function dessiner() {
    lignes.replaceChildren(...(t.cibles || []).map((c, k) => {
      const b = etat[k];
      const octets = b.match(/.{1,8}/g) || [];
      const groupe = el("div", { className: "jb-octets" }, ...octets.map((o, io) => el("div", { className: "jb-octet" },
        ...o.split("").map((x, ib) => {
          const pos = io * 8 + ib;
          const bt = el("button", { type: "button", className: "jb-bit" + (x === "1" ? " allume" : ""), disabled: verrou, "aria-pressed": x === "1" ? "true" : "false",
            "aria-label": `Serrure ${k + 1}, bit ${pos + 1}${n === 8 ? " (" + poids[ib] + ")" : ""}` },
            el("span", { className: "jb-poids" }, String(poids[ib])), el("span", { className: "jb-valeur" }, x));
          bt.addEventListener("click", () => {
            if (verrou) return;
            etat[k] = b.slice(0, pos) + (x === "1" ? "0" : "1") + b.slice(pos + 1);
            dessiner(); opts.onChange();
            const suivant = lignes.querySelectorAll(".jb-serrure")[k].querySelectorAll(".jb-bit")[pos];
            if (suivant) suivant.focus();
          });
          return bt;
        }))));
      const somme = t.somme !== false ? el("span", { className: "jb-somme" }, "= " + (n === 8 ? parseInt(b, 2) : valeurOctets(b))) : null;
      return el("div", { className: "jb-serrure" }, el("p", { className: "jb-cible" }, el("span", { "aria-hidden": "true" }, "🔒 "), `Serrure ${k + 1} : `, el("strong", {}, libelle(c, k))), groupe, somme);
    }));
  }
  dessiner();
  return {
    noeud: el("div", { className: "activite-bits", dataset: { n: String(n) } }, el("p", { className: "petit aide-activite" }, "Clique sur les bits pour les allumer (1) ou les éteindre (0)."), lignes),
    valeur: () => etat.slice(),
    restaurer: (v) => { if (Array.isArray(v)) { etat = etat.map((x, k) => (typeof v[k] === "string" && /^[01]*$/.test(v[k]) && v[k].length === n ? v[k] : x)); dessiner(); } },
    verrouiller: (oui) => { verrou = oui; dessiner(); },
  };
}

// ------------------------------------------------------------------------------------------- prise RJ45
const COULEURS = [["bo", "blanc-orange"], ["o", "orange"], ["bv", "blanc-vert"], ["v", "vert"], ["bb", "blanc-bleu"], ["b", "bleu"], ["bm", "blanc-marron"], ["m", "marron"]];
const TEINTES = { o: "#f97316", v: "#22c55e", b: "#3b82f6", m: "#92400e" };
function pastille(c) {
  const base = TEINTES[c.length === 2 ? c[1] : c];
  return el("span", { className: "jr-fil" + (c.length === 2 ? " raye" : ""), style: `--teinte:${base}`, "aria-hidden": "true" });
}
/** t : { extremites: ["T568B"] ou ["T568B", "T568A"] } */
export function rj45(t, opts) {
  const nb = (t.extremites || ["T568B"]).length;
  let etat = Array.from({ length: nb }, () => Array(8).fill(null));
  let choisi = null, verrou = false;
  const palette = el("div", { className: "jr-palette", role: "radiogroup", "aria-label": "Couleur du fil" });
  const prises = el("div", { className: "jr-prises" });
  function dessiner() {
    palette.replaceChildren(...COULEURS.map(([id, nom]) => {
      const b = el("button", { type: "button", className: "jr-couleur" + (choisi === id ? " actif" : ""), role: "radio", "aria-checked": choisi === id ? "true" : "false", disabled: verrou }, pastille(id), " ", nom);
      b.addEventListener("click", () => { choisi = id; dessiner(); });
      return b;
    }));
    prises.replaceChildren(...etat.map((broches, k) => el("div", { className: "jr-prise" },
      el("p", { className: "jr-titre" }, nb > 1 ? `Prise ${k + 1}` : "La prise", el("small", {}, " (languette dessous, broche 1 à gauche)")),
      el("div", { className: "jr-broches" }, ...broches.map((c, b) => {
        const nomC = c ? COULEURS.find((x) => x[0] === c)[1] : "vide";
        const bt = el("button", { type: "button", className: "jr-broche" + (c ? " remplie" : ""), disabled: verrou, "aria-label": `Prise ${k + 1}, broche ${b + 1} : ${nomC}` },
          el("span", { className: "jr-num" }, String(b + 1)), c ? pastille(c) : el("span", { className: "jr-vide" }, "+"));
        bt.addEventListener("click", () => {
          if (verrou) return;
          etat[k][b] = choisi && etat[k][b] !== choisi ? choisi : null;
          dessiner(); opts.onChange();
          prises.querySelectorAll(".jr-prise")[k].querySelectorAll(".jr-broche")[b].focus();
        });
        return bt;
      })))));
  }
  dessiner();
  return {
    noeud: el("div", { className: "activite-rj45" }, el("p", { className: "petit aide-activite" }, "Choisis une couleur de fil, puis clique sur la broche où il doit aller. Clique à nouveau pour retirer un fil."), palette, prises),
    valeur: () => etat.map((x) => x.slice()),
    restaurer: (v) => { if (Array.isArray(v)) { etat = etat.map((x, k) => (Array.isArray(v[k]) ? Array.from({ length: 8 }, (_, b) => v[k][b] || null) : x)); dessiner(); } },
    verrouiller: (oui) => { verrou = oui; dessiner(); },
  };
}

// ------------------------------------------------------------------------------------------- course du paquet
/** t : { noeuds: [{ id, nom, x, y }], liens: [[a, b, coût]], de, vers, pannes: [[a, b]] } */
export function chemin(t, opts) {
  let parcours = [t.de], verrou = false;
  const L = 1000, H = 520;
  const svg = s("svg", { viewBox: `0 0 ${L} ${H}`, class: "jc-plan", role: "img", "aria-label": "Carte des routeurs" });
  const resume = el("p", { className: "jc-resume", "aria-live": "polite" });
  const boutons = el("div", { className: "jc-boutons" });
  const noeud = (id) => t.noeuds.find((x) => x.id === id);
  const enPanne = (a, b) => (t.pannes || []).some((p) => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
  const lien = (a, b) => t.liens.find((l) => (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a));
  const pos = (n) => [n.x / 100 * L, n.y / 100 * H];
  function cout() { let c = 0; for (let k = 1; k < parcours.length; k++) { const l = lien(parcours[k - 1], parcours[k]); c += l ? Number(l[2]) || 1 : 0; } return c; }
  function cliquer(id) {
    if (verrou) return;
    const dernier = parcours[parcours.length - 1];
    if (id === dernier && parcours.length > 1) parcours.pop();
    else if (parcours.includes(id)) parcours = parcours.slice(0, parcours.indexOf(id) + 1);
    else if (lien(dernier, id) && !enPanne(dernier, id) && dernier !== t.vers) parcours.push(id);
    else return;
    dessiner(); opts.onChange();
  }
  function dessiner() {
    svg.replaceChildren();
    const dans = (a, b) => { for (let k = 1; k < parcours.length; k++) if ((parcours[k - 1] === a && parcours[k] === b) || (parcours[k - 1] === b && parcours[k] === a)) return true; return false; };
    t.liens.forEach(([a, b, c]) => {
      const A = noeud(a), B = noeud(b);
      if (!A || !B) return;
      const [x1, y1] = pos(A), [x2, y2] = pos(B), panne = enPanne(a, b);
      svg.append(s("line", { x1, y1, x2, y2, class: "jc-lien" + (panne ? " panne" : "") + (dans(a, b) ? " choisi" : "") }));
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      svg.append(s("rect", { x: mx - 20, y: my - 15, width: 40, height: 28, rx: 8, class: "jc-cout-fond" + (panne ? " panne" : "") }), s("text", { x: mx, y: my + 6, class: "jc-cout" }, panne ? "☄️" : String(c)));
    });
    const dernier = parcours[parcours.length - 1];
    t.noeuds.forEach((n) => {
      const [x, y] = pos(n), role = n.id === t.de ? "depart" : n.id === t.vers ? "arrivee" : "";
      const possible = !verrou && dernier !== t.vers && lien(dernier, n.id) && !enPanne(dernier, n.id) && !parcours.includes(n.id);
      const g = s("g", { class: `jc-noeud ${role} ${parcours.includes(n.id) ? "visite" : ""} ${possible ? "possible" : ""}`, transform: `translate(${x} ${y})`, tabindex: "0", role: "button", "aria-label": (n.nom || n.id) + (possible ? " (atteignable)" : "") },
        s("circle", { r: 30 }), s("text", { y: 6, class: "jc-icone" }, role === "depart" ? "🛰️" : role === "arrivee" ? "🪐" : "📡"), s("text", { y: 52, class: "jc-nom" }, n.nom || n.id));
      g.addEventListener("click", () => cliquer(n.id));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cliquer(n.id); } });
      svg.append(g);
    });
    const arrive = parcours[parcours.length - 1] === t.vers;
    resume.textContent = `Chemin : ${parcours.map((id) => (noeud(id) || {}).nom || id).join(" → ")} · coût ${cout()}` + (arrive ? " · 🪐 arrivé !" : "");
    boutons.replaceChildren(el("button", { type: "button", className: "bouton petit", disabled: verrou || parcours.length < 2, onclick: () => { parcours.pop(); dessiner(); opts.onChange(); } }, "↩ Annuler le dernier saut"),
      el("button", { type: "button", className: "bouton petit", disabled: verrou || parcours.length < 2, onclick: () => { parcours = [t.de]; dessiner(); opts.onChange(); } }, "Recommencer le chemin"));
  }
  dessiner();
  return {
    noeud: el("div", { className: "activite-chemin" }, el("p", { className: "petit aide-activite" }, `Clique sur les routeurs, de ${(noeud(t.de) || {}).nom || t.de} à ${(noeud(t.vers) || {}).nom || t.vers}. Le nombre sur chaque liaison est son coût ; ☄️ = liaison coupée.`), el("div", { className: "jc-hote" }, svg), resume, boutons),
    valeur: () => parcours.slice(),
    restaurer: (v) => { if (Array.isArray(v) && v[0] === t.de) { parcours = v.filter((id) => noeud(id)); dessiner(); } },
    verrouiller: (oui) => { verrou = oui; dessiner(); },
  };
}

// ------------------------------------------------------------------------------------------- tableau à compléter
/** t : { colonnes: [titres], lignes: [[cellule]] } ; cellule : texte fixe, null (à écrire) ou { choix: [...] } */
export function tableauJeu(t, opts) {
  const champs = [];
  const corps = el("tbody", {}, ...(t.lignes || []).map((ligne, i) => el("tr", {}, ...ligne.map((cel, j) => {
    if (typeof cel === "string") return el(j === 0 ? "th" : "td", { scope: j === 0 ? "row" : undefined }, cel);
    const nomCase = `${(t.lignes[i][0] && typeof t.lignes[i][0] === "string") ? t.lignes[i][0] : "ligne " + (i + 1)}, ${(t.colonnes || [])[j] || "colonne " + (j + 1)}`;
    let c;
    if (cel && Array.isArray(cel.choix)) c = el("select", { className: "champ jt-choix", "aria-label": nomCase }, el("option", { value: "" }, "—"), ...cel.choix.map((x) => el("option", { value: x }, x)));
    else c = el("input", { type: "text", className: "champ jt-case", autocomplete: "off", spellcheck: false, maxLength: 40, "aria-label": nomCase, placeholder: cel && cel.aide ? cel.aide : "" });
    c.addEventListener(c.tagName === "SELECT" ? "change" : "input", () => opts.onChange());
    champs.push({ i, j, c });
    return el("td", {}, c);
  }))));
  const table = el("table", { className: "jt-table" }, el("thead", {}, el("tr", {}, ...(t.colonnes || []).map((x) => el("th", { scope: "col" }, x)))), corps);
  return {
    noeud: el("div", { className: "activite-tableau" }, el("div", { className: "jt-defile" }, table)),
    valeur: () => (t.lignes || []).map((l, i) => l.map((_, j) => { const f = champs.find((x) => x.i === i && x.j === j); return f ? f.c.value : ""; })),
    restaurer: (v) => { if (Array.isArray(v)) champs.forEach((f) => { const x = v[f.i] && v[f.i][f.j]; if (typeof x === "string") f.c.value = x; }); },
    verrouiller: (oui) => champs.forEach((f) => { f.c.disabled = oui; }),
  };
}
