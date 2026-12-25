// Planète « Programmation orientée objet » de la galaxie des 6e dans le vrai site (mode démonstration) : masquée pour l'élève tant
// qu'elle n'est pas ouverte, leçons animées, objets en mémoire, diagramme de classes, arène, entraînements et formatifs réussis avec
// les programmes de référence (privés), album, débordements.
// Lancer d'abord : node tools/dev-server.js   puis : node tests/navigateur/galaxie6-poo.mjs   (SEULEMENT=regex pour une partie des étapes)
import puppeteer from "puppeteer-core";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const E = require("../../modules/theorie/js/moteur/theorie-engine.js");
const { reponsesParfaites } = require("../aide-theorie.js");
const B = process.env.BASE || "http://localhost:8080/?demo";
const CAPTURES = process.env.CAPTURES || "";
const SEULEMENT = new RegExp(process.env.SEULEMENT || ".");
const SOURCE = process.env.GALAXIE6_POO_FORMATIFS || "/mnt/project-files/corriges/galaxie6-poo-formatifs.json";
const SOLUTIONS = fs.existsSync("tests/.solutions-poo.json");
const DOSSIER = "modules/programmation/contenu/poo/";
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/opt/pw-browsers/chromium", args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"], protocolTimeout: 180000 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let echecs = 0;
const ok = (cond, msg) => { if (!cond) { echecs++; console.error("ÉCHEC : " + msg); } else console.log("✔ " + msg); };
const verif = () => {
  const out = [];
  document.querySelectorAll("body *").forEach((e) => {
    const s = getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden" || !e.offsetParent && s.position !== "fixed") return;
    if (e.closest("svg") || e.closest(".defilement-horizontal") || e.closest(".cm-editor")) return;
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
const ouvrir = async (p, id) => {
  await p.goto(B + `#/poo/exercice/${id}`);
  await p.waitForFunction(() => window.__zoneTheorie && document.querySelector("#boutonVerifier"), { timeout: 30000 }).catch(() => {});
  await wait(1200);
};
const etat = JSON.parse(fs.readFileSync("modules/modules.json", "utf8")).modules.find((m) => m.id === "poo").etat;
const source = fs.existsSync(SOURCE) ? JSON.parse(fs.readFileSync(SOURCE, "utf8")) : {};
const etapes = JSON.parse(fs.readFileSync(DOSSIER + "catalogue.json", "utf8")).modules.flatMap((m) => m.etapes);

// Élève : rien ne se voit tant que la planète est masquée
const el = await page();
await login(el, "DEMO-ELV1");
await el.goto(B + "#/accueil"); await wait(1200);
if (etat === "masque") ok(!(await el.$('a[href="#/poo"]')), "élève : aucun lien vers #/poo");

// Professeur : planète dans la galaxie des 5e, parcours
const pr = await page();
await login(pr, "DEMO-PROF-2026");
await pr.goto(B + "#/accueil"); await wait(1200);
await pr.click('.galaxie-onglet[data-annee="6e"]'); await wait(1500);
ok(!!(await pr.$('a[href="#/poo"]')), "prof : planète vers #/poo");
ok((await pr.evaluate(verif)).length === 0, "galaxie des 6e sans débordement");
await capture(pr, "galaxie-6e");
await pr.goto(B + "#/poo"); await wait(1500);
ok((await pr.$$eval(".etape", (x) => x.length)) === etapes.length, `parcours : ${etapes.length} étapes`);
ok((await pr.evaluate(verif)).length === 0, "parcours sans débordement");
await capture(pr, "parcours");

// Les démonstrations sont jouées jusqu'au bout, en parallèle, chacune dans son onglet
const lecons = etapes.filter((e) => e.type === "lecon" && SEULEMENT.test(e.id));
const jouer = async (e) => {
  const p = await page(); await login(p, "DEMO-PROF-2026");
  await p.goto(B + `#/poo/lecon/${e.id}`); await p.waitForSelector("#vueLecon", { timeout: 15000 }); await wait(500);
  const d0 = await p.evaluate(verif); ok(d0.length === 0, `${e.id} : leçon sans débordement ${d0.slice(0, 3).join(" | ")}`);
  const plats = await p.evaluate(() => [...document.querySelectorAll("pre.code-lecon code")].filter((x) => getComputedStyle(x).whiteSpace !== "pre").length);
  ok(plats === 0, `${e.id} : les programmes de la leçon gardent leurs lignes`);
  if (CAPTURES) await (await p.$("#vueLecon")).screenshot({ path: `${CAPTURES}/${e.id}-texte.png` });
  await p.click("#boutonDemo"); await wait(6000);
  await capture(p, e.id + "-demo-milieu");
  const fini = await p.waitForFunction(() => /Rejouer/.test(document.querySelector("#boutonDemo").textContent), { timeout: 120000 }).then(() => true, () => false);
  ok(fini, `${e.id} : démonstration jouée jusqu'au bout`);
  ok(await p.evaluate(() => !!document.querySelector(".atelier-prog.langage-csharp")), `${e.id} : démonstration affichée`);
  await capture(p, e.id + "-demo");
  const d = await p.evaluate(verif); ok(d.length === 0, `${e.id} : démonstration sans débordement ${d.slice(0, 3).join(" | ")}`);
  await p.browserContext().close();
};
for (let i = 0; i < lecons.length; i += 3) await Promise.all(lecons.slice(i, i + 3).map(jouer));

for (const e of etapes.filter((x) => (x.type === "entrainement" || x.type === "formatif") && SEULEMENT.test(x.id))) {
  await ouvrir(pr, e.id);
  const taches = e.type === "formatif" ? (source[e.id] || {}).taches : JSON.parse(fs.readFileSync(`${DOSSIER}${e.id}.json`, "utf8")).taches;
  if (!taches) { ok(false, `${e.id} : corrigé privé introuvable (${SOURCE})`); continue; }
  const progs = taches.filter((x) => x.type === "programme");
  ok(await pr.evaluate((n) => document.querySelectorAll(".atelier-prog.langage-csharp .cm-editor").length === n, progs.length), `${e.id} : ${progs.length} atelier(s) C#`);
  await capture(pr, e.id + "-depart");
  if (!SOLUTIONS) { console.log(`(${e.id} : programmes de référence absents, correction non testée)`); continue; }
  if (e.type === "formatif") {
    await pr.click("#boutonVerifier");
    await pr.waitForFunction(() => /\d/.test(document.querySelector("#retourCorrection").innerText), { timeout: 20000 }).catch(() => {});
    ok(await pr.$eval("#retourCorrection", (x) => !/Tout est juste/.test(x.innerText) && x.innerText.length > 5), `${e.id} : copie de départ corrigée par le serveur, pas validée`);
  }
  await pr.evaluate((r) => window.__zoneTheorie.restaurer(r), reponsesParfaites(taches, E, e.id)); await wait(400);
  if (progs.length) { await pr.evaluate(() => document.querySelector(".atelier-prog .ap-lancer").click()); await wait(1500); }
  await capture(pr, e.id + "-execution");
  await pr.evaluate(() => { document.querySelector("#retourCorrection").innerHTML = ""; });
  await pr.click("#boutonVerifier");
  await pr.waitForFunction(() => /Tout est juste/i.test(document.querySelector("#retourCorrection").innerText), { timeout: 30000 }).catch(() => {});
  ok(await pr.$eval("#retourCorrection", (x) => /Tout est juste/i.test(x.innerText)), `${e.id} : validé (${e.type}) ` + (await pr.$eval("#retourCorrection", (x) => x.innerText.slice(0, 200))));
  const d = await pr.evaluate(verif); ok(d.length === 0, `${e.id} : aucun débordement ${d.slice(0, 3).join(" | ")}`);
}

await pr.goto(B + "#/poo/album"); await wait(2000);
ok(await pr.evaluate(() => document.body.innerText.includes("Album")), "album");
ok((await pr.evaluate(verif)).length === 0, "album sans débordement");
await capture(pr, "album");

// Mémoire, diagramme et arène avec les vrais boutons, sur un programme écrit pour ce test
{
  await ouvrir(pr, "poo-02-e2");
  const poser = (code) => pr.evaluate((c) => { window.__zoneTheorie.blocs.map((x) => x.activite && x.activite.atelier).find(Boolean).restaurer({ code: c }); }, code);
  const classe = '\nclass Robot\n{\n    public string Nom = "T1";\n    public int X;\n    public int Y;\n    private int secret = 7;\n    public void Droite(int n) { X += n; }\n}\n';
  await poser("Robot r = new Robot();\nr.Droite(2);\nRobot s = r;\n" + classe); await wait(900);
  await pr.click(".cs-plan"); await wait(300);
  const plan = await pr.$eval(".cs-diagramme", (x) => x.innerText);
  ok(/Robot/.test(plan) && /− secret : int/.test(plan) && /\+ Droite\(n : int\)/.test(plan), "diagramme : classe, attribut privé et méthode publique");
  ok((await pr.evaluate(verif)).length === 0, "diagramme sans débordement"); await capture(pr, "diagramme");
  await pr.click(".atelier-prog .ap-lancer");
  await pr.waitForFunction(() => /Mission/.test(document.querySelector(".arene-note").textContent), { timeout: 15000 }).catch(() => {});
  ok(/Mission ratée : il reste/.test(await pr.$eval(".arene-note", (x) => x.textContent)), "arène : mission inachevée expliquée");
  ok(await pr.$eval(".arene-pion", (x) => x.style.getPropertyValue("--x") === "2"), "arène : le robot est en X = 2"); await capture(pr, "arene");
  await pr.evaluate(() => { const a = window.__zoneTheorie.blocs.map((x) => x.activite && x.activite.atelier).find(Boolean); a.boutonPas.click(); });
  await wait(300); await pr.evaluate(() => { const a = window.__zoneTheorie.blocs.map((x) => x.activite && x.activite.atelier).find(Boolean); a.allerPas(a.machine.etapes.length - 1); });
  await wait(300);
  const mem = await pr.$eval(".cs-panneau-pas", (x) => x.innerText);
  ok(/#1/.test(mem) && /− secret/.test(mem) && (mem.match(/→ #1 Robot/g) || []).length === 2, "mémoire : un objet, deux références " + mem.slice(0, 200).replace(/\n/g, " "));
  ok((await pr.evaluate(verif)).length === 0, "mémoire sans débordement"); await capture(pr, "memoire");
}

// Téléphone
const tel = await page(390);
await login(tel, "DEMO-PROF-2026");
for (const e of etapes.filter((x) => x.type !== "sommatif" && SEULEMENT.test(x.id))) {
  await tel.goto(B + `#/poo/${e.type === "lecon" ? "lecon" : "exercice"}/${e.id}`); await wait(1800);
  const d = await tel.evaluate(verif); ok(d.length === 0, `390 px ${e.id} : aucun débordement ${d.slice(0, 3).join(" | ")}`);
  if (/-01-|-02-|-04-|-07-/.test(e.id)) await capture(tel, "tel-" + e.id);
}
ok(erreurs.length === 0, "aucune erreur JavaScript " + erreurs.slice(0, 3).join(" | "));
await b.close();
console.log(echecs ? `${echecs} échec(s)` : "Planète POO : parcours réussi");
process.exitCode = echecs ? 1 : 0;
