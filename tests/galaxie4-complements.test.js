// galaxie4-complements.test.js — Galaxie des 4e, compléments du référentiel officiel (unités 4, 5 et 8).
// Les trois simulateurs ajoutés au moteur de correction : « systeme » (profils, droits d'accès, certificats, empreintes),
// « projet » (tableau de bord d'une équipe) et « logigramme » (logigramme construit, traduit en Python, exécuté) ;
// puis les chapitres qui les utilisent : démonstrations rejouables, tâches que l'état de départ ne valide jamais.
// Compléments de l'audit du 26/12 : « sauvegarde » (plan de sauvegarde et banc d'essai), contrôle final d'un projet face au
// cahier des charges (vue « controle » du tableau de projet), commentaires comptés dans un programme.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const E = require("../modules/theorie/js/moteur/theorie-engine.js");
const A = require("../modules/programmation/js/moteur/astro-python.js");
global.AstroPython = A;
let n = 0; function t(name, fn) { try { fn(); n++; } catch (e) { console.error("ÉCHEC:", name, "\n ", e.stack); process.exitCode = 1; } }
const racine = path.join(__dirname, "..");
const copie = (x) => JSON.parse(JSON.stringify(x));
const note = (tache, reponse, opts) => E.gradeTask(tache, reponse, opts || { detail: true });

// ============================================================================ Système (unité 8)
const S = E.systeme;
const STATION = {
  comptes: [{ nom: "Capitaine", role: "admin", mdp: 2 }, { nom: "Lina", role: "standard", mdp: 1 }, { nom: "Visiteur", role: "invite", mdp: 0 }],
  droits: { "Mission/": { Tous: "L" }, "Mission/plan.odt": { Lina: "LE" }, "Mission/secret.txt": { Tous: "/L" } },
  limites: { Visiteur: ["installer"] },
};
t("système : les droits s'héritent du dossier, s'additionnent, et un refus l'emporte", () => {
  assert.strictEqual(S.droitsEffectifs(STATION, "Capitaine", "Mission/secret.txt"), "LEX", "un administrateur garde tous les droits");
  assert.strictEqual(S.droitsEffectifs(STATION, "Lina", "Mission/plan.odt"), "LE");
  assert.strictEqual(S.droitsEffectifs(STATION, "Visiteur", "Mission/plan.odt"), "L", "lecture héritée du dossier");
  assert.strictEqual(S.droitsEffectifs(STATION, "Lina", "Mission/secret.txt"), "", "le refus de lecture l'emporte sur la lecture héritée");
  assert.strictEqual(S.droitsEffectifs(STATION, "lina", "Mission/plan.odt"), "LE", "nom de compte sans tenir compte de la casse");
  assert.strictEqual(S.droitsEffectifs(STATION, "Inconnu", "Mission/plan.odt"), "");
  assert.strictEqual(S.droitsEffectifs(STATION, "Lina", "Ailleurs/notes.txt"), "", "aucun droit hors du dossier partagé");
});
t("système : écriture des droits « autorisés/refusés »", () => {
  assert.deepStrictEqual(S.lireDroits("le/x"), { a: "LE", r: "X" });
  assert.strictEqual(S.ecrireDroits(S.lireDroits("xl")), "LX");
  assert.strictEqual(S.ecrireDroits(S.lireDroits("/E")), "/E");
  assert.strictEqual(S.ecrireDroits(S.lireDroits("abc")), "");
});
t("système : fonctions limitées par compte, jamais pour un administrateur", () => {
  assert.strictEqual(S.fonctionBloquee(STATION, "Visiteur", "installer"), true);
  assert.strictEqual(S.fonctionBloquee(STATION, "Visiteur", "terminal"), false);
  assert.strictEqual(S.fonctionBloquee(STATION, "Lina", "installer"), false);
  assert.strictEqual(S.fonctionBloquee({ comptes: STATION.comptes, limites: { Capitaine: ["installer"] } }, "Capitaine", "installer"), false);
});
t("système : la réponse reçue est nettoyée (doublons, rôles, mots de passe, magasins de certificats)", () => {
  const p = S.nettoyer({
    comptes: [{ nom: "  Noa   Kim ", role: "pirate", mdp: 9 }, { nom: "noa kim", role: "admin" }, { nom: "Tous" }, { nom: "" }, null, "x", { nom: "Zoé", role: "invite", mdp: -3 }],
    droits: { "Mission/": { Noa: "el", Zoé: "???" }, "Vide/": { Noa: "" } }, limites: { Noa: ["terminal"], Zoé: [] },
    certificats: { ecole: "racine", perso: "personnel", autre: "n'importe quoi" }, supprimes: ["a.txt", "a.txt", "b.txt"], empreintes: "pas une liste",
  });
  assert.deepStrictEqual(p.comptes, [{ nom: "Noa Kim", role: "standard", mdp: 2 }, { nom: "Zoé", role: "invite", mdp: 0 }]);
  assert.deepStrictEqual(p.droits, { "Mission/": { Noa: "LE" } });
  assert.deepStrictEqual(p.limites, { Noa: ["terminal"] });
  assert.deepStrictEqual(p.certificats, { ecole: "racine", perso: "personnel", autre: "racine" });
  assert.deepStrictEqual(p.supprimes, ["a.txt", "b.txt"]);
  assert.deepStrictEqual(p.empreintes, []);
  assert.deepStrictEqual(S.nettoyer(null), { comptes: [], droits: {}, limites: {}, certificats: {}, supprimes: [], empreintes: [] });
});
t("système : chaque type de vérification", () => {
  const etat = S.nettoyer(Object.assign(copie(STATION), { certificats: { ecole: "racine" }, supprimes: ["Mission/piege.exe"], empreintes: ["Mission/plan.odt"] }));
  const v = (x) => S.verifier(x, etat);
  assert.ok(v({ type: "compte", nom: "Lina" }) && v({ type: "compte", nom: "Lina", role: "standard", mdp: 1 }));
  assert.ok(!v({ type: "compte", nom: "Lina", role: "admin" }) && !v({ type: "compte", nom: "Lina", mdp: 2 }) && !v({ type: "compte", nom: "Noa" }));
  assert.ok(v({ type: "pasCompte", nom: "Noa" }) && !v({ type: "pasCompte", nom: "Lina" }));
  assert.ok(v({ type: "admins", max: 1 }) && !v({ type: "admins", min: 2 }));
  assert.ok(v({ type: "droit", nom: "Lina", chemin: "Mission/plan.odt", peut: "LE" }) && !v({ type: "droit", nom: "Lina", chemin: "Mission/plan.odt", peut: "X" }));
  assert.ok(v({ type: "droit", nom: "Lina", chemin: "Mission/secret.txt", peut: "L", attendu: false }) && !v({ type: "droit", nom: "Lina", chemin: "Mission/plan.odt", peut: "L", attendu: false }));
  assert.ok(!v({ type: "droit", nom: "Noa", chemin: "Mission/plan.odt", peut: "L", attendu: false }), "un compte qui n'existe pas ne valide rien");
  assert.ok(v({ type: "limite", nom: "Visiteur", fonction: "installer" }) && v({ type: "limite", nom: "Lina", fonction: "installer", bloque: false }) && !v({ type: "limite", nom: "Lina", fonction: "installer" }));
  assert.ok(v({ type: "certificat", id: "ecole" }) && v({ type: "certificat", id: "ecole", magasin: "racine" }) && !v({ type: "certificat", id: "ecole", magasin: "personnel" }));
  assert.ok(v({ type: "pasCertificat", id: "inconnu" }) && !v({ type: "pasCertificat", id: "ecole" }));
  assert.ok(v({ type: "supprime", chemin: "Mission/piege.exe" }) && v({ type: "present", chemin: "Mission/plan.odt" }) && !v({ type: "present", chemin: "Mission/piege.exe" }));
  assert.ok(v({ type: "empreinte", chemin: "Mission/plan.odt" }) && !v({ type: "empreinte", chemin: "Mission/secret.txt" }));
  assert.ok(!v({ type: "inconnu" }));
});
t("système : une condition déjà vraie au départ ne rapporte rien, la casser coûte la moitié des points", () => {
  const tache = { id: "s", type: "systeme", points: 4, depart: STATION, verifs: [
    { type: "compte", nom: "Noa", role: "standard", message: "Crée le compte de Noa." },
    { type: "limite", nom: "Visiteur", fonction: "parametres", message: "Bloque les paramètres au visiteur." },
    { type: "droit", nom: "Lina", chemin: "Mission/secret.txt", peut: "L", attendu: false, message: "Lina ne doit pas lire le fichier secret." }] };
  const avecNoa = copie(STATION); avecNoa.comptes.push({ nom: "Noa", role: "standard", mdp: 2 });
  const tout = copie(avecNoa); tout.limites.Visiteur = ["installer", "parametres"];
  const casse = copie(tout); delete casse.droits["Mission/secret.txt"];
  assert.deepStrictEqual([note(tache, undefined).score, note(tache, undefined).ok], [0, false], "copie vide");
  assert.deepStrictEqual([note(tache, copie(STATION)).score, note(tache, copie(STATION)).ok], [0, false], "état de départ");
  assert.deepStrictEqual([note(tache, avecNoa).score, note(tache, avecNoa).ok], [2, false], "une action sur deux");
  assert.strictEqual(note(tache, avecNoa).message, "Bloque les paramètres au visiteur.");
  assert.deepStrictEqual([note(tache, tout).score, note(tache, tout).ok], [4, true]);
  assert.deepStrictEqual([note(tache, casse).score, note(tache, casse).ok], [2, false], "tout est fait, mais une protection de départ est cassée");
  assert.strictEqual(note(tache, casse).message, "Lina ne doit pas lire le fichier secret.");
});

// ============================================================================ Projet d'équipe (unité 4)
const P = E.projet;
const EQUIPE = [{ id: "ana", nom: "Ana", atouts: ["programmation"] }, { id: "ben", nom: "Ben", atouts: ["dessin", "tests"] }];
const TACHES = [{ id: "plan", nom: "Dessiner le plan", duree: 1, atout: "dessin" }, { id: "code", nom: "Programmer", duree: 2, atout: "programmation", apres: ["plan"] },
  { id: "essai", nom: "Tester", duree: 1, apres: ["code"] }];
const PROJET = { id: "p", type: "projet", points: 4, membres: EQUIPE, taches: TACHES };
const PLAN = { taches: { plan: { qui: "ben", seance: 1 }, code: { qui: "ana", seance: 2 }, essai: { qui: "ben", seance: 4 } }, journal: [] };
const avec = (base, modifs) => { const e = copie(base); Object.keys(modifs).forEach((k) => Object.assign(e.taches[k], modifs[k])); return e; };
t("projet : la réponse reçue est nettoyée (phase, séance, état, journal)", () => {
  const p = P.nettoyer({ taches: { a: { phase: 7, qui: 12, seance: 0, etat: "bof" }, b: { phase: "1", seance: "3", etat: "fini" }, c: "x" },
    journal: [{ genre: "bilan", tache: "a", texte: "x".repeat(400) }, null, "note", { texte: "sans genre" }] });
  assert.deepStrictEqual(p.taches, { a: { phase: null, qui: "12", seance: null, etat: "afaire" }, b: { phase: 1, qui: "", seance: 3, etat: "fini" } });
  assert.strictEqual(p.journal.length, 2);
  assert.strictEqual(p.journal[0].texte.length, 300);
  assert.deepStrictEqual(p.journal[1], { genre: "", tache: "", texte: "sans genre" });
  assert.deepStrictEqual(P.nettoyer("n'importe quoi"), { taches: {}, journal: [] });
});
t("projet : la charge d'un membre est la somme des durées de ses tâches", () => {
  assert.deepStrictEqual(P.charges(PROJET, PLAN), { ana: 2, ben: 2 });
  assert.deepStrictEqual(P.charges(PROJET, avec(PLAN, { code: { qui: "ben" } })), { ana: 0, ben: 4 });
  assert.deepStrictEqual(P.charges(PROJET, avec(PLAN, { code: { qui: "personne" } })), { ana: 0, ben: 2 });
});
t("projet : répartition (responsables, atouts, équilibre)", () => {
  const v = (x, e) => P.verifier(x, P.nettoyer(e), PROJET);
  assert.ok(v({ type: "attribuees" }, PLAN) && !v({ type: "attribuees" }, avec(PLAN, { essai: { qui: "" } })) && !v({ type: "attribuees" }, avec(PLAN, { essai: { qui: "zoe" } })));
  assert.ok(v({ type: "atouts" }, PLAN) && !v({ type: "atouts" }, avec(PLAN, { plan: { qui: "ana" } })), "Ana n'a pas l'atout « dessin »");
  assert.ok(v({ type: "atouts" }, avec(PLAN, { essai: { qui: "ana" } })), "une tâche sans atout utile va à n'importe qui");
  assert.ok(v({ type: "equilibre" }, PLAN) && !v({ type: "equilibre" }, avec(PLAN, { code: { qui: "ben" } })) && v({ type: "equilibre", ecart: 4 }, avec(PLAN, { code: { qui: "ben" } })));
  assert.ok(!v({ type: "equilibre" }, avec(PLAN, { essai: { qui: "" } })), "pas d'équilibre tant qu'une tâche n'a pas de responsable");
  assert.ok(v({ type: "responsable", tache: "plan", parmi: ["ben"] }, PLAN) && !v({ type: "responsable", tache: "plan", parmi: ["ana"] }, PLAN));
  assert.ok(v({ type: "phase", tache: "plan", phase: 0 }, avec(PLAN, { plan: { phase: 0 } })) && !v({ type: "phase", tache: "plan", phase: 0 }, PLAN));
});
t("projet : planning (ordre des tâches, délai, personne à deux endroits à la fois)", () => {
  const v = (x, e) => P.verifier(x, P.nettoyer(e), PROJET);
  assert.ok(v({ type: "planifie" }, PLAN) && !v({ type: "planifie" }, avec(PLAN, { essai: { seance: null } })));
  assert.ok(v({ type: "ordre" }, PLAN));
  assert.ok(!v({ type: "ordre" }, avec(PLAN, { essai: { seance: 3 } })), "« Tester » ne peut pas commencer pendant la seconde séance de « Programmer »");
  assert.ok(!v({ type: "ordre" }, avec(PLAN, { code: { seance: 1 } })), "« Programmer » attend la fin du plan");
  assert.ok(v({ type: "delai", max: 4 }, PLAN) && !v({ type: "delai", max: 3 }, PLAN));
  assert.ok(v({ type: "sansChevauchement" }, PLAN));
  assert.ok(!v({ type: "sansChevauchement" }, avec(PLAN, { essai: { seance: 1 } })), "Ben ne fait pas deux tâches à la même séance");
  assert.ok(v({ type: "sansChevauchement" }, avec(PLAN, { code: { seance: 1 } })), "deux responsables différents peuvent travailler en même temps");
  assert.ok(!v({ type: "sansChevauchement" }, avec(PLAN, { code: { qui: "ben", seance: 3 } })), "une tâche de 2 séances occupe aussi la suivante");
});
t("projet : avancement et journal de bord", () => {
  const v = (x, e) => P.verifier(x, P.nettoyer(e), PROJET);
  assert.ok(v({ type: "etat", tache: "plan", etat: "fini" }, avec(PLAN, { plan: { etat: "fini" } })) && !v({ type: "etat", tache: "plan", etat: "fini" }, PLAN));
  assert.ok(v({ type: "etat", tache: "plan", etat: "afaire" }, PLAN), "une tâche sans état est « à faire »");
  const journal = (...notes) => Object.assign(copie(PLAN), { journal: notes });
  const probleme = { genre: "probleme", tache: "code", texte: "Le rover dévie vers la gauche." };
  assert.ok(v({ type: "note", genre: "probleme", tache: "code" }, journal(probleme)));
  assert.ok(!v({ type: "note", genre: "probleme", tache: "plan" }, journal(probleme)), "note liée à une autre tâche");
  assert.ok(!v({ type: "note", genre: "decision" }, journal(probleme)), "autre genre de note");
  assert.ok(!v({ type: "note", genre: "probleme" }, journal({ genre: "probleme", tache: "code", texte: "bof" })), "une trace de trois lettres n'en est pas une");
  assert.ok(!v({ type: "note", genre: "probleme", longueur: 40 }, journal(probleme)) && v({ type: "note", genre: "probleme", longueur: 20 }, journal(probleme)));
  assert.ok(!v({ type: "note", genre: "probleme" }, PLAN));
});
t("projet : le tableau de départ ne rapporte rien, un réglage de départ défait coûte la moitié", () => {
  const tache = Object.assign({}, PROJET, { depart: PLAN, verifs: [{ type: "etat", tache: "plan", etat: "fini", message: "Le plan est terminé." },
    { type: "note", genre: "avancement", message: "Note l'avancement dans le journal." }, { type: "attribuees", message: "Chaque tâche garde son responsable." }] });
  const fini = avec(PLAN, { plan: { etat: "fini" } });
  const complet = Object.assign(copie(fini), { journal: [{ genre: "avancement", tache: "", texte: "Séance 2 : le plan est terminé." }] });
  assert.deepStrictEqual([note(tache, null).score, note(tache, null).ok], [0, false]);
  assert.deepStrictEqual([note(tache, copie(PLAN)).score, note(tache, copie(PLAN)).ok], [0, false]);
  assert.deepStrictEqual([note(tache, fini).score, note(tache, fini).ok], [2, false]);
  assert.deepStrictEqual([note(tache, complet).score, note(tache, complet).ok], [4, true]);
  const sansResponsable = avec(complet, { essai: { qui: "" } });
  assert.deepStrictEqual([note(tache, sansResponsable).score, note(tache, sansResponsable).ok], [2, false]);
  assert.strictEqual(note(tache, sansResponsable).message, "Chaque tâche garde son responsable.");
});
t("projet, contrôle final : seuls les verdicts « respectée / non respectée » sont gardés, et seulement s'il y en a", () => {
  assert.deepStrictEqual(P.nettoyer(PLAN).controle, undefined, "pas de verdict : pas de champ, les anciennes réponses restent telles quelles");
  const p = P.nettoyer(Object.assign(copie(PLAN), { controle: { e1: "ok", e2: "ko", e3: "peut-être", e4: 1, "": "ok" } }));
  assert.deepStrictEqual(p.controle, { e1: "ok", e2: "ko" });
  assert.deepStrictEqual(P.nettoyer(Object.assign(copie(PLAN), { controle: "tout va bien" })).controle, undefined);
});
t("projet, contrôle final : un verdict par exigence, rien au départ, une erreur de verdict fait perdre sa part", () => {
  const cahier = [{ id: "e1", texte: "Le rover s'arrête dans la zone." }, { id: "e2", texte: "Il affiche une coche." }, { id: "e3", texte: "Chaque fonction est signée." }];
  const tache = Object.assign({}, PROJET, { points: 3, depart: PLAN, controle: { titre: "le rover", cahier, produit: { langage: "makecode", code: "basic.show_icon(IconNames.YES)", monde: {} } },
    verifs: [{ type: "controle", exigence: "e1", verdict: "ko", message: "Regarde où le rover s'arrête." }, { type: "controle", exigence: "e2", verdict: "ok", message: "Regarde l'écran de la carte." },
      { type: "controle", exigence: "e3", verdict: "ko", message: "Relis le programme." }] });
  const avecVerdicts = (c) => Object.assign(copie(PLAN), { controle: c });
  assert.ok(P.verifier({ type: "controle", exigence: "e1", verdict: "ko" }, P.nettoyer(avecVerdicts({ e1: "ko" })), tache));
  assert.ok(!P.verifier({ type: "controle", exigence: "e1", verdict: "ko" }, P.nettoyer(PLAN), tache), "pas de verdict = pas contrôlé");
  assert.deepStrictEqual([note(tache, copie(PLAN)).score, note(tache, copie(PLAN)).ok], [0, false]);
  assert.deepStrictEqual([note(tache, avecVerdicts({ e1: "ko", e2: "ok", e3: "ko" })).score, note(tache, avecVerdicts({ e1: "ko", e2: "ok", e3: "ko" })).ok], [3, true]);
  const tropGentil = note(tache, avecVerdicts({ e1: "ok", e2: "ok", e3: "ok" }));
  assert.deepStrictEqual([tropGentil.score, tropGentil.ok, tropGentil.message], [1, false, "Regarde où le rover s'arrête. (et 1 autre(s) point(s) à revoir)"]);
  // L'énoncé public garde le cahier des charges et le produit à contrôler, pas les verdicts attendus
  const pub = E.publique(Object.assign({ solution: avecVerdicts({ e1: "ko", e2: "ok", e3: "ko" }) }, tache));
  assert.ok(pub.controle && pub.controle.cahier.length === 3 && pub.controle.produit.code && !pub.verifs && !pub.solution);
});

// ============================================================================ Plan de sauvegarde (unité 8)
const B = E.sauvegarde;
const DONNEES = [{ id: "expose", nom: "Exposé en cours", taille: 0.5, change: 1 }, { id: "photos", nom: "Photos", taille: 40 }, { id: "jeux", nom: "Jeux", taille: 120, precieux: false }];
const SUPPORTS = [{ id: "disque", nom: "Disque branché", lieu: "sur place", capacite: 500, prix: 60, rythmes: [1, 7, 30], branche: true },
  { id: "tiroir", nom: "Disque rangé", lieu: "sur place", capacite: 250, prix: 50, rythmes: [7, 30], manuel: true },
  { id: "proche", nom: "Disque chez un proche", lieu: "ailleurs", capacite: 250, prix: 50, rythmes: [30], manuel: true },
  { id: "enligne", nom: "Espace en ligne", lieu: "en ligne", capacite: 20, prix: 40, rythmes: [1, 7, 30], branche: true, versions: true },
  { id: "miroir", nom: "Dossier synchronisé", lieu: "en ligne", capacite: 15, prix: 0, rythmes: [0], miroir: true }];
const T_PLAN = { id: "v", type: "sauvegarde", points: 4, donnees: DONNEES, supports: SUPPORTS, medailles: { or: 140, argent: 150 }, verifs: [
  { type: "survit", donnee: "expose", message: "L'exposé ne se récupère pas à temps." }, { type: "survit", donnee: "photos", message: "Les photos ne se récupèrent pas." },
  { type: "regle321", message: "Deux vraies sauvegardes, dont une ailleurs." }, { type: "capacite", message: "Un support est trop plein." }] };
const OR = { copies: { expose: { tiroir: 7, enligne: 1 }, photos: { tiroir: 30, proche: 30 } } };
t("sauvegarde : la réponse reçue est nettoyée (rythmes connus, entrées vides, valeurs farfelues)", () => {
  assert.deepStrictEqual(B.nettoyer(null), { copies: {} });
  assert.deepStrictEqual(B.nettoyer({ copies: "tout" }), { copies: {} });
  assert.deepStrictEqual(B.nettoyer({ copies: { expose: { enligne: "1", tiroir: 3, miroir: 0, proche: null }, photos: {}, jeux: "non", "": { disque: 1 } }, cout: 0, medaille: "or" }), { copies: { expose: { enligne: 1, miroir: 0 } } });
});
t("sauvegarde : ce que chaque sinistre détruit (miroir, support relié, support sur place)", () => {
  const sup = (id) => SUPPORTS.find((x) => x.id === id);
  const perdus = (sinistre) => SUPPORTS.filter((x) => B.detruit(x, sinistre)).map((x) => x.id);
  assert.deepStrictEqual(perdus("panne"), [], "la panne ne touche que l'ordinateur");
  assert.deepStrictEqual(perdus("erreur"), ["miroir"], "l'effacement est recopié aussitôt dans le miroir");
  assert.deepStrictEqual(perdus("rancon"), ["disque", "miroir"], "tout ce qui est relié et ne garde pas d'anciennes versions");
  assert.deepStrictEqual(perdus("lieu"), ["disque", "tiroir"], "tout ce qui est sur place");
  assert.strictEqual(B.lieu({}), "sur place");
  assert.strictEqual(B.detruit(Object.assign({}, sup("miroir"), { versions: true }), "erreur"), false, "un miroir qui garde les versions permet de revenir en arrière");
  assert.deepStrictEqual(B.sinistres({}), ["erreur", "panne", "rancon", "lieu"]);
  assert.deepStrictEqual(B.sinistres({ sinistres: ["panne", "météorite", "erreur"] }), ["panne", "erreur"]);
});
t("sauvegarde : bilan d'un plan (copies, charge des supports, coût, jours perdus par sinistre)", () => {
  const b = B.bilan(T_PLAN, B.nettoyer(OR));
  assert.deepStrictEqual(b.copies.expose.map((c) => [c.support.id, c.jours]), [["tiroir", 7], ["enligne", 1]]);
  assert.deepStrictEqual([b.charges.tiroir, b.charges.enligne, b.charges.proche], [40.5, 0.5, 40]);
  assert.deepStrictEqual([b.cout, b.pleins, b.utilises.slice().sort()], [140, [], ["enligne", "proche", "tiroir"]]);
  assert.deepStrictEqual(b.pertes.expose, { erreur: 1, panne: 1, rancon: 1, lieu: 1 });
  assert.deepStrictEqual(b.pertes.photos, { erreur: 30, panne: 30, rancon: 30, lieu: 30 });
  assert.deepStrictEqual(b.pertes.jeux, { erreur: null, panne: null, rancon: null, lieu: null });
  // Un rythme que le support ne permet pas est ignoré : on ne passe pas chez un proche tous les jours
  assert.deepStrictEqual(B.bilan(T_PLAN, { copies: { photos: { proche: 1 } } }).copies.photos || [], []);
  // Trop de données sur un petit support
  const plein = B.bilan(T_PLAN, { copies: { photos: { enligne: 30 } } });
  assert.deepStrictEqual([plein.pleins, plein.charges.enligne], [["enligne"], 40]);
});
t("sauvegarde : chaque type de vérification", () => {
  const v = (x, plan) => B.verifier(x, B.nettoyer({ copies: plan }), T_PLAN);
  assert.ok(v({ type: "survit", donnee: "expose" }, { expose: { enligne: 1 } }));
  assert.ok(!v({ type: "survit", donnee: "expose" }, { expose: { enligne: 7 } }), "une copie par semaine ne suffit pas pour une donnée modifiée chaque jour");
  assert.ok(v({ type: "survit", donnee: "expose", perte: 7 }, { expose: { enligne: 7 } }), "sauf si l'activité accepte de perdre une semaine");
  assert.ok(!v({ type: "survit", donnee: "expose" }, { expose: { disque: 1 } }), "le disque branché ne survit ni au rançongiciel ni à l'incendie");
  assert.ok(v({ type: "survit", donnee: "expose", sinistre: ["erreur", "panne"] }, { expose: { disque: 1 } }));
  assert.ok(!v({ type: "survit", donnee: "expose", sinistre: "erreur" }, { expose: { miroir: 0 } }), "la synchronisation n'est pas une sauvegarde");
  assert.ok(v({ type: "survit", donnee: "photos" }, { photos: { proche: 30 } }) && !v({ type: "survit", donnee: "photos" }, { photos: { tiroir: 7 } }));
  assert.ok(!v({ type: "survit" }, { expose: { enligne: 1 } }) && v({ type: "survit" }, OR.copies), "sans donnée précisée : toutes les irremplaçables, pas les jeux");
  assert.ok(v({ type: "regle321" }, OR.copies));
  assert.ok(!v({ type: "regle321", donnee: "expose" }, { expose: { enligne: 1, miroir: 0 } }), "un simple miroir ne compte pas parmi les deux sauvegardes");
  assert.ok(!v({ type: "regle321", donnee: "photos" }, { photos: { disque: 30, tiroir: 30 } }), "deux copies, mais toutes les deux sur place");
  assert.ok(!v({ type: "regle321", donnee: "photos" }, { photos: { proche: 30 } }), "une seule sauvegarde");
  assert.deepStrictEqual(B.regle321(B.bilan(T_PLAN, B.nettoyer({ copies: { expose: { enligne: 1, miroir: 0 } } })).copies.expose), { copies: 1, ailleurs: true, ok: false });
  assert.ok(v({ type: "copie", donnee: "photos", lieu: "ailleurs" }, OR.copies) && !v({ type: "copie", donnee: "photos", lieu: "en ligne" }, OR.copies));
  assert.ok(v({ type: "copie", donnee: "expose", support: "enligne", jours: 1 }, OR.copies) && !v({ type: "copie", donnee: "expose", support: "tiroir", jours: 1 }, OR.copies));
  assert.ok(v({ type: "pasCopie", donnee: "jeux" }, OR.copies) && !v({ type: "pasCopie", donnee: "jeux" }, { jeux: { disque: 30 } }));
  assert.ok(v({ type: "budget", max: 140 }, OR.copies) && !v({ type: "budget", max: 139 }, OR.copies));
  assert.ok(v({ type: "capacite" }, OR.copies) && !v({ type: "capacite" }, { photos: { enligne: 30 } }));
  assert.ok(!v({ type: "inconnu" }, OR.copies));
});
t("sauvegarde : plan vide = zéro, crédit partiel, un support trop plein coûte la moitié, médaille selon le coût", () => {
  assert.deepStrictEqual([note(T_PLAN, null).score, note(T_PLAN, null).ok], [0, false]);
  assert.deepStrictEqual([note(T_PLAN, { copies: {} }).score, note(T_PLAN, { copies: {} }).ok], [0, false]);
  const moitie = note(T_PLAN, { copies: { expose: { enligne: 1 } } }, { partiel: true });
  assert.deepStrictEqual([moitie.ok, moitie.score > 0 && moitie.score < 4], [false, true], JSON.stringify(moitie));
  const or = note(T_PLAN, OR, { partiel: true });
  assert.deepStrictEqual([or.ok, or.score, or.cout, or.medaille], [true, 4, 140, "or"]);
  const argent = note(T_PLAN, { copies: { expose: { disque: 1, enligne: 1 }, photos: { disque: 30, proche: 30 } } }, { partiel: true });
  assert.deepStrictEqual([argent.ok, argent.cout, argent.medaille], [true, 150, "argent"]);
  const bronze = note(T_PLAN, { copies: { expose: { disque: 1, enligne: 1 }, photos: { tiroir: 30, proche: 30 } } }, { partiel: true });
  assert.deepStrictEqual([bronze.ok, bronze.cout, bronze.medaille], [true, 200, "bronze"]);
  // Les jeux sur le petit espace en ligne : toutes les données sont protégées, mais le support déborde
  const deborde = note(T_PLAN, { copies: Object.assign(copie(OR.copies), { jeux: { enligne: 30 } }) }, { partiel: true });
  assert.deepStrictEqual([deborde.ok, deborde.score, deborde.medaille, deborde.message], [false, 2, undefined, "Un support est trop plein."]);
  // La médaille ne se déclare pas : elle se recalcule à partir du plan
  assert.strictEqual(note(T_PLAN, Object.assign({ medaille: "or", cout: 1 }, { copies: { expose: { enligne: 1 } } })).medaille, undefined);
  assert.deepStrictEqual(E.nettoyerReponses([T_PLAN], { v: { copies: { expose: { enligne: "1", lune: 1 } }, medaille: "or" } }), { v: { copies: { expose: { enligne: 1 } } } });
  const pub = E.publique(Object.assign({ solution: OR, regle321: true }, T_PLAN));
  assert.ok(pub.donnees && pub.supports && pub.medailles && pub.regle321 === true && !pub.verifs && !pub.solution, "l'énoncé public ne porte ni critères ni plan de référence");
});

// ============================================================================ Commentaires d'un programme (unité 5)
t("programme : la vérification « commentaire » compte les # suivis d'une courte phrase, pas ceux des textes", () => {
  const compte = (code) => A.structure(code).commentaire || 0;
  const verif = (code, min) => A.verifier({ langage: "python", verifs: [{ type: "structure", contient: "commentaire", min, message: "Commente ton programme." }] }, { code }).ok;
  assert.strictEqual(compte("# Calcule la réserve d'eau\nreserve = 100   # en litres, mesurés ce matin\nprint(reserve)"), 2);
  assert.strictEqual(compte("x = 1  # ok\n# à faire\n#\n#!!! ??? ...\nprint(x)"), 0, "un mot ou deux, ou des signes, ne font pas un commentaire utile");
  assert.strictEqual(compte('print("# ceci est un texte, pas un commentaire")\nprint(\'# ni cela non plus, vraiment\')'), 0);
  assert.strictEqual(compte('message = "dièse # dans un texte"   # mais ceci est un vrai commentaire\nprint(message)'), 1);
  assert.strictEqual(compte("# Première étape : lire la donnée\n# Deuxième étape : faire le calcul\n# Troisième étape : afficher le résultat\nprint(1)"), 3);
  assert.ok(verif("# Affiche la réserve d'eau\nprint(100)", 1) && !verif("# Affiche la réserve d'eau\nprint(100)", 2) && !verif("print(100)", 1));
  assert.ok(/commentaire/.test(A.ETIQUETTES_STRUCTURE.commentaire));
});

// ============================================================================ Logigramme (unité 5)
const L = E.logigramme;
const BANQUE = [{ id: "lire", texte: "Lire n", py: 'n = int(input("N ? "))', genre: "es" }, { id: "pos", texte: "n > 0 ?", py: "n > 0", genre: "test" },
  { id: "aff", texte: "Afficher n", py: "print(n)", genre: "es" }, { id: "dec", texte: "n ← n − 1", py: "n = n - 1", genre: "action" },
  { id: "fin", texte: "Afficher « Fin »", py: 'print("Fin")', genre: "es" }, { id: "zero", texte: "Afficher « Zéro »", py: 'print("Zéro")', genre: "es" }];
const REBOURS = [{ k: "es", v: "lire" }, { k: "tantque", v: "pos", corps: [{ k: "es", v: "aff" }, { k: "action", v: "dec" }] }, { k: "es", v: "fin" }];
const T_REBOURS = { id: "l", type: "logigramme", points: 4, langage: "python", banque: BANQUE, verifs: [
  { type: "formes", garde: true, message: "Une entrée ou une sortie se dessine dans un parallélogramme." },
  { type: "symboles", symbole: "tantque", min: 1, garde: true, message: "Il faut une boucle." },
  { type: "sortie", attendu: ["3", "2", "1", "Fin"], scenario: { entrees: ["3"] }, message: "Avec 3, on attend 3, 2, 1 puis Fin." },
  { type: "sortie", attendu: ["Fin"], scenario: { entrees: ["0"] }, message: "Avec 0, on attend seulement Fin." }] };
t("logigramme : la réponse reçue est nettoyée (symboles inconnus, profondeur, taille)", () => {
  const p = L.nettoyer({ arbre: [{ k: "truc", v: 12 }, { k: "si", v: "pos" }, { k: "tantque", v: "pos", corps: "x" }, { k: "toujours", v: "ignoré", corps: [{ k: "es", v: "aff", oui: [1] }] }, null, "x"] });
  assert.deepStrictEqual(p.arbre, [{ k: "action", v: "12" }, { k: "si", v: "pos", oui: [], non: [] }, { k: "tantque", v: "pos", corps: [] }, { k: "toujours", v: "ignoré", corps: [{ k: "es", v: "aff" }] }]);
  let profond = { k: "es", v: "aff" };
  for (let i = 0; i < 9; i++) profond = { k: "tantque", v: "pos", corps: [profond] };
  let niveaux = 0;
  for (let x = L.nettoyer({ arbre: [profond] }).arbre[0]; x; x = (x.corps || [])[0]) niveaux++;
  assert.strictEqual(niveaux, 6, "6 niveaux au plus");
  assert.strictEqual(L.nettoyer({ arbre: Array.from({ length: 200 }, () => ({ k: "es", v: "aff" })) }).arbre.length, 60);
  assert.deepStrictEqual(L.nettoyer(null), { arbre: [] });
});
t("logigramme : traduction en Python (séquence, test, boucle, branches vides)", () => {
  const c = L.compiler(T_REBOURS, REBOURS);
  assert.strictEqual(c.code, 'n = int(input("N ? "))\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("Fin")');
  assert.deepStrictEqual([c.noeuds, c.incomplet, c.formes], [5, 0, 0]);
  assert.deepStrictEqual(c.compte, { action: 1, es: 3, si: 0, tantque: 1, toujours: 0 });
  const si = (oui, non) => L.compiler(T_REBOURS, [{ k: "si", v: "pos", oui, non }]).code;
  assert.strictEqual(si([{ k: "es", v: "aff" }], [{ k: "es", v: "zero" }]), "if n > 0:\n    print(n)\nelse:\n    print(\"Zéro\")");
  assert.strictEqual(si([{ k: "es", v: "aff" }], []), "if n > 0:\n    print(n)", "pas de « sinon » pour une branche Non vide");
  assert.strictEqual(si([], [{ k: "es", v: "zero" }]), "if n > 0:\n    pass\nelse:\n    print(\"Zéro\")");
  assert.strictEqual(L.compiler(T_REBOURS, [{ k: "tantque", v: "pos", corps: [] }]).code, "while n > 0:\n    pass");
  assert.strictEqual(L.compiler(T_REBOURS, [{ k: "si", v: "pos", oui: [{ k: "si", v: "pos", oui: [{ k: "es", v: "aff" }], non: [] }], non: [] }]).code, "if n > 0:\n    if n > 0:\n        print(n)");
});
t("logigramme : symboles sans texte, textes impossibles, formes qui ne vont pas", () => {
  assert.strictEqual(L.compiler(T_REBOURS, [{ k: "es", v: "" }, { k: "es", v: "fin" }]).incomplet, 1);
  assert.strictEqual(L.compiler(T_REBOURS, [{ k: "es", v: "inconnu" }]).incomplet, 1);
  assert.strictEqual(L.compiler(T_REBOURS, [{ k: "action", v: "pos" }]).incomplet, 1, "une question n'est pas une action");
  assert.strictEqual(L.compiler(T_REBOURS, [{ k: "si", v: "aff", oui: [], non: [] }]).incomplet, 1, "une sortie n'est pas un test");
  const c = L.compiler(T_REBOURS, [{ k: "action", v: "lire" }, { k: "es", v: "dec" }, { k: "es", v: "fin" }]);
  assert.deepStrictEqual([c.incomplet, c.formes], [0, 2], "une entrée dans un rectangle, un calcul dans un parallélogramme");
  assert.strictEqual(c.code, 'n = int(input("N ? "))\nn = n - 1\nprint("Fin")', "le programme se traduit quand même");
});
t("logigramme : boucle « toujours », en Python puis pour la carte (fonction toujours de l'éditeur, variables globales)", () => {
  assert.strictEqual(L.compiler(T_REBOURS, [{ k: "toujours", v: "", corps: [{ k: "es", v: "aff" }] }]).code, "while True:\n    print(n)");
  assert.strictEqual(L.compiler(T_REBOURS, [{ k: "toujours", v: "", corps: [] }]).code, "while True:\n    pass");
  const carte = { langage: "makecode", banque: [{ id: "zero", texte: "n ← 0", py: "n = 0", genre: "action" }, { id: "plus", texte: "n ← n + 1", py: "n += 1", genre: "action" },
    { id: "montrer", texte: "Afficher n", py: "basic.show_number(n)", genre: "es" }, { id: "t", texte: "Lire la température", py: "t = input.temperature()", genre: "es" }] };
  const c = L.compiler(carte, [{ k: "action", v: "zero" }, { k: "toujours", v: "", corps: [{ k: "action", v: "plus" }, { k: "es", v: "montrer" }] }]);
  assert.strictEqual(c.code, "n = 0\ndef on_forever():\n    global n\n    n += 1\n    basic.show_number(n)\nbasic.forever(on_forever)");
  assert.strictEqual(c.compte.toujours, 1);
  const m = A.executer(c.code, { mode: "makecode", scenario: { duree: 6000 } });
  assert.ok(!m.erreur, m.erreur && m.erreur.texte());
  assert.deepStrictEqual(m.monde.affichages.slice(0, 3).map((a) => String(a.valeur)), ["1", "2", "3"], "la boucle tourne vraiment sur la carte");
  const local = L.compiler(carte, [{ k: "toujours", v: "", corps: [{ k: "es", v: "t" }] }]).code;
  assert.strictEqual(local, "def on_forever():\n    t = input.temperature()\nbasic.forever(on_forever)", "pas de « global » pour une variable propre à la boucle");
  const deux = L.compiler(carte, [{ k: "toujours", v: "", corps: [] }, { k: "toujours", v: "", corps: [] }]).code;
  assert.ok(/def on_forever\(\):\n {4}pass\nbasic\.forever\(on_forever\)\ndef on_forever2\(\):\n {4}pass\nbasic\.forever\(on_forever2\)/.test(deux), deux);
});
t("logigramme : corrigé comme un programme, le dessin compte aussi", () => {
  assert.deepStrictEqual([note(T_REBOURS, { arbre: REBOURS }).score, note(T_REBOURS, { arbre: REBOURS }).ok], [4, true]);
  const vide = note(T_REBOURS, { arbre: [] });
  assert.deepStrictEqual([vide.score, vide.ok], [0, false]);
  assert.ok(/vide/.test(vide.message), vide.message);
  assert.deepStrictEqual([note(T_REBOURS, undefined).score, note(T_REBOURS, undefined).ok], [0, false]);
  const incomplet = note(T_REBOURS, { arbre: [{ k: "es", v: "lire" }, { k: "tantque", v: "", corps: [] }] });
  assert.deepStrictEqual([incomplet.score, incomplet.ok], [0, false]);
  assert.ok(/pas encore de texte/.test(incomplet.message), incomplet.message);
  // Sans boucle : un des deux essais passe par hasard, mais la boucle exigée manque : moins de la moitié des points
  const sansBoucle = note(T_REBOURS, { arbre: [{ k: "es", v: "lire" }, { k: "es", v: "fin" }] });
  assert.ok(!sansBoucle.ok && sansBoucle.score <= 1, JSON.stringify(sansBoucle));
  // Bon programme, mais l'entrée est dessinée dans un rectangle : pas validé
  const formes = copie(REBOURS); formes[0].k = "action";
  const rf = note(T_REBOURS, { arbre: formes });
  assert.ok(!rf.ok && rf.score <= 2 && /parallélogramme/.test(rf.message), JSON.stringify(rf));
  // Boucle qui ne s'arrête jamais dès que n > 0 : le correcteur ne plante pas, le dit, et ne compte que l'essai avec 0
  const infini = note(T_REBOURS, { arbre: [{ k: "es", v: "lire" }, { k: "tantque", v: "pos", corps: [{ k: "es", v: "aff" }] }, { k: "es", v: "fin" }] });
  assert.deepStrictEqual([infini.ok, infini.score], [false, 2], JSON.stringify(infini));
  assert.ok(/boucle infinie/.test(infini.message), infini.message);
});
t("logigramme : au formatif, le retour ne dévoile pas le détail attendu", () => {
  const r = note(T_REBOURS, { arbre: [{ k: "es", v: "lire" }, { k: "tantque", v: "pos", corps: [{ k: "action", v: "dec" }] }, { k: "es", v: "fin" }] }, { detail: false });
  assert.ok(!r.ok && r.message && !/3, 2, 1/.test(r.message.replace("Avec 3, on attend 3, 2, 1 puis Fin.", "")), r.message);
});

// ============================================================================ Chapitres ajoutés
const DOSSIERS = { blo: "programmation/contenu/blocs", mpy: "programmation/contenu/python-editeur", pyt: "programmation/contenu/python", sec: "securite/contenu" };
const lire = (pre, id) => JSON.parse(fs.readFileSync(path.join(racine, "modules", DOSSIERS[pre], id + ".json"), "utf8"));
const catalogue = (pre) => lire(pre, "catalogue").modules;
const CHAPITRES = { "sec-07": "systeme", "sec-08": "systeme", "blo-09": "projet", "mpy-06": "projet", "pyt-07": "logigramme" };
t("compléments : cinq chapitres, chacun avec sa leçon animée, deux entraînements et un formatif", () => {
  for (const [id, type] of Object.entries(CHAPITRES)) {
    const ch = catalogue(id.slice(0, 3)).find((m) => m.id === id);
    assert.ok(ch, id + " absent du catalogue");
    const types4 = ch.etapes.map((e) => e.type);
    assert.deepStrictEqual(types4.slice(0, 3).concat(types4.slice(-1)), ["lecon", "entrainement", "entrainement", "formatif"], id);
    assert.ok(types4.slice(3, -1).every((x) => x === "lecon" || x === "entrainement"), id + " : entre les deux, des leçons et des entraînements seulement");
    const lecon = lire(id.slice(0, 3), ch.etapes[0].id);
    assert.ok(lecon.sections.length >= 5 && lecon.demo && lecon.demo.type === type, id + " : leçon et démonstration « " + type + " »");
    const types = new Set(ch.etapes.filter((e) => e.type !== "lecon").flatMap((e) => lire(id.slice(0, 3), e.id).taches.map((x) => x.type)));
    assert.ok(types.has(type), id + " : au moins une activité « " + type + " » (" + [...types].join(", ") + ")");
  }
  const logigrammes = catalogue("blo").find((m) => m.id === "blo-05").etapes.map((e) => e.id);
  assert.ok(logigrammes.includes("blo-05-e3") && logigrammes.indexOf("blo-05-e3") < logigrammes.indexOf("blo-05-f1"), "blo-05-e3 avant le formatif");
  assert.ok(lire("blo", "blo-05-e3").taches.filter((x) => x.type === "logigramme").length >= 3);
});
// Toutes les activités des trois nouveaux types, dans les entraînements publics (les formatifs et sommatifs sont corrigés par le serveur)
const ACTIVITES = Object.keys(DOSSIERS).flatMap((pre) => catalogue(pre).flatMap((m) => m.etapes).filter((e) => e.type === "entrainement")
  .flatMap((e) => lire(pre, e.id).taches.filter((x) => ["systeme", "projet", "logigramme", "sauvegarde"].includes(x.type)).map((x) => ({ ex: e.id, x }))));
t("compléments : au moins 20 activités avec les nouveaux simulateurs dans les entraînements", () => {
  const par = (type) => ACTIVITES.filter((a) => a.x.type === type).length;
  assert.ok(ACTIVITES.length >= 20 && par("systeme") >= 6 && par("projet") >= 5 && par("logigramme") >= 7, `${par("systeme")} système, ${par("projet")} projet, ${par("logigramme")} logigramme`);
});
for (const { ex, x } of ACTIVITES) {
  const nom = `${ex} ${x.id} (${x.type})`;
  if (x.type === "logigramme") {
    t(`${nom} : solution complète et bien dessinée, banque avec au moins un intrus`, () => {
      const c = L.compiler(x, x.solution.arbre);
      assert.deepStrictEqual([c.incomplet, c.formes], [0, 0]);
      assert.ok(!A.analyser || A.analyser(c.code).ok !== false, "traduction lisible par l'interpréteur");
      const utilises = new Set(JSON.stringify(x.solution.arbre).match(/"v":"[^"]*"/g).map((s) => s.slice(5, -1)));
      assert.ok(x.banque.some((b) => !utilises.has(b.id)), "tous les textes de la banque servent : il faut un intrus");
      assert.ok(x.banque.every((b) => b.texte.length <= 44 && (b.genre !== "test" || b.texte.length <= 26)), "textes courts (ils tiennent dans les symboles)");
      assert.ok(x.verifs.some((v) => v.type === "formes" && v.garde), "la forme des symboles est exigée");
    });
    t(`${nom} : ni le premier symbole seul, ni la solution privée d'un symbole ne sont validés`, () => {
      assert.ok(!note(x, { arbre: [x.solution.arbre[0].k === "toujours" ? { k: "toujours", v: "", corps: [] } : { k: x.solution.arbre[0].k, v: x.solution.arbre[0].v, oui: [], non: [], corps: [] }] }).ok);
      const prive = copie(x.solution.arbre);
      const dernier = (l) => { const d = l[l.length - 1]; const sous = d.corps || d.non || d.oui; if (sous && sous.length) dernier(sous); else l.pop(); };
      dernier(prive);
      const r = note(x, { arbre: prive });
      assert.ok(!r.ok && r.score < (x.points || 1), JSON.stringify(r));
    });
  } else {
    t(`${nom} : l'état de départ ne rapporte aucun point`, () => {
      const depart = x.type === "systeme" ? E.systeme.nettoyer(x.depart) : x.type === "sauvegarde" ? B.nettoyer(x.depart) : E.projet.nettoyer(x.depart);
      assert.deepStrictEqual([note(x, depart).score, note(x, depart).ok], [0, false]);
      assert.ok(x.verifs.length >= 2 && x.verifs.every((v) => v.message && v.message.length > 12), "chaque condition a son message");
    });
  }
}
// Les démonstrations des leçons : rejouées ici comme la page les joue
t("démonstrations « logigramme » : les étapes construisent un logigramme complet, qui s'exécute", () => {
  let vues = 0;
  for (const pre of Object.keys(DOSSIERS)) for (const e of catalogue(pre).flatMap((m) => m.etapes).filter((x) => x.type === "lecon")) {
    const d = lire(pre, e.id).demo;
    if (!d || d.type !== "logigramme") continue;
    vues++;
    let arbre = copie((d.depart && d.depart.arbre) || []);
    const liste = (chemin) => { let l = arbre; for (let i = 0; i < chemin.length; i += 2) l = l[chemin[i]][chemin[i + 1]]; return l; };
    const saisies = [];
    d.etapes.forEach((p) => {
      assert.ok(p.texte && p.texte.length <= 200, e.id + " : texte d'étape");
      assert.ok(!p.action || ["ajouter", "executer", "saisir", "vider"].includes(p.action), e.id + " action " + p.action);
      if (p.action === "vider") arbre = [];
      if (p.action === "saisir") saisies.push(String(p.valeur));
      if (p.action !== "ajouter") return;
      const b = d.banque.find((y) => y.id === p.id);
      assert.ok(p.symbole === "toujours" || b, e.id + " texte " + p.id);
      const l = liste(p.chemin || []);
      l.splice(p.position === undefined ? l.length : p.position, 0, Object.assign({ k: p.symbole, v: p.id || "" }, p.symbole === "si" ? { oui: [], non: [] } : p.symbole === "tantque" || p.symbole === "toujours" ? { corps: [] } : {}));
    });
    const c = L.compiler(d, arbre);
    assert.deepStrictEqual([c.incomplet, c.formes, c.noeuds > 2], [0, 0, true], e.id);
    const m = A.executer(c.code, { mode: d.langage === "makecode" ? "makecode" : "python", scenario: Object.assign({ entrees: saisies.slice(0, 1), duree: 2000 }, d.monde || {}) });
    assert.ok(!m.erreur, e.id + " : " + (m.erreur && m.erreur.texte()));
  }
  assert.ok(vues >= 1);
});
t("démonstrations « projet » : les étapes visent des tâches, des membres et des genres de note qui existent", () => {
  let vues = 0;
  for (const pre of Object.keys(DOSSIERS)) for (const e of catalogue(pre).flatMap((m) => m.etapes).filter((x) => x.type === "lecon")) {
    const d = lire(pre, e.id).demo;
    if (!d || d.type !== "projet") continue;
    vues++;
    const ids = d.taches.map((x) => x.id), vuesTableau = d.vues || ["taches", "planning", "journal"], champs = d.champs || ["phase", "qui", "etat"];
    d.etapes.forEach((p) => {
      assert.ok(p.texte && p.texte.length <= 200, e.id + " : texte d'étape");
      assert.ok(!p.action || ["onglet", "regler", "note", "lancer", "verdict"].includes(p.action), e.id + " action " + p.action);
      if (p.action === "lancer") assert.ok(d.controle && d.controle.produit.code && vuesTableau.includes("controle"), e.id + " : rien à lancer");
      if (p.action === "verdict") assert.ok(d.controle.cahier.some((x) => x.id === p.exigence) && ["ok", "ko"].includes(p.verdict), e.id + " verdict " + p.exigence);
      if (p.action === "onglet") assert.ok(vuesTableau.includes(p.valeur), e.id + " onglet " + p.valeur);
      if (p.action === "note") assert.ok(["avancement", "probleme", "decision", "source", "bilan"].includes(p.genre) && (!p.tache || ids.includes(p.tache)) && p.note && p.note.length > 10 && p.note !== p.texte, e.id + " note");
      if (p.action !== "regler") return;
      assert.ok(ids.includes(p.tache), e.id + " tâche " + p.tache);
      if (p.champ === "qui") assert.ok(d.membres.some((m) => m.id === p.valeur) && champs.includes("qui"), e.id + " responsable " + p.valeur);
      else if (p.champ === "etat") assert.ok(["afaire", "encours", "fini"].includes(p.valeur) && champs.includes("etat"), e.id + " état " + p.valeur);
      else if (p.champ === "phase") assert.ok([0, 1, 2].includes(p.valeur) && champs.includes("phase"), e.id + " phase " + p.valeur);
      else assert.ok(p.champ === "seance" && Number.isInteger(p.valeur) && p.valeur >= 1 && p.valeur <= (d.seances || 6) && vuesTableau.includes("planning"), e.id + " séance " + p.valeur);
    });
    // À la fin de la démonstration, le planning montré en exemple respecte les règles que la leçon enseigne
    const etat = P.nettoyer(d.depart);
    d.etapes.filter((p) => p.action === "regler").forEach((p) => { etat.taches[p.tache] = Object.assign({ phase: null, qui: "", seance: null, etat: "afaire" }, etat.taches[p.tache], { [p.champ]: p.valeur }); });
    for (const type of ["attribuees", "atouts", "ordre", "sansChevauchement"]) assert.ok(P.verifier({ type }, etat, d), e.id + " : exemple qui ne respecte pas « " + type + " »");
  }
  assert.ok(vues >= 2);
});
t("démonstrations « systeme » : actions connues du simulateur", () => {
  const source = fs.readFileSync(path.join(racine, "modules/securite/js/astrosysteme.js"), "utf8");
  let vues = 0;
  for (const e of catalogue("sec").flatMap((m) => m.etapes).filter((x) => x.type === "lecon")) {
    const d = lire("sec", e.id).demo;
    if (!d || d.type !== "systeme") continue;
    vues++;
    d.etapes.forEach((p) => {
      assert.ok(p.texte && p.texte.length <= 200, e.id + " : texte d'étape");
      if (p.action) assert.ok(source.includes(`case "${p.action}":`), e.id + " action " + p.action);
      if (p.action === "commande") assert.ok(/^(net|icacls|certutil|whoami|cd|dir|del) ?/.test(p.commande), e.id + " commande " + p.commande);
    });
  }
  assert.ok(vues >= 2);
});
// ============================================================================ Compléments de l'audit du 26/12
t("audit : stratégie de sauvegarde, contrôle final et programme fiable ont leur leçon et leur entraînement avant le formatif", () => {
  const AJOUTS = { "sec-04": ["sec-04-l2", "sec-04-e3", "sauvegarde"], "mpy-06": ["mpy-06-l2", "mpy-06-e3", "projet"], "pyt-07": ["pyt-07-l2", "pyt-07-e3", "programme"] };
  for (const [id, [lecon, exo, type]] of Object.entries(AJOUTS)) {
    const pre = id.slice(0, 3), etapes = catalogue(pre).find((m) => m.id === id).etapes.map((e) => e.id);
    assert.ok(etapes.indexOf(lecon) > 0 && etapes.indexOf(lecon) < etapes.indexOf(exo) && etapes.indexOf(exo) < etapes.indexOf(id + "-f1"), id + " : " + etapes.join(", "));
    const l = lire(pre, lecon), e = lire(pre, exo);
    assert.ok(l.sections.length >= 4 && l.demo && l.demo.type === type && l.demo.etapes.length >= 8, lecon + " : leçon et démonstration « " + type + " »");
    assert.ok(e.taches.length >= 6 && e.taches.some((x) => x.type === type), exo);
  }
  // Un second sommatif par planète concernée ; le premier ne bouge pas de place
  for (const pre of ["sec", "mpy", "pyt"]) {
    const ev = catalogue(pre).find((m) => m.id === pre + "-eval");
    assert.deepStrictEqual(ev.etapes.map((e) => [e.id, e.type]), [[pre + "-eval-s1", "sommatif"], [pre + "-eval-s2", "sommatif"]]);
    assert.ok(!fs.existsSync(path.join(racine, "modules", DOSSIERS[pre], pre + "-eval-s2.json")), "l'énoncé d'un sommatif n'est jamais dans le dépôt");
  }
  assert.deepStrictEqual(catalogue("blo").find((m) => m.id === "blo-eval").etapes.map((e) => e.id), ["blo-eval-s1"]);
});
t("audit : choisir une authentification selon la situation (leçon et entraînement du chapitre 1 de la sécurité)", () => {
  assert.ok(lire("sec", "sec-01-l1").sections.some((x) => /authentification/i.test(x.titre) && /situation/i.test(x.titre)));
  const c = lire("sec", "sec-01-e1").taches.find((x) => x.type === "classer" && x.categories.length === 4 && /authentification/i.test(x.consigne));
  assert.ok(c && c.elements.length >= 5 && new Set(c.solution).size === 4, "quatre façons de s'authentifier, toutes utilisées");
});
// Plans de sauvegarde des entraînements : missions budget, plan de référence, plan le moins cher
const PLANS = ACTIVITES.filter((a) => a.x.type === "sauvegarde");
t("audit : trois plans de sauvegarde à bâtir, dont deux missions budget annoncées au catalogue", () => {
  assert.deepStrictEqual(PLANS.map((a) => a.ex + "/" + a.x.id), ["sec-04-e3/v1", "sec-04-e3/v2", "sec-04-e3/v3"]);
  const etape = catalogue("sec").find((m) => m.id === "sec-04").etapes.find((e) => e.id === "sec-04-e3");
  assert.deepStrictEqual([etape.missions, etape.budget], [PLANS.filter((a) => a.x.medailles).length, true]);
  assert.strictEqual(etape.missions, 2);
});
for (const { ex, x } of PLANS) {
  const nom = `${ex} ${x.id} (sauvegarde)`;
  t(`${nom} : données, supports et critères cohérents`, () => {
    assert.ok(x.donnees.length >= 2 && x.supports.length >= 2 && x.donnees.every((d) => d.id && d.nom && d.taille > 0) && x.supports.every((y) => y.id && y.nom && y.capacite > 0 && y.rythmes.length && y.prix >= 0));
    assert.ok(x.supports.every((y) => y.rythmes.every((r) => B.RYTHMES.includes(r)) && ["sur place", "ailleurs", "en ligne"].includes(y.lieu)), "rythmes et lieux connus");
    assert.ok(x.supports.every((y) => !y.miroir || (y.rythmes.length === 1 && y.rythmes[0] === 0)), "un miroir recopie en continu, et rien d'autre");
    assert.ok(x.verifs.some((v) => v.type === "survit") && x.verifs.some((v) => v.type === "capacite"), "au moins : tout se récupère, rien ne déborde");
    assert.strictEqual(!!x.regle321, x.verifs.some((v) => v.type === "regle321"), "la page montre la règle 3-2-1 quand elle est exigée, et seulement là");
    assert.deepStrictEqual(B.nettoyer(x.solution, x), x.solution, "plan de référence rangé comme la page l'envoie");
    const r = note(x, x.solution);
    assert.deepStrictEqual([r.ok, r.score], [true, x.points], JSON.stringify(r));
    // Une donnée qui se retélécharge n'a pas sa place dans le plan de référence
    x.donnees.filter((d) => d.precieux === false).forEach((d) => assert.ok(!x.solution.copies[d.id], d.id + " : inutile à sauvegarder"));
  });
  t(`${nom} : ni un seul support ni « tout copier partout » sur le miroir ne suffisent quand la règle 3-2-1 est exigée`, () => {
    if (!x.regle321) return;
    const precieuses = x.donnees.filter((d) => d.precieux !== false);
    for (const y of x.supports) {
      const plan = { copies: Object.fromEntries(precieuses.map((d) => [d.id, { [y.id]: Math.min(...y.rythmes) }])) };
      assert.ok(!note(x, plan).ok, "tout sur « " + y.nom + " » ne doit pas suffire");
    }
  });
  if (x.medailles) t(`${nom} : le plan de référence a la médaille d'or, aucun plan valable n'est moins cher, et trois paliers existent`, () => {
    assert.ok(x.medailles.or > 0 && x.medailles.or < x.medailles.argent);
    const ref = note(x, x.solution);
    assert.deepStrictEqual([ref.medaille, ref.cout], ["or", x.medailles.or], "l'or se gagne au coût du plan de référence, pas un crédit de plus");
    // Force brute : pour chaque donnée irremplaçable et chaque support, pas de copie ou une copie au rythme le plus serré permis
    const couples = x.donnees.filter((d) => d.precieux !== false).flatMap((d) => x.supports.map((y) => [d.id, y.id, Math.min(...y.rythmes)]));
    assert.ok(couples.length <= 16, "recherche exhaustive trop longue");
    const paliers = new Set();
    for (let m = 1; m < (1 << couples.length); m++) {
      const copies = {};
      couples.forEach(([d, y, j], k) => { if (m & (1 << k)) (copies[d] = copies[d] || {})[y] = j; });
      const r = E.gradeTask(x, B.nettoyer({ copies }, x), {});
      if (r.ok) { assert.ok(r.cout >= x.medailles.or, "plan valable moins cher que l'or : " + JSON.stringify(copies)); paliers.add(r.medaille); }
    }
    assert.deepStrictEqual([...paliers].sort(), ["argent", "bronze", "or"], "les trois médailles doivent pouvoir se gagner");
  });
}
t("démonstrations « sauvegarde » : chaque étape vise une donnée, un support et un rythme qui existent, et le plan final tient", () => {
  let vues = 0;
  for (const e of catalogue("sec").flatMap((m) => m.etapes).filter((x) => x.type === "lecon")) {
    const d = lire("sec", e.id).demo;
    if (!d || d.type !== "sauvegarde") continue;
    vues++;
    const copies = copie((d.depart && d.depart.copies) || {}), sinistres = B.sinistres(d);
    d.etapes.forEach((p) => {
      assert.ok(p.texte && p.texte.length <= 200, e.id + " : texte d'étape");
      assert.ok(!p.action || ["copier", "retirer", "sinistre"].includes(p.action), e.id + " action " + p.action);
      if (p.action === "sinistre") assert.ok(sinistres.includes(p.id), e.id + " sinistre " + p.id);
      if (p.action !== "copier" && p.action !== "retirer") return;
      const sup = d.supports.find((y) => y.id === p.support);
      assert.ok(d.donnees.some((x) => x.id === p.donnee) && sup, e.id + " : " + p.donnee + " sur " + p.support);
      if (p.action === "retirer") { delete (copies[p.donnee] || {})[p.support]; return; }
      assert.ok(sup.rythmes.includes(p.jours), e.id + " : rythme " + p.jours + " sur " + p.support);
      (copies[p.donnee] = copies[p.donnee] || {})[p.support] = p.jours;
    });
    // Le plan montré en exemple respecte ce que la leçon enseigne : tout se récupère à temps, règle 3-2-1, rien ne déborde
    const etat = B.nettoyer({ copies }, d);
    for (const type of ["survit", "regle321", "capacite"]) assert.ok(B.verifier({ type }, etat, d), e.id + " : exemple qui ne respecte pas « " + type + " »");
    assert.ok(d.donnees.filter((x) => x.precieux === false).every((x) => !etat.copies[x.id]), e.id + " : l'exemple ne sauvegarde pas ce qui se retélécharge");
  }
  assert.ok(vues >= 1);
});
// Contrôle final : le produit livré a bien les défauts que la correction attend (on le fait voler ici, comme la page)
const vol = (produit) => A.executer(produit.code, { mode: "makecode", scenario: copie(produit.monde) });
const faits = (produit) => {
  const m = vol(produit), d = m.monde.drone, piste = produit.monde.espace.piste;
  return { erreur: m.erreur ? m.erreur.texte() : "", balises: Object.keys(d.balises).sort((a, b) => d.balises[a] - d.balises[b]), pose: !d.enVol && d.atterrissages > 0, crash: !!d.crash,
    surPiste: !d.enVol && Math.hypot(d.x - piste.x, d.y - piste.y) <= piste.r, altitude: Math.round(d.zMax), ecran: m.monde.affichages.filter((a) => a.quoi !== "efface").map((a) => String(a.valeur)) };
};
t("contrôle final, leçon : le programme de l'équipe Vega manque la balise 3 et la piste, comme le racontent les étapes", () => {
  const d = lire("mpy", "mpy-06-l2").demo, f = faits(d.controle.produit);
  assert.deepStrictEqual([f.erreur, f.crash, f.pose, f.balises, f.surPiste, f.ecran], ["", false, true, ["b1", "b2"], false, ["HEART"]]);
  assert.ok(/def rentrer\(\):\n/.test(d.controle.produit.code) && /def decoller\(\): +# \w+/.test(d.controle.produit.code), "rentrer() n'est pas signée, les autres le sont");
  const verdicts = Object.fromEntries(d.etapes.filter((p) => p.action === "verdict").map((p) => [p.exigence, p.verdict]));
  assert.deepStrictEqual(verdicts, { e1: "ok", e2: "ko", e3: "ko", e4: "ok", e5: "ko" });
  assert.deepStrictEqual(Object.keys(verdicts), d.controle.cahier.map((x) => x.id), "une étape par exigence, dans l'ordre du cahier des charges");
  // L'étape « lancer » attend d'elle-même la fin du vol (projet.js) : pas besoin d'une longue pause
  assert.ok(d.etapes.findIndex((p) => p.action === "lancer") < d.etapes.findIndex((p) => p.action === "verdict"), "on observe avant de juger");
});
for (const { ex, x } of ACTIVITES.filter((a) => a.x.type === "projet" && a.x.controle)) {
  t(`${ex} ${x.id} (contrôle final) : un verdict attendu par exigence, des deux sortes, et un produit qui vole sans erreur`, () => {
    const attendus = Object.fromEntries(x.verifs.filter((v) => v.type === "controle").map((v) => [v.exigence, v.verdict]));
    assert.deepStrictEqual(Object.keys(attendus), x.controle.cahier.map((c) => c.id));
    assert.ok(Object.values(attendus).includes("ok") && Object.values(attendus).includes("ko"), "tout respecté ou rien : il n'y aurait rien à contrôler");
    assert.deepStrictEqual(x.solution.controle, attendus);
    assert.ok((x.vues || []).includes("controle") && x.controle.titre && x.controle.cahier.every((c) => c.texte.length > 15));
    assert.strictEqual(faits(x.controle.produit).erreur, "");
    // Tout cocher « respectée », ou tout « non respectée », ne rapporte jamais tous les points
    for (const verdict of ["ok", "ko"]) {
      const r = note(x, Object.assign(copie(x.solution), { controle: Object.fromEntries(x.controle.cahier.map((c) => [c.id, verdict])) }));
      assert.ok(!r.ok && r.score < x.points, verdict + " partout : " + JSON.stringify(r));
    }
  });
}
t("contrôle final, entraînement : l'équipe Lyra passe par les trois balises mais ne revient pas se poser", () => {
  const p1 = lire("mpy", "mpy-06-e3").taches.find((x) => x.controle), f = faits(p1.controle.produit);
  assert.deepStrictEqual([f.erreur, f.crash, f.balises, f.pose, f.ecran], ["", false, ["b1", "b2", "b3"], false, ["HEART"]]);
  assert.deepStrictEqual(p1.solution.controle, { l1: "ok", l2: "ok", l3: "ko", l4: "ko", l5: "ok" });
  // La tâche suivante fait corriger ce même produit : son programme de départ est celui que l'on vient de contrôler
  const p2 = lire("mpy", "mpy-06-e3").taches.find((x) => x.type === "programme");
  assert.strictEqual(p2.depart, p1.controle.produit.code);
  assert.deepStrictEqual(p2.monde, p1.controle.produit.monde);
});

// Règle du professeur : aucun nom de marque dans les simulateurs (mêmes mots que tests/theorie-contenus.test.js)
t("nouveaux simulateurs sans marque", () => {
  const MARQUES = /\b(windows|macos|mac os|linux|android|ios|ipados|chromeos|apple|microsoft|google|intel|amd|nvidia|samsung|word|excel|powerpoint|chrome|firefox|edge|safari|photoshop|vlc|whatsapp|discord|youtube|steam|playstation|xbox|nintendo|usb\s*key)\b/i;
  for (const f of ["securite/js/astrosysteme.js", "securite/js/sauvegarde.js", "programmation/js/logigramme.js", "programmation/js/projet.js"]) {
    const m = MARQUES.exec(fs.readFileSync(path.join(racine, "modules", f), "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, ""));
    assert.ok(!m, f + " : " + (m && m[0]));
  }
});
// ============================================================================ Programmes de départ
// Une vérification déjà vraie avec le programme de départ (« le rover ne touche pas le mur », « garde la boucle ») doit être une garde :
// elle ne rapporte rien seule, l'enfreindre coûte la moitié des points. Sinon, rendre la copie sans y toucher rapporterait des points.
// (Programmes en blocs déjà posés : il faut le navigateur pour les traduire, c'est tests/navigateur/galaxie4.mjs qui les contrôle.)
const BLOCS_VIDES = "def on_forever():\n    pass\nbasic.forever(on_forever)\n"; // ce que donne l'espace de travail par défaut (« au démarrage » et « toujours », vides)
const espaceParDefaut = (d) => !!(d && d.blocks && d.blocks.blocks.length && d.blocks.blocks.every((b) => /^mb_(au_demarrage|toujours)$/.test(b.type) && !b.inputs && !b.next));
const departEnPython = (x) => (x.langage === "blocs" ? (espaceParDefaut(x.depart) ? BLOCS_VIDES : null) : typeof x.depart === "string" ? x.depart : "");
t("programmes : dans les entraînements, la copie de départ ne rapporte aucun point", () => {
  let vus = 0;
  for (const pre of Object.keys(DOSSIERS)) {
    const etapes = JSON.parse(fs.readFileSync(path.join(racine, "modules", DOSSIERS[pre], "catalogue.json"), "utf8")).modules.flatMap((m) => m.etapes);
    for (const e of etapes.filter((x) => x.type === "entrainement")) for (const x of lire(pre, e.id).taches.filter((y) => y.type === "programme")) {
      const depart = departEnPython(x);
      if (!depart || !depart.trim()) continue;
      vus++;
      const r = note(x, { code: depart });
      assert.ok(!r.ok && r.score === 0, `${e.id}/${x.id} : le programme de départ rapporte ${r.score} point(s) sur ${x.points}`);
      assert.ok(x.verifs.some((v) => !v.garde), `${e.id}/${x.id} : aucune vérification ne compte`);
    }
  }
  assert.ok(vus >= 60, vus + " programmes de départ contrôlés");
});
t("programmes : une garde déjà vraie au départ ne rapporte rien, l'enfreindre coûte la moitié", () => {
  const x = lire("blo", "blo-07-e2").taches.find((y) => y.type === "programme" && y.verifs.some((v) => v.garde && v.sansCollision));
  assert.ok(espaceParDefaut(x.depart) && x.verifs.filter((v) => !v.garde).length >= 1);
  assert.strictEqual(note(x, { code: BLOCS_VIDES }).score, 0, "rover immobile : il ne touche rien, mais n'a rien fait");
  const fonce = note(x, { code: "rover.avancer(100)\nbasic.pause(20000)\n" });
  assert.ok(!fonce.ok && fonce.score === 0, "foncer dans le mur ne rapporte rien non plus");
});
console.log(n + " tests compléments de la galaxie des 4e (système, projet, logigramme, sauvegarde) réussis");
