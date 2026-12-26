// Galaxie des 4e (Programmation par blocs, Python de l'éditeur, Python, Sécurité) dans le vrai site (mode démonstration) :
// galaxie visible du professeur seulement tant que les planètes sont masquées, leçons animées, ateliers (blocs, Python, console),
// entraînements et formatifs réussis avec les programmes de référence (privés), traduction blocs → Python, albums, débordements.
// Compléments de l'audit du 26/12 : plan de sauvegarde réglé liste par liste (missions budget), contrôle final d'un produit face au
// cahier des charges, programmes à corriger (les trois familles d'erreurs) ; aucun programme de départ ne rapporte de points.
// Lancer d'abord : node tools/dev-server.js   puis : node tests/navigateur/galaxie4.mjs
import puppeteer from "puppeteer-core";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const E = require("../../modules/theorie/js/moteur/theorie-engine.js");
const { reponsesParfaites, SOLUTIONS_PROGRAMMES } = require("../aide-theorie.js");
const B = process.env.BASE || "http://localhost:8080/?demo";
const CAPTURES = process.env.CAPTURES || "";
const SOURCE = process.env.GALAXIE4_FORMATIFS || "/mnt/project-files/corriges/galaxie4-formatifs.json";
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/opt/pw-browsers/chromium", args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"], protocolTimeout: 180000 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let echecs = 0;
const ok = (cond, msg) => { if (!cond) { echecs++; console.error("ÉCHEC : " + msg); } else console.log("✔ " + msg); };
const verif = () => {
  const out = [];
  document.querySelectorAll("body *").forEach((e) => {
    const s = getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden" || !e.offsetParent && s.position !== "fixed") return;
    if (e.closest("svg") || e.closest(".defilement-horizontal") || e.closest(".cm-editor") || e.closest(".ap-blockly")) return;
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
const MODULES = [["blocs", "blo", "Programmation par blocs", "programmation/contenu/blocs"], ["python-editeur", "mpy", "Python de l'éditeur", "programmation/contenu/python-editeur"],
  ["python", "pyt", "Python", "programmation/contenu/python"], ["securite", "sec", "Sécurité", "securite/contenu"]];
const FILTRE = (process.env.MODULES || "").split(",").filter(Boolean);
const ETATS = Object.fromEntries(JSON.parse(fs.readFileSync("modules/modules.json", "utf8")).modules.map((m) => [m.id, m.etat]));
const source = fs.existsSync(SOURCE) ? JSON.parse(fs.readFileSync(SOURCE, "utf8")) : {};
const reponses = (taches, id) => reponsesParfaites(taches, E, id);

// Élève : tant que les 4 planètes sont masquées, aucune galaxie des 4e
const el = await page();
await login(el, "DEMO-ELV1");
await el.goto(B + "#/accueil"); await wait(1200);
const masquees = MODULES.every(([r]) => ETATS[r] === "masque");
if (masquees) {
  ok(!(await el.$('.galaxie-onglet[data-annee="4e"]')), "élève : pas d'onglet « Galaxie des 4e » tant que les planètes sont masquées");
  for (const [r] of MODULES) ok(!(await el.$(`a[href="#/${r}"]`)), `élève : aucun lien vers #/${r}`);
}

// Professeur : la galaxie des 4e et ses 4 planètes
const pr = await page();
await login(pr, "DEMO-PROF-2026");
await pr.goto(B + "#/accueil"); await wait(1200);
ok(!!(await pr.$('.galaxie-onglet[data-annee="4e"]')), "prof : onglet « Galaxie des 4e »");
await pr.click('.galaxie-onglet[data-annee="4e"]'); await wait(1500);
for (const [r] of MODULES) ok(!!(await pr.$(`a[href="#/${r}"]`)), `prof : planète vers #/${r}`);
ok((await pr.evaluate(verif)).length === 0, "galaxie des 4e sans débordement");
await capture(pr, "galaxie-4e");

// Traduction blocs → Python : les programmes des démonstrations, traduits dans le navigateur, s'exécutent comme prévu
await pr.goto(B + "#/blocs/exercice/blo-01-e1"); await pr.waitForSelector(".ap-blockly .blocklySvg, .blocklySvg", { timeout: 30000 }).catch(() => {});
await wait(800);
const departsPrives = Object.entries(source).flatMap(([id, ex]) => (ex.taches || []).filter((x) => x.type === "programme" && x.langage === "blocs" && x.depart && x.depart.blocks).map((x) => ({ cle: id + "/" + x.id, depart: x.depart })));
const traductions = await pr.evaluate(async (prives) => {
  const { versPython } = await import("./modules/programmation/js/blocs.js");
  const B_ = window.Blockly; const div = document.createElement("div"); div.style.cssText = "position:absolute;left:-5000px;width:800px;height:600px"; document.body.append(div);
  const ws = B_.inject(div, { readOnly: true });
  const out = {};
  const cat = await (await fetch("modules/programmation/contenu/blocs/catalogue.json")).json();
  const etapes = cat.modules.flatMap((m) => m.etapes);
  for (const e of etapes.filter((x) => x.type === "lecon")) {
    const l = await (await fetch("modules/programmation/contenu/blocs/" + e.id + ".json")).json();
    if (!l.demo || l.demo.type !== "programme") continue;
    ws.clear(); B_.serialization.workspaces.load(l.demo.depart, ws);
    out[e.id] = versPython(ws).code;
  }
  // Programmes de départ des entraînements (dont les programmes à déboguer) : ils se chargent et se traduisent tous
  const departs = {};
  for (const e of etapes.filter((x) => x.type === "entrainement")) {
    const ex = await (await fetch("modules/programmation/contenu/blocs/" + e.id + ".json")).json();
    for (const t of ex.taches.filter((x) => x.type === "programme" && x.langage === "blocs" && x.depart && x.depart.blocks)) {
      try { ws.clear(); B_.serialization.workspaces.load(t.depart, ws); departs[e.id + "/" + t.id] = { code: versPython(ws).code, blocs: ws.getAllBlocks(false).length, monde: t.monde || {} }; }
      catch (err) { departs[e.id + "/" + t.id] = { erreur: String(err) }; }
    }
  }
  // Programmes de départ des formatifs et du sommatif (source privée, jamais dans le dépôt)
  const epreuves = {};
  for (const x of prives) { try { ws.clear(); B_.serialization.workspaces.load(x.depart, ws); epreuves[x.cle] = { code: versPython(ws).code }; } catch (err) { epreuves[x.cle] = { erreur: String(err) }; } }
  ws.dispose(); div.remove();
  return { demos: out, departs, epreuves };
}, departsPrives);
const A = require("../../modules/programmation/js/moteur/astro-python.js");
global.AstroPython = A;
const attendu = {
  "blo-01-l1": (m) => m.monde.affichages.map((a) => String(a.valeur)).slice(0, 3).join() === "Salut,HEART,SMALL_HEART",
  "blo-02-l1": (m) => m.monde.affichages.map((a) => String(a.valeur)).join() === "HAPPY,25",
  "blo-03-l1": (m) => m.monde.affichages.map((a) => String(a.valeur)).join() === "0,1,2,SAD,3,HAPPY",
  "blo-04-l1": (m) => m.monde.instantanes.some((x) => x.g.slice(10, 15) === "99999") && m.monde.affichages.filter((a) => a.valeur === "HEART").length === 3,
  "blo-06-l1": (m) => m.monde.radioEnvois.map((x) => x.groupe + ":" + x.valeur).join() === "7:1" && m.monde.affichages.map((a) => String(a.valeur)).join() === "YES,HEART,NO" && m.monde.sons.length === 1,
  "blo-07-l1": (m) => m.monde.rover.collisions === 0 && m.monde.rover.vg === 0 && m.monde.rover.zones["pres-du-mur"] !== undefined,
  "blo-08-l1": (m) => !m.monde.drone.crash && !m.monde.drone.enVol && m.monde.drone.balises.balise !== undefined && Math.hypot(m.monde.drone.x - 360, m.monde.drone.y - 120) <= 30,
};
const scenarios = { "blo-06-l1": { evenements: [{ t: 300, bouton: "A" }, { t: 2000, radio: 1 }, { t: 4000, radio: 5 }], duree: 6000 }, "blo-02-l1": { capteurs: { temperature: 25 }, evenements: [{ t: 100, bouton: "A" }, { t: 1500, bouton: "B" }] }, "blo-03-l1": { evenements: [{ t: 2000, bouton: "A" }, { t: 3500, bouton: "A" }, { t: 5000, bouton: "B" }, { t: 6500, bouton: "A" }, { t: 8000, bouton: "B" }], duree: 10000 } };
ok(Object.keys(traductions.demos).join() === Object.keys(attendu).join(), "démonstrations de blocs : " + Object.keys(traductions.demos).join(", "));
for (const [id, code] of Object.entries(traductions.demos)) {
  const l = JSON.parse(fs.readFileSync(`modules/programmation/contenu/blocs/${id}.json`, "utf8"));
  const m = A.executer(code, { mode: "makecode", scenario: Object.assign({}, l.demo.monde || {}, scenarios[id] || {}) });
  const bon = !m.erreur && attendu[id](m);
  ok(bon, `${id} : blocs traduits en Python qui marche` + (bon ? "" : ` ${m.erreur ? m.erreur.texte() : ""} ${JSON.stringify(m.monde.affichages.map((a) => a.valeur))}\n${code}`));
}
{
  const ids = Object.keys(traductions.departs), rates = [];
  for (const id of ids) {
    const d = traductions.departs[id];
    if (d.erreur) { rates.push(id + " : " + d.erreur); continue; }
    if (!d.blocs) continue; // espace de travail vide : l'élève part de zéro
    const an = A.analyser(d.code);
    if (!an.ok) { rates.push(id + " : " + an.erreur); continue; }
    const m = A.executer(d.code, { mode: "makecode", scenario: Object.assign({ duree: 3000 }, d.monde) });
    if (m.erreur && !/boucle|temps/i.test(m.erreur.texte())) rates.push(id + " : " + m.erreur.texte());
  }
  ok(ids.length >= 20 && !rates.length, `${ids.length} programmes de départ en blocs chargés, traduits et exécutables ${rates.slice(0, 3).join(" | ")}`);
}
{
  // Rendre le programme de départ sans y toucher ne rapporte rien : une vérification déjà vraie au départ est une garde
  // (« le rover ne touche pas le mur », « garde la boucle »). Les programmes écrits en Python sont contrôlés par les tests node.
  const payants = []; let vus = 0;
  const controler = (cle, tache, d) => {
    if (!d || d.erreur) { payants.push(cle + " : " + ((d && d.erreur) || "pas de traduction")); return; }
    vus++;
    const r = E.gradeTask(tache, { code: d.code });
    if (r.ok || r.score > 0) payants.push(`${cle} : ${r.score} point(s) sur ${tache.points}`);
  };
  for (const cle of Object.keys(traductions.departs)) { const [id, tid] = cle.split("/"); controler(cle, JSON.parse(fs.readFileSync(`modules/programmation/contenu/blocs/${id}.json`, "utf8")).taches.find((x) => x.id === tid), traductions.departs[cle]); }
  for (const x of departsPrives) { const [id, tid] = x.cle.split("/"); controler(x.cle, source[id].taches.find((y) => y.id === tid), traductions.epreuves[x.cle]); }
  ok(vus >= 30 && !payants.length, `${vus} programmes de départ en blocs (entraînements${departsPrives.length ? ", formatifs, sommatif" : ""}) : aucun ne rapporte de points ${payants.slice(0, 4).join(" | ")}`);
}

for (const [route, pre, titre, dossier] of MODULES.filter(([r, p]) => !FILTRE.length || FILTRE.includes(r) || FILTRE.includes(p))) {
  const cat = JSON.parse(fs.readFileSync(`modules/${dossier}/catalogue.json`, "utf8"));
  const etapes = cat.modules.flatMap((m) => m.etapes);
  await pr.goto(B + "#/" + route); await wait(1500);
  ok(await pr.evaluate((t) => [...document.querySelectorAll("h1")].some((h) => h.textContent.includes(t)), titre), `${route} : parcours affiché`);
  ok((await pr.$$eval(".etape", (x) => x.length)) === etapes.length, `${route} : ${etapes.length} étapes`);
  for (const e of etapes.filter((x) => x.missions)) { // missions : contre la montre (rover, drone) ou contre le budget (plan de sauvegarde)
    const texte = await pr.$$eval(".etape", (l, titre) => (l.find((x) => x.textContent.includes(titre)) || { textContent: "" }).textContent, e.titre);
    const attendu = e.budget ? (e.missions > 1 ? `${e.missions} missions budget` : "mission budget") : (e.missions > 1 ? `${e.missions} missions chronométrées` : "mission chronométrée");
    ok(texte.includes("🏁 " + attendu) && (!e.budget || !/chronométrée/.test(texte)), `${route} : ${e.id} annonce « ${attendu} »`);
  }
  ok((await pr.evaluate(verif)).length === 0, `${route} : parcours sans débordement`);
  await capture(pr, route + "-parcours");
  for (const e of etapes) {
    if (e.type === "sommatif") continue;
    if (e.type === "lecon") {
      await pr.goto(B + `#/${route}/lecon/${e.id}`); await pr.waitForSelector("#vueLecon", { timeout: 15000 }); await wait(500);
      if (await pr.$("#boutonDemo")) {
        await pr.click("#boutonDemo"); await wait(6000);
        ok(await pr.evaluate(() => !!document.querySelector(".demo .atelier-prog, .demo svg, .demo-scene svg, .atelier-prog, .demo-scene .gt, .demo-scene .sys, .demo-scene .logi, .demo-scene .proj, .demo-scene .sauv")), `${e.id} : démonstration affichée`);
        await capture(pr, e.id);
      }
      const d = await pr.evaluate(verif); ok(d.length === 0, `${e.id} : leçon sans débordement ${d.slice(0, 3).join(" | ")}`);
      continue;
    }
    await pr.goto(B + `#/${route}/exercice/${e.id}`);
    await pr.waitForFunction(() => window.__zoneTheorie && document.querySelector("#boutonVerifier"), { timeout: 30000 }).catch(() => {});
    await wait(1500);
    const taches = e.type === "formatif" ? (source[e.id] || {}).taches : JSON.parse(fs.readFileSync(`modules/${dossier}/${e.id}.json`, "utf8")).taches;
    if (!taches) { ok(false, `${e.id} : corrigé privé introuvable (${SOURCE})`); continue; }
    const progs = taches.filter((x) => x.type === "programme");
    const logis = taches.filter((x) => x.type === "logigramme"); // chaque logigramme montre sa traduction dans un atelier en lecture seule
    const controles = taches.filter((x) => x.type === "projet" && x.controle && (!x.vues || x.vues.includes("controle"))); // contrôle final : le produit de l'équipe, dans un atelier en lecture seule
    ok(await pr.evaluate((n) => document.querySelectorAll(".atelier-prog").length === n, progs.length + logis.length + controles.length), `${e.id} : ${progs.length} atelier(s) de programmation` + (logis.length ? ` et ${logis.length} logigramme(s) traduit(s)` : "") + (controles.length ? ` et ${controles.length} produit(s) à contrôler` : ""));
    ok(await pr.evaluate((n) => document.querySelectorAll(".logi .logi-zone").length === n, logis.length), `${e.id} : ${logis.length} logigramme(s) à construire`);
    if (progs.some((x) => x.langage === "blocs")) ok(await pr.evaluate(() => !!document.querySelector(".atelier-prog .blocklySvg")), `${e.id} : éditeur par blocs affiché`);
    if (progs.some((x) => x.langage !== "blocs")) ok(await pr.evaluate(() => !!document.querySelector(".atelier-prog .cm-editor")), `${e.id} : éditeur Python affiché`);
    if (e.id.endsWith("-e1") || e.type === "formatif") await capture(pr, e.id + "-depart");
    if (!SOLUTIONS_PROGRAMMES && progs.length) { console.log(`(${e.id} : programmes de référence absents, correction non testée)`); continue; }
    if (e.type === "formatif") {
      await pr.click("#boutonVerifier");
      await pr.waitForFunction(() => /\d/.test(document.querySelector("#retourCorrection").innerText), { timeout: 20000 }).catch(() => {});
      ok(await pr.$eval("#retourCorrection", (x) => !/Tout est juste/.test(x.innerText) && x.innerText.length > 5), `${e.id} : copie de départ corrigée par le serveur, pas validée`);
    }
    // Réponses parfaites ; pour les blocs, le programme de référence remplace la traduction (la traduction est testée plus haut)
    const rep = reponses(taches, e.id);
    await pr.evaluate((r, codes) => {
      const z = window.__zoneTheorie; z.restaurer(r);
      z.blocs.forEach((bl) => { const a = bl.activite && bl.activite.atelier; if (a && a.langage === "blocs" && codes[bl.tache.id]) a.code = () => codes[bl.tache.id]; });
    }, rep, Object.fromEntries(progs.map((x) => [x.id, rep[x.id].code]))); await wait(500);
    // Exécuter le premier programme dans le simulateur (temps réel) : aucune erreur
    if (progs.length) { await pr.evaluate((idT) => { const b0 = document.querySelector(`section.activite[data-tache="${idT}"] .atelier-prog .ap-lancer`); b0 && b0.click(); }, progs[0].id); await wait(2500); }
    if (e.id.endsWith("-e1") || e.type === "formatif") await capture(pr, e.id + "-execution");
    const sansErreur = await pr.evaluate(() => !document.querySelector(".atelier-prog .ap-erreur"));
    ok(sansErreur, `${e.id} : programme de référence exécuté sans erreur ${sansErreur ? "" : await pr.$eval(".ap-erreur", (x) => x.textContent)}`);
    await pr.evaluate(() => { document.querySelector("#retourCorrection").innerHTML = ""; });
    await pr.click("#boutonVerifier");
    await pr.waitForFunction(() => /Tout est juste/i.test(document.querySelector("#retourCorrection").innerText), { timeout: 30000 }).catch(() => {});
    ok(await pr.$eval("#retourCorrection", (x) => /Tout est juste/i.test(x.innerText)), `${e.id} : validé (${e.type}) ` + (await pr.$eval("#retourCorrection", (x) => x.innerText.slice(0, 200))));
    const nbMissions = taches.filter((x) => x.medailles).length;
    if (nbMissions) {
      const med = await pr.$$eval(".retour-medaille", (x) => x.map((y) => y.innerText));
      const budget = taches.filter((x) => x.medailles && x.type === "sauvegarde").length; // missions budget : le coût du plan, pas le temps ; le plan de référence est le moins cher
      ok(med.length === nbMissions && med.every((x) => /Médaille (de bronze|d'argent|d'or)|Médaille/.test(x) && (/\d,\d s|\d s/.test(x) || /pour \d+ crédits/.test(x))), `${e.id} : ${nbMissions} mission(s) ${budget ? "budget" : "chronométrée(s)"} avec ${budget ? "coût" : "temps"} et médaille ${med.join(" | ").slice(0, 160)}`);
      if (budget) ok(med.filter((x) => /Médaille d'or : plan de sauvegarde bouclé pour \d+ crédits/.test(x)).length === budget, `${e.id} : le plan de référence décroche l'or`);
      ok(await pr.evaluate((n, m) => document.querySelectorAll(".ap-mission").length === n && document.querySelectorAll(".sauv-mission").length === m, nbMissions - budget, budget), `${e.id} : bandeau de mission dans ${budget ? "le plan de sauvegarde" : "l'atelier"}`);
      await capture(pr, e.id + "-medailles");
    }
    const d = await pr.evaluate(verif); ok(d.length === 0, `${e.id} : aucun débordement ${d.slice(0, 3).join(" | ")}`);
  }
  await pr.goto(B + `#/${route}/album`); await wait(2000);
  ok(await pr.evaluate(() => document.body.innerText.includes("Album")), `${route} : album`);
  ok((await pr.evaluate(verif)).length === 0, `${route} : album sans débordement`);
  await capture(pr, route + "-album");
}

// Corbeille de départ (sec-04-e2) avec les vrais boutons : vidée trop tôt, le rapport est perdu ; « Remettre comme au départ » ;
// puis restaurer le rapport, vider la corbeille : l'état obtenu est celui que le moteur attend.
if (!FILTRE.length || FILTRE.includes("securite") || FILTRE.includes("sec")) {
  const pc = await page(); // session neuve : l'exercice n'y a pas encore de réponse enregistrée
  await login(pc, "DEMO-PROF-2026");
  await pc.goto(B + "#/securite/exercice/sec-04-e2"); await wait(2500);
  const tache = JSON.parse(fs.readFileSync("modules/securite/contenu/sec-04-e2.json", "utf8")).taches.find((t) => t.type === "explorateur" && t.corbeille);
  await pc.evaluate(() => { const b = document.querySelector(".activite-avec-remise"); b.querySelector(".expl-volet-item.corbeille").click(); b.scrollIntoView({ block: "center" }); });
  await wait(300);
  await capture(pc, "securite-corbeille"); // la corbeille ouverte, avec ses 2 éléments
  const r = await pc.evaluate(async () => {
    const attendre = (ms) => new Promise((x) => setTimeout(x, ms));
    const bloc = document.querySelector(".activite-avec-remise"), sim = bloc.querySelector(".activite-simulateur");
    const bouton = (txt) => [...sim.querySelectorAll("button")].find((x) => x.textContent.includes(txt));
    const corbeille = () => sim.querySelector(".expl-volet-item.corbeille");
    const vider = async () => { corbeille().click(); await attendre(200); bouton("Vider la corbeille").click(); await attendre(200); document.querySelector("#modaleOk").click(); await attendre(200); };
    const out = { depart: corbeille().textContent };
    await vider(); out.videe = corbeille().textContent;
    bloc.querySelector(".remise-depart").click(); await attendre(300); out.remise = corbeille().textContent;
    corbeille().click(); await attendre(200);
    [...sim.querySelectorAll(".expl-liste > *")].find((x) => x.textContent.includes("rapport")).click(); await attendre(200);
    bouton("Restaurer").click(); await attendre(200); out.restaure = corbeille().textContent;
    await vider(); out.fin = corbeille().textContent;
    [...sim.querySelectorAll(".expl-volet-item")].find((x) => x.textContent.includes("Documents")).click(); await attendre(200);
    [...sim.querySelectorAll(".expl-liste > *")].find((x) => x.textContent.includes("Projet")).dispatchEvent(new MouseEvent("dblclick", { bubbles: true })); await attendre(200);
    out.projet = [...sim.querySelectorAll(".expl-liste > *")].map((x) => x.textContent).join(" ");
    return out;
  });
  ok(/\(2\)/.test(r.depart), "sec-04-e2 : la corbeille contient 2 éléments au départ");
  ok(!/\(/.test(r.videe) && /\(2\)/.test(r.remise), "sec-04-e2 : corbeille vidée trop tôt, puis « Remettre les fichiers comme au départ »");
  ok(/\(1\)/.test(r.restaure) && !/\(/.test(r.fin) && /rapport/.test(r.projet), "sec-04-e2 : rapport restauré à sa place, puis corbeille vidée");
  ok(E.gradeTask(tache, { fichiers: Object.assign({}, tache.depart, { "Documents/Projet/rapport.odt": "" }), corbeille: [] }).ok && !E.gradeTask(tache, { fichiers: tache.depart, corbeille: [] }).ok,
    "sec-04-e2 : le moteur valide « restauré puis vidé » et refuse « vidé sans restaurer »");
  // Brouillon : un dossier jeté, la page quittée puis rouverte, il se restaure avec ses fichiers
  const outils = `const attendre = (ms) => new Promise((x) => setTimeout(x, ms));
    const bloc = document.querySelector(".activite-avec-remise"), sim = bloc.querySelector(".activite-simulateur");
    const bouton = (txt) => [...sim.querySelectorAll("button")].find((x) => x.textContent.includes(txt));
    const corbeille = () => sim.querySelector(".expl-volet-item.corbeille");
    const ligne = (txt) => [...sim.querySelectorAll(".expl-liste > *")].find((x) => x.textContent.includes(txt));
    const volet = (txt) => [...sim.querySelectorAll(".expl-volet-item")].find((x) => x.textContent.includes(txt));`;
  const jete = await pc.evaluate(`(async () => { ${outils}
    bloc.querySelector(".remise-depart").click(); await attendre(300);
    volet("Documents").click(); await attendre(200);
    ligne("Projet").click(); await attendre(200);
    bouton("Supprimer").click(); await attendre(900); // le brouillon s'écrit 400 ms après le dernier geste
    return corbeille().textContent; })()`);
  await pc.reload(); await wait(2500);
  const repris = await pc.evaluate(`(async () => { ${outils}
    const out = { corbeille: corbeille().textContent };
    corbeille().click(); await attendre(200);
    ligne("📁 Projet").click(); await attendre(200); // le dossier, pas le rapport (dont l'emplacement d'origine contient aussi « Projet »)
    bouton("Restaurer").click(); await attendre(200);
    volet("Documents").click(); await attendre(200);
    ligne("Projet").dispatchEvent(new MouseEvent("dblclick", { bubbles: true })); await attendre(200);
    out.projet = [...sim.querySelectorAll(".expl-liste > *")].map((x) => x.textContent).join(" ");
    return out; })()`);
  const repriseOk = /\(3\)/.test(jete) && /\(3\)/.test(repris.corbeille) && /schema/.test(repris.projet) && /notes/.test(repris.projet);
  ok(repriseOk, "sec-04-e2 : page rouverte, le dossier jeté se restaure avec ses fichiers" + (repriseOk ? "" : ` (corbeille : ${jete} puis ${repris.corbeille} ; dossier : ${repris.projet})`));
  await pc.close();
}

// Compléments du référentiel (unités 4, 5 et 8) : les trois simulateurs manipulés avec les vrais boutons, et pas seulement restaurés
const contenu = (dossier, id) => JSON.parse(fs.readFileSync(`modules/${dossier}/${id}.json`, "utf8"));
const valeurDe = (p, id) => p.evaluate((idT) => window.__zoneTheorie.blocs.find((x) => x.tache.id === idT).activite.valeur(), id);
const ouvrir = async (p, hash, sel) => { await p.goto(B + hash); await p.waitForSelector(sel, { timeout: 30000 }); await wait(1500); };
const etapesLogigramme = (arbre, chemin = []) => arbre.flatMap((n, i) => [[chemin.join("."), i, n.k, n.v || ""], ...["oui", "non", "corps"].flatMap((c) => (n[c] ? etapesLogigramme(n[c], [...chemin, i, c]) : []))]);
async function construireLogigramme(p, tache) { // comme l'élève : le + d'une flèche, le symbole, puis son texte
  const sel = `section.activite[data-tache="${tache.id}"] .logi `;
  for (const [chemin, position, k, v] of etapesLogigramme(tache.solution.arbre)) {
    await p.click(sel + `.logi-plus[data-chemin="${chemin}"][data-position="${position}"]`);
    await p.click(sel + `[data-ajouter="${k}"]`);
    if (v) await p.click(sel + `[data-texte="${v}"]`);
  }
  return sel;
}
if (!FILTRE.length || FILTRE.includes("python") || FILTRE.includes("pyt")) {
  const pl = await page();
  await login(pl, "DEMO-PROF-2026");
  await ouvrir(pl, "#/python/exercice/pyt-07-e2", ".logi .cm-editor");
  const tache = contenu("programmation/contenu/python", "pyt-07-e2").taches.find((x) => x.type === "logigramme" && x.solution.arbre.some((n) => n.k === "si"));
  const bloc = `section.activite[data-tache="${tache.id}"] .logi `;
  ok(await pl.$eval(bloc + ".logi-zone", (z) => !z.querySelector(".logi-noeud") && z.querySelectorAll(".logi-plus").length === 1), "pyt-07-e2 : logigramme vide au départ, un seul + entre Début et Fin");
  const sel = await construireLogigramme(pl, tache);
  const construit = await valeurDe(pl, tache.id);
  ok(JSON.stringify(construit.arbre) === JSON.stringify(tache.solution.arbre), "pyt-07-e2 : logigramme construit au clic (+, symbole, texte) = solution");
  ok(E.gradeTask(tache, construit).ok, "pyt-07-e2 : le logigramme construit au clic est validé par le moteur");
  const attendu = E.logigramme.compiler(tache, tache.solution.arbre).code;
  const affiche = await pl.$eval(sel + ".cm-content", (x) => [...x.querySelectorAll(".cm-line")].map((l) => l.textContent).join("\n"));
  ok(affiche.trim() === attendu.trim(), "pyt-07-e2 : la traduction en Python s'écrit à côté du logigramme " + (affiche.trim() === attendu.trim() ? "" : JSON.stringify(affiche)));
  ok(await pl.$eval(sel + ".logi-zone", (z) => z.querySelectorAll(".logi-test").length === 1 && z.querySelectorAll(".logi-oui, .logi-non").length === 2 && [...z.querySelectorAll(".logi-etq")].map((x) => x.textContent).join() === "Oui,Non"), "pyt-07-e2 : losange à deux branches Oui / Non");
  const essai = tache.verifs.find((v) => v.type === "sortie" && v.scenario && (v.scenario.entrees || []).length);
  await pl.click(sel + ".ap-lancer");
  for (const v of essai.scenario.entrees) { await pl.waitForSelector(sel + ".console-saisie:not([hidden])", { timeout: 5000 }); await pl.type(sel + ".console-champ", String(v)); await pl.keyboard.press("Enter"); await wait(300); }
  await wait(600);
  const lignes = (await pl.$eval(sel + ".console-sortie", (x) => x.textContent)).split("\n").map((l) => l.trim()).filter(Boolean);
  const utiles = lignes.filter((l) => !/Fin du programme/.test(l));
  ok(essai.attendu.every((l, i) => utiles[utiles.length - essai.attendu.length + i] === String(l)) && utiles.length === essai.scenario.entrees.length + essai.attendu.length,
    `pyt-07-e2 : le logigramme s'exécute dans la console, chaque saisie affichée une seule fois (${utiles.join(" | ")})`);
  await capture(pl, "pyt-07-e2-logigramme");
  // Outils d'un symbole : changer la forme (le dessin compte), déplacer, supprimer
  const premier = tache.solution.arbre[0];
  await pl.click(sel + ".logi-racine > .logi-noeud");
  await pl.click(sel + '[data-outil="forme"]');
  const mauvaiseForme = await valeurDe(pl, tache.id);
  ok(mauvaiseForme.arbre[0].k !== premier.k && !E.gradeTask(tache, mauvaiseForme).ok && E.logigramme.compiler(tache, mauvaiseForme.arbre).formes === 1, "pyt-07-e2 : une entrée dessinée dans un rectangle n'est pas validée");
  await pl.click(sel + '[data-outil="forme"]');
  await pl.click(sel + '[data-outil="descendre"]');
  ok((await valeurDe(pl, tache.id)).arbre[1].v === premier.v, "pyt-07-e2 : « Descendre » déplace le symbole choisi");
  await pl.click(sel + '[data-outil="monter"]');
  ok(JSON.stringify((await valeurDe(pl, tache.id)).arbre) === JSON.stringify(tache.solution.arbre), "pyt-07-e2 : « Monter » le remet à sa place");
  await pl.click(sel + '[data-outil="supprimer"]');
  const sansPremier = await valeurDe(pl, tache.id);
  ok(sansPremier.arbre.length === tache.solution.arbre.length - 1 && !E.gradeTask(tache, sansPremier).ok, "pyt-07-e2 : « Supprimer » retire le symbole, le logigramme n'est plus validé");
  ok((await pl.evaluate(verif)).length === 0, "pyt-07-e2 : logigramme sans débordement");
  // Corriger un programme (pyt-07-e3) : les trois familles d'erreurs se voient en lançant le programme de départ tel quel
  await ouvrir(pl, "#/python/exercice/pyt-07-e3", ".atelier-prog .cm-editor");
  const fautifs = contenu("programmation/contenu/python", "pyt-07-e3").taches.filter((x) => x.type === "programme").slice(0, 3);
  const at = (x) => `section.activite[data-tache="${x.id}"] .atelier-prog `;
  const lancerAvec = async (x, entrees) => {
    await pl.click(at(x) + ".ap-lancer");
    for (const v of entrees) { await pl.waitForSelector(at(x) + ".console-saisie:not([hidden])", { timeout: 5000 }).catch(() => {}); await pl.type(at(x) + ".console-champ", String(v)); await pl.keyboard.press("Enter"); await wait(300); }
    await wait(700);
    return pl.evaluate((s) => ({ erreur: (document.querySelector(s + ".ap-erreur") || { textContent: "" }).textContent, sortie: document.querySelector(s + ".console-sortie").textContent.split("\n").map((l) => l.trim()).filter((l) => l && !/Fin du programme/.test(l)) }), at(x));
  };
  const familles = fautifs.map((x) => { const m = A.executer(x.depart, { mode: "python", scenario: { entrees: x.id === "p2" ? [12, 0] : [2, 31, 35] } }); return m.erreur ? m.erreur.genre : "aucune"; });
  ok(familles.join() === "SyntaxError,ZeroDivisionError,aucune", "pyt-07-e3 : trois programmes à corriger, un par famille d'erreurs (" + familles.join(", ") + ")");
  const syntaxe = await lancerAvec(fautifs[0], []);
  ok(/ligne 2/i.test(syntaxe.erreur) && !syntaxe.sortie.length, "pyt-07-e3 : erreur de syntaxe, le programme ne démarre pas et le message donne la ligne (" + syntaxe.erreur.trim() + ")");
  const execution = await lancerAvec(fautifs[1], [12, 0]);
  ok(/ligne 3/i.test(execution.erreur) && /z[ée]ro/i.test(execution.erreur) && execution.sortie.length === 2, "pyt-07-e3 : erreur d'exécution, le programme démarre puis s'arrête en route (" + execution.erreur.trim() + ")");
  const logique = await lancerAvec(fautifs[2], [2, 31, 35]);
  ok(!logique.erreur && logique.sortie[logique.sortie.length - 1] === "1", "pyt-07-e3 : erreur de logique, aucun message mais un résultat faux (2 relevés en alerte, le programme affiche " + logique.sortie[logique.sortie.length - 1] + ")");
  ok(!E.gradeTask(fautifs[2], { code: fautifs[2].depart }).ok, "pyt-07-e3 : le programme à l'erreur de logique n'est pas validé tel quel");
  await capture(pl, "pyt-07-e3-erreurs");
  ok((await pl.evaluate(verif)).length === 0, "pyt-07-e3 : programmes à corriger sans débordement");
  await pl.close();
}
if (!FILTRE.length || FILTRE.includes("blocs") || FILTRE.includes("blo")) {
  // Logigramme d'un programme pour la carte : boucle « toujours », exécution sur la carte simulée
  const pb = await page();
  await login(pb, "DEMO-PROF-2026");
  await ouvrir(pb, "#/blocs/exercice/blo-05-e3", ".logi .cm-editor");
  const tache = contenu("programmation/contenu/blocs", "blo-05-e3").taches.find((x) => x.type === "logigramme" && x.solution.arbre.some((n) => n.k === "toujours"));
  const sel = await construireLogigramme(pb, tache);
  const construit = await valeurDe(pb, tache.id);
  ok(JSON.stringify(construit.arbre) === JSON.stringify(tache.solution.arbre) && E.gradeTask(tache, construit).ok, "blo-05-e3 : logigramme avec boucle « toujours » construit au clic et validé");
  ok(await pb.$eval(sel + ".cm-content", (x) => /def on_forever\(\):/.test(x.textContent) && /basic\.forever\(on_forever\)/.test(x.textContent)), "blo-05-e3 : la boucle « toujours » devient la fonction toujours de l'éditeur");
  await pb.click(sel + ".ap-lancer"); await wait(2500);
  const carte = await pb.evaluate((s) => ({ erreur: (document.querySelector(s + ".ap-erreur") || {}).textContent || "", allumees: document.querySelectorAll(s + ".ab-led.allumee").length }), sel);
  ok(!carte.erreur && carte.allumees >= 5, `blo-05-e3 : la traduction tourne sur la carte simulée (${carte.allumees} lumières allumées) ${carte.erreur}`);
  await capture(pb, "blo-05-e3-logigramme");
  await pb.evaluate((s) => { const a = document.querySelector(s + ".ap-arreter"); if (a && !a.disabled) a.click(); }, sel);
  // Tableau de bord du projet : responsables (listes), planning (cases), journal de bord (formulaire)
  await ouvrir(pb, "#/blocs/exercice/blo-09-e1", ".proj");
  const ex1 = contenu("programmation/contenu/blocs", "blo-09-e1");
  const repartir = ex1.taches.find((x) => x.type === "projet" && (x.champs || []).includes("qui"));
  const planifier = ex1.taches.find((x) => x.type === "projet" && (x.vues || []).includes("planning"));
  const proj = (x) => `section.activite[data-tache="${x.id}"] .proj `;
  const onglet = async (x, vue) => { if ((x.vues || ["taches", "planning", "journal"]).length > 1) { await pb.click(proj(x) + `.gt-onglet[data-vue="${vue}"]`); await wait(80); } };
  ok(!E.gradeTask(repartir, await valeurDe(pb, repartir.id)).ok, "blo-09-e1 : au départ, la répartition n'est pas validée");
  for (const [id, e] of Object.entries(repartir.solution.taches)) await pb.select(proj(repartir) + `select.proj-champ[data-champ="qui"][data-tache="${id}"]`, e.qui);
  const reparti = await valeurDe(pb, repartir.id);
  ok(E.gradeTask(repartir, reparti).ok, "blo-09-e1 : responsables choisis dans les listes, répartition validée");
  const charges = E.projet.charges(repartir, reparti);
  const jauges = await pb.$$eval(proj(repartir) + ".proj-membre", (l) => Object.fromEntries(l.map((m) => [m.dataset.membre, parseInt(m.querySelector(".proj-charge-texte").textContent, 10) || 0])));
  ok(JSON.stringify(jauges) === JSON.stringify(charges), "blo-09-e1 : la charge de chaque membre s'affiche sous son prénom " + JSON.stringify(jauges));
  await onglet(planifier, "planning");
  const departPlan = (planifier.depart && planifier.depart.taches) || {};
  for (const [id, e] of Object.entries(planifier.solution.taches)) if (e.seance !== (departPlan[id] || {}).seance) await pb.click(proj(planifier) + `.proj-ligne[data-tache="${id}"] .proj-case[data-seance="${e.seance}"]`);
  const planifie = await valeurDe(pb, planifier.id);
  ok(E.gradeTask(planifier, planifie).ok, "blo-09-e1 : séances choisies au clic dans le planning, planning validé");
  const occupees = planifier.taches.reduce((s, x) => s + (Number(x.duree) || 1), 0);
  ok(await pb.$$eval(proj(planifier) + ".proj-case.pris", (l) => l.length) === occupees && await pb.$$eval(proj(planifier) + ".proj-bilan td", (l) => l.filter((c) => c.textContent.trim()).length) <= occupees,
    `blo-09-e1 : ${occupees} séances occupées coloriées, tableau « Qui travaille à chaque séance ? »`);
  const premiere = planifier.taches[0].id, s0 = planifier.solution.taches[premiere].seance;
  await pb.click(proj(planifier) + `.proj-ligne[data-tache="${premiere}"] .proj-case[data-seance="${s0}"]`);
  ok((await valeurDe(pb, planifier.id)).taches[premiere].seance === null && !E.gradeTask(planifier, await valeurDe(pb, planifier.id)).ok, "blo-09-e1 : un second clic enlève la tâche du planning");
  await capture(pb, "blo-09-e1-planning");
  ok((await pb.evaluate(verif)).length === 0, "blo-09-e1 : tableau de bord sans débordement");
  await ouvrir(pb, "#/blocs/exercice/blo-09-e2", ".proj");
  const suivi = contenu("programmation/contenu/blocs", "blo-09-e2").taches.find((x) => x.type === "projet");
  const departSuivi = suivi.depart.taches;
  for (const [id, e] of Object.entries(suivi.solution.taches)) if (e.etat !== (departSuivi[id].etat || "afaire")) { await onglet(suivi, "taches"); await pb.select(proj(suivi) + `select.proj-champ[data-champ="etat"][data-tache="${id}"]`, e.etat); }
  await onglet(suivi, "journal");
  await pb.click(proj(suivi) + ".proj-ajouter");
  ok((await valeurDe(pb, suivi.id)).journal.length === 0 && /Écris d'abord/.test(await pb.$eval(proj(suivi) + ".expl-statut", (x) => x.textContent)), "blo-09-e2 : une note vide n'entre pas dans le journal");
  for (const n of suivi.solution.journal) {
    await pb.select(proj(suivi) + 'select[data-champ="genre"]', n.genre);
    await pb.select(proj(suivi) + 'select[data-champ="tacheNote"]', n.tache || "");
    await pb.type(proj(suivi) + ".proj-texte", n.texte);
    await pb.click(proj(suivi) + ".proj-ajouter"); await wait(100);
  }
  const suiviFait = await valeurDe(pb, suivi.id);
  ok(suiviFait.journal.length === suivi.solution.journal.length && E.gradeTask(suivi, suiviFait).ok, "blo-09-e2 : états mis à jour et notes écrites dans le journal de bord, suivi validé");
  ok(await pb.$eval(proj(suivi) + ".proj-avancement", (x) => x.textContent) === `${Object.values(suivi.solution.taches).filter((e) => e.etat === "fini").length} / ${suivi.taches.length} terminées`, "blo-09-e2 : compteur des tâches terminées");
  await capture(pb, "blo-09-e2-journal");
  await pb.click(proj(suivi) + ".proj-note .proj-oter");
  ok((await valeurDe(pb, suivi.id)).journal.length === suivi.solution.journal.length - 1, "blo-09-e2 : une note peut être supprimée");
  ok((await pb.evaluate(verif)).length === 0, "blo-09-e2 : journal de bord sans débordement");
  await pb.close();
}
if (!FILTRE.length || FILTRE.includes("securite") || FILTRE.includes("sec")) {
  const ps = await page();
  await login(ps, "DEMO-PROF-2026");
  // Compte créé avec le formulaire : le mot de passe tapé n'est pas gardé, seulement sa solidité
  await ouvrir(ps, "#/securite/exercice/sec-07-e1", ".sys");
  const creer = contenu("securite/contenu", "sec-07-e1").taches.find((x) => x.type === "systeme" && x.verifs.some((v) => v.type === "compte" && v.mdp === 2));
  const nouveau = creer.verifs.find((v) => v.type === "compte").nom;
  const sys = (x) => `section.activite[data-tache="${x.id}"] .sys `;
  await ps.click(sys(creer) + ".sys-ajouter");
  await ps.type(sys(creer) + '.sys-formulaire input[type="text"]', nouveau);
  await ps.type(sys(creer) + '.sys-formulaire input[type="password"]', "Orion-Vega-2026!");
  ok(await ps.$eval(sys(creer) + ".sys-jauge", (x) => x.textContent) === "Solide.", "sec-07-e1 : la jauge juge le mot de passe tapé");
  await ps.click(sys(creer) + '.sys-formulaire button[type="submit"]'); await wait(200);
  const cree = await valeurDe(ps, creer.id);
  ok(E.gradeTask(creer, cree).ok && !JSON.stringify(cree).includes("Orion-Vega"), "sec-07-e1 : compte créé avec le formulaire et validé, mot de passe jamais enregistré");
  await capture(ps, "sec-07-e1-compte");
  // Ligne de commande : créer un compte, lui refuser l'écriture, contrôler
  await ouvrir(ps, "#/securite/exercice/sec-07-e2", ".sys");
  const cmd = contenu("securite/contenu", "sec-07-e2").taches.find((x) => x.type === "systeme" && (x.vues || []).join() === "terminal" && x.verifs.some((v) => v.type === "compte"));
  const qui = cmd.verifs.find((v) => v.type === "compte").nom, dossier = "C:\\" + cmd.verifs.find((v) => v.type === "droit").chemin.replace(/\/$/, "").replace(/\//g, "\\");
  ok(!E.gradeTask(cmd, await valeurDe(ps, cmd.id)).ok, "sec-07-e2 : au départ, la tâche en ligne de commande n'est pas validée");
  const taper = async (ligne) => { await ps.click(sys(cmd) + ".sys-commande"); await ps.type(sys(cmd) + ".sys-commande", ligne); await ps.keyboard.press("Enter"); await wait(250); };
  await taper(`icacls ${dossier} /deny ${qui}:(W)`);
  ok(/compte inconnu/.test(await ps.$eval(sys(cmd) + ".sys-sortie", (x) => x.textContent)), "sec-07-e2 : refuser un droit à un compte qui n'existe pas affiche une erreur");
  await taper(`net user ${qui} Comete-2026! /add`);
  await taper(`icacls ${dossier} /deny ${qui}:(W)`);
  await taper(`icacls ${dossier}`);
  const ecran = await ps.$eval(sys(cmd) + ".sys-sortie", (x) => x.textContent);
  const fait = await valeurDe(ps, cmd.id);
  ok(E.gradeTask(cmd, fait).ok && ecran.includes(qui) && !JSON.stringify(fait).includes("Comete-2026"), "sec-07-e2 : compte créé et écriture refusée en ligne de commande, tâche validée");
  await capture(ps, "sec-07-e2-commande");
  ok((await ps.evaluate(verif)).length === 0, "sec-07-e2 : système simulé sans débordement");
  // Plan de sauvegarde (sec-04-e3) : quoi, où, à quel rythme, réglé avec les vraies listes ; le banc d'essai répond ; le serveur donne la médaille
  await ouvrir(ps, "#/securite/exercice/sec-04-e3", ".sauv select.sauv-champ");
  const ex3 = contenu("securite/contenu", "sec-04-e3");
  const plans = ex3.taches.filter((x) => x.type === "sauvegarde"), mission = plans.find((x) => x.medailles && x.regle321);
  const B_ = E.sauvegarde;
  const sauv = (x) => `section.activite[data-tache="${x.id}"] .sauv `;
  const liste = (x, d, sup) => sauv(x) + `select.sauv-champ[data-donnee="${d}"][data-support="${sup}"]`;
  const reglerPlan = async (x, copies) => {
    for (const d of x.donnees) for (const sup of x.supports) { const r = (copies[d.id] || {})[sup.id]; if (r !== undefined) await ps.select(liste(x, d.id, sup.id), String(r)); }
    await wait(150);
  };
  const coutAffiche = (x) => ps.$eval(sauv(x) + '.sauv-compteur[data-compteur="cout"]', (n) => parseInt(n.textContent.replace(/^\D+/, ""), 10));
  const regles = (x, etat) => ps.$$eval(sauv(x) + `.sauv-regle[data-regle="${etat}"]`, (l) => l.length);
  const precieuses = mission.donnees.filter((d) => d.precieux !== false);
  // Les autres activités de la page reçoivent leur réponse ; les plans, eux, restent à faire à la main
  const autres = reponses(ex3.taches, "sec-04-e3"); plans.forEach((x) => delete autres[x.id]);
  await ps.evaluate((r) => window.__zoneTheorie.restaurer(r), autres); await wait(300);
  const vide = await valeurDe(ps, mission.id);
  ok(!E.gradeTask(mission, vide).ok && (await coutAffiche(mission)) === 0 && (await regles(mission, "attente")) === precieuses.length && (await regles(mission, "ok")) === 0,
    "sec-04-e3 : au départ rien n'est copié : 0 crédit, règle 3-2-1 en attente pour chaque donnée précieuse, plan pas validé");
  ok(await ps.$eval(sauv(mission) + ".sauv-mission", (x, m) => x.textContent.includes("Mission budget") && x.textContent.includes(m.or + " crédits") && x.textContent.includes(m.argent + " crédits"), mission.medailles), "sec-04-e3 : le bandeau « Mission budget » annonce les prix à battre");
  await reglerPlan(mission, mission.solution.copies);
  const regle = await valeurDe(ps, mission.id), bilan = B_.bilan(mission, regle);
  ok(JSON.stringify(B_.nettoyer(regle, mission)) === JSON.stringify(B_.nettoyer(mission.solution, mission)) && E.gradeTask(mission, regle).ok, "sec-04-e3 : plan réglé liste par liste (donnée, support, rythme) = plan de référence, validé par le moteur");
  const respectees = precieuses.filter((d) => B_.regle321(bilan.copies[d.id]).ok).length;
  ok((await coutAffiche(mission)) === bilan.cout && bilan.cout > 0 && (await regles(mission, "ok")) === respectees && respectees === precieuses.length, `sec-04-e3 : le coût (${bilan.cout} crédits) et la règle 3-2-1 suivent chaque réglage`);
  // Banc d'essai : chaque sinistre montre, support par support, ce qui est détruit ; la matrice dit ce qui se récupère
  const sinistres = B_.sinistres(mission), utilises = mission.supports.filter((x) => bilan.utilises.includes(x.id));
  let bancJuste = sinistres.length >= 4;
  for (const id of sinistres) {
    await ps.click(sauv(mission) + `button.sauv-sinistre[data-sinistre="${id}"]`); await wait(120);
    const vu = await ps.$eval(sauv(mission) + `.sauv-rapport[data-sinistre="${id}"]`, (r) => Object.fromEntries([...r.querySelectorAll("li[data-support]")].map((li) => [li.dataset.support, li.classList.contains("perdu")]))).catch(() => ({}));
    if (Object.keys(vu).length !== utilises.length || utilises.some((x) => vu[x.id] !== !!B_.detruit(x, id))) bancJuste = false;
  }
  ok(bancJuste, `sec-04-e3 : ${sinistres.length} sinistres testés au clic, le rapport dit quel support est détruit comme le moteur`);
  const cases = await ps.$$eval(sauv(mission) + "td.sauv-case", (l) => l.map((c) => [c.closest("tr").dataset.donnee, c.dataset.sinistre, c.dataset.issue]));
  const matriceJuste = cases.length === mission.donnees.length * sinistres.length && cases.every(([d, x, issue]) => (bilan.pertes[d][x] === null) === (issue === "perdu" || issue === "neutre"));
  const couvertes = cases.filter(([d, , issue]) => issue === "ok" && precieuses.some((p) => p.id === d)).length;
  ok(matriceJuste && (await ps.$eval(sauv(mission) + ".sauv-matrice caption", (x) => x.textContent)).includes(`${couvertes} situation`), `sec-04-e3 : matrice de résistance (${cases.length} cases, ${couvertes} situations couvertes) conforme au moteur`);
  await capture(ps, "sec-04-e3-plan");
  // Une copie retirée : la règle repasse en attente, le plan n'est plus validé ; on la remet
  const [d0, copies0] = Object.entries(mission.solution.copies)[0], [s0, r0] = Object.entries(copies0)[0];
  await ps.select(liste(mission, d0, s0), ""); await wait(150);
  ok(!E.gradeTask(mission, await valeurDe(ps, mission.id)).ok && (await regles(mission, "ok")) === respectees - 1, "sec-04-e3 : une copie retirée, la règle 3-2-1 repasse en attente et le plan n'est plus validé");
  await ps.select(liste(mission, d0, s0), String(r0)); await wait(150);
  // Les autres plans de la page, réglés eux aussi à la main ; puis la correction par le serveur
  for (const x of plans.filter((y) => y !== mission)) await reglerPlan(x, x.solution.copies);
  const valides = [];
  for (const x of plans) valides.push(E.gradeTask(x, await valeurDe(ps, x.id)).ok);
  ok(valides.every(Boolean), `sec-04-e3 : les ${plans.length} plans réglés à la main sont validés par le moteur`);
  await ps.click("#boutonVerifier");
  await ps.waitForFunction(() => /Tout est juste/i.test(document.querySelector("#retourCorrection").innerText), { timeout: 30000 }).catch(() => {});
  const retour = await ps.$eval("#retourCorrection", (x) => x.innerText);
  const medailles = await ps.$$eval(".retour-medaille", (l) => l.map((x) => x.innerText));
  ok(/Tout est juste/i.test(retour) && medailles.length === plans.filter((x) => x.medailles).length && medailles.every((x) => /Médaille d'or : plan de sauvegarde bouclé pour \d+ crédits/.test(x)),
    "sec-04-e3 : plans faits à la main validés par le serveur, médaille d'or pour chaque mission budget (" + medailles.join(" | ").slice(0, 200) + ")");
  ok((await ps.evaluate(verif)).length === 0, "sec-04-e3 : plan de sauvegarde sans débordement");
  await ps.close();
}
if (!FILTRE.length || FILTRE.includes("python-editeur") || FILTRE.includes("mpy")) {
  // Contrôle final (mpy-06-e3) : on lance le produit de l'équipe, on juge chaque exigence du cahier des charges, on écrit le bilan au journal
  const pm = await page();
  await login(pm, "DEMO-PROF-2026");
  await ouvrir(pm, "#/python-editeur/exercice/mpy-06-e3", ".proj .proj-exigence");
  const ctrl = contenu("programmation/contenu/python-editeur", "mpy-06-e3").taches.find((x) => x.type === "projet" && x.controle);
  const proj = (x) => `section.activite[data-tache="${x.id}"] .proj `, produit = proj(ctrl) + ".atelier-prog ";
  const cahier = ctrl.controle.cahier, attendus = ctrl.solution.controle;
  const bilanControle = () => pm.$eval(proj(ctrl) + ".proj-controle-bilan", (x) => x.textContent);
  await pm.waitForSelector(produit + ".cm-editor", { timeout: 30000 });
  ok(!E.gradeTask(ctrl, await valeurDe(pm, ctrl.id)).ok && (await pm.$$eval(proj(ctrl) + ".proj-verdict", (l) => l.length)) === cahier.length * 2 && /^0 exigence/.test(await bilanControle()),
    `mpy-06-e3 : fiche de contrôle de ${cahier.length} exigences, deux verdicts possibles pour chacune, aucun donné au départ`);
  // Le produit se lance mais ne se modifie pas : on contrôle, on ne corrige pas
  const code = () => pm.$eval(produit + ".cm-content", (x) => [...x.querySelectorAll(".cm-line")].map((l) => l.textContent).join("\n"));
  const avant = await code();
  await pm.click(produit + ".cm-content"); await pm.keyboard.type("# on ne touche pas au produit"); await wait(150);
  ok((await code()) === avant && avant.trim() === ctrl.controle.produit.code.trim() && !(await pm.$$eval(produit + ".ap-barre button", (l) => l.some((x) => /Programme de départ/.test(x.textContent)))), "mpy-06-e3 : le programme de l'équipe s'affiche en lecture seule");
  const vol = A.executer(ctrl.controle.produit.code, { mode: "makecode", scenario: Object.assign({}, ctrl.controle.produit.monde) }).monde.drone;
  await pm.click(produit + ".ap-lancer");
  await pm.waitForFunction((sel) => document.querySelector(sel).classList.contains("en-cours"), { timeout: 5000 }, produit.trim()).catch(() => {});
  let altitudeMax = 0;
  for (let i = 0; i < 300; i++) { // le vol se regarde en temps réel
    const etat = await pm.evaluate((sel) => { const a = document.querySelector(sel); return { enCours: a.classList.contains("en-cours"), tele: Object.fromEntries([...a.querySelectorAll(".tele-case")].map((c) => [c.querySelector("small").textContent, c.querySelector("b").textContent])) }; }, produit.trim());
    altitudeMax = Math.max(altitudeMax, parseInt(etat.tele.Altitude, 10) || 0);
    if (!etat.enCours) { ok(etat.tele.Drone === (vol.crash ? "💥 " + vol.crash : vol.enVol ? "en vol" : "au sol") && altitudeMax >= 60 && !(await pm.$(produit + ".ap-erreur")), `mpy-06-e3 : le produit vole jusqu'au bout du programme (altitude maximale lue ${altitudeMax} cm, drone « ${etat.tele.Drone} » à la fin)`); break; }
    if (i === 299) ok(false, "mpy-06-e3 : le vol du produit ne se termine pas");
    await wait(200);
  }
  // Verdicts : un clic par exigence, un second clic sur le même bouton l'efface
  for (const x of cahier) await pm.click(proj(ctrl) + `.proj-exigence[data-exigence="${x.id}"] .proj-verdict[data-verdict="${attendus[x.id]}"]`);
  const juge = await valeurDe(pm, ctrl.id);
  ok(JSON.stringify(juge.controle) === JSON.stringify(attendus) && new RegExp(`^${cahier.length} exigences contrôlées sur ${cahier.length}`).test(await bilanControle()), "mpy-06-e3 : cinq verdicts donnés au clic, le compteur suit (" + (await bilanControle()).slice(0, 60) + ")");
  ok(await pm.$$eval(proj(ctrl) + ".proj-exigence", (l, att) => l.every((li) => li.classList.contains("proj-verdict-" + att[li.dataset.exigence]) && li.querySelectorAll('.proj-verdict[aria-pressed="true"]').length === 1), attendus), "mpy-06-e3 : chaque ligne de la fiche montre son verdict");
  ok(!E.gradeTask(ctrl, juge).ok, "mpy-06-e3 : les verdicts ne suffisent pas, il faut encore le bilan dans le journal");
  const premiere = cahier[0].id, bouton = proj(ctrl) + `.proj-exigence[data-exigence="${premiere}"] .proj-verdict[data-verdict="${attendus[premiere]}"]`;
  await pm.click(bouton);
  ok((await valeurDe(pm, ctrl.id)).controle[premiere] === undefined, "mpy-06-e3 : un second clic sur le même bouton efface le verdict");
  await pm.click(proj(ctrl) + `.proj-exigence[data-exigence="${premiere}"] .proj-verdict[data-verdict="${attendus[premiere] === "ok" ? "ko" : "ok"}"]`);
  const fauxVerdict = E.gradeTask(ctrl, Object.assign(await valeurDe(pm, ctrl.id), { journal: ctrl.solution.journal }));
  ok(!fauxVerdict.ok && fauxVerdict.score > 0 && fauxVerdict.score < ctrl.points, `mpy-06-e3 : un verdict faux, même avec le bon bilan, ne donne pas tous les points (${fauxVerdict.score} sur ${ctrl.points})`);
  await pm.click(bouton);
  // Le bilan du produit s'écrit dans le journal de bord
  await pm.click(proj(ctrl) + '.gt-onglet[data-vue="journal"]'); await wait(100);
  for (const n of ctrl.solution.journal) {
    await pm.select(proj(ctrl) + 'select[data-champ="genre"]', n.genre);
    await pm.select(proj(ctrl) + 'select[data-champ="tacheNote"]', n.tache || "");
    await pm.type(proj(ctrl) + ".proj-texte", n.texte);
    await pm.click(proj(ctrl) + ".proj-ajouter"); await wait(100);
  }
  const fini = await valeurDe(pm, ctrl.id);
  ok(E.gradeTask(ctrl, fini).ok && fini.journal.length === ctrl.solution.journal.length, "mpy-06-e3 : verdicts au clic et bilan écrit dans le journal de bord, contrôle final validé");
  await capture(pm, "mpy-06-e3-journal");
  await pm.click(proj(ctrl) + '.gt-onglet[data-vue="controle"]'); await wait(200);
  ok(await pm.$eval(produit + ".cm-editor", (x) => x.offsetParent !== null) && (await pm.$$eval(proj(ctrl) + '.proj-verdict[aria-pressed="true"]', (l) => l.length)) === cahier.length, "mpy-06-e3 : de retour sur le contrôle, le produit et les verdicts sont toujours là");
  await capture(pm, "mpy-06-e3-controle");
  ok((await pm.evaluate(verif)).length === 0, "mpy-06-e3 : contrôle final sans débordement");
  await pm.close();
}

// Téléphone
const tel = await page(390);
await login(tel, "DEMO-PROF-2026");
for (const h of ["#/blocs", "#/blocs/lecon/blo-01-l1", "#/blocs/lecon/blo-05-l1", "#/blocs/exercice/blo-03-e2", "#/blocs/exercice/blo-05-e1", "#/blocs/exercice/blo-06-e2", "#/blocs/lecon/blo-07-l1", "#/blocs/exercice/blo-07-e2", "#/blocs/lecon/blo-08-l1", "#/blocs/album", "#/python-editeur/lecon/mpy-03-l1", "#/python-editeur/exercice/mpy-04-e1",
  "#/python/exercice/pyt-01-e2", "#/python/exercice/pyt-06-e2", "#/securite/lecon/sec-02-l1", "#/securite/lecon/sec-06-l1", "#/securite/exercice/sec-03-e2", "#/securite/lecon/sec-04-l1", "#/securite/exercice/sec-04-e1", "#/securite/exercice/sec-04-e2", "#/securite/exercice/sec-06-e2",
  "#/securite/lecon/sec-07-l1", "#/securite/exercice/sec-07-e1", "#/securite/exercice/sec-07-e2", "#/securite/exercice/sec-08-e1", "#/securite/exercice/sec-08-e2", "#/python/lecon/pyt-07-l1", "#/python/exercice/pyt-07-e2",
  "#/blocs/exercice/blo-05-e3", "#/blocs/lecon/blo-09-l1", "#/blocs/exercice/blo-09-e1", "#/blocs/exercice/blo-09-e2", "#/python-editeur/lecon/mpy-06-l1", "#/python-editeur/exercice/mpy-06-e1", "#/python-editeur/exercice/mpy-06-e2",
  "#/securite/lecon/sec-04-l2", "#/securite/exercice/sec-04-e3", "#/python-editeur/lecon/mpy-06-l2", "#/python-editeur/exercice/mpy-06-e3", "#/python/lecon/pyt-07-l2", "#/python/exercice/pyt-07-e3"]) {
  await tel.goto(B + h); await wait(2500);
  const d = await tel.evaluate(verif); ok(d.length === 0, "390 px " + h + " : aucun débordement " + d.slice(0, 3).join(" | "));
  await capture(tel, "tel-" + h.replace(/[#/]+/g, "-"));
}
// Téléphone : un test simple (losange et ses deux branches), même dans une boucle, tient dans la largeur de l'écran ; le tableau de projet aussi, onglet par onglet
for (const [hash, dossier, id, symbole] of [["#/python/exercice/pyt-07-e2", "programmation/contenu/python", "pyt-07-e2", "si"], ["#/blocs/exercice/blo-05-e3", "programmation/contenu/blocs", "blo-05-e3", "toujours"]]) {
  const tache = contenu(dossier, id).taches.find((x) => x.type === "logigramme" && x.solution.arbre.some((n) => n.k === symbole));
  await ouvrir(tel, hash, ".logi .cm-editor");
  await construireLogigramme(tel, tache);
  const zone = await tel.$eval(`section.activite[data-tache="${tache.id}"] .logi-zone`, (z) => [z.scrollWidth, z.clientWidth]);
  ok(JSON.stringify((await valeurDe(tel, tache.id)).arbre) === JSON.stringify(tache.solution.arbre) && zone[0] <= zone[1] + 2, `390 px ${id} : logigramme construit au doigt, il tient dans la largeur (${zone.join(" / ")})`);
  const d = await tel.evaluate(verif); ok(d.length === 0, `390 px ${id} : logigramme construit sans débordement ` + d.slice(0, 3).join(" | "));
  await capture(tel, "tel-" + id + "-logigramme");
}
await ouvrir(tel, "#/python-editeur/exercice/mpy-06-e1", ".proj");
for (const vue of ["taches", "planning", "journal"]) {
  if (!(await tel.$(`.proj .gt-onglet[data-vue="${vue}"]`))) continue;
  await tel.click(`.proj .gt-onglet[data-vue="${vue}"]`); await wait(200);
  const d = await tel.evaluate(verif); ok(d.length === 0, `390 px mpy-06-e1 : onglet « ${vue} » du tableau de projet sans débordement ` + d.slice(0, 3).join(" | "));
  await capture(tel, "tel-mpy-06-e1-" + vue);
}
// Téléphone : le plan de sauvegarde rempli, un rapport de sinistre ouvert ; puis le contrôle final, onglet par onglet, tous les verdicts donnés
{
  await ouvrir(tel, "#/securite/exercice/sec-04-e3", ".sauv select.sauv-champ");
  const plansTel = contenu("securite/contenu", "sec-04-e3").taches.filter((x) => x.type === "sauvegarde");
  await tel.evaluate((r) => window.__zoneTheorie.restaurer(r), Object.fromEntries(plansTel.map((x) => [x.id, x.solution]))); await wait(300);
  for (const x of plansTel) { const s0 = E.sauvegarde.sinistres(x)[0]; await tel.evaluate((sel) => document.querySelector(sel).click(), `section.activite[data-tache="${x.id}"] .sauv button.sauv-sinistre[data-sinistre="${s0}"]`); }
  await wait(300);
  ok((await tel.$$eval(".sauv .sauv-rapport", (l) => l.length)) === plansTel.length, `390 px sec-04-e3 : ${plansTel.length} plans remplis, un rapport de sinistre ouvert dans chacun`);
  const d = await tel.evaluate(verif); ok(d.length === 0, "390 px sec-04-e3 : plans remplis et rapports ouverts sans débordement " + d.slice(0, 3).join(" | "));
  await capture(tel, "tel-sec-04-e3-plan");
  await ouvrir(tel, "#/python-editeur/exercice/mpy-06-e3", ".proj .proj-exigence");
  const ctrlTel = contenu("programmation/contenu/python-editeur", "mpy-06-e3").taches.find((x) => x.type === "projet" && x.controle);
  await tel.evaluate((r) => window.__zoneTheorie.restaurer(r), { [ctrlTel.id]: ctrlTel.solution }); await wait(300);
  for (const vue of ctrlTel.vues || ["controle", "journal"]) {
    await tel.evaluate((sel) => document.querySelector(sel).click(), `section.activite[data-tache="${ctrlTel.id}"] .proj .gt-onglet[data-vue="${vue}"]`); await wait(300);
    const dv = await tel.evaluate(verif); ok(dv.length === 0, `390 px mpy-06-e3 : onglet « ${vue} » du contrôle final sans débordement ` + dv.slice(0, 3).join(" | "));
    await capture(tel, "tel-mpy-06-e3-" + vue);
  }
}
ok(erreurs.length === 0, "aucune erreur JavaScript " + erreurs.slice(0, 3).join(" | "));
await b.close();
console.log(echecs ? `${echecs} échec(s)` : "Galaxie des 4e : parcours réussi");
process.exitCode = echecs ? 1 : 0;
