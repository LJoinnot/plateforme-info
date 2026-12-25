// objets.js — Dessins de la programmation orientée objet (planète POO des 6e), utilisés par l'atelier C# :
//   dessinerMemoire    pas à pas : les objets en mémoire (#1, #2…), leurs attributs, les références, l'objet en cours (this) ;
//   dessinerDiagramme  diagramme de classes mis à jour pendant la frappe (attributs, méthodes, visibilité, héritage, liens) ;
//   Arene              grille animée : les objets de l'élève y vivent (position, nom, vie), instruction par instruction.
import { el } from "../../../noyau/js/outils.js";
import { bip } from "./simulateur.js";

const TEINTES = ["#38bdf8", "#f472b6", "#a3e635", "#fbbf24", "#c084fc", "#fb7185", "#2dd4bf", "#fdba74"];
export const teinte = (id) => TEINTES[(id - 1) % TEINTES.length];

/** Une référence : une pastille de la couleur de l'objet désigné. */
export function pastille(ref) {
  const n = el("span", { className: "obj-ref" }, "→ #" + ref.ref + " " + ref.c);
  n.style.setProperty("--teinte", teinte(ref.ref));
  return n;
}
const valeur = (v) => (typeof v === "string" ? el("code", { className: v === "null" ? "obj-null" : "" }, v) : v.ref ? pastille(v) : el("code", {}, "{ " + v.c.join(", ") + " }"));
const SIGNES = { public: "+", private: "−", protected: "#" };

/** Les objets de l'étape ; ceux qui ont disparu depuis l'étape précédente sont montrés une dernière fois. */
export function dessinerMemoire(etape, avant) {
  const vieux = new Map(((avant && avant.tas) || []).map((o) => [o.id, o]));
  const enCours = (etape.vars.find((v) => v.nom === "this") || { v: {} }).v.ref;
  const boite = (o, perdu) => {
    const a = vieux.get(o.id), change = (k, v) => a && a.champs && JSON.stringify((a.champs.find((c) => c[0] === k) || [])[1]) !== JSON.stringify(v);
    const n = el("div", { className: "obj-boite" + (perdu ? " perdu" : "") + (!a && avant && !perdu ? " neuf" : "") + (o.id === enCours ? " en-cours" : "") },
      el("div", { className: "obj-titre" }, el("b", {}, "#" + o.id), el("span", {}, o.c), o.id === enCours ? el("em", {}, "this") : null, perdu ? el("em", {}, "♻️ plus aucune référence") : null));
    n.style.setProperty("--teinte", teinte(o.id));
    if (o.liste) n.append(el("div", { className: "obj-liste" }, ...(o.liste.length ? o.liste.map((v, i) => el("span", { className: "obj-case" }, el("small", {}, String(i)), valeur(v))) : [el("span", { className: "cs-rien" }, "liste vide")])));
    else if (o.champs.length) n.append(el("dl", {}, ...o.champs.flatMap(([k, v, acces]) => [el("dt", { title: acces }, (SIGNES[acces] || "") + " " + k), el("dd", { className: !perdu && change(k, v) ? "change" : "" }, valeur(v))])));
    return n;
  };
  const la = new Set((etape.tas || []).map((o) => o.id)), perdus = [...vieux.values()].filter((o) => !la.has(o.id));
  const boites = [...(etape.tas || []).map((o) => boite(o, false)), ...perdus.map((o) => boite(o, true))];
  const stat = (etape.stat || []).map((s) => el("div", { className: "obj-boite statique" }, el("div", { className: "obj-titre" }, el("span", {}, "classe " + s.c), el("em", {}, "static")), el("dl", {}, ...s.champs.flatMap(([k, v, acces]) => [el("dt", {}, (SIGNES[acces] || "") + " " + k), el("dd", {}, valeur(v))]))));
  return [...stat, ...(boites.length ? boites : [el("p", { className: "cs-rien" }, "Aucun objet en mémoire.")])];
}

/** Diagramme de classes : un rectangle par classe, trois étages (nom, attributs, méthodes). */
export function dessinerDiagramme(types) {
  if (!types.length) return [el("p", { className: "cs-rien" }, "Écris une classe : son plan se dessine ici.")];
  const stereo = (t) => (t.genre === "interface" ? "«interface»" : t.genre === "enum" ? "«enum»" : t.abs ? "«abstract»" : t.stat ? "«static»" : "");
  const boites = types.map((t) => {
    const liens = [t.parent ? ["⇧", "hérite de " + t.parent] : null, ...(t.ifaces || []).map((i) => ["⇡", "respecte " + i]), ...(t.liens || []).map((l) => ["◇", (l.plusieurs ? "plusieurs " : "un ") + l.vers + " (" + l.nom + ")"])].filter(Boolean);
    return el("div", { className: "uml " + t.genre },
      el("div", { className: "uml-nom" }, stereo(t) ? el("small", {}, stereo(t)) : null, el("b", {}, t.nom)),
      el("ul", { className: "uml-etage" }, ...(t.genre === "enum" ? t.valeurs.map((v) => el("li", {}, v)) : t.attributs.length ? t.attributs.map((a) => el("li", { className: a.acces + (a.stat ? " statique" : "") }, el("i", { title: a.acces }, SIGNES[a.acces]), " " + a.nom + " : " + a.t, a.prop && a.lecture ? el("small", {}, " lecture seule") : null)) : [el("li", { className: "vide" }, "aucun attribut")])),
      t.genre === "enum" ? null : el("ul", { className: "uml-etage" }, ...(t.methodes.length ? t.methodes.map((m) => el("li", { className: m.acces + (m.stat ? " statique" : "") + (m.abs ? " abstraite" : "") }, el("i", { title: m.acces }, SIGNES[m.acces]), " " + m.nom + "(" + m.params.join(", ") + ")" + (m.ctor || m.t === "void" ? "" : " : " + m.t))) : [el("li", { className: "vide" }, "aucune méthode")])),
      liens.length ? el("ul", { className: "uml-liens" }, ...liens.map(([s, x]) => el("li", {}, s + " " + x))) : null);
  });
  return [...boites, el("p", { className: "uml-legende" }, "+ public   − private   # protected   souligné : static")];
}

/** t.arene : { largeur, hauteur, roles: { Classe: { icone, x, y, vie, nom, symbole } }, decor: [{ x, y, i }], rythme (ms) } */
export class Arene {
  constructor(conf) {
    this.conf = { largeur: 10, hauteur: 6, rythme: 260, decor: [], ...conf };
    const { largeur: l, hauteur: h } = this.conf;
    this.grille = el("div", { className: "arene-grille", role: "img", "aria-label": "Arène : les objets du programme" });
    this.grille.style.setProperty("--colonnes", l); this.grille.style.setProperty("--lignes", h);
    this.decor = this.conf.decor.map((d) => this.placer(el("span", { className: "arene-decor " + (d.r || "") }, d.i), d.x, d.y));
    this.grille.append(...this.decor); this.mission = this.conf.decor.some((d) => d.r);
    this.note = el("span", { className: "arene-note" });
    this.noeud = el("div", { className: "arene" }, el("div", { className: "arene-titre" }, el("span", {}, "🛰️ Arène"), el("small", {}, `X : 0 à ${l - 1}, Y : 0 à ${h - 1}`), this.note), this.grille);
    this.pions = new Map(); this.vues = []; this.bilan = null;
  }
  placer(n, x, y) { n.style.setProperty("--x", x); n.style.setProperty("--y", y); return n; }
  montrer(image) {
    const { largeur: l, hauteur: h } = this.conf, vus = new Set(); let dehors = "";
    for (const o of image ? image.o : []) {
      vus.add(o.id);
      let n = this.pions.get(o.id);
      if (!n) { n = el("span", { className: "arene-pion" }, el("span", { className: "arene-icone" }), el("small", {}), el("span", { className: "arene-vie" }, el("i", {}))); n.style.setProperty("--teinte", teinte(o.id)); this.pions.set(o.id, n); this.grille.append(n); }
      const mort = o.v !== null && o.v <= 0, hors = o.x < 0 || o.y < 0 || o.x >= l || o.y >= h;
      n.children[0].textContent = mort ? "💥" : o.i; n.children[1].textContent = o.n; n.children[2].hidden = o.v === null; n.children[2].firstChild.style.width = Math.max(0, Math.min(100, o.v || 0)) + "%";
      n.classList.toggle("mort", mort); n.hidden = hors; if (hors) dehors = `${o.n} est sorti de la grille (${o.x} ; ${o.y})`;
      this.placer(n, o.x, o.y);
    }
    for (const [id, n] of this.pions) if (!vus.has(id)) { n.remove(); this.pions.delete(id); }
    this.note.textContent = dehors ? "⚠️ " + dehors : "";
    if (this.mission && image) { // les cristaux ramassés disparaissent
      this.vues.push(image);
      this.bilan = window.AstroCsharp.bilanArene(this.vues, this.conf);
      for (const i of this.bilan.pris) if (!this.decor[i].hidden) { this.decor[i].hidden = true; if (!this.muet) bip(880, 70); }
    }
  }
  /** Pas à pas : remet l'arène dans l'état d'une étape donnée. */
  rejouer(images, fini) {
    this.vues = images.slice(0, -1); this.bilan = null; this.note.classList.remove("ok"); this.muet = true;
    for (const d of this.decor) d.hidden = false;
    this.montrer(images[images.length - 1]); this.muet = false;
    if (fini) this.finir();
  }
  /** Fin du programme : mission réussie, ou ce qui manque. */
  finir() {
    if (!this.mission || !this.bilan) return;
    this.note.classList.toggle("ok", !this.bilan.manque);
    this.note.textContent = this.bilan.manque ? "❌ Mission ratée : " + this.bilan.manque + "." : "🏆 Mission accomplie !";
  }
  vider() { this.vues = []; this.bilan = null; this.note.classList.remove("ok"); for (const d of this.decor) d.hidden = false;  for (const n of this.pions.values()) n.remove(); this.pions.clear(); this.note.textContent = ""; }
}
