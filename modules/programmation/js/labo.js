// labo.js — Le labyrinthe du robot Bipo (planète Programmation des 3e) : vue en pixel art, capteurs en direct et tableau des
// variables avec leur type. N'affiche que l'état d'une AstroPython.Machine (monde.labo) ; aucun calcul de mission ici.
import { el } from "../../../noyau/js/outils.js";

const reduit = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const ENCRES = { r: "#ef4444", v: "#22c55e", b: "#3b82f6", j: "#facc15", o: "#fb923c", p: "#a855f7", w: "#f1f5f9", n: "#334155" };
const CASE = 48, U = CASE / 16; // une case = 16 × 16 « gros pixels »
const TYPES = { int: ["entier", "int"], float: ["flottant", "float"], bool: ["booléen", "bool"], str: ["texte", "str"] };

export class VueLabo {
  constructor(hote) {
    this.canvas = el("canvas", { className: "labo-canvas", role: "img" });
    this.parole = el("p", { className: "labo-parole", "aria-live": "polite", hidden: true });
    this.mesures = el("div", { className: "sim-tele labo-mesures" });
    this.noeud = el("div", { className: "labo" }, el("div", { className: "labo-cadre" }, this.canvas), this.parole, this.mesures);
    this.capteurs = []; this.cases = {};
    hote.append(this.noeud);
  }
  mesure(id, titre, texte, classe = "") {
    let c = this.cases[id];
    if (!c) { c = this.cases[id] = { titre: el("small"), valeur: el("b") }; c.noeud = el("div", { className: "tele-case" }, c.titre, c.valeur); this.mesures.append(c.noeud); }
    if (c.titre.textContent !== titre) c.titre.textContent = titre;
    if (c.valeur.textContent !== texte) c.valeur.textContent = texte;
    c.noeud.className = "tele-case " + classe;
  }
  /** Capteurs dont le programme se sert : leur valeur s'affiche en direct. */
  suivreCapteurs(noms) { if (noms.join() === this.capteurs.join()) return; this.capteurs = noms; this.mesures.replaceChildren(); this.cases = {}; }
  dessiner(monde, t = 0, maintenant = 0) {
    const L = monde && monde.labo;
    if (!L) return;
    const cv = this.canvas, ctx = cv.getContext("2d"), W = L.l * CASE, H = L.h * CASE;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; cv.style.maxWidth = Math.min(W * 1.25, 330 * W / H) + "px"; }
    const px = (x, y, l, h, c) => { ctx.fillStyle = c; ctx.fillRect(x * U, y * U, l * U, h * U); };
    const onde = reduit() ? 0 : Math.sin(maintenant / 260);
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.l; x++) {
      const X = x * 16, Y = y * 16, cle = x + "," + y;
      if (L.mur(x, y)) { // mur : blocs de roche violette
        px(X, Y, 16, 16, "#2e2352"); px(X, Y, 16, 1, "#6d5aa8"); px(X, Y, 1, 16, "#55458a"); px(X, Y + 15, 16, 1, "#171030"); px(X + 15, Y, 1, 16, "#171030");
        px(X + 1, Y + 7, 14, 1, "#1d1538"); px(X + ((x + y) % 2 ? 5 : 9), Y + 1, 1, 6, "#1d1538"); px(X + ((x + y) % 2 ? 10 : 4), Y + 8, 1, 7, "#1d1538");
        if ((x * 7 + y * 5) % 6 === 0) px(X + 11, Y + 3, 1, 1, "#c4b5fd");
        continue;
      }
      px(X, Y, 16, 16, "#1c3157"); px(X, Y, 15, 15, "#13233f");
      const encre = L.peinture[cle], modele = ((L.labo.modele || [])[y] || "")[x];
      if (encre) { px(X, Y, 15, 15, ENCRES[encre]); px(X, Y, 15, 1, "rgba(255,255,255,.45)"); px(X, Y, 1, 15, "rgba(255,255,255,.3)"); }
      if (modele && modele !== "." && modele !== " " && encre !== modele) { // à peindre : cadre de la bonne couleur
        const c = ENCRES[modele];
        for (const i of [2, 5, 8, 11]) { px(X + i, Y + 2, 2, 1, c); px(X + i, Y + 12, 2, 1, c); px(X + 2, Y + i, 1, 2, c); px(X + 12, Y + i, 1, 2, c); }
        px(X + 6, Y + 6, 3, 3, c);
      }
      if (L.arrivee && L.arrivee.x === x && L.arrivee.y === y) { // portail d'arrivée
        px(X + 3, Y + 1, 9, 13, "#065f46"); px(X + 2, Y + 2, 11, 11, "#065f46"); px(X + 4, Y + 3, 7, 9, "#10b981"); px(X + 5, Y + 4, 5, 7, onde > 0 ? "#6ee7b7" : "#34d399"); px(X + 6, Y + 6, 3, 3, "#ecfdf5");
      }
      if (L.cristaux[cle]) {
        const d = Math.round(onde);
        px(X + 6, Y + 3 + d, 3, 1, "#f5d0fe"); px(X + 5, Y + 4 + d, 5, 2, "#e879f9"); px(X + 4, Y + 6 + d, 7, 2, "#d946ef"); px(X + 5, Y + 8 + d, 5, 2, "#a21caf"); px(X + 6, Y + 10 + d, 3, 1, "#86198f"); px(X + 7, Y + 11 + d, 1, 1, "#701a75"); px(X + 6, Y + 5 + d, 1, 2, "#fdf4ff");
      }
    }
    // Bipo, vu du dessus ; il regarde vers la droite quand cap = 90
    const p = L.positionA(t), tremble = p.choc && !reduit() ? Math.sin(maintenant / 30) * 1.5 : 0;
    ctx.save();
    ctx.translate((p.x * 16 + 7.5) * U + tremble, (p.y * 16 + 7.5) * U); ctx.rotate((p.cap - 90) * Math.PI / 180); ctx.translate(-7.5 * U, -7.5 * U);
    const roue = p.bouge && !reduit() ? Math.floor(maintenant / 60) % 2 : 0;
    for (const y of [1, 11]) { px(2, y, 9, 3, "#0f172a"); for (let i = 0; i < 4; i++) px(3 + i * 2 + roue, y, 1, 3, "#64748b"); }
    px(1, 3, 12, 9, "#082f49"); px(2, 4, 10, 7, p.choc ? "#f87171" : "#38bdf8"); px(2, 4, 10, 1, "#bae6fd"); px(3, 6, 3, 3, "#fbbf24"); px(4, 7, 1, 1, "#fff7ed");
    px(9, 4, 3, 7, "#0b1426"); px(10, 5, 2, 2, "#a7f3d0"); px(10, 8, 2, 2, "#a7f3d0"); px(13, 6, 1, 3, "#facc15"); px(14, 7, 1, 1, "#facc15");
    ctx.restore();
    if (L.choc) { ctx.font = Math.round(CASE * .6) + "px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; const c = { x: Math.max(0, Math.min(L.l - 1, L.choc.x)), y: Math.max(0, Math.min(L.h - 1, L.choc.y)) }; ctx.fillText("💥", (c.x + .5) * CASE, (c.y + .5) * CASE); }
    // Sous le labyrinthe : ce que Bipo dit, ce qu'il a fait, ce que ses capteurs voient
    const dit = L.dits[L.dits.length - 1];
    this.parole.hidden = !dit;
    if (dit) { const x = "💬 " + dit.texte; if (this.parole.textContent !== x) this.parole.textContent = x; }
    if (L.total) this.mesure("cristaux", "Cristaux", L.sac + " / " + L.total, L.sac === L.total ? "tele-ok" : "");
    if (L.labo.modele) { const d = L.dessin(); this.mesure("dessin", "Dessin", d.bonnes + " / " + d.total + (d.deTrop ? " (+" + d.deTrop + " en trop)" : ""), d.deTrop ? "tele-alerte" : d.bonnes === d.total ? "tele-ok" : ""); }
    this.mesure("pas", "Cases parcourues", String(L.pas));
    const vf = (v) => (v ? "True" : "False");
    for (const c of this.capteurs) {
      const v = { mur_devant: () => { const d = L.devant(1); return vf(L.mur(d.x, d.y)); }, cristal_ici: () => vf(!!L.cristaux[L.x + "," + L.y]), est_arrive: () => vf(L.arrive()), couleur_ici: () => '"' + L.couleur() + '"', distance_mur: () => String(L.distance()), nb_cristaux: () => String(L.sac) }[c]();
      this.mesure("c-" + c, c + "()", v, "labo-capteur" + (v === "True" ? " labo-vrai" : ""));
    }
    cv.setAttribute("aria-label", `Labyrinthe de ${L.l} cases sur ${L.h}. Bipo est en colonne ${L.x + 1}, rangée ${L.y + 1}, tourné vers ${["le haut", "la droite", "le bas", "la gauche"][L.cap]}.`);
  }
}

/** Tableau des variables : nom, type et valeur, mis à jour pendant l'exécution. */
export class PanneauVariables {
  constructor(hote) {
    this.liste = el("div", { className: "vars-liste" });
    this.noeud = el("div", { className: "vars-robot", hidden: true }, el("div", { className: "vars-titre" }, "📦 Variables en mémoire"), this.liste);
    this.vues = {};
    hote.append(this.noeud);
    this.vider();
  }
  vider() { this.vues = {}; this.liste.replaceChildren(el("p", { className: "vars-vide" }, "Aucune variable pour l'instant : exécute ton programme.")); }
  maj(machine) {
    const A = window.AstroPython, g = machine.globales;
    for (const nom of Object.keys(g)) {
      const genre = A.typeDe(g[nom]);
      if (genre === "function" || genre === "module") continue;
      const valeur = A.enTexte(g[nom], "python", true).slice(0, 200);
      let v = this.vues[nom];
      if (!v) {
        if (!Object.keys(this.vues).length) this.liste.replaceChildren();
        v = this.vues[nom] = { type: el("small"), valeur: el("code") };
        v.noeud = el("div", { className: "var-robot" }, el("b", {}, nom), v.type, v.valeur);
        this.liste.append(v.noeud);
      }
      if (v.texte === valeur && v.genre === genre) continue;
      v.texte = valeur; v.genre = genre;
      const [fr, py] = TYPES[genre] || [genre, genre];
      v.type.textContent = fr + " (" + py + ")"; v.valeur.textContent = valeur;
      v.noeud.className = "var-robot type-" + genre;
      void v.noeud.offsetWidth; v.noeud.classList.add("var-change");
    }
  }
}
