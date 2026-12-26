// Planète « Programmation » des 3e (robot Bipo) dans le vrai site (mode démonstration) : masquée pour l'élève tant qu'elle n'est pas
// ouverte, leçons animées, labyrinthe, blocs, logigrammes, entraînements et formatifs réussis avec les programmes de référence (privés),
// album, débordements.
// Lancer d'abord : node tools/dev-server.js   puis : node tests/navigateur/programmation3.mjs   (SEULEMENT=regex pour une partie des étapes)
import puppeteer from "puppeteer-core";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const E = require("../../modules/theorie/js/moteur/theorie-engine.js");
const { reponsesParfaites } = require("../aide-theorie.js");
const B = process.env.BASE || "http://localhost:8080/?demo";
const CAPTURES = process.env.CAPTURES || "";
const SEULEMENT = new RegExp(process.env.SEULEMENT || ".");
const SOURCE = process.env.PROGRAMMATION3_FORMATIFS || "/mnt/project-files/corriges/programmation3/programmation3-formatifs.json";
const SOLUTIONS = fs.existsSync("tests/.solutions-bipo.json");
const DOSSIER = "modules/programmation/contenu/programmation/";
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
  await p.goto(B + `#/programmation/exercice/${id}`);
  await p.waitForFunction(() => window.__zoneTheorie && document.querySelector("#boutonVerifier"), { timeout: 30000 }).catch(() => {});
  await wait(1200);
};
/** Programme de référence (ordres, « répéter », « tant que ») → blocs posés dans l'éditeur : prouve que la boîte à blocs suffit. */
function enBlocs(code) {
  const lignes = code.split("\n").filter((l) => l.trim()).map((l) => [l.search(/\S/), l.trim()]);
  const nombre = (n) => ({ block: { type: "math_number", fields: { NUM: Number(n) } } });
  const condition = (c) => {
    const et = c.split(" and ");
    if (et.length > 1) return { block: { type: "logic_operation", fields: { OP: "AND" }, inputs: { A: condition(et[0]), B: condition(et.slice(1).join(" and ")) } } };
    if (c.startsWith("not ")) return { block: { type: "logic_negate", inputs: { BOOL: condition(c.slice(4)) } } };
    return { block: { type: { "mur_devant()": "rb_mur", "cristal_ici()": "rb_cristal", "est_arrive()": "rb_arrive" }[c] } };
  };
  let i = 0;
  const suite = (retrait) => {
    if (i >= lignes.length || lignes[i][0] < retrait) return undefined;
    const t = lignes[i++][1]; let b, m;
    const corps = () => { const c = suite(lignes[i][0]); return c; };
    if ((m = t.match(/^for \w+ in range\((\d+)\):$/))) b = { type: "rb_repeter", inputs: { N: nombre(m[1]), CORPS: corps() } };
    else if ((m = t.match(/^while (.+):$/))) b = { type: "rb_tant_que", inputs: { COND: condition(m[1]), CORPS: corps() } };
    else if (t === "avancer()") b = { type: "rb_avancer" };
    else if ((m = t.match(/^(avancer|reculer)\((\d+)\)$/))) b = { type: `rb_${m[1]}_n`, inputs: { N: nombre(m[2]) } };
    else if ((m = t.match(/^tourner_(\w+)\(\)$/))) b = { type: "rb_tourner", fields: { SENS: m[1] } };
    else if (t === "ramasser()") b = { type: "rb_ramasser" };
    else if ((m = t.match(/^dire\("(.*)"\)$/))) b = { type: "rb_dire", inputs: { T: { block: { type: "text", fields: { TEXT: m[1] } } } } };
    else throw new Error("bloc inconnu : " + t);
    const n = suite(retrait); if (n) b.next = n;
    return { block: b };
  };
  return { blocks: { languageVersion: 0, blocks: [{ type: "rb_depart", x: 20, y: 20, inputs: { CORPS: suite(0) } }] } };
}
const parfaites = (taches, id) => {
  const r = reponsesParfaites(taches, E, id);
  taches.filter((t) => t.langage === "robot-blocs").forEach((t) => { r[t.id].blocs = enBlocs(r[t.id].code); });
  return r;
};
const etat = JSON.parse(fs.readFileSync("modules/modules.json", "utf8")).modules.find((m) => m.id === "programmation").etat;
const source = fs.existsSync(SOURCE) ? JSON.parse(fs.readFileSync(SOURCE, "utf8")) : {};
const etapes = JSON.parse(fs.readFileSync(DOSSIER + "catalogue.json", "utf8")).modules.flatMap((m) => m.etapes);

// Élève : rien ne se voit tant que la planète est masquée
const el = await page();
await login(el, "DEMO-ELV1");
await el.goto(B + "#/accueil"); await wait(1200);
if (etat === "masque") ok(!(await el.$('a[href="#/programmation"]')), "élève : aucun lien vers #/programmation");

// Professeur : planète dans la galaxie des 3e, parcours
const pr = await page();
await login(pr, "DEMO-PROF-2026");
await pr.goto(B + "#/accueil"); await wait(1200);
await pr.click('.galaxie-onglet[data-annee="3e"]'); await wait(1500);
ok(!!(await pr.$('a[href="#/programmation"]')), "prof : planète vers #/programmation");
ok((await pr.evaluate(verif)).length === 0, "galaxie des 3e sans débordement");
await capture(pr, "galaxie-3e");
await pr.goto(B + "#/programmation"); await wait(1500);
ok((await pr.$$eval(".etape", (x) => x.length)) === etapes.length, `parcours : ${etapes.length} étapes`);
ok((await pr.evaluate(verif)).length === 0, "parcours sans débordement");
await capture(pr, "parcours");

// Les démonstrations sont jouées jusqu'au bout, en parallèle, chacune dans son onglet
const lecons = etapes.filter((e) => e.type === "lecon" && SEULEMENT.test(e.id));
const jouer = async (e) => {
  const p = await page(); await login(p, "DEMO-PROF-2026");
  await p.goto(B + `#/programmation/lecon/${e.id}`); await p.waitForSelector("#vueLecon", { timeout: 15000 }); await wait(500);
  const d0 = await p.evaluate(verif); ok(d0.length === 0, `${e.id} : leçon sans débordement ${d0.slice(0, 3).join(" | ")}`);
  const plats = await p.evaluate(() => [...document.querySelectorAll("pre.code-lecon code")].filter((x) => getComputedStyle(x).whiteSpace !== "pre").length);
  ok(plats === 0, `${e.id} : les programmes de la leçon gardent leurs lignes`);
  if (CAPTURES) await (await p.$("#vueLecon")).screenshot({ path: `${CAPTURES}/${e.id}-texte.png` });
  await p.click("#boutonDemo"); await wait(6000);
  await capture(p, e.id + "-demo-milieu");
  const fini = await p.waitForFunction(() => /Rejouer/.test(document.querySelector("#boutonDemo").textContent), { timeout: 120000 }).then(() => true, () => false);
  ok(fini, `${e.id} : démonstration jouée jusqu'au bout`);
  ok(await p.evaluate(() => !!document.querySelector(".atelier-prog, .demo-schema, #vueLecon svg")), `${e.id} : démonstration affichée`);
  await capture(p, e.id + "-demo");
  const d = await p.evaluate(verif); ok(d.length === 0, `${e.id} : démonstration sans débordement ${d.slice(0, 3).join(" | ")}`);
  await p.browserContext().close();
};
for (let i = 0; i < lecons.length; i += 2) await Promise.all(lecons.slice(i, i + 2).map(jouer));

for (const e of etapes.filter((x) => (x.type === "entrainement" || x.type === "formatif") && SEULEMENT.test(x.id))) {
  await ouvrir(pr, e.id);
  const taches = e.type === "formatif" ? (source[e.id] || {}).taches : JSON.parse(fs.readFileSync(`${DOSSIER}${e.id}.json`, "utf8")).taches;
  if (!taches) { ok(false, `${e.id} : corrigé privé introuvable (${SOURCE})`); continue; }
  const progs = taches.filter((x) => x.type === "programme");
  ok(await pr.evaluate((n) => document.querySelectorAll(".atelier-prog").length >= n, progs.length), `${e.id} : ${progs.length} atelier(s)`);
  await capture(pr, e.id + "-depart");
  if (!SOLUTIONS) { console.log(`(${e.id} : programmes de référence absents, correction non testée)`); continue; }
  if (e.type === "formatif") {
    await pr.click("#boutonVerifier");
    await pr.waitForFunction(() => /\d/.test(document.querySelector("#retourCorrection").innerText), { timeout: 20000 }).catch(() => {});
    ok(await pr.$eval("#retourCorrection", (x) => !/Tout est juste/.test(x.innerText) && x.innerText.length > 5), `${e.id} : copie de départ corrigée par le serveur, pas validée`);
  }
  await pr.evaluate((r) => window.__zoneTheorie.restaurer(r), parfaites(taches, e.id)); await wait(400);
  if (progs.length) { await pr.evaluate(() => document.querySelector(".atelier-prog .ap-lancer").click()); await wait(1500); }
  await capture(pr, e.id + "-execution");
  await pr.evaluate(() => { document.querySelector("#retourCorrection").innerHTML = ""; });
  await pr.click("#boutonVerifier");
  await pr.waitForFunction(() => /Tout est juste/i.test(document.querySelector("#retourCorrection").innerText), { timeout: 30000 }).catch(() => {});
  ok(await pr.$eval("#retourCorrection", (x) => /Tout est juste/i.test(x.innerText)), `${e.id} : validé (${e.type}) ` + (await pr.$eval("#retourCorrection", (x) => x.innerText.slice(0, 200))));
  const d = await pr.evaluate(verif); ok(d.length === 0, `${e.id} : aucun débordement ${d.slice(0, 3).join(" | ")}`);
}

await pr.goto(B + "#/programmation/album"); await wait(2000);
ok(await pr.evaluate(() => document.body.innerText.includes("Album")), "album");
ok((await pr.evaluate(verif)).length === 0, "album sans débordement");
await capture(pr, "album");

// Le labyrinthe avec les vrais boutons : pas à pas, variables visibles, choc contre un mur
{
  await ouvrir(pr, "pro-02-e1");
  const atelier = "window.__zoneTheorie.blocs.map((x) => x.activite && x.activite.atelier).find(Boolean)";
  await pr.evaluate(`${atelier}.restaurer({ code: "pas = 1\\navancer(pas)\\nprix = 2.5\\nok = True\\navancer(50)" })`); await wait(500);
  await pr.click(".atelier-prog .ap-lancer"); await wait(4000);
  const texte = await pr.$eval(".atelier-prog", (x) => x.innerText);
  ok(/mur/.test(texte), "labyrinthe : le choc contre le mur est expliqué");
  ok(/pas/.test(texte) && /entier/.test(texte) && /flottant/.test(texte) && /booléen/.test(texte), "labyrinthe : variables affichées avec leur type");
  const d = await pr.evaluate(verif); ok(d.length === 0, "labyrinthe : aucun débordement " + d.slice(0, 3).join(" | ")); await capture(pr, "variables");
}

// Téléphone
const tel = await page(390);
await login(tel, "DEMO-PROF-2026");
for (const e of etapes.filter((x) => x.type !== "sommatif" && SEULEMENT.test(x.id))) {
  await tel.goto(B + `#/programmation/${e.type === "lecon" ? "lecon" : "exercice"}/${e.id}`); await wait(1800);
  const d = await tel.evaluate(verif); ok(d.length === 0, `390 px ${e.id} : aucun débordement ${d.slice(0, 3).join(" | ")}`);
  if (/-01-|-05-|-06-|-07-|-08-/.test(e.id)) await capture(tel, "tel-" + e.id);
}
ok(erreurs.length === 0, "aucune erreur JavaScript " + erreurs.slice(0, 3).join(" | "));
await b.close();
console.log(echecs ? `${echecs} échec(s)` : "Planète Programmation des 3e : parcours réussi");
process.exitCode = echecs ? 1 : 0;
