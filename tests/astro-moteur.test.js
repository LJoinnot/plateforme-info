// astro-moteur.test.js — Moteur de jeu simulé de la planète Unity (modules/unity/js/moteur/astro-moteur.js) :
// compilateur C#, physique 2D et 3D, entrées, déclencheurs, scènes, et kit de survie (mêmes scripts que ceux donnés aux élèves).
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const A = require("../modules/unity/js/moteur/astro-moteur.js");
let n = 0; function t(name, fn) { try { fn(); n++; } catch (e) { console.error("ÉCHEC:", name, "\n ", e.stack); process.exitCode = 1; } }
const O = (id, nom, pos, comps, x = {}) => ({ id, nom, pos, comps, ...x });
const S = (nom, champs = {}) => ({ t: "Script", nom, champs });
const jouer = (p, sc, vue = "2d") => { const m = new A.Machine(p, { vue }); if (!m.erreurFatale) m.scenario(sc); return m; };
const classe = (corps) => "using UnityEngine;\nusing UnityEngine.InputSystem;\npublic class T : MonoBehaviour\n{\n" + corps + "\n}\n";
const essai = (corps, sc = { duree: 0.1 }) => jouer({ scripts: { T: classe(corps) }, objets: [O("a", "A", [0, 0, 0], [S("T")])] }, sc);
const codes = (corps) => A.compiler({ T: classe(corps) }).erreurs.map((e) => e.texte()).join(" | ");
const lignes = (m) => m.console.map((l) => l.texte);

t("cycle de vie : Awake, Start, puis Update à chaque image", () => {
  const m = essai('void Start() { Debug.Log("start"); } void Awake() { Debug.Log("awake"); } int k = 0; void Update() { k++; if (k == 1) Debug.Log("update"); }');
  assert.deepStrictEqual(lignes(m), ["awake", "start", "update"]);
});
t("C# : division entière, texte interpolé, tableau, foreach, fonction", () => {
  const m = essai('string Nom(int a) { return $"n{a}"; } void Start() { Debug.Log(5 / 2); Debug.Log($"{1.5f:F2}"); foreach (var x in new int[] { 1, 2 }) Debug.Log(Nom(x)); }');
  assert.strictEqual(lignes(m).join(" "), "2 1.50 n1 n2".replace("1.50", lignes(m)[1]));
  assert.ok(/^1[.,]50$/.test(lignes(m)[1]));
});
t("erreurs de compilation : les vrais codes", () => {
  assert.match(codes("float v = 2.5;"), /CS0664/);
  assert.match(codes("void Start() { transform.position.x = 3; }"), /CS1612/);
  assert.match(codes("void Start() { int a = 5 }"), /CS1002/);
  assert.match(codes("void Start() { Debug.log(3); }"), /CS0117/);
  assert.match(codes("void Update() { vitese = 2; }"), /CS0103/);
  assert.match(codes('void Start() { Debug.Log("a");'), /CS1513/);
  assert.strictEqual(codes("void Update() { transform.Translate(Vector3.right * Time.deltaTime); }"), "");
});
t("erreurs pendant le jeu : case vide, boucle sans fin, ancien système de touches", () => {
  assert.ok(essai("public GameObject g; void Start() { g.SetActive(false); }").nbErreurs > 0);
  assert.ok(essai("void Start() { while (true) { } }").nbErreurs > 0, "une boucle infinie ne bloque pas le navigateur");
  const vieux = 'void Update() { float x = Input.GetAxis("Horizontal"); }';
  assert.ok(codes(vieux) || essai(vieux).nbErreurs > 0);
});
t("noms piégés (constructor, __proto__) : pas de plantage", () => {
  for (const nom of ["constructor", "__proto__", "toString", "hasOwnProperty"]) assert.doesNotThrow(() => essai(`int ${nom} = 1; void Start() { Debug.Log(${nom}); }`));
  assert.doesNotThrow(() => A.verifier({ verifs: [], vue: "2d" }, { objets: [{ id: "__proto__", nom: "x", comps: [null, 3, { t: "constructor" }] }], scripts: { "../x": "a" } }));
  for (const p of [null, undefined, 3, "x", [], { objets: 3, scripts: 4 }]) assert.doesNotThrow(() => A.verifier({ verifs: [], vue: "2d" }, p));
});
const kit = (nom) => fs.readFileSync(path.join(__dirname, "..", "modules/unity/contenu/kit", nom + ".cs"), "utf8");
t("2D : le joueur vu de dessus avance, le mur l'arrête", () => {
  const p = { scripts: { JoueurVueDessus: kit("JoueurVueDessus") }, objets: [O("j", "Joueur", [0, 0, 0], [{ t: "SpriteRenderer" }, { t: "BoxCollider2D" }, { t: "Rigidbody2D", gravite: 0 }, S("JoueurVueDessus")]), O("m", "Mur", [5, 0, 0], [{ t: "BoxCollider2D" }], { ech: [1, 6, 1] })] };
  const m = jouer(p, { duree: 4, touches: [{ t: "droite", de: 0, a: 4 }] });
  assert.ok(!m.nbErreurs, lignes(m)[0]);
  assert.ok(m.trouver("Joueur").pos.x > 3.5 && m.trouver("Joueur").pos.x <= 4.05, m.trouver("Joueur").pos.x);
  assert.ok(Math.abs(m.trouver("Joueur").pos.y) < 0.01);
});
t("3D : première personne, le joueur se pose au sol et avance devant lui", () => {
  const p = { scripts: { JoueurPremierePersonne: kit("JoueurPremierePersonne") }, objets: [O("j", "Joueur", [0, 2, 0], [{ t: "CharacterController" }, S("JoueurPremierePersonne", { yeux: "@c" })], { rot: [0, 90, 0] }), O("c", "Camera", [0, 0.6, 0], [{ t: "Camera" }], { parent: "j" }), O("s", "Sol", [0, -0.5, 0], [{ t: "BoxCollider" }], { ech: [40, 1, 40] })] };
  const m = jouer(p, { duree: 2, touches: [{ t: "haut", de: 1, a: 2 }] }, "3d"), j = m.trouver("Joueur");
  assert.ok(!m.nbErreurs, lignes(m)[0]);
  assert.ok(Math.abs(j.pos.y - 1) < 0.1 && j.pos.x > 1 && Math.abs(j.pos.z) < 0.1, JSON.stringify(j.pos));
});
t("kit : ramasser trois objets affiche la victoire et met en pause", () => {
  const livre = (k) => O("l" + k, "Livre " + k, [k, 0, 0], [{ t: "BoxCollider2D", declencheur: true }, S("Ramassable2D")]);
  const p = { scripts: { J: kit("JoueurVueDessus"), Ramassable2D: kit("Ramassable2D"), GameManager: kit("GameManager") }, objets: [O("j", "Joueur", [-1, 0, 0], [{ t: "SpriteRenderer" }, { t: "BoxCollider2D" }, { t: "Rigidbody2D", gravite: 0 }, S("JoueurVueDessus")], { tag: "Player" }), livre(1), livre(2), livre(3),
    O("t", "Score", [0, 3, 0], [{ t: "TextMeshProUGUI", texte: "" }]), O("v", "Victoire", [0, 0, 0], [{ t: "TextMeshProUGUI", texte: "Bravo" }]), O("g", "GameManager", [0, 0, 0], [S("GameManager", { texteScore: "@t", panneauVictoire: "@v" })])] };
  p.scripts = { JoueurVueDessus: p.scripts.J, Ramassable2D: p.scripts.Ramassable2D, GameManager: p.scripts.GameManager };
  const m = jouer(p, { duree: 3, touches: [{ t: "droite", de: 0, a: 3 }] });
  assert.ok(!m.nbErreurs, lignes(m)[0]);
  assert.strictEqual(m.trouver("Victoire").actif, true);
  assert.ok(!m.trouver("Livre 3").vivant);
});
t("même résultat sur un PC lent ou rapide avec deltaTime", () => {
  const p = { scripts: { T: classe("void Update() { transform.Translate(Vector3.right * 2f * Time.deltaTime); }") }, objets: [O("a", "A", [0, 0, 0], [S("T")])] };
  const x = (fps) => jouer(p, { duree: 1, fps }).trouver("A").pos.x;
  assert.ok(Math.abs(x(25) - x(100)) < 0.1 && Math.abs(x(50) - 2) < 0.1);
});
console.log(n + " tests moteur AstroMoteur réussis");
