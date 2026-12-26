// Projet.gs — Espace d'équipe de la planète « Projet » des 5e : le vrai projet, mené seul, en binôme ou en trinôme.
//   Onglet « Projet 5e - Équipes » : une ligne par équipe (cahier des charges, tâches, Gantt, contrôle, bilan, journal de bord).
//   Le navigateur envoie des OPÉRATIONS (AstroProjet.appliquer) et non tout le projet : deux membres peuvent travailler en
//   même temps sans s'écraser. Elles sont rejouées ici, sous verrou, sur la version du classeur.
//   Un élève ne lit et ne modifie que le projet de son équipe ; le professeur lit tout, commente, retire un membre ou dissout l'équipe.
//   Les codes personnels ne quittent jamais le classeur : le navigateur reçoit m1, m2, m3, le prénom et l'initiale.
var ONGLET_PROJETS = "Projet 5e - Équipes";
var PJ = { ID: 0, CLASSE: 1, NOM: 2, MEMBRES: 3, QUI: 4, PROJET: 5, JOURNAL: 6, VERSION: 7, MAJ: 8, PAR: 9, COMMENTAIRE: 10, AVANCEMENT: 11 };
var PROJET_MEMBRES_MAX = 3;
var ICONES_PROJET = ["🧑‍🚀", "🛰️", "🤖"];
/** L'onglet est créé (avec ses titres) au premier usage. */
function ongletProjets() {
  ENTETES[ONGLET_PROJETS] = ["Équipe", "Classe", "Projet", "Membres (JSON)", "Membres", "Cahier et tâches (JSON)", "Journal de bord (JSON)", "Version", "Mis à jour", "Par", "Commentaire du professeur", "Avancement (%)"];
  return onglet(ONGLET_PROJETS);
}

function lireProjets() {
  ongletProjets();
  return lignes(ONGLET_PROJETS).map(function (l, i) {
    return { ligne: i + 2, id: String(l[PJ.ID]), classe: String(l[PJ.CLASSE]), nom: String(l[PJ.NOM]), membres: jsonOu(l[PJ.MEMBRES], []), projet: jsonOu(l[PJ.PROJET], null),
      journal: jsonOu(l[PJ.JOURNAL], []), version: Number(l[PJ.VERSION]) || 0, maj: l[PJ.MAJ], commentaire: String(l[PJ.COMMENTAIRE] || "") };
  }).filter(function (e) { return e.id && e.projet; });
}
function equipeDe(projets, code) { return projets.filter(function (e) { return e.membres.some(function (m) { return m.code === code; }); })[0] || null; }
function ecrireProjet(e, par) {
  var p = {};
  Object.keys(e.projet).forEach(function (k) { if (k !== "journal") p[k] = e.projet[k]; });
  var texteP = JSON.stringify(p), texteJ = JSON.stringify(e.journal);
  if (texteP.length > 45000 || texteJ.length > 45000) throw new ErreurUtilisateur("Le projet est trop long pour le classeur : raccourcis des textes ou supprime des tâches.");
  e.version++;
  // Un texte qui commence par = + - @ serait lu comme une formule par le classeur
  var sur = function (t) { return /^[=+\-@]/.test(t) ? "'" + t : t; };
  var v = [e.id, e.classe, sur(e.projet.nom), JSON.stringify(e.membres), sur(e.membres.map(function (m) { return m.nom; }).join(", ")), texteP, texteJ, e.version, new Date(), par, sur(e.commentaire), AstroProjet.avancement({ taches: e.projet.taches }, { taches: e.projet.etat })];
  var sh = ongletProjets();
  if (e.ligne) sh.getRange(e.ligne, 1, 1, v.length).setValues([v]); else sh.appendRow(v);
  oublier(ONGLET_PROJETS);
}
/** Ce que voit le navigateur : jamais de code personnel. */
function vueProjet(e, code) {
  var moi = "", noms = {};
  var membres = e.membres.map(function (m, i) { if (m.code === code) moi = m.id; noms[m.id] = m.nom; return { id: m.id, nom: m.nom, icone: ICONES_PROJET[i % ICONES_PROJET.length] }; });
  var projet = {};
  Object.keys(e.projet).forEach(function (k) { projet[k] = e.projet[k]; });
  projet.journal = e.journal.map(function (n) { return { genre: n.genre, tache: n.tache, texte: n.texte, le: n.le, auteur: noms[n.qui] || n.auteur || "Ancien membre" }; });
  return { id: e.id, classe: e.classe, membres: membres, moi: moi, version: e.version, commentaire: e.commentaire, projet: projet };
}
function nouveauMembre(e, u) {
  var k = 1;
  while (e.membres.some(function (m) { return m.id === "m" + k; })) k++;
  var nom = nomCourt(u); // Equipage.gs : prénom et initiale
  if (e.membres.some(function (m) { return m.nom === nom; })) nom = (u.prenom + " " + u.nom).slice(0, 40);
  e.membres.push({ id: "m" + k, code: u.code, nom: nom });
}
function oterMembre(e, id) {
  var m = e.membres.filter(function (x) { return x.id === id; })[0];
  if (!m) return;
  e.membres = e.membres.filter(function (x) { return x !== m; });
  Object.keys(e.projet.etat).forEach(function (t) { var x = e.projet.etat[t]; if (x.qui === id) x.qui = ""; if (x.testeur === id) x.testeur = ""; });
  e.journal.forEach(function (n) { if (n.qui === id) { n.auteur = m.nom; n.qui = ""; } }); // ses notes gardent son nom
}
function exigerEleveProjet(req) {
  var u = exigerEleve(req);
  if (u.role !== "eleve") throw new ErreurUtilisateur("Seuls les élèves créent et modifient un projet : l'enseignant le lit et le commente.");
  if (!u.classe) throw new ErreurUtilisateur("Tu n'as pas encore de classe : demande à ton professeur.");
  return u;
}

function actionProjetEtat(req) {
  var u = exigerEleve(req), tous = lireProjets();
  if (u.role === "prof") {
    var choisi = tous.filter(function (e) { return e.id === String(req.equipe || ""); })[0];
    return { ok: true, prof: true, equipe: choisi ? vueProjet(choisi, "") : null, equipes: tous.map(function (e) {
      return { id: e.id, classe: e.classe, nom: e.projet.nom, membres: e.membres.map(function (m) { return m.nom; }), avancement: AstroProjet.avancement({ taches: e.projet.taches }, { taches: e.projet.etat }),
        notes: e.journal.length, ecussons: AstroProjet.ecussons(avecJournal(e)).filter(function (x) { return x.ok; }).length, maj: e.maj ? new Date(e.maj).toISOString() : "" };
    }) };
  }
  var mien = equipeDe(tous, u.code);
  if (mien && req.connue !== undefined && Number(req.connue) === mien.version && String(req.equipe) === mien.id) return { ok: true, inchange: true };
  return { ok: true, equipe: mien ? vueProjet(mien, u.code) : null };
}
function avecJournal(e) { var p = {}; Object.keys(e.projet).forEach(function (k) { p[k] = e.projet[k]; }); p.journal = e.journal; return p; }

function actionProjetCreer(req) {
  var u = exigerEleveProjet(req);
  return avecVerrou(function () {
    var tous = lireProjets(), pris = {};
    if (equipeDe(tous, u.code)) throw new ErreurUtilisateur("Tu fais déjà partie d'une équipe.");
    if (!String(req.nom || "").trim()) throw new ErreurUtilisateur("Donne un nom à ton projet.");
    tous.forEach(function (e) { pris[e.id] = true; });
    var e = { ligne: 0, id: genererCode(5, pris), classe: String(u.classe), membres: [], projet: AstroProjet.creerProjet(String(req.nom).trim()), journal: [], version: 0, commentaire: "" };
    nouveauMembre(e, u);
    ecrireProjet(e, nomCourt(u));
    return { ok: true, equipe: vueProjet(e, u.code) };
  });
}
function actionProjetRejoindre(req) {
  var u = exigerEleveProjet(req), id = String(req.equipe || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return avecVerrou(function () {
    var tous = lireProjets();
    if (equipeDe(tous, u.code)) throw new ErreurUtilisateur("Tu fais déjà partie d'une équipe.");
    var e = tous.filter(function (x) { return x.id === id && x.classe === String(u.classe); })[0];
    if (!e) throw new ErreurUtilisateur("Aucune équipe de ta classe n'a ce code. Vérifie-le avec tes coéquipiers.");
    if (e.membres.length >= PROJET_MEMBRES_MAX) throw new ErreurUtilisateur("Cette équipe est complète (" + PROJET_MEMBRES_MAX + " membres au plus).");
    nouveauMembre(e, u);
    ecrireProjet(e, nomCourt(u));
    return { ok: true, equipe: vueProjet(e, u.code) };
  });
}
function actionProjetQuitter(req) {
  var u = exigerEleveProjet(req);
  return avecVerrou(function () {
    var e = equipeDe(lireProjets(), u.code);
    if (!e) return { ok: true, equipe: null };
    oterMembre(e, e.membres.filter(function (m) { return m.code === u.code; })[0].id);
    ecrireProjet(e, nomCourt(u)); // une équipe sans membre reste visible du professeur : rien n'est perdu
    return { ok: true, equipe: null };
  });
}
/** Joue les opérations d'un membre. Une opération impossible (tâche supprimée entre-temps…) est signalée, les autres passent. */
function actionProjetAgir(req) {
  var u = exigerEleveProjet(req), ops = req.ops && req.ops.length ? req.ops.slice(0, 60) : [], lot = String(req.lot || "").slice(0, 40);
  return avecVerrou(function () {
    var e = equipeDe(lireProjets(), u.code);
    if (!e || e.id !== String(req.equipe || "")) throw new ErreurUtilisateur("Tu ne fais plus partie de cette équipe.");
    var moi = e.membres.filter(function (m) { return m.code === u.code; })[0], refus = [];
    var c = cacheScript(), cle = "pj_" + e.id + "_" + lot; // le navigateur renvoie le même lot s'il n'a pas reçu la réponse
    if (!(lot && c && c.get(cle))) {
      var p = avecJournal(e), ctx = { qui: moi.id, le: new Date().toISOString(), membres: e.membres };
      ops.forEach(function (op) { var r = AstroProjet.appliquer(p, op, ctx); if (r) refus.push(r); });
      e.projet = p; e.journal = p.journal;
      ecrireProjet(e, moi.nom);
      if (lot && c) c.put(cle, "1", 600);
    }
    return { ok: true, equipe: vueProjet(e, u.code), refus: refus };
  });
}
function actionAdminProjet(req) {
  exigerProf(req);
  return avecVerrou(function () {
    var e = lireProjets().filter(function (x) { return x.id === String(req.equipe || ""); })[0];
    if (!e) throw new ErreurUtilisateur("Cette équipe n'existe plus.");
    if (req.geste === "dissoudre") { ongletProjets().deleteRow(e.ligne); oublier(ONGLET_PROJETS); return { ok: true, equipe: null }; }
    if (req.geste === "commenter") e.commentaire = String(req.texte || "").slice(0, 1500);
    else if (req.geste === "retirer") oterMembre(e, String(req.membre || ""));
    else throw new ErreurUtilisateur("Action inconnue.");
    ecrireProjet(e, "Enseignant");
    return { ok: true, equipe: vueProjet(e, "") };
  });
}
