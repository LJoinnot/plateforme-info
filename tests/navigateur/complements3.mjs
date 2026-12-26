// Chapitres ajoutés en 3e (recherche, comptes, extensions, montage, logiciels combinés, bases, couleurs, caractères) dans le vrai site :
// leçons et démonstrations jouées jusqu'au bout, exercices validés par leurs réponses parfaites, sommatifs 2, à 1366 et 390 px, sans débordement.
// Lancer d'abord : node tools/dev-server.js 8080   puis : node tests/navigateur/complements3.mjs   (CAPTURES=dossier pour les images)
import puppeteer from "puppeteer-core";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const E = require("../../modules/theorie/js/moteur/theorie-engine.js");
const { reponsesParfaites } = require("../aide-theorie.js");
const B = process.env.BASE || "http://localhost:8080/?demo";
const DOSSIER = process.env.COMPLEMENTS3 || "/mnt/project-files/corriges/complements3";
const CAPTURES = process.env.CAPTURES || "", SEUL = process.env.SEUL || "";
const lire = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const source = { ...lire(`${DOSSIER}/complements3-formatifs.json`), ...lire(`${DOSSIER}/complements3-web-formatifs.json`) };
const PLANETES = [["logiciels", "logiciels", ["log-06", "log-07"]], ["materiel", "materiel", ["mat-06", "mat-07"]], ["presentations", "presentations", ["dia-06"]], ["html-css", "web", ["web-08", "web-09", "web-10", "web-11"]]];
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/opt/pw-browsers/chromium", args: ["--no-sandbox"], protocolTimeout: 120000 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let echecs = 0, reussis = 0;
const ok = (cond, msg) => { if (!cond) { echecs++; console.error("ÉCHEC : " + msg); } else reussis++; };
const erreurs = [];
const verif = () => {
  const out = [];
  document.querySelectorAll("body *").forEach((e) => {
    const s = getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden" || !e.offsetParent && s.position !== "fixed") return;
    if (e.closest("svg") || e.closest(".defilement-horizontal") || e.closest(".cm-editor") || e.closest(".tableau-defile")) return;
    if (/^(pre|code)$/i.test(e.tagName) && /auto|scroll/.test(s.overflowX)) return;
    if (e.scrollWidth > e.clientWidth + 2 && s.overflowX === "visible" && e.clientWidth > 0) out.push(e.tagName + "." + e.className + " " + e.scrollWidth + ">" + e.clientWidth);
  });
  if (document.documentElement.scrollWidth > window.innerWidth + 2) out.push("page plus large que l'écran");
  return out;
};
async function page(w) {
  const ctx = await b.createBrowserContext(), p = await ctx.newPage();
  await p.setViewport({ width: w, height: 860 });
  await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  p.on("pageerror", (e) => erreurs.push(e.message));
  return p;
}
async function login(p, code) { await p.goto(B); await p.waitForSelector("#champCode"); await p.type("#champCode", code); await p.click("#boutonConnexion"); await p.waitForFunction(() => !document.querySelector("#champCode"), { timeout: 10000 }); await wait(500); }
const capture = async (p, nom) => { if (CAPTURES) await p.screenshot({ path: `${CAPTURES}/${nom}.png`, fullPage: true }); };
const sansDebordement = async (p, nom) => { const d = await p.evaluate(verif); ok(d.length === 0, `${nom} : débordement ${d.slice(0, 3).join(" | ")}`); };

for (const largeur of (process.env.LARGEURS || "1366,390").split(",").map(Number)) {
  const pr = await page(largeur); await login(pr, "DEMO-PROF-2026");
  for (const [dossier, route, chapitres] of PLANETES) {
    const cat = lire(`modules/${dossier}/contenu/catalogue.json`);
    await pr.goto(B + "#/" + route); await wait(1200); await sansDebordement(pr, `${largeur} ${route}`);
    for (const e of cat.modules.filter((m) => chapitres.includes(m.id)).flatMap((m) => m.etapes)) {
      if (SEUL && !e.id.includes(SEUL)) continue;
      const nom = `${largeur}-${e.id}`, ex = lire(`modules/${dossier}/contenu/${e.id}.json`);
      if (e.type === "lecon") {
        await pr.goto(B + `#/${route}/lecon/${e.id}`); await pr.waitForSelector("#vueLecon", { timeout: 15000 }).catch(() => {}); await wait(500);
        await sansDebordement(pr, nom);
        const casse = await pr.$$eval("#vueLecon img", (x) => x.filter((i) => !i.complete || !i.naturalWidth).length); ok(casse === 0, `${nom} : image introuvable`);
        ok(!!(await pr.$("#boutonDemo")), `${nom} : pas de démonstration`);
        if (await pr.$("#boutonDemo")) {
          await pr.click("#boutonDemo");
          const derniere = ex.demo.etapes[ex.demo.etapes.length - 1].texte.split("<")[0].slice(0, 25).trim();
          await pr.waitForFunction((t) => document.querySelector("#vueLecon").innerText.includes(t), { timeout: 70000 }, derniere).catch(() => ok(false, `${nom} : la démonstration ne va pas au bout`));
          await wait(300); await sansDebordement(pr, `${nom} (démo)`);
        }
        await capture(pr, nom);
        continue;
      }
      await pr.goto(B + `#/${route}/exercice/${e.id}`);
      if (dossier === "html-css" && e.moteur !== "theorie") { // page à coder : testée par web-parcours.mjs, ici seulement l'affichage
        await pr.waitForFunction(() => window.__editeurWeb && document.querySelector("#boutonVerifier"), { timeout: 20000 }).catch(() => ok(false, `${nom} : éditeur absent`));
        await wait(600); await sansDebordement(pr, nom); await capture(pr, nom); continue;
      }
      await pr.waitForFunction(() => window.__zoneTheorie && document.querySelector("#boutonVerifier"), { timeout: 20000 }).catch(() => {});
      await wait(400); await sansDebordement(pr, nom);
      ok(await pr.evaluate(() => { const o = document.querySelector(".octet-rangee"); return !o || getComputedStyle(o).display === "grid"; }), `${nom} : feuille de style de l'octet non chargée`);
      const taches = (source[e.id] || ex).taches;
      if (e.type === "formatif") {
        await pr.click("#boutonVerifier"); await wait(900);
        ok(await pr.$eval("#retourCorrection", (x) => x.innerText.length > 5 && !/Tout est juste/.test(x.innerText)), `${nom} : copie vide refusée`);
      }
      // Arbre d'un site dessiné comme le fait l'élève : une page, puis la page du dessus
      for (const t of taches.filter((x) => x.type === "arbre")) {
        const zone = `[data-tache="${t.id}"] `, clic = (s) => pr.$eval(zone + s, (x) => x.click());
        const etage = (i) => (t.solution[i] === -1 ? 0 : 1 + etage(t.solution[i]));
        for (const i of t.pages.map((_, k) => k).filter((k) => t.solution[k] !== null).sort((a, c) => etage(a) - etage(c))) {
          await clic(`.arbre-page[data-page="${i}"]`);
          await clic(t.solution[i] === -1 ? ".arbre-place" : `.arbre-dessin .arbre-page[data-page="${t.solution[i]}"]`);
        }
        const r = JSON.parse(JSON.stringify(await pr.evaluate(() => window.__zoneTheorie.valeurs())));
        ok(E.gradeTask(t, r[t.id]).ok, `${nom} ${t.id} : arbre dessiné au clic ${JSON.stringify(r[t.id])}`);
        const racine = t.solution.indexOf(-1), fille = t.solution.indexOf(racine);
        await clic(`.arbre-page[data-page="${racine}"]`); await clic(`.arbre-page[data-page="${fille}"]`);
        ok(await pr.$eval(zone + ".aide-activite", (x) => x.textContent.startsWith("Impossible")), `${nom} ${t.id} : une page ne va pas sous sa propre branche`);
        await clic(`.arbre-page[data-page="${racine}"]`); await clic(".arbre-retirer");
        ok(await pr.$$eval(zone + ".arbre-dessin .arbre-page", (x) => x.length) === 0, `${nom} ${t.id} : retirer l'accueil vide l'arbre`);
      }
      await pr.evaluate((r) => window.__zoneTheorie.restaurer(r), reponsesParfaites(taches, E, e.id)); await wait(300);
      const g = E.gradeAll(taches, JSON.parse(JSON.stringify(await pr.evaluate(() => window.__zoneTheorie.valeurs()))));
      ok(g.score === g.max, `${nom} : réponses gardées par les activités ${g.score}/${g.max}`);
      await capture(pr, nom);
      await pr.click("#boutonVerifier");
      await pr.waitForFunction(() => /Tout est juste|réussi/i.test(document.querySelector("#retourCorrection").innerText), { timeout: 15000 }).catch(() => ok(false, `${nom} : pas validé`));
      await sansDebordement(pr, `${nom} (corrigé)`);
    }
  }
  if (SEUL && SEUL !== "eval") continue; // SEUL=eval : seulement les sommatifs
  // Sommatifs 2 : ouverts par le professeur, rendus par un élève
  for (const [i, idS] of ["log-eval-s2", "mat-eval-s2", "web-eval-s2", "dia-eval-s2", "web-eval-s3"].entries()) {
    await pr.goto(B + "#/prof"); await pr.waitForSelector("#boutonOuvrir, #boutonFermer");
    if (await pr.$("#boutonFermer")) { await pr.click("#boutonFermer"); await pr.waitForSelector("#boutonOuvrir", { timeout: 15000 }); }
    await pr.select("#profChoixEpreuve", idS);
    await pr.evaluate(() => { const c = document.querySelector("#profCodeEpreuve"); if (c && c.checked) c.click(); const d = new Date(Date.now() + 30 * 60000), p = (n) => String(n).padStart(2, "0"); document.querySelector("#profFin").value = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; });
    await pr.click("#boutonOuvrir"); await pr.waitForSelector("#modaleOk"); await pr.click("#modaleOk"); await wait(1200);
    const el = await pr.browserContext().newPage(); await el.setViewport({ width: largeur, height: 860 });
    await el.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]); el.on("pageerror", (e) => erreurs.push(e.message));
    await login(el, i % 2 ? "DEMO-ELV2" : "DEMO-ELV1");
    await el.goto(B + "#/sommatif"); await el.waitForSelector("#boutonCommencer", { timeout: 20000 }).catch(() => {});
    ok(!!(await el.$("#boutonCommencer")), `${largeur} ${idS} : épreuve annoncée`);
    if (!(await el.$("#boutonCommencer"))) { await capture(el, `${largeur}-${idS}-echec`); await el.close(); continue; }
    await el.click("#boutonCommencer");
    if (source[idS].moteur !== "theorie" && idS.startsWith("web-")) { // site libre : l'élève part d'une page vide et rend un site complet
      await el.waitForFunction(() => window.__editeurWeb && document.querySelector("#sommatifTableur .cm-editor"), { timeout: 20000 }).catch(() => ok(false, `${largeur} ${idS} : éditeur absent`));
      await sansDebordement(el, `${largeur} ${idS}`); await capture(el, `${largeur}-${idS}`);
      await el.evaluate((x) => window.__editeurWeb.remplacerTout(x), source[idS].solution); await wait(500);
      await el.click("#boutonRendre"); await el.waitForSelector("#modaleOk"); await el.click("#modaleOk");
      await el.waitForSelector("#sommatifConfirmation", { timeout: 20000 }).catch(() => {});
      ok(await el.evaluate((id) => new RegExp(id + '",20,20').test(JSON.stringify((JSON.parse(localStorage.getItem("plateforme-calc:demo:classeur") || "{}").feuilles || {})["Web - Sommatif"] || [])), idS), `${largeur} ${idS} : copie notée 20/20`);
      await el.close(); continue;
    }
    await el.waitForFunction(() => window.__zoneTheorie && document.querySelector(".sommatif-theorie .activite"), { timeout: 20000 }).catch(() => {});
    ok(!!(await el.$(".sommatif-theorie .activite")), `${largeur} ${idS} : activités affichées`);
    await sansDebordement(el, `${largeur} ${idS}`);
    await el.evaluate((r) => window.__zoneTheorie.restaurer(r), reponsesParfaites(source[idS].taches, E, idS)); await wait(500);
    const g = E.gradeAll(source[idS].taches, JSON.parse(JSON.stringify(await el.evaluate(() => window.__zoneTheorie.valeurs()))));
    ok(g.score === 20, `${largeur} ${idS} : ${g.score}/20`);
    await capture(el, `${largeur}-${idS}`); await el.close();
  }
}
ok(erreurs.length === 0, "erreurs JavaScript : " + [...new Set(erreurs)].join(" | "));
console.log(`${reussis} vérifications réussies, ${echecs} échec(s)`);
await b.close();
process.exitCode = echecs ? 1 : 0;
