// astrostudio.js — AstroStudio (galaxie des 5e, planète « Unity ») : un mini-éditeur de jeu pour s'entraîner sans rien installer.
// Même organisation que le vrai logiciel : Hierarchy (objets), Scene / Game (vues), Inspector (composants), Console, scripts C#.
// ▶ Play fait tourner la scène pour de vrai dans le moteur partagé AstroMoteur (moteur/astro-moteur.js), qui sert aussi à la
// correction, dans le navigateur et côté serveur. Les mots de l'interface restent en anglais, comme dans le vrai éditeur.
//   t.vue : "2d" | "3d" | "iso" ; t.depart : projet { objets, scripts, scenes } ; t.scenesProjet : scènes qu'on peut ajouter au jeu
import { el, chargerScript, chargerCss } from "../../../noyau/js/outils.js";
import { Rendu, SPRITES } from "./rendu.js";

export const chargerMoteurJeu = () => chargerScript("modules/unity/js/moteur/astro-moteur.js");
let cm = null;
const chargerCodeMirror = () => (cm = cm || chargerScript("vendor/codemirror/codemirror.js").then(() => window.CodeMirrorBundle));
const copie = (o) => JSON.parse(JSON.stringify(o));
const TAGS = ["Untagged", "Player", "MainCamera", "Cle", "Porte", "Surveillant", "Ennemi", "Sol"];
const NOMS = { SpriteRenderer: "Sprite Renderer", MeshRenderer: "Mesh Renderer", BoxCollider2D: "Box Collider 2D", CircleCollider2D: "Circle Collider 2D", Rigidbody2D: "Rigidbody 2D", BoxCollider: "Box Collider", SphereCollider: "Sphere Collider", CapsuleCollider: "Capsule Collider", Rigidbody: "Rigidbody", CharacterController: "Character Controller", AudioSource: "Audio Source", Animator: "Animator", TextMeshProUGUI: "TextMeshPro (texte)", Camera: "Camera", Light: "Light" };
// Réglages montrés dans l'Inspector : [clé, libellé, genre, valeur par défaut, choix]
const ANCRES = { "haut-gauche": "en haut à gauche", haut: "en haut", "haut-droite": "en haut à droite", centre: "au centre", bas: "en bas" };
const REGLAGES = {
  SpriteRenderer: [["sprite", "Sprite", "choix", "carre", SPRITES], ["couleur", "Color", "couleur", "#ffffff"], ["miroir", "Flip X", "case", false], ["ordre", "Order in Layer", "nombre", 0]],
  MeshRenderer: [["couleur", "Material (couleur)", "couleur", "#e2e8f0"]],
  BoxCollider2D: [["declencheur", "Is Trigger", "case", false]], CircleCollider2D: [["declencheur", "Is Trigger", "case", false]],
  BoxCollider: [["declencheur", "Is Trigger", "case", false]], SphereCollider: [["declencheur", "Is Trigger", "case", false]], CapsuleCollider: [["declencheur", "Is Trigger", "case", false]],
  Rigidbody2D: [["cinematique", "Kinematic", "case", false], ["gravite", "Gravity Scale", "nombre", 1]],
  Rigidbody: [["masse", "Mass", "nombre", 1], ["gravite", "Use Gravity", "case", true], ["cinematique", "Is Kinematic", "case", false]],
  TextMeshProUGUI: [["texte", "Text", "texte", ""], ["ancre", "Place à l'écran", "choix", "haut", ANCRES]],
  Camera: [["taille", "Size (2D)", "nombre", 5]], AudioSource: [["son", "Audio Clip", "texte", ""]], Light: [["intensite", "Intensity", "nombre", 1]],
};
const sp = (sprite, couleur, x) => Object.assign({ t: "SpriteRenderer", sprite, couleur: couleur || "#ffffff" }, x);
const MODELES = {
  "2d": { vide: ["Create Empty (vide)", []], eleve: ["Élève", [sp("eleve", "#38bdf8")]], surveillant: ["Surveillant", [sp("gardien", "#334155")]], porte: ["Porte", [sp("porte", "#b45309")]], casier: ["Casier", [sp("casier", "#60a5fa")]], cle: ["Clé", [sp("cle")], [0.8, 0.8, 1]], livre: ["Livre", [sp("livre", "#ef4444")], [0.8, 0.8, 1]], table: ["Table", [sp("table")]], mur: ["Mur", [sp("mur", "#94a3b8")]], sol: ["Sol", [sp("sol", "#64748b", { ordre: -10 })], [10, 1, 1]], texte: ["Texte (UI)", [{ t: "TextMeshProUGUI", texte: "Nouveau texte", ancre: "haut" }]] },
  iso: { vide: ["Create Empty (vide)", []], eleve: ["Élève", [sp("eleve", "#38bdf8")]], surveillant: ["Surveillant", [sp("gardien", "#334155")]], bloc: ["Bloc iso", [sp("bloc-iso", "#94a3b8")], [1, 0.5, 1]], tuile: ["Tuile iso", [sp("sol-iso", "#64748b", { ordre: -10 })], [1, 0.5, 1]], porte: ["Porte", [sp("porte", "#b45309")]], casier: ["Casier", [sp("casier", "#60a5fa")]], cle: ["Clé", [sp("cle")], [0.6, 0.6, 1]], livre: ["Livre", [sp("livre", "#ef4444")], [0.6, 0.6, 1]], texte: ["Texte (UI)", [{ t: "TextMeshProUGUI", texte: "Nouveau texte", ancre: "haut" }]] },
  "3d": { vide: ["Create Empty (vide)", []], cube: ["3D Object > Cube", [{ t: "MeshRenderer", couleur: "#e2e8f0" }, { t: "BoxCollider" }]], sphere: ["3D Object > Sphere", [{ t: "MeshRenderer", forme: "sphere", couleur: "#e2e8f0" }, { t: "SphereCollider" }]], capsule: ["3D Object > Capsule", [{ t: "MeshRenderer", forme: "capsule", couleur: "#38bdf8" }, { t: "CapsuleCollider" }]], lumiere: ["Light", [{ t: "Light" }]], texte: ["Texte (UI)", [{ t: "TextMeshProUGUI", texte: "Nouveau texte", ancre: "haut" }]] },
};
const AJOUTS = ["SpriteRenderer", "BoxCollider2D", "CircleCollider2D", "Rigidbody2D", "MeshRenderer", "BoxCollider", "SphereCollider", "Rigidbody", "CharacterController", "AudioSource", "Animator", "TextMeshProUGUI", "Camera"];
const CLAVIER = { ArrowUp: "haut", KeyW: "haut", ArrowDown: "bas", KeyS: "bas", ArrowLeft: "gauche", KeyA: "gauche", ArrowRight: "droite", KeyD: "droite", Space: "espace", KeyE: "e", ShiftLeft: "maj", ShiftRight: "maj" };
const MOTS_CS = ["using UnityEngine;", "using UnityEngine.InputSystem;", "using UnityEngine.SceneManagement;", "using TMPro;", "public", "private", "[SerializeField]", "void Awake()", "void Start()", "void Update()", "void FixedUpdate()", "void OnTriggerEnter2D(Collider2D autre)", "void OnTriggerExit2D(Collider2D autre)", "void OnTriggerEnter(Collider autre)", "void OnTriggerExit(Collider autre)", "void OnCollisionEnter2D(Collision2D choc)", "void OnCollisionEnter(Collision choc)",
  "Debug.Log()", "Time.deltaTime", "Time.timeScale", "transform.position", "transform.Translate()", "transform.Rotate()", "transform.right", "transform.forward", "gameObject.SetActive()", "Destroy(gameObject);", "Instantiate()", "GetComponent<Rigidbody2D>()", "GetComponent<Rigidbody>()", "GetComponent<CharacterController>()", "GetComponent<Animator>()", "GetComponent<SpriteRenderer>()", "TryGetComponent()", "CompareTag()", "linearVelocity", "AddForce()", "ForceMode2D.Impulse", "ForceMode.Impulse", "isGrounded", "InputSystem.actions.FindAction()", "ReadValue<Vector2>()", "WasPressedThisFrame()", "IsPressed()", "new Vector2()", "new Vector3()", "Vector2.zero", "Vector3.up", "Vector3.Distance()", "Vector3.Lerp()", "Vector2.MoveTowards()", "Mathf.Clamp()", "Random.Range()", "SceneManager.LoadScene()", "StartCoroutine()", "yield return new WaitForSeconds();", "IEnumerator", "GameObject", "Transform", "Rigidbody2D", "Rigidbody", "CharacterController", "InputAction", "TMP_Text", "AudioSource", "Animator", "SpriteRenderer", "float", "int", "bool", "string", "if ()", "else", "for", "foreach", "while", "return", "true", "false", "null"];

export class AstroStudio {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.lecture = lectureSeule; this.vue = t.vue || "2d"; this.verrou = false;
    this.M = window.AstroMoteur;
    this.etat = this.M.propre(t.depart || {}); this.selection = null; this.mode = "scene"; this.jeu = null; this.touches = {}; this.nbLignes = 0;
    this.script = Object.keys(this.etat.scripts)[0] || null;
    this.compil = this.M.compiler(this.etat.scripts);
    const b = (txt, cls, fn, x) => el("button", { type: "button", className: "as-bouton " + cls, onclick: fn, ...(x || {}) }, txt);
    this.bPlay = b("▶ Play", "as-play", () => (this.jeu ? this.arreter() : this.jouer()));
    this.bPause = b("⏸ Pause", "as-pause", () => { this.pause = !this.pause; this.bPause.classList.toggle("actif", this.pause); }, { disabled: true });
    this.creation = el("select", { className: "as-champ as-creer", "aria-label": "Créer un objet dans la scène", onchange: (e) => { if (e.target.value) this.creer(e.target.value); e.target.value = ""; } }, el("option", { value: "" }, "+ Créer un objet"), ...Object.entries(MODELES[this.vue]).map(([k, m]) => el("option", { value: k }, m[0])));
    this.bDepart = b("↺ Départ", "", () => this.reprendreDepart(), { title: "Remettre la scène de départ" });
    this.ongletScene = b("Scene", "as-onglet actif", () => this.montrer("scene")); this.ongletJeu = b("Game", "as-onglet", () => this.montrer("jeu"));
    this.bCadrer = b("🔍 Tout voir", "", () => { this.rendu.cadrer(this.apercu()); this.peindre(); });
    this.canvas = el("canvas", { className: "as-canvas", tabIndex: 0, "aria-label": "Vue de la scène. En jeu : flèches ou ZQSD pour bouger, Espace, E." });
    this.rendu = new Rendu(this.canvas, this.vue);
    this.hierarchie = el("div", { className: "as-liste" }); this.inspecteur = el("div", { className: "as-inspecteur-corps" });
    this.sortie = el("div", { className: "as-console", role: "log", "aria-live": "off" }); this.aide = el("p", { className: "as-aide", "aria-live": "polite" });
    this.scripts = el("div", { className: "as-onglets-scripts" }); this.zoneCode = el("div", { className: "as-code" });
    this.manette = el("div", { className: "as-manette", hidden: true }, ...[["◀", "gauche"], ["▲", "haut"], ["▼", "bas"], ["▶", "droite"], ["Espace", "espace"], ["E", "e"]].map(([n, k]) => { const x = b(n, "as-touche", () => {}, { "aria-label": "Touche " + k }); const on = (v) => (e) => { e.preventDefault(); this.touches[k] = v; }; x.addEventListener("pointerdown", on(true)); ["pointerup", "pointerleave", "pointercancel"].forEach((n2) => x.addEventListener(n2, on(false))); return x; }));
    this.listeScenes = t.scenesProjet ? el("div", { className: "as-scenes" }) : null;
    const pan = (titre, cls, ...c) => el("section", { className: "as-panneau " + cls }, el("h4", { className: "as-titre" }, titre), ...c);
    this.noeud = el("div", { className: "astro-studio" + (lectureSeule ? " as-lecture" : "") },
      el("div", { className: "as-barre" }, this.bPlay, this.bPause, lectureSeule ? null : this.creation, lectureSeule ? null : this.bDepart, el("span", { className: "as-mode" }, { "2d": "Projet 2D", "3d": "Projet 3D", iso: "Projet 2D isométrique" }[this.vue])),
      this.aide,
      el("div", { className: "as-corps" }, pan("Hierarchy", "as-hierarchie", this.hierarchie),
        el("section", { className: "as-panneau as-vues" }, el("div", { className: "as-onglets" }, this.ongletScene, this.ongletJeu, this.bCadrer), this.canvas, this.manette),
        pan("Inspector", "as-inspecteur", this.inspecteur)),
      this.listeScenes ? pan("Build Profiles › Scene List", "as-build", this.listeScenes) : null,
      el("div", { className: "as-bas" }, el("section", { className: "as-panneau as-editeur" }, el("div", { className: "as-titre as-titre-scripts" }, el("span", {}, "Scripts C#"), this.scripts), this.zoneCode), pan("Console", "as-console-hote", this.sortie)));
    this.souris(); this.clavier();
    this.observateur = new ResizeObserver(() => { if (!this.cadre && this.canvas.clientWidth) { this.cadre = true; this.rendu.cadrer(this.apercu()); } this.peindre(); });
    this.rafraichir(); this.montrerErreurs();
    this.dire(lectureSeule ? "" : "Clique sur un objet pour voir ses composants. ▶ Play lance le jeu.");
  }
  dire(t) { this.aide.textContent = t; }
  objet(id) { return this.etat.objets.find((o) => o.id === id) || null; }
  bloque() { return this.lecture || this.verrou || !!this.jeu; }
  apercu() { return new this.M.Machine({ objets: this.etat.objets.map((o) => ({ ...o, comps: o.comps.filter((c) => c.t !== "Script") })), scripts: {} }, { vue: this.vue }); }
  async monter() { this.observateur.observe(this.canvas); await this.monterCode(); }

  // ------------------------------------------------------------------------------------------- changements
  change(quoi) { if (this.jeu) return; this.rafraichir(quoi); this.onChange(); }
  rafraichir(quoi) { this.majHierarchie(); if (quoi !== "saisie") this.majInspecteur(); this.majScripts(); this.majScenes(); this.peindre(); }
  peindre() { if (!this.canvas.clientWidth) return; this.rendu.dessiner(this.jeu || this.apercu(), { jeu: this.mode === "jeu", selection: this.selection }); }
  montrer(mode) { this.mode = mode; this.ongletScene.classList.toggle("actif", mode === "scene"); this.ongletJeu.classList.toggle("actif", mode === "jeu"); this.peindre(); }
  selectionner(id) { this.selection = id; this.rafraichir(); }
  nomLibre(n) { let k = 0, x = n; while (this.etat.objets.some((o) => o.nom === x)) x = `${n} (${++k})`; return x; }
  creer(modele, x = {}) {
    if (this.bloque() && !this.lecture) return null;
    const m = MODELES[this.vue][modele]; if (!m || this.etat.objets.length >= 80) return null;
    let n = this.etat.objets.length + 1; while (this.objet("o" + n)) n++;
    const c = this.rendu.cam, pos = this.vue === "3d" ? [0, 0.5, 0] : [Math.round(c.x), Math.round(c.y), 0];
    const NOM = { vide: "GameObject", eleve: "Eleve", cle: "Cle", surveillant: "Surveillant", cube: "Cube", sphere: "Sphere", capsule: "Capsule", texte: "Texte", bloc: "Bloc", tuile: "Tuile", lumiere: "Light" };
    const o = { id: x.id || "o" + n, nom: x.nom || this.nomLibre(NOM[modele] || m[0]), tag: "Untagged", pos: x.pos || pos, rot: [0, 0, 0], ech: x.ech || m[2] || [1, 1, 1], comps: copie(m[1]) };
    this.etat.objets.push(o); this.selection = o.id; this.change(); return o;
  }
  supprimer(id) { this.etat.objets = this.etat.objets.filter((o) => o.id !== id); this.etat.objets.forEach((o) => { if (o.parent === id) delete o.parent; }); this.selection = null; this.change(); }
  dupliquer(o, x = {}) { let n = this.etat.objets.length + 1; while (this.objet("o" + n)) n++; const d = Object.assign(copie(o), { id: "o" + n, nom: this.nomLibre(o.nom.replace(/ \(\d+\)$/, "")) }, x); delete d.fixe; this.etat.objets.push(d); this.selection = d.id; this.change(); return d; }
  composant(id, type) { // ajouter
    const o = this.objet(id); if (!o) return;
    const script = /^Script:(.+)$/.exec(type);
    if (!script && o.comps.some((c) => c.t === type)) { this.dire(`« ${o.nom} » a déjà un composant ${NOMS[type]}.`); return; }
    if (script && this.compil.erreurs.length) { this.dire("Corrige d'abord les erreurs de tes scripts (en rouge dans la Console) : le vrai éditeur refuse aussi."); return; }
    o.comps.push(script ? { t: "Script", nom: script[1], champs: {} } : type === "MeshRenderer" ? { t: type, couleur: "#e2e8f0" } : type === "SpriteRenderer" ? sp("carre") : { t: type });
    this.selection = id; this.change();
  }
  regler(id, type, cle, val) {
    const o = this.objet(id); if (!o) return;
    if (type === "objet") o[cle] = val; else { const s = /^Script:(.+)$/.exec(type), c = o.comps.find((x) => (s ? x.t === "Script" && x.nom === s[1] : x.t === type)); if (!c) return; if (s) c.champs[cle] = val; else c[cle] = val; }
    this.selection = id; this.change();
  }

  // ------------------------------------------------------------------------------------------- Hierarchy
  majHierarchie() {
    const ligne = (o, n) => {
      const icone = o.prefab ? "📦" : o.comps.some((c) => c.t === "Camera") ? "🎥" : o.comps.some((c) => c.t === "Light") ? "💡" : o.comps.some((c) => c.t === "TextMeshProUGUI") ? "🔤" : "◻️";
      return el("button", { type: "button", className: "as-objet" + (o.id === this.selection ? " choisi" : "") + (o.actif === false ? " inactif" : ""), style: `--n:${n}`, dataset: { id: o.id }, onclick: () => this.selectionner(o.id) }, icone + " " + o.nom);
    };
    const arbre = (parent, n) => n > 5 ? [] : this.etat.objets.filter((o) => !o.prefab && (o.parent && this.objet(o.parent) ? o.parent : null) === parent).flatMap((o) => [ligne(o, n), ...arbre(o.id, n + 1)]);
    const prefabs = this.etat.objets.filter((o) => o.prefab);
    this.hierarchie.replaceChildren(...arbre(null, 0), ...(prefabs.length ? [el("p", { className: "as-sous-titre" }, "Project › Prefabs"), ...prefabs.map((o) => ligne(o, 0))] : []));
    if (!this.hierarchie.children.length) this.hierarchie.append(el("p", { className: "as-vide" }, "Scène vide."));
  }

  // ------------------------------------------------------------------------------------------- Inspector
  champ(lib, genre, val, fn, choix) {
    const ro = this.bloque(); let c;
    if (genre === "case") c = el("input", { type: "checkbox", checked: !!val, disabled: ro, onchange: (e) => fn(e.target.checked) });
    else if (genre === "choix") c = el("select", { className: "as-champ", disabled: ro, onchange: (e) => fn(e.target.value) }, ...Object.entries(choix).map(([k, n]) => el("option", { value: k, selected: k === String(val == null ? "" : val) }, n)));
    else if (genre === "couleur") c = el("input", { type: "color", className: "as-couleur", value: val, disabled: ro, onchange: (e) => fn(e.target.value) });
    else c = el("input", { type: genre === "nombre" ? "number" : "text", step: "any", className: "as-champ", value: val == null ? "" : val, disabled: ro, maxLength: 200, onchange: (e) => fn(genre === "nombre" ? Number(e.target.value) || 0 : e.target.value) });
    return el("label", { className: "as-ligne as-ligne-" + genre }, el("span", {}, lib), c);
  }
  majInspecteur() {
    const o = this.objet(this.selection), h = this.inspecteur, ro = this.bloque(); h.replaceChildren();
    if (!o) { h.append(el("p", { className: "as-vide" }, "Aucun objet choisi.")); return; }
    if (this.jeu) h.append(el("p", { className: "as-vide" }, "Le jeu tourne : les réglages faits pendant Play seraient perdus. Arrête d'abord."));
    const set = (k) => (v) => { o[k] = v; this.change(); };
    h.append(this.champ("Nom", "texte", o.nom, (v) => { o.nom = v.trim() || "GameObject"; this.change(); }), this.champ("Actif", "case", o.actif !== false, set("actif")), this.champ("Tag", "choix", o.tag, set("tag"), Object.fromEntries([...new Set([...TAGS, ...(this.t.tags || []), o.tag])].map((x) => [x, x]))));
    const parents = { "": "(aucun)" }; const dedans = (x) => { for (let p = x, k = 0; p && k < 10; p = this.objet(p.parent), k++) if (p.id === o.id) return true; return false; };
    this.etat.objets.forEach((x) => { if (!x.prefab && !dedans(x)) parents[x.id] = x.nom; });
    if (!o.prefab) h.append(this.champ("Parent", "choix", o.parent || "", (v) => { if (v) o.parent = v; else delete o.parent; this.change(); }, parents));
    const tri = (nom, k, axes) => el("div", { className: "as-trio" }, el("span", {}, nom), ...axes.map((a) => el("label", {}, "XYZ"[a], el("input", { type: "number", step: k === "rot" ? 15 : 0.5, className: "as-champ", value: o[k][a], disabled: ro, "aria-label": `${nom} ${"XYZ"[a]}`, onchange: (e) => { o[k][a] = Number(e.target.value) || 0; this.change("saisie"); } }))));
    const d3 = this.vue === "3d";
    h.append(el("fieldset", { className: "as-comp" }, el("legend", {}, "Transform"), tri("Position", "pos", d3 ? [0, 1, 2] : [0, 1]), tri("Rotation", "rot", d3 ? [0, 1, 2] : [2]), tri("Scale", "ech", d3 ? [0, 1, 2] : [0, 1])));
    o.comps.forEach((c, k) => {
      const f = el("fieldset", { className: "as-comp" }, el("legend", {}, c.t === "Script" ? "📜 " + c.nom + " (Script)" : NOMS[c.t] || c.t));
      if (!ro) f.append(el("button", { type: "button", className: "as-retirer", title: "Remove Component", "aria-label": "Retirer " + (c.nom || NOMS[c.t]), onclick: () => { o.comps.splice(k, 1); this.change(); } }, "✕"));
      if (c.t === "Script") this.reglagesScript(f, c); else {
        (REGLAGES[c.t] || []).forEach(([cle, lib, genre, def, choix]) => { if (c.t === "Camera" && d3) return; f.append(this.champ(lib, genre, c[cle] === undefined ? def : c[cle], (v) => { c[cle] = v; this.change(); }, choix)); });
      }
      if (f.children.length < (ro ? 2 : 3)) f.append(el("p", { className: "as-vide" }, "Rien à régler ici."));
      h.append(f);
    });
    if (ro) return;
    h.append(el("select", { className: "as-champ as-ajout", "aria-label": "Add Component", onchange: (e) => { if (e.target.value) this.composant(o.id, e.target.value); } }, el("option", { value: "" }, "Add Component…"),
      ...Object.keys(this.etat.scripts).filter((n) => !o.comps.some((c) => c.nom === n)).map((n) => el("option", { value: "Script:" + n }, "📜 " + n)), ...AJOUTS.map((c) => el("option", { value: c }, NOMS[c]))));
    h.append(el("div", { className: "as-actions" },
      o.prefab ? el("button", { type: "button", className: "as-bouton", onclick: () => this.dupliquer(o, { prefab: false }) }, "Poser dans la scène") : el("button", { type: "button", className: "as-bouton", onclick: () => this.dupliquer(o) }, "Dupliquer"),
      o.prefab ? null : el("button", { type: "button", className: "as-bouton", onclick: () => { const d = this.dupliquer(o, { prefab: true }); d.nom = o.nom; delete d.parent; this.change(); } }, "📦 En faire un prefab"),
      o.fixe ? null : el("button", { type: "button", className: "as-bouton as-danger", onclick: () => this.supprimer(o.id) }, "🗑 Delete")));
  }
  reglagesScript(f, c) {
    const champs = this.M.champsInspector(this.compil, c.nom);
    if (!this.etat.scripts[c.nom]) { f.append(el("p", { className: "as-vide" }, "Missing Script : ce script n'existe plus.")); return; }
    const refs = (t) => { const r = { "": "None (" + t + ")" }; this.etat.objets.forEach((o) => { if (t === "GameObject" || t === "Transform" || o.comps.some((x) => this.M.herite(this.compil, x.t === "Script" ? x.nom : x.t, t))) r["@" + o.id] = (o.prefab ? "📦 " : "") + o.nom; }); return r; };
    champs.forEach((ch) => {
      const v = c.champs[ch.nom] === undefined ? ch.def : c.champs[ch.nom], lib = ch.nom.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (x) => x.toUpperCase());
      const set = (x) => { if (x === "") delete c.champs[ch.nom]; else c.champs[ch.nom] = x; this.change(); };
      const simple = { int: "nombre", float: "nombre", double: "nombre", bool: "case", string: "texte" }[ch.t], elt = this.M.element(ch.t);
      if (simple) f.append(this.champ(lib, simple, v, (x) => { c.champs[ch.nom] = x; this.change(); }));
      else if (elt) f.append(this.champ(lib + " (séparés par ;)", "texte", (v || []).map((x) => (String(x)[0] === "@" ? (this.objet(x.slice(1)) || {}).nom : x)).join(" ; "), (x) => { const l = x.split(";").map((y) => y.trim()).filter(Boolean); c.champs[ch.nom] = l.map((y) => { if (elt === "string") return y; if (elt === "int" || elt === "float") return Number(y.replace(",", ".")) || 0; const o = this.etat.objets.find((z) => z.nom === y); return o ? "@" + o.id : ""; }); this.change(); }));
      else if (["AudioClip", "Sprite", "Material"].includes(ch.t)) f.append(this.champ(lib, "texte", v || "", set));
      else if (/^(Vector|Color|Quaternion)/.test(ch.t)) f.append(el("p", { className: "as-vide" }, `${lib} (${ch.t}) : valeur du code.`));
      else f.append(this.champ(lib, "choix", v || "", set, refs(ch.t)));
    });
  }
  majScenes() {
    if (!this.listeScenes) return;
    this.listeScenes.replaceChildren(...this.t.scenesProjet.map((s) => el("label", { className: "as-scene" }, el("input", { type: "checkbox", checked: this.etat.scenes.includes(s), disabled: this.bloque(), onchange: (e) => { this.etat.scenes = this.t.scenesProjet.filter((x) => (x === s ? e.target.checked : this.etat.scenes.includes(x))); this.change(); } }), " " + s)));
  }

  // ------------------------------------------------------------------------------------------- scripts
  majScripts() {
    this.scripts.replaceChildren(...Object.keys(this.etat.scripts).map((n) => el("button", { type: "button", className: "as-bouton as-onglet" + (n === this.script ? " actif" : "") + (this.compil.erreurs.some((e) => e.script === n) ? " ko" : ""), onclick: () => this.ouvrirScript(n) }, n + ".cs")));
    if (!this.lecture) this.scripts.append(el("input", { className: "as-champ as-nouveau", placeholder: "NouveauScript", maxLength: 30, "aria-label": "Nom du nouveau script", disabled: this.bloque(), onkeydown: (e) => { if (e.key === "Enter") { e.preventDefault(); this.nouveauScript(e.target.value); } } }), el("button", { type: "button", className: "as-bouton", disabled: this.bloque(), onclick: (e) => this.nouveauScript(e.target.previousSibling.value) }, "+ Script"));
    this.zoneCode.classList.toggle("as-code-vide", !this.script);
  }
  nouveauScript(nom) {
    nom = String(nom || "").trim(); if (!nom) { this.dire("Écris d'abord le nom du script, par exemple Joueur."); return; }
    if (!/^[A-Z][A-Za-z0-9_]*$/.test(nom)) { this.dire("Le nom d'un script commence par une majuscule, sans espace ni accent : GardienPorte."); return; }
    if (this.etat.scripts[nom] !== undefined) { this.dire("Ce script existe déjà."); return; }
    this.ecrire(nom, `using UnityEngine;\n\npublic class ${nom} : MonoBehaviour\n{\n    void Start()\n    {\n        \n    }\n\n    void Update()\n    {\n        \n    }\n}\n`);
    this.dire(`Script ${nom}.cs créé. Pose-le sur un objet avec Add Component.`);
  }
  ecrire(nom, code) { this.etat.scripts[nom] = code; this.script = nom; this.recompiler(); this.montrerCode(); this.change(); }
  ouvrirScript(n) { this.script = n; this.montrerCode(); this.majScripts(); }
  montrerCode() {
    const code = this.script ? this.etat.scripts[this.script] : "// Aucun script. Crée-en un avec « + Script ».";
    if (!this.ed) { this.zoneCode.textContent = code; return; }
    if (this.ed.state.doc.toString() !== code) { this.silence = true; this.ed.dispatch({ changes: { from: 0, to: this.ed.state.doc.length, insert: code } }); this.silence = false; }
    this.soulignages(); this.majLecture();
  }
  recompiler() { this.compil = this.M.compiler(this.etat.scripts); this.soulignages(); this.montrerErreurs(); }
  soulignages() {
    if (!this.ed) return; const doc = this.ed.state.doc;
    const l = [...this.compil.erreurs.map((e) => ["error", e]), ...this.compil.avertissements.map((e) => ["warning", e])].filter(([, e]) => e.script === this.script && e.ligne && e.ligne <= doc.lines).map(([severity, e]) => { const x = doc.line(e.ligne); return { from: x.from, to: x.to, severity, message: (e.code ? e.code + " : " : "") + e.message }; });
    this.ed.dispatch(this.CM.setDiagnostics(this.ed.state, l));
  }
  montrerErreurs() { if (this.jeu) return; this.sortie.replaceChildren(); this.nbLignes = 0; this.compil.erreurs.forEach((e) => this.ligne({ genre: "erreur", texte: e.texte() })); this.compil.avertissements.forEach((e) => this.ligne({ genre: "alerte", texte: e.texte() })); if (!this.sortie.children.length) this.sortie.append(el("p", { className: "as-vide" }, "Console vide : aucune erreur.")); }
  ligne(l) {
    const v = this.sortie.querySelector(".as-vide"); if (v) v.remove();
    const d = this.sortie.lastElementChild; if (d && d.dataset.texte === l.texte) { const n = (Number(d.dataset.n) || 1) + 1; d.dataset.n = n; d.querySelector("b").textContent = " ×" + n; return; }
    this.sortie.append(el("p", { className: "as-l as-" + l.genre, dataset: { texte: l.texte } }, { erreur: "⛔ ", alerte: "⚠️ ", log: "💬 ", son: "", scene: "🎬 " }[l.genre] || "", l.texte, el("b", {}, ""))); if (this.sortie.children.length > 120) this.sortie.firstChild.remove();
    this.sortie.scrollTop = this.sortie.scrollHeight;
  }
  async monterCode() {
    const CM = await chargerCodeMirror(); this.CM = CM;
    const { EditorView, EditorState, keymap, lineNumbers, highlightActiveLine, drawSelection, history, historyKeymap, defaultKeymap, indentWithTab, indentOnInput, bracketMatching, closeBrackets, closeBracketsKeymap, autocompletion, completionKeymap, syntaxHighlighting, HighlightStyle, tags, indentUnit, lintGutter, Compartment } = CM;
    const couleurs = HighlightStyle.define([{ tag: [tags.keyword, tags.typeName], color: "#569cd6" }, { tag: tags.string, color: "#ce9178" }, { tag: tags.comment, color: "#6a9955", fontStyle: "italic" }, { tag: tags.number, color: "#b5cea8" }, { tag: [tags.bool, tags.null, tags.atom], color: "#569cd6" }, { tag: tags.variableName, color: "#9cdcfe" }, { tag: tags.definition(tags.variableName), color: "#dcdcaa" }, { tag: tags.operator, color: "#d4d4d4" }, { tag: tags.meta, color: "#c586c0" }]);
    const completer = (ctx) => { const m = ctx.matchBefore(/[\w.<[]+/); if (!m || (m.from === m.to && !ctx.explicit)) return null; const fin = m.text.split(".").pop().toLowerCase(); if (fin.length < 2 && !ctx.explicit) return null; return { from: m.from, options: MOTS_CS.filter((w) => w.toLowerCase().startsWith(m.text.toLowerCase()) || w.toLowerCase().split(".").pop().startsWith(fin) && !m.text.includes(".")).map((w) => ({ label: w, type: /\(/.test(w) ? "function" : "keyword" })) }; };
    this.zoneCode.textContent = ""; this.compLecture = new Compartment();
    this.ed = new EditorView({ parent: this.zoneCode, state: EditorState.create({ doc: this.script ? this.etat.scripts[this.script] : "", extensions: [lineNumbers(), highlightActiveLine(), drawSelection(), history(), indentOnInput(), bracketMatching(), closeBrackets(), indentUnit.of("    "), EditorState.tabSize.of(4), ...(typeof CM.csharp === "function" ? [CM.csharp()] : CM.csharp ? [CM.csharp] : []), syntaxHighlighting(couleurs), autocompletion({ override: [completer] }), lintGutter(), keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...completionKeymap, indentWithTab]), this.compLecture.of(EditorState.readOnly.of(false)),
      EditorView.updateListener.of((u) => { if (!u.docChanged || this.silence || !this.script) return; this.etat.scripts[this.script] = u.state.doc.toString(); clearTimeout(this.minuteur); this.minuteur = setTimeout(() => { this.recompiler(); this.change(); }, 350); }),
      EditorView.theme({ "&": { height: "100%", backgroundColor: "#0b1020", color: "#d4d4d4" }, ".cm-gutters": { backgroundColor: "#0e1628", color: "#64748b", border: "none" }, ".cm-activeLine": { backgroundColor: "#ffffff0d" }, ".cm-activeLineGutter": { backgroundColor: "#ffffff12" }, "&.cm-focused .cm-cursor": { borderLeftColor: "#7dd3fc" }, ".cm-scroller": { fontFamily: "var(--police-code, monospace)", fontSize: "14px" }, ".cm-tooltip": { backgroundColor: "#13223e", color: "#e2e8f0" } }, { dark: true })] }) });
    this.montrerCode();
  }
  majLecture() { if (this.ed) this.ed.dispatch({ effects: this.compLecture.reconfigure(this.CM.EditorState.readOnly.of(this.bloque() || !this.script)) }); }

  // ------------------------------------------------------------------------------------------- jeu
  jouer() {
    this.arreter(); clearTimeout(this.minuteur); this.recompiler();
    if (this.compil.erreurs.length) { this.dire("⛔ Impossible de jouer : corrige d'abord les erreurs rouges de la Console."); return false; }
    this.sortie.replaceChildren(); this.jeu = new this.M.Machine(this.etat, { vue: this.vue, graine: Date.now() % 100000 }); this.lu = 0; this.pause = false; this.touches = {};
    this.bPlay.textContent = "■ Stop"; this.bPlay.classList.add("actif"); this.bPause.disabled = false; this.noeud.classList.add("en-jeu"); this.manette.hidden = this.lecture; this.creation.disabled = this.bDepart.disabled = true;
    this.montrer("jeu"); this.majInspecteur(); this.majScripts(); this.majScenes(); this.majLecture(); if (!this.lecture) this.canvas.focus({ preventScroll: true });
    this.dire(this.lecture ? "" : "Le jeu tourne : flèches ou ZQSD, Espace, E. Clique dans la vue Game si le clavier ne répond pas.");
    let avant = performance.now();
    const tour = (t) => {
      if (!this.jeu) return; const dt = Math.min(0.05, Math.max(0.001, (t - avant) / 1000)); avant = t;
      if (!this.pause && this.canvas.isConnected) { this.jeu.touches = { ...this.touches }; if (this.vue === "3d") { this.jeu.regard = this.regard || [0, 0]; this.regard = [0, 0]; } this.jeu.avancer(dt); this.lireConsole(); this.peindre();
        if (this.jeu.sceneChargee && !this.fini) { this.fini = true; this.dire(`🎬 Scène « ${this.jeu.sceneChargee} » chargée : dans le vrai jeu, elle s'afficherait maintenant.`); this.rendu.message(this.canvas.getContext("2d"), `Scène « ${this.jeu.sceneChargee} »`); }
        if (this.jeu.erreurFatale || this.jeu.sceneChargee) { this.boucle = null; return; } }
      this.boucle = requestAnimationFrame(tour);
    };
    this.fini = false; this.boucle = requestAnimationFrame(tour); return true;
  }
  lireConsole() { const c = this.jeu.console; for (let n = 0; this.lu < c.length && n < 30; n++) this.ligne(c[this.lu++]); }
  arreter() {
    if (!this.jeu) return; if (this.boucle) cancelAnimationFrame(this.boucle); this.jeu = null; this.boucle = null;
    this.bPlay.textContent = "▶ Play"; this.bPlay.classList.remove("actif"); this.bPause.disabled = true; this.bPause.classList.remove("actif"); this.noeud.classList.remove("en-jeu"); this.manette.hidden = true; this.creation.disabled = this.bDepart.disabled = this.verrou;
    this.montrer("scene"); this.rafraichir(); this.majLecture(); this.dire("Jeu arrêté : la scène est revenue comme avant Play.");
  }
  clavier() {
    this.canvas.addEventListener("keydown", (e) => { if (!this.jeu || !CLAVIER[e.code]) return; e.preventDefault(); this.touches[CLAVIER[e.code]] = true; });
    this.canvas.addEventListener("keyup", (e) => { if (CLAVIER[e.code]) this.touches[CLAVIER[e.code]] = false; }); this.canvas.addEventListener("blur", () => { this.touches = {}; });
  }
  souris() {
    const c = this.canvas; let d = null; const p = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    c.addEventListener("pointerdown", (e) => {
      const [x, y] = p(e); c.focus({ preventScroll: true });
      if (this.jeu) { if (this.vue === "3d") { d = { regard: true, x, y }; c.setPointerCapture(e.pointerId); } return; }
      if (this.mode !== "scene") return;
      const id = this.rendu.objetSous(this.apercu(), x, y), o = id && this.objet(id);
      if (!this.lecture && id !== this.selection) this.selectionner(id);
      d = { x, y, o: this.vue !== "3d" && o && !this.bloque() && !o.parent ? o : null, x0: x, y0: y, pos: o ? o.pos.slice() : null }; c.setPointerCapture(e.pointerId);
    });
    c.addEventListener("pointermove", (e) => {
      if (!d) return; const [x, y] = p(e);
      if (d.regard) { const r = this.regard || [0, 0]; this.regard = [r[0] + (x - d.x), r[1] - (y - d.y)]; }
      else if (this.vue === "3d") { this.rendu.orbite.lacet += (x - d.x) * 0.4; this.rendu.orbite.tangage = Math.max(5, Math.min(85, this.rendu.orbite.tangage + (y - d.y) * 0.3)); this.peindre(); }
      else if (d.o) { const g = 0.25, u = this.rendu.cam.u, nx = Math.round((d.pos[0] + (x - d.x0) / u) / g) * g, ny = Math.round((d.pos[1] - (y - d.y0) / u) / g) * g; if (Math.abs(x - d.x0) + Math.abs(y - d.y0) > 5) { d.o.pos[0] = nx; d.o.pos[1] = ny; d.bouge = true; this.peindre(); } }
      else { this.rendu.cam.x -= (x - d.x) / this.rendu.cam.u; this.rendu.cam.y += (y - d.y) / this.rendu.cam.u; this.peindre(); }
      d.x = x; d.y = y;
    });
    ["pointerup", "pointercancel"].forEach((n) => c.addEventListener(n, () => { if (d && d.bouge) this.change(); d = null; }));
  }

  // ------------------------------------------------------------------------------------------- activité
  valeur() { return this.M.propre(this.etat); }
  restaurer(v) {
    if (!v || !Array.isArray(v.objets)) return; this.arreter();
    const fixes = new Set(((this.t.depart || {}).objets || []).filter((o) => o.fixe).map((o) => o.id));
    this.etat = this.M.propre(v); this.etat.objets.forEach((o) => { if (fixes.has(o.id)) o.fixe = true; });
    if (this.etat.scripts[this.script] === undefined) this.script = Object.keys(this.etat.scripts)[0] || null;
    this.selection = null; this.recompiler(); this.montrerCode(); this.rafraichir(); if (this.canvas.clientWidth) { this.rendu.cadrer(this.apercu()); this.peindre(); }
  }
  reprendreDepart() { this.restaurer(copie(this.t.depart || { objets: [], scripts: {}, scenes: [] })); this.onChange(); this.dire("La scène est revenue comme au départ."); }
  verrouiller(oui) { this.arreter(); this.verrou = !!oui; this.creation.disabled = this.bDepart.disabled = this.verrou; this.rafraichir(); this.majLecture(); }
  detruire() { clearTimeout(this.minuteur); if (this.boucle) cancelAnimationFrame(this.boucle); this.jeu = null; this.observateur.disconnect(); if (this.ed) this.ed.destroy(); this.ed = null; }
}

/** Activité « scene » (entraînements de la planète Unity). */
export function activiteScene(t, opts) {
  chargerCss("modules/unity/css/astrostudio.css");
  let a = null, detruit = false, enAttente = null, verrou = null;
  const hote = el("div", { className: "activite-scene-hote" });
  const pret = chargerMoteurJeu().then(async () => { if (detruit) return null; a = new AstroStudio(t, { onChange: opts.onChange }); hote.append(a.noeud); await a.monter(); if (enAttente) a.restaurer(enAttente); if (verrou !== null) a.verrouiller(verrou); return a; });
  return {
    noeud: hote,
    valeur: () => (a ? a.valeur() : enAttente || t.depart || null),
    restaurer: (v) => { if (a) a.restaurer(v); else enAttente = v; },
    verrouiller: (oui) => { if (a) a.verrouiller(oui); else verrou = oui; },
    monter: () => pret,
    detruire: () => { detruit = true; if (a) a.detruire(); },
    get atelier() { return a; },
  };
}
