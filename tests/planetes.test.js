// Planètes mises à disposition par le professeur : réglage PlanetesOuvertes (Code.gs), parchemin, registre modules.json.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const H = require("../tools/gas-harness.js");
let n = 0; function t(name, fn) { try { fn(); n++; } catch (e) { console.error("ÉCHEC:", name, "\n ", e.stack); process.exitCode = 1; } }
const J = (x) => JSON.parse(JSON.stringify(x));

const gas = H();
gas.run("initialiserClasseur");
const C = gas.context;
const cfg = () => Object.fromEntries(gas.rows("Configuration").map((r) => [r[0], r[1]]));
const prof = cfg().CodeProfesseur;
const cam = gas.post({ action: "admin.eleves.importer", code: prof, liste: "Dupont;Camille;3TID" }).messages[0].code;
const ouvrir = (l, code = prof) => gas.post({ action: "admin.config", code, changements: { PlanetesOuvertes: l } });
const vues = () => gas.post({ action: "session", code: cam }).planetes;
const albums = () => J(C.albumsParchemin(C.trouverUtilisateur(cam).code)).map((a) => a.id);

t("sans choix : null (le site applique modules.json), à la connexion comme à la vérification", () => {
  assert.strictEqual(gas.post({ action: "connexion", code: cam }).planetes, null);
  assert.strictEqual(vues(), null);
  assert.strictEqual(gas.post({ action: "admin.etat", code: prof }).config.PlanetesOuvertes, null);
});
t("le professeur coche : enregistré dans le classeur, reçu par l'élève", () => {
  const r = ouvrir(["clavier", "tableur", "tableur", "<b>x</b>"]);
  assert.ok(r.ok, JSON.stringify(r));
  assert.deepStrictEqual(r.config.PlanetesOuvertes, ["clavier", "tableur"]);
  assert.strictEqual(cfg().PlanetesOuvertes, "clavier, tableur");
  assert.deepStrictEqual(vues(), ["clavier", "tableur"]);
});
t("le parchemin n'exige que les albums des planètes ouvertes", () => {
  assert.deepStrictEqual(albums().filter((a) => ["cla", "calc", "mat", "web", "cmd"].includes(a)).sort(), ["calc", "cla"]);
});
t("tout décocher : liste vide, et non le réglage du site ; le parchemin reste scellé", () => {
  assert.deepStrictEqual(ouvrir([]).config.PlanetesOuvertes, []);
  assert.deepStrictEqual(vues(), []);
  assert.strictEqual(C.verifierParchemin(C.trouverUtilisateur(cam)), false);
});
t("un élève ne peut pas changer le réglage ; une valeur illisible est refusée", () => {
  assert.strictEqual(ouvrir(["poo"], cam).ok, false);
  assert.strictEqual(ouvrir("poo").ok, false);
  assert.deepStrictEqual(vues(), []);
});
t("chaque planète construite du registre a son album dans ALBUM_PLANETE", () => {
  const reg = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "modules", "modules.json"), "utf8")).modules;
  assert.deepStrictEqual(reg.filter((m) => m.entree).map((m) => m.id).sort(), Object.keys(C.ALBUM_PLANETE).sort());
});
console.log(n + " tests planètes réussis");
