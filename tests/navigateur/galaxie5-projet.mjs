// Planète « Projet » de la galaxie des 5e dans le vrai site (mode démonstration) : masquée pour l'élève tant qu'elle n'est pas ouverte,
// leçons animées jouées jusqu'au bout, entraînements et formatifs réussis, vrais clics dans chaque activité, espace d'équipe à deux
// élèves puis côté professeur, album, débordements sur ordinateur et téléphone.
// Lancer d'abord : node tools/dev-server.js   puis : node tests/navigateur/galaxie5-projet.mjs
//   SEULEMENT=regex : une partie des étapes ; PARTIES=lecons,exercices,clics,equipe,tel : une partie du parcours ; CAPTURES=dossier
import puppeteer from "puppeteer-core";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
global.AstroProjet = require("../../modules/projet/js/moteur/astro-projet.js");
const E = require("../../modules/theorie/js/moteur/theorie-engine.js");
const { reponsesParfaites } = require("../aide-theorie.js");
const B = process.env.BASE || "http://localhost:8080/?demo";
const CAPTURES = process.env.CAPTURES || "";
const SEULEMENT = new RegExp(process.env.SEULEMENT || ".");
const PARTIES = (process.env.PARTIES || "lecons,exercices,clics,equipe,tel").split(",");
const SOURCE = process.env.PROJET5_FORMATIFS || "/mnt/project-files/corriges/projet5-formatifs.json";
const DOSSIER = "modules/projet/contenu/";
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
    if (e.scrollWidth > e.clientWidth + 2 && s.overflowX === "visible" && e.clientWidth > 0) out.push(e.tagName + "." + e.className + " " + e.scrollWidth + ">" + e.clientWidth);
  });
  if (document.documentElement.scrollWidth > window.innerWidth + 2) out.push("page plus large que l'écran");
  return out;
};
const net = async (p, nom) => { const d = await p.evaluate(verif); ok(d.length === 0, `${nom} : aucun débordement ${d.slice(0, 3).join(" | ")}`); };
const erreurs = [];
async function page(w = 1366, { ctx = null, ouverte = false } = {}) {
  ctx = ctx || await b.createBrowserContext(); const p = await ctx.newPage();
  await p.setViewport({ width: w, height: 860, deviceScaleFactor: CAPTURES ? 2 : 1 });
  await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  p.on("pageerror", (e) => erreurs.push(e.message));
  await p.setBypassServiceWorker(true);
  if (ouverte) { // la planète telle qu'elle sera quand le professeur l'ouvrira
    await p.setRequestInterception(true);
    p.on("request", (r) => { if (!/modules\/modules\.json/.test(r.url())) { r.continue(); return; } const reg = JSON.parse(fs.readFileSync("modules/modules.json", "utf8")); reg.modules.find((m) => m.id === "projet").etat = "actif"; r.respond({ status: 200, contentType: "application/json", body: JSON.stringify(reg) }); });
  }
  return p;
}
async function login(p, code) { await p.goto(B); await p.waitForSelector("#champCode"); await p.type("#champCode", code); await p.click("#boutonConnexion"); await p.waitForFunction(() => !document.querySelector("#champCode"), { timeout: 15000 }); await wait(500); }
const capture = async (p, nom, sel) => { if (CAPTURES) await (sel ? await p.$(sel) : p).screenshot({ path: `${CAPTURES}/${nom}.png` }); };
const ouvrir = async (p, id) => { await p.goto(B + `#/projet/exercice/${id}`); await p.waitForFunction(() => window.__zoneTheorie && document.querySelector("#boutonVerifier"), { timeout: 30000 }).catch(() => {}); await wait(900); };
const etat = JSON.parse(fs.readFileSync("modules/modules.json", "utf8")).modules.find((m) => m.id === "projet").etat;
const source = fs.existsSync(SOURCE) ? JSON.parse(fs.readFileSync(SOURCE, "utf8")) : {};
const etapes = JSON.parse(fs.readFileSync(DOSSIER + "catalogue.json", "utf8")).modules.flatMap((m) => m.etapes);
const lire = (id) => JSON.parse(fs.readFileSync(`${DOSSIER}${id}.json`, "utf8"));

const pr = await page();
await login(pr, "DEMO-PROF-2026");
await pr.goto(B + "#/accueil"); await wait(1200);
await pr.click('.galaxie-onglet[data-annee="5e"]'); await wait(1500);
ok(!!(await pr.$('a[href="#/projet"]')), "prof : planète vers #/projet");
await net(pr, "galaxie des 5e"); await capture(pr, "galaxie-5e");
await pr.goto(B + "#/projet"); await wait(1500);
ok((await pr.$$eval(".etape", (x) => x.length)) === etapes.length, `parcours : ${etapes.length} étapes`);
ok(!!(await pr.$("#raccourciEquipe")), "parcours : lien vers l'espace d'équipe");
await net(pr, "parcours"); await capture(pr, "parcours");
if (etat === "masque") {
  const el = await page(); await login(el, "DEMO-ELV1");
  await el.goto(B + "#/accueil"); await wait(1000); ok(!(await el.$('a[href="#/projet"]')), "élève : aucun lien vers #/projet");
  await el.goto(B + "#/projet/equipe"); await wait(800); ok(!(await el.$("#vueEquipe")), "élève : espace d'équipe fermé tant que la planète est masquée");
}

if (PARTIES.includes("lecons")) {
  const jouer = async (e) => {
    const p = await page(); await login(p, "DEMO-PROF-2026");
    await p.goto(B + `#/projet/lecon/${e.id}`); await p.waitForSelector("#vueLecon", { timeout: 15000 }); await wait(500);
    await net(p, e.id + " (leçon)"); if (CAPTURES) await capture(p, e.id + "-texte", "#vueLecon");
    await p.click("#boutonDemo"); await wait(6000); await capture(p, e.id + "-demo-milieu");
    ok(await p.waitForFunction(() => /Rejouer/.test(document.querySelector("#boutonDemo").textContent), { timeout: 120000 }).then(() => true, () => false), `${e.id} : démonstration jouée jusqu'au bout`);
    await capture(p, e.id + "-demo"); await net(p, e.id + " (démonstration)");
    await p.browserContext().close();
  };
  const lecons = etapes.filter((e) => e.type === "lecon" && SEULEMENT.test(e.id));
  for (let i = 0; i < lecons.length; i += 5) await Promise.all(lecons.slice(i, i + 5).map(jouer));
}

if (PARTIES.includes("exercices")) for (const e of etapes.filter((x) => (x.type === "entrainement" || x.type === "formatif") && SEULEMENT.test(x.id))) {
  await ouvrir(pr, e.id);
  const taches = e.type === "formatif" ? (source[e.id] || {}).taches : lire(e.id).taches;
  if (!taches) { ok(false, `${e.id} : corrigé privé introuvable (${SOURCE})`); continue; }
  await capture(pr, e.id + "-depart", "main");
  await pr.click("#boutonVerifier"); await pr.waitForFunction(() => /\d|juste/.test(document.querySelector("#retourCorrection").innerText), { timeout: 20000 }).catch(() => {});
  ok(await pr.$eval("#retourCorrection", (x) => !/Tout est juste/.test(x.innerText)), `${e.id} : copie de départ non validée`);
  await pr.evaluate((r) => window.__zoneTheorie.restaurer(r), reponsesParfaites(taches, E, e.id)); await wait(400);
  await capture(pr, e.id + "-rempli", "main");
  await pr.evaluate(() => { document.querySelector("#retourCorrection").innerHTML = ""; });
  await pr.click("#boutonVerifier");
  await pr.waitForFunction(() => /Tout est juste/i.test(document.querySelector("#retourCorrection").innerText), { timeout: 30000 }).catch(() => {});
  ok(await pr.$eval("#retourCorrection", (x) => /Tout est juste/i.test(x.innerText)), `${e.id} : validé (${e.type}) ` + (await pr.$eval("#retourCorrection", (x) => x.innerText.slice(0, 160).replace(/\n/g, " "))));
  await net(pr, e.id);
}

// Vrais clics : chaque activité se fait entièrement à la souris
if (PARTIES.includes("clics")) {
  const tache = (id, type) => lire(id).taches.find((x) => x.type === type);
  const correct = async (t) => E.gradeTask(t, await pr.evaluate((i) => window.__zoneTheorie.valeurs()[i], t.id)).ok;
  const lecture = await (async () => { await ouvrir(pr, "prj-01-e2"); return pr.evaluate(() => typeof window.__zoneTheorie.valeurs); })();
  if (lecture !== "function") ok(false, "zone d'activités : valeurs() absente");
  else {
    let t = tache("prj-01-e2", "canevas");
    for (const [f, r] of Object.entries(t.solution)) { await pr.click(`[data-fiche="${f}"]`); await pr.click(`[data-poser="${r}"]`); }
    ok(await correct(t), "canevas rempli au clic");
    await ouvrir(pr, "prj-05-e1"); t = tache("prj-05-e1", "espace");
    for (const [id, s] of Object.entries(t.solution.taches)) for (const c of ["qui", "testeur"]) await pr.select(`select[data-champ="${c}"][data-tache="${id}"]`, s[c]);
    ok(await correct(t), "répartition faite avec les listes"); await capture(pr, "clic-tableau", ".esp");
    await ouvrir(pr, "prj-05-e2"); t = tache("prj-05-e2", "espace");
    for (const [id, s] of Object.entries(t.solution.taches)) await pr.click(`tr[data-tache="${id}"] [data-seance="${s.seance}"]`);
    await wait(200); ok(await correct(t), "planning posé au clic"); ok((await pr.$$(".esp-fleches path")).length === 3, "Gantt : trois flèches de dépendance"); await capture(pr, "clic-gantt", ".esp");
    await ouvrir(pr, "prj-06-e1"); t = tache("prj-06-e1", "espace");
    for (const [id, s] of Object.entries(t.solution.taches)) for (let k = ["afaire", "encours", "entest", "fait"].indexOf(s.etat); k > 0; k--) await pr.click(`[data-avance="${id}"]`);
    ok(await correct(t), "cartes avancées de colonne en colonne");
    await ouvrir(pr, "prj-06-e2"); t = tache("prj-06-e2", "espace");
    for (const [id, s] of Object.entries(t.solution.taches)) if (s.rappel) await pr.click(`tr[data-tache="${id}"] [data-seance="${s.rappel}"]`);
    await pr.click('[data-vue="journal"]');
    for (const x of t.solution.journal) { await pr.select('[data-champ="genre"]', x.genre); await pr.select('[data-champ="tacheNote"]', x.tache); await pr.type(".esp-formulaire textarea", x.texte); await pr.click(".esp-ajouter"); }
    ok(await correct(t), "rappels et journal de bord saisis"); await capture(pr, "clic-journal", ".esp");
    await ouvrir(pr, "prj-05-e3"); t = tache("prj-05-e3", "chantier");
    for (const tour of t.solution.tours) { for (const [m, x] of Object.entries(tour)) await pr.select(`select[data-choix="${m}"]`, x); await pr.click(".cha-jouer"); }
    ok(await correct(t) && await pr.$eval(".cha-fin", (x) => /or/.test(x.textContent)), "chantier conduit jusqu'à la médaille d'or"); await capture(pr, "clic-chantier", ".cha");
    // Produits : le comportement annoncé dans les critères est bien celui du produit
    await ouvrir(pr, "prj-07-e1");
    await pr.click('[data-plus="1"]'); ok(/1,50/.test(await pr.$eval(".prd-total", (x) => x.textContent)), "borne : le défaut du total s'observe");
    await pr.click('[data-geste="annuler"]'); await pr.click('[data-geste="commander"]'); ok(/Ticket/.test(await pr.$eval(".prd-message", (x) => x.textContent)), "borne : la commande vide passe");
    for (let k = 0; k < 3; k++) await pr.click('[data-plus="0"]'); ok(/9,45/.test(await pr.$eval(".prd-total", (x) => x.textContent)), "borne : la remise s'applique");
    for (let k = 0; k < 3; k++) await pr.click('[data-plus="0"]'); ok(/Maximum 5/.test(await pr.$eval(".prd-message", (x) => x.textContent)), "borne : cinq exemplaires au plus");
    await ouvrir(pr, "prj-07-e2");
    const aller = async (l) => { for (const d of l) await pr.click(`[data-dir="${d}"]`); };
    const jeu = () => pr.$eval(".prd-jeu", (x) => x.innerText);
    for (let essai = 0; essai < 6 && !/Gagné/.test(await jeu()); essai++) { await aller(["bas", "bas", "bas", "bas", "droite", "droite", "droite", "droite", "droite", "droite"]); }
    const fin = await jeu(); ok(/Gagné/.test(fin) && /Clés : 2/.test(fin), "jeu : la porte s'ouvre avec deux clés " + fin.slice(0, 60).replace(/\n/g, " "));
    await pr.click('[data-geste="nouvelle"]'); ok(/Score : 20/.test(await jeu()), "jeu : la nouvelle partie garde un score"); await capture(pr, "clic-jeu", ".rec");
  }
}

// Espace d'équipe : deux élèves dans le même navigateur (deux onglets, deux sessions), puis le professeur
if (PARTIES.includes("equipe")) {
  const ctx = await b.createBrowserContext(), a = await page(1366, { ctx, ouverte: true });
  await login(a, "DEMO-ELV1"); await a.goto(B + "#/projet/equipe"); await a.waitForSelector("#equCreer", { timeout: 15000 });
  await net(a, "accueil de l'espace d'équipe");
  await a.type("#equNouveauNom", "Panique à la cantine"); await a.click("#equCreer button"); await a.waitForSelector("#equCode", { timeout: 10000 });
  const code = await a.$eval("#equCode", (x) => x.textContent);
  const lundi = new Date(Date.now() - 8 * 86400000), iso = `${lundi.getFullYear()}-${String(lundi.getMonth() + 1).padStart(2, "0")}-${String(lundi.getDate()).padStart(2, "0")}`;
  await a.$eval("#equDebut", (x, v) => { x.value = v; }, iso); await a.click("#equReglages button[type=submit]"); await wait(300); await capture(a, "equipe-membres");
  await a.click('[data-panneau="cahier"]'); await a.type('[data-texte="contexte"]', "Les visiteurs passent trop vite devant la salle."); await a.type('[data-texte="final"]', "Un jeu au clavier avec trois clés."); await wait(1600);
  await net(a, "équipe : cahier"); await capture(a, "equipe-cahier");
  await a.click('[data-panneau="taches"]');
  for (const [nom, d] of [["Dessiner le plan de la cantine", 1], ["Programmer le déplacement", 2], ["Enregistrer les sons", 1]]) { await a.type("#equTacheNom", nom); await a.$eval("#equTacheDuree", (x, v) => { x.value = v; x.dispatchEvent(new Event("input", { bubbles: true })); }, String(d)); await a.click("#equAjoutTache button"); await wait(100); }
  ok((await a.$$(".esp-carte")).length === 3, "équipe : trois tâches ajoutées");
  const ids = await a.$$eval(".esp-carte", (x) => x.map((y) => y.dataset.tache));
  await a.click(`[data-editer="${ids[1]}"]`); await a.click(`#equEdition input[value="${ids[0]}"]`); await a.click("#equEdition button[type=submit]"); await wait(100);
  await a.select(`select[data-champ="qui"][data-tache="${ids[0]}"]`, "m1"); await a.click(`[data-avance="${ids[0]}"]`);
  await a.click('[data-vue="gantt"]'); await a.click(`tr[data-tache="${ids[0]}"] [data-seance="1"]`); await a.click(`tr[data-tache="${ids[1]}"] [data-seance="2"]`);
  await a.click('[data-outil="rappel"]'); await a.click(`tr[data-tache="${ids[2]}"] [data-seance="2"]`); await wait(300);
  ok(await a.$eval("#equRappels", (x) => /aurait dû finir/.test(x.textContent) && /Rappel/.test(x.textContent)), "équipe : retard et rappel signalés");
  await net(a, "équipe : Gantt"); await capture(a, "equipe-gantt");
  await a.waitForFunction(() => /enregistré/.test(document.querySelector("#equEnvoi").textContent) && !/Pas encore/.test(document.querySelector("#equEnvoi").textContent), { timeout: 10000 }).catch(() => {});
  ok(/✔/.test(await a.$eval("#equEnvoi", (x) => x.textContent)), "équipe : tout est enregistré");
  // Second élève
  const c = await page(390, { ctx, ouverte: true }); await login(c, "DEMO-ELV2"); await c.goto(B + "#/projet/equipe"); await c.waitForSelector("#equRejoindre", { timeout: 15000 });
  await c.type("#equRejoindreCode", code); await c.click("#equRejoindre button"); await c.waitForSelector("#equTete", { timeout: 10000 }).catch(() => {});
  ok(!!(await c.$("#equTete")), "second élève : équipe rejointe avec le code");
  for (const k of ["cahier", "taches", "controle", "bilan", "equipe"]) { await c.click(`[data-panneau="${k}"]`); await wait(250); await net(c, "équipe à 390 px : " + k); await capture(c, "equipe-tel-" + k); }
  await c.click('[data-panneau="controle"]'); await c.type("#equCritere", "La porte s'ouvre avec trois clés"); await c.click("#equAjoutCritere button"); await wait(200);
  ok((await c.$$("[data-critere]")).length === 1, "second élève : critère ajouté");
  await c.click('[data-panneau="bilan"]'); await c.select("#equMode", "demo"); await c.type('[data-texte="marche"]', "Les tests croisés ont été utiles."); await wait(2500);
  await a.bringToFront(); await a.reload(); await a.waitForSelector("#equTete", { timeout: 15000 }); await a.click('[data-panneau="bilan"]');
  ok(/tests croisés/.test(await a.$eval('[data-texte="marche"]', (x) => x.value)), "premier élève : il voit le travail du second"); await capture(a, "equipe-bilan");
  await a.click('[data-panneau="cahier"]'); ok(/visiteurs/.test(await a.$eval('[data-texte="contexte"]', (x) => x.value)), "premier élève : son cahier est gardé");
  const d = await page(1366, { ctx }); await login(d, "DEMO-PROF-2026"); await d.goto(B + "#/projet/equipe"); await d.waitForSelector("[data-equipe]", { timeout: 15000 }); await net(d, "professeur : liste des équipes"); await capture(d, "equipe-prof-liste");
  await d.click("[data-equipe]"); await d.waitForSelector("#equTexteProf"); ok(await d.$eval('[data-texte="contexte"]', (x) => x.disabled), "professeur : lecture seule");
  await d.type("#equTexteProf", "Beau départ. Pensez à la marge."); await d.click("#equCommenter"); await wait(800); await net(d, "professeur : un projet"); await capture(d, "equipe-prof");
  await a.bringToFront(); await a.reload(); await a.waitForSelector("#equTete", { timeout: 15000 }); ok(!!(await a.$("#equCommentaire")), "élève : commentaire du professeur affiché");
}

await pr.goto(B + "#/projet/album"); await wait(2000);
ok(await pr.evaluate(() => document.body.innerText.includes("Album")), "album"); await net(pr, "album"); await capture(pr, "album");

if (PARTIES.includes("tel")) {
  const tel = await page(390); await login(tel, "DEMO-PROF-2026");
  await tel.goto(B + "#/projet"); await wait(1200); await net(tel, "390 px parcours");
  for (const e of etapes.filter((x) => x.type !== "sommatif" && SEULEMENT.test(x.id))) {
    await tel.goto(B + `#/projet/${e.type === "lecon" ? "lecon" : "exercice"}/${e.id}`); await wait(1300); await net(tel, "390 px " + e.id);
    if (e.type !== "lecon") { const t = e.type === "formatif" ? (source[e.id] || {}).taches : lire(e.id).taches; if (t) { await tel.evaluate((r) => window.__zoneTheorie.restaurer(r), reponsesParfaites(t, E, e.id)); await wait(250); await net(tel, "390 px " + e.id + " rempli"); } }
    await capture(tel, "tel-" + e.id, "main");
  }
}
ok(erreurs.length === 0, "aucune erreur JavaScript " + erreurs.slice(0, 3).join(" | "));
await b.close();
console.log(echecs ? `${echecs} échec(s)` : "Planète Projet : parcours réussi");
process.exitCode = echecs ? 1 : 0;
