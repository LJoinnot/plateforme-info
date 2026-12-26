// projet5.test.js — Planète « Projet » des 5e : moteur AstroProjet (canevas, espace, recette, chantier, opérations d'équipe),
// médailles du chantier et espace d'équipe côté serveur (Projet.gs) avec le vrai Code.gs dans le harnais Apps Script.
// Exemples inventés ici : aucune réponse des formatifs ni du sommatif.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const A = require("../modules/projet/js/moteur/astro-projet.js");
global.AstroProjet = A;
const E = require("../modules/theorie/js/moteur/theorie-engine.js");
const H = require("../tools/gas-harness.js");
let n = 0; function t(name, fn) { try { fn(); n++; } catch (e) { console.error("ÉCHEC:", name, "\n ", e.stack); process.exitCode = 1; } }

// ------------------------------------------------------------------ activités
const canevas = { id: "c", type: "canevas", points: 4, rubriques: [{ id: "a", nom: "A" }, { id: "b", nom: "B" }], fiches: [{ id: "f1", texte: "un" }, { id: "f2", texte: "deux" }, { id: "f3", texte: "trois" }, { id: "f4", texte: "quatre" }], solution: { f1: "a", f2: "b", f3: "", f4: "a" } };
t("canevas : complet, partiel, vide, fiche écartée", () => {
  assert.strictEqual(E.gradeTask(canevas, { f1: "a", f2: "b", f3: "", f4: "a" }).score, 4);
  assert.strictEqual(E.gradeTask(canevas, { f1: "a", f2: "b" }).score, 2, "une fiche oubliée ne compte pas comme écartée");
  assert.strictEqual(E.gradeTask(canevas, {}).score, 0);
  assert.strictEqual(E.gradeTask(canevas, { f1: "inconnue", f9: "a" }).score, 0);
});
const membres = [{ id: "x", nom: "Xa", atouts: ["dessin"] }, { id: "y", nom: "Yo", atouts: ["code"] }];
const taches = [{ id: "p", nom: "Plan", duree: 1, atout: "dessin" }, { id: "q", nom: "Code", duree: 2, atout: "code", apres: ["p"] }, { id: "r", nom: "Règles", duree: 1 }];
const V = (type, extra) => Object.assign({ type, message: type }, extra);
t("espace : chaque vérification", () => {
  const T = { membres, taches }, e = (o, journal) => ({ taches: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, A.etatTache(v)])), journal: journal || [] });
  const v = (x, etat) => A.verifierEspace(x, etat, T);
  const bon = e({ p: { qui: "x", testeur: "y", seance: 1, etat: "fait" }, q: { qui: "y", testeur: "x", seance: 2, etat: "encours", rappel: 2 }, r: { qui: "x", testeur: "y", seance: 2 } }, [{ genre: "probleme", tache: "q", texte: "Le mur est traversé" }]);
  for (const x of [V("attribuees"), V("atouts"), V("equilibre", { ecart: 0 }), V("testeurs"), V("planifie"), V("ordre"), V("delai", { max: 3 }), V("sansChevauchement"), V("encoursMax", { max: 1 }), V("etat", { tache: "p", etat: "fait" }), V("rappel", { tache: "q", min: 1, max: 2 }), V("note", { genre: "probleme", tache: "q", longueur: 10 }), V("debut", { tache: "q", seance: 2 }), V("testeur", { tache: "p" }), V("responsable", { tache: "p", parmi: ["x"] })]) assert.ok(v(x, bon), x.type);
  const mauvais = e({ p: { qui: "y", testeur: "y", seance: 2 }, q: { qui: "y", testeur: "", seance: 2 }, r: { qui: "y", seance: null } });
  for (const x of [V("atouts"), V("equilibre"), V("testeurs"), V("planifie"), V("ordre"), V("delai", { max: 3 }), V("sansChevauchement"), V("etat", { tache: "p", etat: "fait" }), V("rappel", { tache: "q", min: 1, max: 2 }), V("note", { genre: "probleme" })]) assert.ok(!v(x, mauvais), x.type);
  assert.strictEqual(A.avancement(T, bon), 25);
});
t("espace : ce qui est déjà vrai au départ ne rapporte rien", () => {
  const x = { id: "e", type: "espace", points: 4, membres, taches, seances: 4, depart: { taches: { p: { etat: "fait" } }, journal: [] }, verifs: [V("etat", { tache: "p", etat: "fait" }), V("etat", { tache: "q", etat: "encours" })] };
  assert.strictEqual(E.gradeTask(x, x.depart).score, 0);
  assert.strictEqual(E.gradeTask(x, { taches: { p: { etat: "fait" }, q: { etat: "encours" } } }).ok, true);
});
t("recette : un critère non conforme exige le bon constat", () => {
  const x = { id: "r", type: "recette", points: 2, criteres: [{ id: "k1", texte: "un" }, { id: "k2", texte: "deux" }], constats: ["a", "b"], solution: { k1: { v: "ok", c: null }, k2: { v: "non", c: 1 } } };
  assert.strictEqual(E.gradeTask(x, { k1: { v: "ok" }, k2: { v: "non", c: 1 } }).ok, true);
  assert.strictEqual(E.gradeTask(x, { k1: { v: "ok" }, k2: { v: "non", c: 0 } }).score, 1);
  assert.ok(/constat/.test(E.gradeTask(x, { k1: { v: "ok" }, k2: { v: "non" } }).message));
});
const chantier = { id: "g", type: "chantier", points: 4, membres, taches, seances: 8, evenements: [{ seance: 2, type: "absent", qui: "x", texte: "absent" }], medailles: { or: 5, argent: 6 } };
t("chantier : atouts, test par un autre, dépendances, absence, médaille", () => {
  const s1 = A.simuler(chantier, { tours: [{ x: "p", y: "r" }] });
  assert.strictEqual(s1.taches.p.etat, "entest"); assert.strictEqual(s1.taches.r.etat, "entest");
  assert.ok(!A.disponibles(chantier, s1, "x", 3).includes("p"), "l'auteur ne teste pas son travail");
  assert.deepStrictEqual(A.disponibles(chantier, s1, "x", 2), [], "absent à la séance 2");
  assert.ok(!A.disponibles(chantier, s1, "y", 2).includes("q"), "le code attend le plan testé");
  const r = E.gradeTask(chantier, { tours: [{ x: "p", y: "r" }, { y: "p" }, { x: "r", y: "q" }, { y: "q" }, { x: "q" }] });
  assert.ok(r.ok && r.seances === 5 && r.medaille === "or", JSON.stringify(r));
  assert.strictEqual(E.gradeTask(chantier, { tours: [] }).score, 0);
  assert.strictEqual(E.gradeTask(chantier, { tours: Array.from({ length: 8 }, () => ({})) }).ok, false);
});
t("énoncé public : ni solution ni vérifications", () => {
  for (const x of [canevas, chantier, { id: "e", type: "espace", solution: {}, verifs: [], taches }]) for (const c of ["solution", "verifs"]) assert.ok(!(c in E.publique(x)), x.type + " " + c);
});

// ------------------------------------------------------------------ opérations de l'espace d'équipe
t("opérations : tâches, dépendances sans cercle, réglages, bornes", () => {
  const p = A.creerProjet("Test"), ctx = { qui: "m1", le: "2026-01-05T10:00:00Z", membres: [{ id: "m1" }] };
  const ok = (op) => assert.strictEqual(A.appliquer(p, op, ctx), "", JSON.stringify(op)), ko = (op) => assert.ok(A.appliquer(p, op, ctx), JSON.stringify(op));
  ok({ type: "ajouterTache", id: "ta", nom: "Dessiner", duree: 2 }); ok({ type: "ajouterTache", id: "tb", nom: "Programmer", duree: 1 }); ko({ type: "ajouterTache", id: "ta", nom: "Double" }); ko({ type: "ajouterTache", id: "__proto__", nom: "Piège" }); ko({ type: "ajouterTache", id: "tc", nom: "  " });
  ok({ type: "modifierTache", tache: "tb", apres: ["ta"] }); ko({ type: "modifierTache", tache: "ta", apres: ["tb"] });
  ok({ type: "regler", tache: "ta", champ: "qui", valeur: "m1" }); ko({ type: "regler", tache: "ta", champ: "qui", valeur: "m9" }); ko({ type: "regler", tache: "ta", champ: "etat", valeur: "presque" }); ko({ type: "regler", tache: "zz", champ: "etat", valeur: "fait" });
  ko({ type: "canevas", rubrique: "constructor", valeur: "x" }); ok({ type: "canevas", rubrique: "contexte", valeur: "y".repeat(2000) }); assert.strictEqual(p.canevas.contexte.length, 900);
  ko({ type: "parametres", debut: "demain" }); ko({ type: "parametres", seances: 99 }); ok({ type: "note", genre: "zzz", texte: "Une note" }); assert.strictEqual(p.journal[0].genre, "avancement");
  ok({ type: "supprimerTache", tache: "ta" }); assert.deepStrictEqual(p.taches[0].apres, []); assert.ok(!p.etat.ta);
  assert.strictEqual(A.ecussons(p).length, 6);
});

// ------------------------------------------------------------------ serveur
const gas = H();
gas.run("initialiserClasseur");
const prof = Object.fromEntries(gas.rows("Configuration").map((r) => [r[0], r[1]])).CodeProfesseur;
const codes = gas.post({ action: "admin.eleves.importer", code: prof, liste: "Dupont;Camille;5TQ\nMartin;Léa;5TQ\nNoël;Sam;5TQ\nPetit;Zoé;5TQ\nDurand;Camille;5TQ\nAdam;Inès;6TQ" }).messages.map((m) => m.code);
const [cam, lea, sam, zoe, cam2, ines] = codes;
const P = (code, action, d) => gas.post(Object.assign({ action, code }, d || {}));
let id;
t("créer, rejoindre par code, trois membres au plus, même classe", () => {
  assert.strictEqual(P(cam, "projet.etat").equipe, null);
  assert.ok(!P(cam, "projet.creer", { nom: " " }).ok);
  const r = P(cam, "projet.creer", { nom: "=Panique" }); assert.ok(r.ok, r.erreur); id = r.equipe.id;
  assert.strictEqual(r.equipe.moi, "m1"); assert.ok(!P(cam, "projet.creer", { nom: "Deux" }).ok);
  assert.ok(!P(ines, "projet.rejoindre", { equipe: id }).ok, "autre classe");
  assert.strictEqual(P(cam2, "projet.rejoindre", { equipe: id.toLowerCase() }).equipe.moi, "m2");
  assert.strictEqual(P(lea, "projet.rejoindre", { equipe: id }).equipe.membres.length, 3);
  assert.ok(!P(sam, "projet.rejoindre", { equipe: id }).ok, "équipe complète");
  assert.strictEqual(gas.rows("Projet 5e - Équipes")[0][2], "'=Panique", "pas de formule injectée dans le classeur");
});
t("aucun code personnel n'est envoyé au navigateur", () => {
  const texte = JSON.stringify([P(cam, "projet.etat"), P(prof, "projet.etat"), P(prof, "projet.etat", { equipe: id })]).replace(/-/g, "");
  codes.forEach((c) => assert.ok(!texte.includes(c.replace(/-/g, "")), "code trouvé"));
});
t("deux membres travaillent en même temps ; le même lot ne compte qu'une fois", () => {
  const note = [{ type: "note", genre: "decision", texte: "Un seul niveau" }];
  assert.ok(P(cam, "projet.agir", { equipe: id, lot: "l1", ops: [{ type: "ajouterTache", id: "ta", nom: "Plan", duree: 1 }, ...note] }).ok);
  P(cam, "projet.agir", { equipe: id, lot: "l1", ops: note });
  const r = P(lea, "projet.agir", { equipe: id, lot: "l2", ops: [{ type: "regler", tache: "ta", champ: "qui", valeur: "m3" }, { type: "regler", tache: "disparue", champ: "etat", valeur: "fait" }, { type: "canevas", rubrique: "final", valeur: "Un jeu" }] });
  assert.strictEqual(r.refus.length, 1); assert.strictEqual(r.equipe.projet.journal.length, 1); assert.strictEqual(r.equipe.projet.journal[0].auteur, "Camille D.");
  assert.strictEqual(r.equipe.projet.etat.ta.qui, "m3"); assert.strictEqual(r.equipe.projet.canevas.final, "Un jeu");
  assert.strictEqual(P(cam, "projet.etat", { equipe: id, connue: r.equipe.version }).inchange, true);
});
t("un élève n'agit que dans son équipe ; seul le professeur commente", () => {
  assert.ok(!P(zoe, "projet.agir", { equipe: id, lot: "l3", ops: [] }).ok);
  assert.ok(!P(cam, "admin.projet", { equipe: id, geste: "commenter", texte: "Moi" }).ok);
  assert.ok(P(prof, "admin.projet", { equipe: id, geste: "commenter", texte: "Bon départ" }).ok);
  assert.strictEqual(P(lea, "projet.etat").equipe.commentaire, "Bon départ");
  const l = P(prof, "projet.etat"); assert.strictEqual(l.equipes.length, 1); assert.strictEqual(l.equipes[0].classe, "5TQ");
  assert.ok(!P(prof, "projet.creer", { nom: "Prof" }).ok);
});
t("quitter, retirer, dissoudre : tâches libérées, notes gardées", () => {
  assert.ok(P(lea, "projet.quitter").ok); assert.strictEqual(P(lea, "projet.etat").equipe, null);
  let e = P(cam2, "projet.etat").equipe; assert.strictEqual(e.projet.etat.ta.qui, ""); assert.strictEqual(e.membres.length, 2);
  P(prof, "admin.projet", { equipe: id, geste: "retirer", membre: "m1" });
  e = P(cam2, "projet.etat").equipe; assert.strictEqual(e.projet.journal[0].auteur, "Camille D."); assert.strictEqual(e.membres.length, 1);
  assert.ok(P(prof, "admin.projet", { equipe: id, geste: "dissoudre" }).ok);
  assert.strictEqual(P(cam2, "projet.etat").equipe, null); assert.strictEqual(gas.rows("Projet 5e - Équipes").length, 0);
});
t("chantiers des entraînements : or pour la conduite de référence, comptée une fois", () => {
  const ENTR = JSON.parse(JSON.stringify(gas.context.THEORIE_ENTRAINEMENTS)); let nb = 0;
  for (const [exId, ex] of Object.entries(ENTR)) ex.taches.filter((x) => x.type === "chantier").forEach((x) => {
    nb++; assert.ok(x.medailles.or < x.medailles.argent && x.medailles.argent < x.seances, exId);
    const r = P(zoe, "mission.medaille", { exId, tache: x.id, reponse: x.solution });
    assert.ok(r.ok && r.medaille === "or" && r.enregistre && r.seances === x.medailles.or, exId + " " + JSON.stringify(r));
    const encore = P(zoe, "mission.medaille", { exId, tache: x.id, reponse: x.solution }); assert.strictEqual(encore.gains.cristaux, 0);
  });
  assert.strictEqual(nb, 4);
});
t("catalogue : chaque chapitre a sa leçon, son entraînement et son formatif", () => {
  const cat = JSON.parse(fs.readFileSync(path.join(__dirname, "../modules/projet/contenu/catalogue.json"), "utf8"));
  assert.strictEqual(cat.modules.length, 9);
  cat.modules.slice(0, 8).forEach((m) => ["lecon", "entrainement", "formatif"].forEach((ty) => assert.ok(m.etapes.some((e) => e.type === ty), m.id + " " + ty)));
});
console.log(n + " tests planète Projet (5e) réussis");
