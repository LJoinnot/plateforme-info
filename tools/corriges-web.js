/*
 * corriges-web.js — Formatifs du module HTML et CSS à partir de leur source PRIVÉE (jamais dans le dépôt).
 *   node tools/corriges-web.js <web-formatifs.json> [autre-web-formatifs.json …]
 * Écrit :
 *   - modules/html-css/contenu/<id>.json : énoncé public (titre, énoncé, projet de départ, consignes), SANS critères de correction ;
 *     (exercices « moteur: "theorie" » : activités sans leurs solutions, comme tools/corriges-theorie.js) ;
 *   - apps-script/html-css/WebExercices.gs : corrigés pour les tests et la démo locale (ignoré par Git) ;
 *   - un fichier privé d'import pour Apps Script par source, à côté d'elle (web-formatifs.json → Import-corriges-web.gs,
 *     fonction importerMesCorrigesWeb) : à coller dans Apps Script, exécuter la fonction, puis supprimer.
 * La source privée contient aussi une solution de référence par formatif (« solution »), utilisée par les tests seulement.
 */
const fs = require("fs");
const path = require("path");
const TheorieEngine = require("../modules/theorie/js/moteur/theorie-engine.js");
const sources = process.argv.slice(2).filter((x) => x.endsWith(".json"));
if (!sources.length) { console.error("Usage : node tools/corriges-web.js <web-formatifs.json> [autre-web-formatifs.json …]"); process.exit(1); }
const racine = path.join(__dirname, "..");
const prives = {}, sommatifs = {}, imports = [];
for (const src of sources) {
  const f1 = {}, s1 = {};
  for (const [id, ex] of Object.entries(JSON.parse(fs.readFileSync(src, "utf8")))) {
    const { solution, type, ...serveur } = ex;
    // Sommatif : rien de public (l'énoncé n'est envoyé qu'à l'ouverture de l'épreuve)
    if (type === "sommatif") { if (!/^web-[a-z0-9]+-s\d+$/.test(id)) throw new Error("Identifiant de sommatif inattendu : " + id); sommatifs[id] = s1[id] = serveur; continue; }
    if (!/^web-\d\d-f\d+$/.test(id)) throw new Error("Identifiant de formatif inattendu : " + id);
    prives[id] = f1[id] = serveur;
    if (ex.moteur === "theorie") {
      const enonce = { titre: ex.titre, enonce: ex.enonce, type: "formatif", moteur: "theorie", taches: ex.taches.map(TheorieEngine.publique) };
      const texte = JSON.stringify(enonce);
      for (const champ of TheorieEngine.champsSolution()) if (texte.includes(`"${champ}":`)) throw new Error(id + " : le champ " + champ + " fuiterait dans l'énoncé public.");
      fs.writeFileSync(path.join(racine, "modules", "html-css", "contenu", id + ".json"), JSON.stringify(enonce, null, 1) + "\n");
      continue;
    }
    const publique = {
      titre: ex.titre, enonce: ex.enonce, type: "formatif",
      ...(ex.arborescence ? { arborescence: true } : {}), ...(ex.medias ? { medias: ex.medias } : {}),
      projet: ex.projet,
      taches: ex.taches.map((t) => ({ id: t.id, consigne: t.consigne, points: t.points || 1 })),
    };
    fs.writeFileSync(path.join(racine, "modules", "html-css", "contenu", id + ".json"), JSON.stringify(publique, null, 1) + "\n");
  }
  const nom = path.basename(src).replace(/-formatifs\.json$/, "").replace(/\.json$/, "");
  const fonction = "importerMesCorriges" + nom.split("-").map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join("");
  const cible = path.join(path.dirname(src), "Import-corriges-" + nom + ".gs");
  fs.writeFileSync(cible,
    `// ${path.basename(cible)} — PRIVÉ. À coller dans Apps Script (nouveau fichier), exécuter ${fonction}, puis SUPPRIMER ce fichier.\n` +
    "// Écrit les formatifs HTML/CSS et leurs critères de correction dans l'onglet caché « Web - Corrigés ».\n" +
    `function ${fonction}() {\n  var n = importerCorrigesWeb(` + JSON.stringify(f1) + ", " + JSON.stringify(s1) + ");\n" +
    "  Logger.log(n + \" exercice(s) HTML/CSS écrits dans l'onglet Web - Corrigés.\");\n}\n");
  imports.push(path.basename(cible));
}
fs.writeFileSync(path.join(racine, "apps-script", "html-css", "WebExercices.gs"),
  "// WebExercices.gs — CORRIGÉS PRIVÉS (tests et démo locale). Généré par tools/corriges-web.js. NE JAMAIS VERSIONNER.\n" +
  "var WEB_FORMATIFS_PRIVES = " + JSON.stringify(prives) + ";\nvar WEB_SOMMATIFS_PRIVES = " + JSON.stringify(sommatifs) + ";\n");
console.log(Object.keys(prives).length + " formatif(s) et " + Object.keys(sommatifs).length + " sommatif(s) HTML/CSS : énoncés publics, WebExercices.gs et " + imports.join(", ") + " écrits.");
