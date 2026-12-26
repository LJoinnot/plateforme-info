// atelier-robot.js — Atelier du robot Bipo (planète Programmation des 3e), en blocs (« robot-blocs ») puis en Python (« robot »).
// Reprend l'éditeur de l'atelier commun (atelier.js) et ajoute : le labyrinthe, la ligne ou le bloc en cours d'exécution, le pas
// à pas, la vitesse, le tableau des variables avec leur type et la console quand le programme s'en sert.
//   t.monde.labo : labyrinthe affiché (voir astro-python.js) ; t.mondes : [{ nom, labo }] quand le programme doit réussir partout
//   Sans labyrinthe : exercices de variables et de calcul (console et variables seulement).
import { el } from "../../../noyau/js/outils.js";
import { Atelier, ATELIERS } from "./atelier.js";
import { ConsolePython, bip, couperSon } from "./simulateur.js";
import { VueLabo, PanneauVariables } from "./labo.js";
import { CATEGORIES_ROBOT_DEFAUT } from "./blocs-robot.js";

const CAPTEURS = ["mur_devant", "cristal_ici", "est_arrive", "couleur_ici", "distance_mur", "nb_cristaux"];
const ORDRES = ["avancer()", "reculer()", "tourner_droite()", "tourner_gauche()", "ramasser()", 'peindre("bleu")', 'dire("")', "attendre(1)", 'jouer("do")'];
const MOTS = ["print()", "input()", "int()", "float()", "str()", "bool()", "range()", "round()", "abs()", "min()", "max()", "len()", "type()", "True", "False", "while", "for", "in", "and", "or", "not"];
const VITESSES = [["🐢 Lent", .4], ["🚶 Normal", 1], ["🚀 Rapide", 4]];
let vitesse = 1; // choix gardé d'un atelier à l'autre

/** Fait tourner la machine au rythme de l'écran, en s'arrêtant à chaque instruction (ligne en cours, pas à pas). */
class ExecutionRobot {
  constructor(code, { monde, pas, surLigne, surImage, console: cons, fin }) {
    this.surLigne = surLigne; this.surImage = surImage; this.console = cons; this.fin = fin; this.actif = true;
    this.machine = new window.AstroPython.Machine(code, {
      mode: "python", interactif: true, trace: { pas: true }, scenario: JSON.parse(JSON.stringify(monde || {})), maxPas: 4000000,
      ecouteur: { sortie: (txt, saisie) => cons.ecrire(txt, saisie ? "console-saisie-txt" : ""), son: (f, d) => bip(f, d / vitesse) },
    });
    this.regler(pas);
    if (this.machine.erreur) { this.terminer(); return; }
    this.cible = 0; this.dernier = performance.now(); this.ligne = 0;
    this.raf = requestAnimationFrame((t) => this.boucle(t));
  }
  regler(pas) { this.pas = pas; const m = this.machine; m.arretAuPas = pas; m.delaiPas = pas ? 0 : m.monde.labo ? 120 : 300; if (!pas) m.auPas = false; }
  suivant() { this.machine.auPas = false; this.cible = this.machine.t; }
  evenement() { /* pas de boutons sur Bipo */ }
  boucle(maintenant) {
    if (!this.actif) return;
    const m = this.machine, dt = Math.min(60, maintenant - this.dernier);
    this.dernier = maintenant;
    if (m.auPas || m.attenteSaisie) this.cible = m.t;
    else { this.cible = Math.max(this.cible, m.t) + dt * vitesse; m.avancer(this.cible); }
    if (m.ligneCourante !== this.ligne) { this.ligne = m.ligneCourante; this.surLigne(this.ligne); }
    this.surImage(m, maintenant);
    if (m.attenteSaisie && !this.console.surSaisie) this.console.demander((v) => m.donnerSaisie(v));
    if (m.erreur || m.termine) { this.terminer(); return; }
    this.raf = requestAnimationFrame((t) => this.boucle(t));
  }
  arreter() { if (!this.actif) return; this.actif = false; cancelAnimationFrame(this.raf); couperSon(); }
  terminer() { this.actif = false; cancelAnimationFrame(this.raf); this.surImage(this.machine, performance.now()); this.fin(this.machine.erreur, this.machine); }
}

export class AtelierRobot extends Atelier {
  creerSimulateur() {
    this.noeud.classList.add("atelier-robot");
    this.categoriesParDefaut = CATEGORIES_ROBOT_DEFAUT;
    this.mondes = Array.isArray(this.t.mondes) && this.t.mondes.length ? this.t.mondes : [{ nom: "", ...(this.t.monde || {}) }];
    this.monde = this.mondes[0];
    this.mots = (this.monde.labo ? ORDRES.concat(CAPTEURS.map((c) => c + "()")) : []).concat(MOTS);
    // Pas à pas et vitesse, dans la barre
    this.boutonPas = el("button", { type: "button", className: "bouton secondaire petit ap-pas", onclick: () => this.pasSuivant(), title: "Exécuter une seule instruction" }, "⏭ Pas à pas");
    this.boutonVitesse = el("button", { type: "button", className: "bouton secondaire petit ap-vitesse", title: "Changer la vitesse", onclick: () => { const i = VITESSES.findIndex((v) => v[1] === vitesse); vitesse = VITESSES[(i + 1) % VITESSES.length][1]; this.montrerVitesse(); } });
    this.boutonArreter.after(this.boutonPas, this.boutonVitesse);
    this.montrerVitesse();
    if (this.mondes.length > 1) {
      this.onglets = this.mondes.map((m, i) => el("button", { type: "button", className: "labo-onglet", "aria-pressed": String(!i), onclick: () => this.choisirMonde(i) }, m.nom || "Labyrinthe " + (i + 1)));
      this.zoneSim.append(el("div", { className: "labo-onglets" }, ...this.onglets), el("p", { className: "labo-partout" }, "Le même programme doit réussir dans chaque labyrinthe."));
    }
    if (this.monde.labo) this.labo = new VueLabo(this.zoneSim);
    this.variables = new PanneauVariables(this.zoneSim);
    this.console = new ConsolePython(this.zoneSim);
    this.console.noeud.classList.add("console-robot");
    this.majOutils(this.enBlocs ? "" : this.texte);
    this.apercuMonde();
  }
  montrerVitesse() { this.boutonVitesse.textContent = VITESSES.find((v) => v[1] === vitesse)[0]; }
  choisirMonde(i) { this.arreter(); this.effacerErreur(); this.monde = this.mondes[i]; this.onglets.forEach((o, k) => o.setAttribute("aria-pressed", String(k === i))); this.variables.vider(); this.console.vider(); this.apercuMonde(); }
  apercuMonde() {
    if (!this.labo) return;
    if (!window.AstroPython) { super.apercuMonde(); return; }
    this.labo.dessiner(new window.AstroPython.Machine("", { mode: "python", scenario: JSON.parse(JSON.stringify(this.monde)) }).monde, 0, 0);
  }
  /** Montre le tableau des variables, la console et les capteurs dont le programme a besoin. */
  majOutils(code) {
    if (!this.variables) return;
    const c = (code === undefined ? this.code() : code).replace(/#.*$/gm, "");
    this.variables.noeud.hidden = !(this.t.variables || !this.labo || /(^|\n)\s*[^\W\d]\w*\s*(\/\/|\*\*|[-+*/%])?=[^=]|(^|\n)\s*for\s/.test(c));
    this.console.noeud.hidden = !(this.t.console || !this.labo || /\b(print|input)\s*\(/.test(c));
    if (this.labo) { this.labo.suivreCapteurs(CAPTEURS.filter((x) => new RegExp("\\b" + x + "\\b").test(c))); if (!this.execution) this.apercuMonde(); }
  }
  extensions(CM) { // ligne en cours, surlignée dans l'éditeur
    const { StateEffect, StateField, Decoration, EditorView } = CM;
    const effet = this.effetLigne = StateEffect.define();
    const champ = StateField.define({
      create: () => Decoration.none,
      update(d, tr) { d = d.map(tr.changes); for (const e of tr.effects) if (e.is(effet)) d = e.value && e.value <= tr.state.doc.lines ? Decoration.set([Decoration.line({ class: "ap-ligne-cours" }).range(tr.state.doc.line(e.value).from)]) : Decoration.none; return d; },
      provide: (f) => EditorView.decorations.from(f),
    });
    return [champ];
  }
  allumer(ligne) {
    if (this.vue && this.effetLigne) this.vue.dispatch({ effects: this.effetLigne.of(ligne) });
    if (this.ws) this.ws.highlightBlock(ligne ? (this.blocsDesLignes || {})[ligne] || null : null);
  }
  avertir(texte) { this.message.append(el("p", { className: "ap-avert" }, "ℹ️ " + texte)); }

  lancer({ pas = false } = {}) {
    this.arreter(); this.effacerErreur();
    const code = this.code();
    if (this.enBlocs) { this.majPython(); (this.avertissements || []).forEach((a) => this.avertir(a)); }
    if (!code.trim()) { this.avertir("Le programme est vide."); return; }
    window.AstroPython.pieges(code).slice(0, 2).forEach((p) => this.avertir("Ligne " + p.ligne + " : " + p.message));
    this.console.vider(); this.variables.vider(); this.majOutils(code);
    this.boutonLancer.textContent = "↻ Relancer"; this.boutonArreter.disabled = false;
    this.noeud.classList.add("en-cours");
    this.execution = new ExecutionRobot(code, {
      monde: this.monde, pas, console: this.console,
      surLigne: (l) => this.allumer(l),
      surImage: (m, maintenant) => { if (this.labo) this.labo.dessiner(m.monde, m.t, maintenant); this.variables.maj(m); },
      fin: (erreur, m) => this.finir(erreur, m),
    });
  }
  finir(erreur, m) {
    this.execution = null;
    this.noeud.classList.remove("en-cours"); this.boutonArreter.disabled = true;
    this.allumer(erreur && this.enBlocs ? erreur.ligne : 0);
    if (erreur) { this.montrerErreur(erreur); return; }
    if (!this.console.noeud.hidden) this.console.ecrire("\n— Fin du programme —\n", "console-fin");
    const L = m.monde.labo;
    if (!L) return;
    const bilan = [];
    if (L.arrivee) bilan.push(L.arrive() ? "Bipo est arrivé" : "Bipo n'est pas sur l'arrivée");
    if (L.total) bilan.push(L.sac + (L.sac > 1 ? " cristaux" : " cristal") + " sur " + L.total);
    if (L.labo.modele) { const d = L.dessin(); bilan.push(d.bonnes + " case" + (d.bonnes > 1 ? "s" : "") + " sur " + d.total + " bien peintes"); }
    this.message.append(el("p", { className: "ap-info" }, "🏁 Programme terminé" + (bilan.length ? " : " + bilan.join(", ") : "") + "."));
  }
  /** Exécute l'instruction surlignée, puis s'arrête sur la suivante. */
  pasSuivant() {
    if (!this.execution) { this.lancer({ pas: true }); return; }
    if (!this.execution.pas) { this.execution.regler(true); return; }
    this.execution.suivant();
  }
  // Pas à pas des démonstrations (même interface que l'atelier C#)
  get pas() { return !!(this.execution && this.execution.pas); }
  demarrerPas() { this.lancer({ pas: true }); }
  avancerPas() { if (this.execution) this.execution.suivant(); }
  arreter() { super.arreter(); if (this.variables) this.allumer(0); }
}
ATELIERS.robot = AtelierRobot;
ATELIERS["robot-blocs"] = AtelierRobot;
