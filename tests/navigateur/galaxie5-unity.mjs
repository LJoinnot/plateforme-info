// Planète Unity de la galaxie des 5e dans le vrai site (mode démonstration) : planète masquée aux élèves, leçons et démonstrations,
// kit de scripts (copier, télécharger), entraînements réussis avec les scènes de référence (privées), jeu au clavier, album, débordements.
// Lancer d'abord : node tools/dev-server.js   puis : node tests/navigateur/galaxie5-unity.mjs   (CAPTURES=dossier pour les captures)
import puppeteer from "puppeteer-core";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const E = require("../../modules/theorie/js/moteur/theorie-engine.js");
const { reponsesParfaites, SOLUTIONS_SCENES } = require("../aide-theorie.js");
const B = process.env.BASE || "http://localhost:8080/?demo";
const CAPTURES = process.env.CAPTURES || "";
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/opt/pw-browsers/chromium", args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"], protocolTimeout: 180000 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let echecs = 0;
const ok = (cond, msg) => { if (!cond) { echecs++; console.error("ÉCHEC : " + msg); } else console.log("✔ " + msg); };
const verif = () => {
  const out = [];
  document.querySelectorAll("body *").forEach((e) => {
    const s = getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden" || !e.offsetParent && s.position !== "fixed") return;
    if (e.closest("svg") || e.closest(".defilement-horizontal")) return;
    if (/^(pre|code)$/i.test(e.tagName) && /auto|scroll/.test(s.overflowX)) return;
    if (e.scrollWidth > e.clientWidth + 2 && s.overflowX === "visible" && e.clientWidth > 0) out.push(e.tagName + "." + e.className + " " + e.scrollWidth + ">" + e.clientWidth);
  });
  if (document.documentElement.scrollWidth > window.innerWidth + 2) out.push("page plus large que l'écran");
  return out;
};
const erreurs = [];
async function page(w = 1366) {
  const ctx = await b.createBrowserContext(); const p = await ctx.newPage();
  await p.setViewport({ width: w, height: 860, deviceScaleFactor: CAPTURES ? 2 : 1 });
  await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  p.on("pageerror", (e) => erreurs.push(e.message));
  return p;
}
async function login(p, code) { await p.goto(B); await p.waitForSelector("#champCode"); await p.type("#champCode", code); await p.click("#boutonConnexion"); await p.waitForFunction(() => !document.querySelector("#champCode"), { timeout: 10000 }); await wait(500); }
const capture = async (p, nom) => { if (CAPTURES) await p.screenshot({ path: `${CAPTURES}/${nom}.png` }); };
const etat = JSON.parse(fs.readFileSync("modules/modules.json", "utf8")).modules.find((m) => m.id === "unity").etat;

if (etat === "masque") {
  const el = await page();
  await login(el, "DEMO-ELV1"); await el.goto(B + "#/accueil"); await wait(1200);
  ok(!(await el.$('a[href="#/unity"]')), "élève : aucun lien vers la planète masquée");
}
const pr = await page();
await login(pr, "DEMO-PROF-2026");
await pr.goto(B + "#/accueil"); await wait(1200);
await pr.click('.galaxie-onglet[data-annee="5e"]'); await wait(1500);
ok(!!(await pr.$('a[href="#/unity"]')), "prof : planète vers #/unity");
ok((await pr.evaluate(verif)).length === 0, "galaxie des 5e sans débordement");
await capture(pr, "galaxie-5e");

const etapes = JSON.parse(fs.readFileSync("modules/unity/contenu/catalogue.json", "utf8")).modules.flatMap((m) => m.etapes);
const SEULEMENT = process.env.SEULEMENT ? new RegExp(process.env.SEULEMENT) : /./;
await pr.goto(B + "#/unity"); await wait(1500);
ok((await pr.$$eval(".etape", (x) => x.length)) === etapes.length, `parcours : ${etapes.length} étapes`);
ok(!etapes.some((e) => /formatif|sommatif/.test(e.type)), "ni formatif ni sommatif sur cette planète");
ok((await pr.evaluate(verif)).length === 0, "parcours sans débordement");
await capture(pr, "parcours");
for (const e of etapes.filter((x) => SEULEMENT.test(x.id))) {
  if (e.type === "lecon") {
    const demo = JSON.parse(fs.readFileSync(`modules/unity/contenu/${e.id}.json`, "utf8")).demo;
    await pr.goto(B + `#/unity/lecon/${e.id}`); await pr.waitForSelector("#vueLecon", { timeout: 15000 }); await wait(400);
    const kits = await pr.$$eval(".code-kit", (l) => l.map((k) => ({ liens: k.querySelectorAll("a[download]").length, boutons: k.querySelectorAll("button").length })));
    ok(kits.every((k) => k.liens === 1 && k.boutons === 1), `${e.id} : ${kits.length} script(s) du kit à copier ou télécharger`);
    if (demo) {
      await pr.click("#boutonDemo");
      await pr.waitForFunction(() => /Rejouer/.test(document.querySelector("#boutonDemo").textContent), { timeout: 120000 }).catch(() => ok(false, e.id + " : la démonstration ne se termine pas"));
      ok(await pr.evaluate((s) => !!document.querySelector(s ? "#demoHote canvas" : "#demoHote svg"), demo.type === "scene"), `${e.id} : démonstration jouée jusqu'au bout`);
      await pr.evaluate(() => document.querySelector("#demo").scrollIntoView()); await capture(pr, e.id + "-demo");
    }
    const d = await pr.evaluate(verif); ok(d.length === 0, `${e.id} : leçon sans débordement ${d.slice(0, 3).join(" | ")}`);
    continue;
  }
  await pr.goto(B + `#/unity/exercice/${e.id}`);
  await pr.waitForFunction(() => window.__zoneTheorie && document.querySelector("#boutonVerifier"), { timeout: 30000 }).catch(() => {});
  await wait(1200);
  const taches = JSON.parse(fs.readFileSync(`modules/unity/contenu/${e.id}.json`, "utf8")).taches;
  const scenes = taches.filter((x) => x.type === "scene").length;
  ok(await pr.evaluate((n) => document.querySelectorAll(".astro-studio").length === n, scenes), `${e.id} : ${scenes} mini-éditeur(s)`);
  if (scenes) { await pr.evaluate(() => document.querySelector(".astro-studio").scrollIntoView()); await capture(pr, e.id + "-depart"); }
  if (!SOLUTIONS_SCENES && scenes) { console.log(`(${e.id} : scènes de référence absentes, correction non testée)`); continue; }
  await pr.evaluate((r) => window.__zoneTheorie.restaurer(r), reponsesParfaites(taches, E, e.id)); await wait(500);
  if (scenes) await capture(pr, e.id + "-solution");
  await pr.click("#boutonVerifier");
  await pr.waitForFunction(() => /Tout est juste/i.test(document.querySelector("#retourCorrection").innerText), { timeout: 30000 }).catch(() => {});
  ok(await pr.$eval("#retourCorrection", (x) => /Tout est juste/i.test(x.innerText)), `${e.id} : validé ` + (await pr.$eval("#retourCorrection", (x) => x.innerText.slice(0, 200))));
  const d = await pr.evaluate(verif); ok(d.length === 0, `${e.id} : aucun débordement ${d.slice(0, 3).join(" | ")}`);
}
await pr.goto(B + "#/unity/album"); await wait(2000);
ok((await pr.evaluate(verif)).length === 0, "album sans débordement");
await capture(pr, "album");

// Téléphone : toutes les étapes, sans débordement
const tel = await page(390);
await login(tel, "DEMO-PROF-2026");
for (const h of ["#/unity", ...etapes.filter((x) => SEULEMENT.test(x.id)).map((e) => `#/unity/${e.type === "lecon" ? "lecon" : "exercice"}/${e.id}`)]) {
  await tel.goto(B + h); await wait(1500);
  const d = await tel.evaluate(verif); ok(d.length === 0, "390 px " + h + " : aucun débordement " + d.slice(0, 3).join(" | "));
  if (/l1$|06-e1|^#.unity$/.test(h)) await capture(tel, "tel-" + h.replace(/[#/]+/g, "-"));
}
ok(erreurs.length === 0, "aucune erreur JavaScript " + erreurs.slice(0, 3).join(" | "));
await b.close();
console.log(echecs ? `${echecs} échec(s)` : "Planète Unity : parcours réussi");
process.exitCode = echecs ? 1 : 0;
