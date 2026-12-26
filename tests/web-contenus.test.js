// Tests des contenus du module HTML et CSS : chaque entraînement échoue au départ, et une solution de référence
// (écrite ici, comme le ferait un élève) obtient tous les points. Chaque leçon a une démonstration valide.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const W = require("../modules/html-css/js/moteur/web-engine.js");
let n = 0; function t(name, fn) { try { fn(); n++; } catch (e) { console.error("ÉCHEC:", name, "\n ", e.message); process.exitCode = 1; } }
const dir = path.join(__dirname, "..", "modules", "html-css", "contenu");
const T = require("../modules/theorie/js/moteur/theorie-engine.js");
const { reponsesParfaites } = require("./aide-theorie.js");
const lire = (id) => JSON.parse(fs.readFileSync(path.join(dir, id + ".json"), "utf8"));
const cat = JSON.parse(fs.readFileSync(path.join(dir, "catalogue.json"), "utf8"));
const etapes = cat.modules.flatMap((m) => m.etapes);

const PAGE = (titre, corps, css = "style.css") => `<!DOCTYPE html>\n<html lang="fr">\n<head>\n  <meta charset="UTF-8">\n  <title>${titre}</title>\n${css ? `  <link rel="stylesheet" href="${css}">\n` : ""}</head>\n<body>\n${corps}\n</body>\n</html>\n`;
// « web-10-e2 » : la solution se déduit du charabia (UTF-8 lu comme de l'ISO 8859-1)
const reparerAccents = (s) => s.replace(/[\u00c2-\u00c3][\u0080-\u00bf]/g, (x) => Buffer.from(x, "latin1").toString("utf8")).replace(/\u00c3 /g, "à ");
const CLUB = (ex) => ex.projet["index.html"];
// Solutions : fonction (projet de départ) → projet complet
const SOLUTIONS = {
  "web-01-e1": (p) => ({ ...p, "css/style.css": "", "pages/agenda.html": "", "pages/membres.html": "" }),
  "web-01-e2": (p) => ({ ...p,
    "index.html": p["index.html"].replace('src="Images/', 'src="images/').replace('href="agenda.html"', 'href="pages/agenda.html"').replace('href="style.css"', 'href="css/style.css"'),
    "pages/agenda.html": p["pages/agenda.html"].replace('href="css/style.css"', 'href="../css/style.css"').replace('src="images/', 'src="../images/').replace('href="index.html"', 'href="../index.html"') }),
  "web-02-e1": () => ({ "index.html": PAGE("Club de lecture", "  <h1>Bienvenue au club de lecture</h1>\n  <p>On lit <strong>chaque mardi</strong>.</p>\n  <p>Viens nous rejoindre.</p>", null) }),
  "web-02-e2": () => ({ "index.html": PAGE("Recette des crêpes", "  <h1>Recette des crêpes</h1>\n  <p>Pour <strong>4 personnes</strong></p>\n  <h2>Ingrédients</h2>\n  <p>250 g de farine, 4 œufs, un demi-litre de lait.</p>\n  <p>Bon <em>appétit</em> !</p>", null) }),
  "web-03-e1": (p) => ({ ...p, "index.html": p["index.html"].replace("</h1>\n", '</h1>\n  <ul>\n    <li><a href="index.html">Accueil</a></li>\n    <li><a href="pages/agenda.html">Agenda</a></li>\n    <li><a href="pages/membres.html">Membres</a></li>\n  </ul>\n') }),
  "web-03-e2": (p) => ({ ...p, "index.html": p["index.html"].replace("</h1>\n", '</h1>\n  <img src="images/chat.svg" alt="Un chat roux" width="200">\n  <ol>\n    <li>Curieux</li>\n    <li>Calme</li>\n    <li>Gourmand</li>\n  </ol>\n  <p><a href="https://www.exemple.org">En savoir plus</a></p>\n') }),
  "web-04-e1": (p) => ({ ...p, "index.html": p["index.html"].replace("</h1>\n", "</h1>\n  <table>\n    <caption>Palmarès 2026</caption>\n    <tr><th>Place</th><th>Élève</th><th>Livres lus</th></tr>\n    <tr><td>1</td><td>Alex</td><td>12</td></tr>\n    <tr><td>2</td><td>Sam</td><td>10</td></tr>\n    <tr><td>3</td><td>Noa</td><td>9</td></tr>\n  </table>\n") }),
  "web-05-e1": (p) => ({ ...p, "index.html": PAGE("Club de lecture", '  <header>\n    <h1>Club de lecture</h1>\n  </header>\n  <main>\n    <div class="carte">\n      <h2>Le livre du mois</h2>\n      <p>Un roman d\'aventure.</p>\n    </div>\n    <div class="carte">\n      <h2>Prochaine séance</h2>\n      <p>Mardi à 12 h 30.</p>\n    </div>\n  </main>\n  <footer id="contact">Bibliothèque de l\'école</footer>') }),
  "web-06-e1": (p) => ({ ...p, "style.css": "body {\n  background-color: #fff8ec;\n  font-family: Arial, sans-serif;\n}\nh1 {\n  color: navy;\n  text-align: center;\n}\nh2 {\n  font-size: 22px;\n}\n#menu a {\n  text-decoration: none;\n}\n" }),
  "web-06-e2": (p) => ({ ...p, "style.css": p["style.css"] + ".carte {\n  background-color: white;\n}\n.important {\n  background-color: lightyellow;\n}\n#menu {\n  background-color: #1f6f3f;\n}\n.note {\n  font-weight: bold;\n}\nfooter {\n  color: gray;\n}\n" }),
  "web-07-e1": (p) => ({ ...p, "style.css": p["style.css"] + "table, th, td {\n  border: 1px solid gray;\n}\ntable {\n  border-collapse: collapse;\n}\nth, td {\n  padding: 6px;\n}\nth {\n  background-color: lightgray;\n}\n" }),
  "web-09-e2": (p) => ({ ...p, "style.css": p["style.css"] + "body {\n  background-color: #101040;\n}\nh1 {\n  color: #FFCC00;\n}\np {\n  color: #FFFFFF;\n}\n.alerte {\n  color: #FF8080;\n}\n" }),
  "web-10-e2": (p) => ({ "index.html": reparerAccents(p["index.html"]).replace("ISO-8859-1", "UTF-8").replace('href="www', 'href="https://www') }),
  // Site libre : une page modèle, copiée dans un dossier pages/ (les chemins remontent d'un étage)
  "web-11-e2": (p) => {
    const menu = (pre, sous) => `  <nav>\n    <a href="${pre}index.html">Accueil</a>\n    <a href="${sous}chambres.html">Chambres</a>\n    <a href="${sous}balades.html">Balades</a>\n    <a href="${sous}contact.html">Contact</a>\n  </nav>\n`;
    const sous = (titre, corps) => PAGE(titre, menu("../", "") + `  <h1>${titre}</h1>\n${corps}`, "../css/style.css");
    return { ...p, "css/style.css": "body {\n  background-color: ivory;\n}\nh1 {\n  color: darkgreen;\n}\n",
      "index.html": PAGE("Le refuge", menu("", "pages/") + '  <h1>Le refuge</h1>\n  <img src="images/refuge.svg" alt="Le refuge et la montagne">', "css/style.css"),
      "pages/chambres.html": sous("Chambres", "  <table>\n    <tr><th>Chambre</th><th>Prix</th></tr>\n    <tr><td>Dortoir</td><td>24 €</td></tr>\n    <tr><td>Double</td><td>62 €</td></tr>\n  </table>"),
      "pages/balades.html": sous("Balades", "  <ul>\n    <li>Le lac</li>\n    <li>Les crêtes</li>\n    <li>La cascade</li>\n  </ul>"),
      "pages/contact.html": sous("Contact", "  <p>refuge@troislacs.exemple</p>") };
  },
  "web-07-e2": (p) => ({ ...p, "style.css": p["style.css"] + ".carte {\n  width: 300px;\n  border: 2px solid orange;\n  border-radius: 8px;\n  padding: 10px;\n  margin: 0 0 20px 0;\n}\n#menu {\n  border-bottom: 2px solid navy;\n}\n" }),
};

function theorie(e, ex) {
  const texte = JSON.stringify(ex);
  if (e.type === "lecon") {
    t(`${e.id} : leçon de théorie, démonstration et images`, () => {
      assert.ok(ex.titre && ex.sections.length >= 3 && ex.demo && ex.demo.etapes.length >= 3);
      ex.demo.etapes.forEach((p) => assert.ok(p.texte));
      if (ex.demo.type === "schema") {
        const svg = fs.readFileSync(path.join(dir, ex.demo.fichier), "utf8");
        ex.demo.etapes.forEach((p) => (p.allumer || []).forEach((s) => assert.ok(svg.includes(`id="${s.slice(1)}"`), s)));
      } else assert.ok(ex.demo.type === "activite" && T.connait(ex.demo.tache.type));
      for (const m of texte.matchAll(/src=\\"([^"\\]+)/g)) assert.ok(fs.existsSync(path.join(__dirname, "..", m[1])), m[1]);
    });
    return;
  }
  t(`${e.id} : exercice de théorie`, () => {
    assert.ok(ex.moteur === "theorie" && ex.titre && ex.taches.length >= 3);
    if (e.type === "formatif") { for (const champ of T.champsSolution()) assert.ok(!texte.includes(`"${champ}":`), champ); return; }
    const r = T.gradeAll(ex.taches, reponsesParfaites(ex.taches, T, e.id), { detail: true });
    assert.strictEqual(r.score, r.max, JSON.stringify(r.details.filter((x) => !x.ok)));
    assert.strictEqual(T.gradeAll(ex.taches, {}, { detail: true }).score, 0);
  });
}
etapes.forEach((e) => {
  if (e.type === "sommatif") return; // énoncé privé, envoyé à l'ouverture : tests/web-serveur.test.js
  const ex = lire(e.id);
  // Étapes de théorie (moteur des modules théoriques) : le catalogue et le fichier l'annoncent tous les deux
  if (e.moteur === "theorie") { theorie(e, ex); return; }
  t(`${e.id} : moteur annoncé dans le catalogue`, () => assert.ok(ex.moteur !== "theorie"));
  if (e.type === "lecon") {
    t(`${e.id} : leçon complète`, () => {
      assert.ok(ex.titre && ex.sections.length >= 2 && ex.demo && ex.demo.etapes.length >= 3);
      ex.demo.etapes.forEach((p) => assert.ok(p.texte, "chaque étape de démo a une légende"));
    });
    if (ex.demo.type === "editeur") t(`${e.id} : la démo se termine sans erreur`, () => {
      // Rejoue la démo sur le projet (insertion des morceaux tapés), puis aucun problème de gravité « erreur »
      const projet = { ...ex.demo.projet };
      ex.demo.etapes.forEach((p) => {
        if (p.action === "creer") { projet[p.chemin] = ""; return; }
        if (p.action !== "taper") return;
        const doc = projet[p.fichier] || "";
        let pos = doc.length;
        if (p.apres != null) { const k = doc.indexOf(p.apres); assert.ok(k >= 0, `repère « ${p.apres} » introuvable`); pos = k + p.apres.length; }
        else if (p.avant != null) { const k = doc.indexOf(p.avant); assert.ok(k >= 0, `repère « ${p.avant} » introuvable`); pos = k; }
        projet[p.fichier] = doc.slice(0, pos) + p.code + doc.slice(pos);
      });
      Object.keys(projet).filter((c) => c.endsWith("/")).forEach((c) => delete projet[c]);
      const err = W.diagnose({ projet }).filter((x) => x.gravite === "erreur");
      assert.deepStrictEqual(err, []);
    });
    return;
  }
  t(`${e.id} : énoncé et tâches`, () => {
    assert.ok(ex.titre && ex.projet && ex.taches.length >= 3);
    const ids = new Set(); ex.taches.forEach((x) => { assert.ok(x.consigne, x.id + " sans consigne"); assert.ok(!ids.has(x.id)); ids.add(x.id); });
  });
  // Formatifs : critères privés (jamais dans le dépôt), corrigés par le serveur → tests/web-serveur.test.js
  if (e.type === "formatif") { t(`${e.id} : énoncé public sans critères`, () => ex.taches.forEach((x) => assert.ok(!x.type && !x.selecteur, x.id))); return; }
  t(`${e.id} : le projet de départ n'a pas tous les points`, () => { const r = W.gradeAll(ex.taches, { projet: ex.projet }); assert.ok(r.score < r.max); });
  t(`${e.id} : la solution de référence a tous les points`, () => {
    assert.ok(SOLUTIONS[e.id], "solution de référence manquante");
    const r = W.gradeAll(ex.taches, { projet: SOLUTIONS[e.id](ex.projet) });
    assert.deepStrictEqual(r.details.filter((d) => !d.ok).map((d) => d.id + " : " + d.message), []);
  });
  t(`${e.id} : les médias existent`, () => Object.values(ex.medias || {}).forEach((m) => assert.ok(fs.existsSync(path.join(__dirname, "..", m)), m)));
});
console.log(n + " tests contenus HTML/CSS réussis");
