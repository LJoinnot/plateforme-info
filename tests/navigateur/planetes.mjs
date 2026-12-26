// Planètes disponibles : le professeur coche dans son panneau, l'élève ne voit que ces planètes (mode démonstration).
// Lancer d'abord : node tools/dev-server.js   puis : node tests/navigateur/planetes.mjs
import puppeteer from "puppeteer-core";
const B = process.env.BASE || "http://localhost:8080/?demo";
const CAPTURES = process.env.CAPTURES || "";
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/opt/pw-browsers/chromium", args: ["--no-sandbox"], protocolTimeout: 30000 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let echecs = 0;
const ok = (cond, msg) => { if (!cond) { echecs++; console.error("ÉCHEC : " + msg); } else console.log("✔ " + msg); };
const deborde = (p, sel) => p.evaluate((s) => [...document.querySelectorAll(s + ", " + s + " *")].filter((e) => e.offsetParent && e.clientWidth && getComputedStyle(e).display !== "inline" && e.scrollWidth > e.clientWidth + 1).map((e) => e.className || e.tagName), sel);
const capture = async (p, nom, sel) => { if (CAPTURES) await (sel ? await p.$(sel) : p).screenshot({ path: `${CAPTURES}/${nom}.png` }); };
// Même contexte (le classeur de démonstration est dans localStorage), une session par onglet
const page = async (code) => {
  const p = await b.newPage();
  p.on("pageerror", (e) => ok(false, "erreur dans la page : " + e.message));
  await p.setViewport({ width: 1280, height: 900, deviceScaleFactor: CAPTURES ? 2 : 1 });
  await p.goto(B); await p.waitForSelector("#champCode");
  await p.type("#champCode", code); await p.click("#boutonConnexion");
  await p.waitForFunction(() => !document.querySelector("#formConnexion"), { timeout: 20000 });
  await wait(1500);
  return p;
};
const planetes = (p) => p.$$eval(".planete", (x) => x.map((e) => e.dataset.module).sort());
const galaxies = (p) => p.$$eval(".galaxie-onglet", (x) => x.map((e) => e.dataset.annee));
const cocher = async (p, ids) => {
  await p.bringToFront(); // un onglet caché ne reçoit pas les clics
  await p.evaluate((l) => document.querySelectorAll("#profPlanetes input[type=checkbox]:not(:disabled)").forEach((c) => { if (c.checked !== l.includes(c.value)) c.click(); }), ids);
  await p.click("#profPlanetesEnregistrer");
  await p.waitForFunction(() => /visible\(s\)/.test(document.querySelector("#profPlanetesEtat").textContent), { timeout: 10000 });
};

const pr = await page("DEMO-PROF-2026");
await pr.waitForSelector("#profPlanetesEnregistrer", { timeout: 15000 });
ok(await pr.$eval("#profPlanetesEnregistrer", (x) => x.disabled), "rien à enregistrer au départ");
ok((await pr.$$eval("#profPlanetes input:checked", (x) => x.length)) === 8, "au départ : cases = état du registre (8 planètes de 3e)");
ok((await pr.$$eval("#profPlanetes input:disabled", (x) => x.map((e) => e.value).sort().join())) === "blockly,projet-6e", "planètes pas encore construites : cases bloquées");

const el = await page("DEMO-ELV1");
ok((await planetes(el)).length === 8, "élève : 8 planètes, aucune planète grise : " + await planetes(el));
await el.goto(B + "#/accueil");

await cocher(pr, ["clavier", "tableur", "html-css", "blocs", "securite"]);
ok((await pr.evaluate(() => document.documentElement.scrollWidth <= innerWidth)) && !(await deborde(pr, "#profPlanetes")).length, "panneau sans débordement");
await capture(pr, "prof-planetes", "#profPlanetes");
// La vérification de session (chaque minute, ou au retour sur l'onglet) apporte le changement sans se reconnecter
await el.bringToFront(); await el.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
await el.waitForFunction(() => document.querySelectorAll(".planete").length === 3, { timeout: 10000 }).catch(() => {});
ok((await planetes(el)).join() === "clavier,html-css,tableur", "élève connecté : la carte se met à jour : " + await planetes(el));
ok((await galaxies(el)).join() === "3e,4e", "élève : galaxies ouvertes seulement");
await capture(el, "eleve-3e");
await el.click('.galaxie-onglet[data-annee="4e"]'); await wait(500);
ok((await planetes(el)).join() === "blocs,securite", "élève : galaxie des 4e, planètes cochées");
await capture(el, "eleve-4e");
for (const [h, sel, ouvert] of [["#/materiel", "#vueAccueil", false], ["#/python/exercice/pyt-01-e1", "#vuePortail", true], ["#/blocs", "#vueAccueil", true]]) {
  await el.evaluate((x) => { location.hash = x; }, h); await wait(1500);
  ok(!!(await el.$(sel)) === ouvert, `${h} : ${sel} ${ouvert ? "affiché" : "absent"}`);
}
await el.setRequestInterception(true); // le CMD n'a pas de mode démonstration : jamais d'appel au vrai serveur
el.on("request", (r) => (r.url().includes("script.google.com") ? r.abort() : r.continue()));
await el.goto(new URL("modules/cmd/index.html", B).href); await wait(1500);
ok(!el.url().includes("modules/cmd"), "CMD masqué : retour à la carte stellaire");

// Tableur masqué : ses pages se ferment, l'épreuve et les résultats restent accessibles depuis la carte
await cocher(pr, ["reseau"]);
await el.bringToFront(); await el.goto(B + "#/accueil"); await el.reload(); await wait(2500);
await el.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await wait(2000);
ok((await planetes(el)).join() === "reseau", "élève : seulement le réseau : " + await planetes(el));
ok(!!(await el.$("#lienSommatif")) && !!(await el.$("#lienResultats")), "épreuve et résultats proposés sur la carte");
await el.evaluate(() => { location.hash = "#/exercice/calc-01-e1"; }); await wait(1500);
ok(!!(await el.$("#vuePortail")), "exercice du tableur fermé");
await el.evaluate(() => { location.hash = "#/resultats"; }); await wait(1500);
ok(!(await el.$("#vuePortail")), "résultats ouverts");
await cocher(pr, []);
await el.bringToFront(); await el.evaluate(() => { location.hash = "#/accueil"; }); await wait(1000);
await el.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await wait(2000);
ok((await planetes(el)).length === 0 && !!(await el.$(".galaxie-vide")), "tout décoché : ciel vide et message");

// Le professeur voit toujours tout, et le panneau relit son choix
await cocher(pr, ["clavier", "tableur"]); await pr.reload(); await pr.waitForSelector("#profPlanetesEnregistrer", { timeout: 15000 });
ok((await pr.$$eval("#profPlanetes input:checked", (x) => x.map((e) => e.value).join())) === "clavier,tableur", "choix relu après rechargement");
await pr.evaluate(() => { location.hash = "#/accueil"; }); await wait(1500);
ok((await planetes(pr)).length === 9 && (await galaxies(pr)).length === 4, "prof : toutes les planètes, toutes les galaxies");
await capture(pr, "prof-carte");
await pr.setViewport({ width: 360, height: 740 }); await pr.evaluate(() => { location.hash = "#/prof"; }); await pr.waitForSelector("#profPlanetesEnregistrer"); await wait(500);
ok(!(await deborde(pr, "#profPlanetes")).length, "téléphone : panneau sans débordement");
await b.close();
console.log(echecs ? `${echecs} échec(s)` : "Planètes : tout est bon");
process.exit(echecs ? 1 : 0);
