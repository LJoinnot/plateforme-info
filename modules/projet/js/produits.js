// produits.js — Mini-produits à essayer dans l'activité « recette » (contrôler un produit face à son cahier des charges).
//   borne : une borne de commande (articles, total, remise, limite, annulation) ;
//   jeu   : un petit jeu tour par tour dans un couloir de l'école (clés, porte, surveillant, vies) ;
//   site  : un petit site (menu, pages, formulaire).
// Chaque produit suit ses réglages (t.produit) : c'est en l'essayant qu'on découvre s'il respecte le cahier des charges.
import { el } from "../../../noyau/js/outils.js";

const euros = (n) => n.toFixed(2).replace(".", ",") + " €";
const bouton = (texte, onclick, props = {}) => el("button", { type: "button", className: "expl-outil", onclick, ...props }, texte);

function borne(r) {
  let panier, ticket = r.ticket || 41, message = "";
  const noeud = el("div", { className: "prd-borne" });
  const vider = () => { panier = r.articles.map(() => 0); };
  const total = () => { const s = panier.reduce((a, n, i) => a + n * (r.articles[i].calcul === undefined ? r.articles[i].prix : r.articles[i].calcul), 0); return r.remise && s >= r.remise.seuil ? s * (1 - r.remise.taux / 100) : s; };
  const dessiner = () => noeud.replaceChildren(
    el("p", { className: "prd-titre" }, r.titre),
    el("ul", { className: "prd-articles" }, ...r.articles.map((a, i) => el("li", {}, el("span", {}, `${a.icone} ${a.nom}`), el("span", {}, euros(a.prix)),
      el("span", { className: "prd-quantite" }, bouton("−", () => { panier[i] = Math.max(0, panier[i] - 1); message = ""; dessiner(); }, { "aria-label": `Enlever ${a.nom}`, dataset: { moins: String(i) } }), el("strong", {}, String(panier[i])),
        bouton("+", () => { if (r.max && panier[i] >= r.max) message = `Maximum ${r.max} par article.`; else { panier[i]++; message = ""; } dessiner(); }, { "aria-label": `Ajouter ${a.nom}`, dataset: { plus: String(i) } }))))),
    el("p", { className: "prd-total" }, "Total à payer : ", el("strong", {}, euros(total()))),
    el("p", { className: "prd-message", role: "status" }, message),
    el("div", { className: "cha-actions" },
      bouton("✔ Commander", () => { if (!panier.some((n) => n) && r.refuseVide) message = "Ton panier est vide : choisis au moins un article."; else { ticket += r.pas === undefined ? 1 : r.pas; message = `Commande enregistrée. Ticket n° ${ticket}.`; vider(); } dessiner(); }, { dataset: { geste: "commander" } }),
      bouton("✖ Tout annuler", () => { if (r.annule) { vider(); message = "Commande annulée."; } else message = "Commande annulée."; dessiner(); }, { dataset: { geste: "annuler" } })));
  vider(); dessiner();
  return noeud;
}

function jeu(r) {
  const noeud = el("div", { className: "prd-jeu", tabIndex: 0, "aria-label": "Jeu : flèches du clavier ou boutons" });
  let x, y, vies, score, cles, plan, gardien, sens, fini, message;
  const depart = () => { plan = r.plan.map((l) => [...l]); plan.forEach((l, j) => l.forEach((c, i) => { if (c === "J") { x = i; y = j; l[i] = "."; } if (c === "S") { gardien = { x: i, y: j }; l[i] = "."; } })); sens = 1; };
  const nouvelle = () => { vies = r.vies; score = 0; cles = 0; fini = false; message = "Trouve les clés, puis la porte. Évite le surveillant."; depart(); };
  const touche = () => gardien && gardien.x === x && gardien.y === y;
  const pris = () => { vies -= r.perte === undefined ? 1 : r.perte; const garde = plan; depart(); plan = garde; if (vies <= 0) { fini = true; message = "Partie perdue !"; } else message = "Le surveillant t'a vu : retour au départ."; };
  function bouger(dx, dy) {
    if (fini) return;
    const c = (plan[y + dy] || [])[x + dx];
    if (c === undefined || c === "#") { message = "Un mur."; dessiner(); return; }
    if (c === "P" && cles < r.cles) { message = r.annonce ? `La porte est fermée : il faut ${r.annonce} clés.` : "La porte est fermée."; dessiner(); return; }
    x += dx; y += dy; message = "";
    if (c === "C") { cles++; score += r.points; plan[y][x] = "."; message = "Une clé !"; }
    if (c === "P") { fini = true; message = r.victoire || "Partie terminée."; }
    if (!fini && touche()) pris();
    else if (!fini && gardien) { const s = (plan[gardien.y] || [])[gardien.x + sens]; if (s === undefined || s === "#" || s === "P") sens = -sens; else gardien.x += sens; if (touche()) pris(); }
    dessiner();
  }
  const DESSIN = { "#": "🧱", C: "🔑", P: "🚪", ".": "" };
  const DIR = { haut: [0, -1], gauche: [-1, 0], bas: [0, 1], droite: [1, 0] };
  const dessiner = () => {
    noeud.replaceChildren(
      el("p", { className: "prd-total" }, `Score : ${score} · Clés : ${cles}` + (r.sansVies ? "" : ` · Vies : ${"❤️".repeat(Math.max(0, vies)) || "0"}`)),
      el("div", { className: "prd-grille", style: `grid-template-columns:repeat(${plan[0].length}, minmax(0, 1fr))` }, ...plan.flatMap((l, j) => l.map((c, i) => el("span", { className: c === "#" ? "mur" : "" }, i === x && j === y ? "🧑‍🎓" : gardien && gardien.x === i && gardien.y === j ? "👮" : DESSIN[c] || "")))),
      el("p", { className: "prd-message", role: "status" }, message),
      el("div", { className: "prd-fleches" }, ...[["haut", "▲"], ["gauche", "◀"], ["bas", "▼"], ["droite", "▶"]].map(([d, s]) => bouton(s, () => bouger(...DIR[(r.touches || {})[d] || d]), { "aria-label": d, dataset: { dir: d } }))),
      el("div", { className: "cha-actions" }, bouton("↺ Nouvelle partie", () => { nouvelle(); if (r.garde) score = r.garde; dessiner(); }, { dataset: { geste: "nouvelle" } })));
  };
  noeud.addEventListener("keydown", (e) => { const d = { ArrowUp: "haut", ArrowDown: "bas", ArrowLeft: "gauche", ArrowRight: "droite" }[e.key]; if (d) { e.preventDefault(); bouger(...DIR[(r.touches || {})[d] || d]); noeud.focus({ preventScroll: true }); } });
  nouvelle(); dessiner();
  return noeud;
}

function site(r) {
  const noeud = el("div", { className: "prd-site" });
  let page = 0, message = "", saisie = { nom: "", mel: "", texte: "" };
  const dessiner = () => {
    const p = r.pages[page];
    const formulaire = p.formulaire ? el("form", { className: "prd-form", noValidate: true, onsubmit: (e) => {
      e.preventDefault();
      if (r.exige && r.exige.some((k) => !saisie[k].trim())) message = "Complète tous les champs marqués *.";
      else if (r.exigeMel && !/^\S+@\S+\.\S+$/.test(saisie.mel)) message = "Cette adresse électronique n'est pas valide.";
      else { message = r.merci; saisie = { nom: "", mel: "", texte: "" }; }
      dessiner();
    } }, ...[["nom", "Ton nom *"], ["mel", "Ton adresse électronique *"], ["texte", "Ton message *"]].map(([k, nom]) => { const c = el("input", { className: "esp-champ", type: "text", value: saisie[k], dataset: { champ: k }, oninput: (e) => { saisie[k] = e.target.value; } }); return el("label", {}, nom, c); }), el("button", { type: "submit", className: "expl-outil" }, "Envoyer")) : null;
    noeud.replaceChildren(el("div", { className: "prd-adresse" }, "🔒 " + r.adresse + (p.chemin || "")), el("p", { className: "prd-titre" }, r.titre),
      el("nav", { className: "prd-menu" }, ...r.menu.map(([nom, cible]) => bouton(nom, () => { message = ""; page = cible; dessiner(); }, { dataset: { lien: nom } }))),
      el("div", { className: "prd-page" }, el("h4", {}, p.titre), ...(p.textes || []).map((x) => el("p", {}, x)), ...(p.images || []).map((i) => el("figure", {}, el("span", { className: "prd-image" }, i.dessin), i.credit ? el("figcaption", {}, i.credit) : null)), formulaire, el("p", { className: "prd-message", role: "status" }, message)),
      r.pied ? el("p", { className: "prd-pied" }, r.pied) : "");
  };
  dessiner();
  return noeud;
}
const PRODUITS = { borne, jeu, site };
export const creerProduit = (p) => (PRODUITS[p.type] || borne)(p);
