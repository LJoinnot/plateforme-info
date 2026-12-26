// AstroProjet.gs — COPIE AUTOMATIQUE de modules/projet/js/moteur/astro-projet.js (ne pas modifier ici : lancer node tools/sync-engine.js)
/*
 * astro-projet.js — Moteur de la planète « Projet » des 5e (unité 9 du référentiel : projet et cahier des charges).
 *
 * Fichier PARTAGÉ entre le site et Google Apps Script (copie identique : apps-script/theorie/AstroProjet.gs, par
 * tools/sync-engine.js). Ni DOM, ni modules ES, ni API propre au navigateur.
 *
 * Quatre types d'activité, corrigés ici à la demande de TheorieEngine :
 *   canevas   rubriques[{ id, nom, icone, aide }], fiches[{ id, texte }], solution { fiche: rubrique | "" }   réponse : { fiche: rubrique | "" }
 *             Remplir le canevas d'un cahier des charges ; "" = fiche écartée (trop vague, hors sujet).
 *   espace    membres[], taches[{ id, nom, duree, atout?, apres? }], seances, vues[], champs[], jalons?, depart?, verifs[]
 *             réponse : { taches: { id: { qui, testeur, seance, etat, rappel } }, journal: [{ genre, tache, texte }] }
 *             Tableau à quatre colonnes (À faire, En cours, En test, Fait), diagramme de Gantt, rappels et journal de bord.
 *   recette   produit { type, … } (mini-produit à essayer), criteres[{ id, texte }], constats[], solution { critere: { v: "ok"|"non", c } }
 *             réponse : { critere: { v, c } } — c = numéro du constat, exigé pour un critère non conforme.
 *   chantier  membres[], taches[], seances, evenements[], medailles? { or, argent } (en séances), solution { tours }
 *             réponse : { tours: [{ membre: tâche }] } — le projet est REJOUÉ séance par séance.
 *
 * Et les opérations de l'espace d'équipe (vrai projet en solo, binôme ou trinôme) : creerProjet, appliquer. Le navigateur les
 * joue tout de suite à l'écran, le serveur (Projet.gs) les rejoue sur la version du classeur.
 */
(function (root) {
  "use strict";
  var ETATS = ["afaire", "encours", "entest", "fait"];
  var RUBRIQUES = ["contexte", "final", "operationnels", "public", "limites", "delais", "documentaires", "humaines", "materielles"];
  var GENRES = ["avancement", "probleme", "decision", "source", "test", "bilan"];
  var MODES = ["", "demo", "diaporama", "video", "affiche", "page", "notice"];
  var MAX_NOTES = 120;

  function tableau(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function objet(v) { return v && typeof v === "object" && Object.prototype.toString.call(v) !== "[object Array]" ? v : {}; }
  function possede(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function texte(v, n) { return String(v === null || v === undefined ? "" : v).slice(0, n); }
  function entier(v, min, max) { var n = Number(v); return v === null || v === "" || v === undefined || !isFinite(n) || n < min || n > max ? null : Math.floor(n); }
  function duree(x) { return Math.max(1, Number(x.duree) || 1); }
  function parId(l, id) { return tableau(l).filter(function (x) { return x.id === id; })[0] || null; }
  function demi(n) { return Math.floor(n * 2) / 2; }
  function idPropre(v) { v = String(v || ""); return /^[a-z][a-z0-9]{0,15}$/.test(v) ? v : ""; }

  // ------------------------------------------------------------------ réponses propres
  function nettoyerCanevas(t, v) {
    var o = {};
    v = objet(v);
    tableau(t.fiches).forEach(function (f) { if (possede(v, f.id) && (v[f.id] === "" || parId(t.rubriques, v[f.id]))) o[f.id] = v[f.id]; });
    return o;
  }
  function etatTache(x) {
    x = objet(x);
    return { qui: texte(x.qui, 20), testeur: texte(x.testeur, 20), seance: entier(x.seance, 1, 60), etat: ETATS.indexOf(x.etat) >= 0 ? x.etat : "afaire", rappel: entier(x.rappel, 1, 60) };
  }
  function nettoyerEspace(v) {
    v = objet(v);
    var taches = {}, src = objet(v.taches);
    Object.keys(src).slice(0, 40).forEach(function (id) { if (idPropre(id)) taches[id] = etatTache(src[id]); });
    return { taches: taches, journal: tableau(v.journal).slice(0, 30).map(function (n) { n = objet(n); return { genre: texte(n.genre, 20), tache: texte(n.tache, 20), texte: texte(n.texte, 300) }; }) };
  }
  function nettoyerRecette(t, v) {
    var o = {};
    v = objet(v);
    tableau(t.criteres).forEach(function (c) {
      var x = objet(v[c.id]);
      if (x.v === "ok") o[c.id] = { v: "ok", c: null };
      else if (x.v === "non") o[c.id] = { v: "non", c: entier(x.c, 0, 30) };
    });
    return o;
  }
  function nettoyerChantier(t, v) {
    return { tours: tableau(objet(v).tours).slice(0, Number(t.seances) || 12).map(function (tour) {
      var o = {};
      tour = objet(tour);
      tableau(t.membres).forEach(function (m) { if (parId(t.taches, tour[m.id])) o[m.id] = tour[m.id]; });
      return o;
    }) };
  }
  function nettoyer(t, v) {
    return t.type === "canevas" ? nettoyerCanevas(t, v) : t.type === "recette" ? nettoyerRecette(t, v) : t.type === "chantier" ? nettoyerChantier(t, v) : nettoyerEspace(v);
  }

  // ------------------------------------------------------------------ espace : tableau, Gantt, rappels, journal
  function charges(t, etat) {
    var c = {}, e = objet(etat && etat.taches);
    tableau(t.membres).forEach(function (m) { c[m.id] = 0; });
    tableau(t.taches).forEach(function (x) { var q = objet(e[x.id]).qui; if (possede(c, q)) c[q] += duree(x); });
    return c;
  }
  /** Part du travail terminée, en % des séances de travail (une tâche « Fait » compte entière, les autres pour zéro). */
  function avancement(t, etat) {
    var total = 0, fait = 0, e = objet(etat && etat.taches);
    tableau(t.taches).forEach(function (x) { total += duree(x); if (objet(e[x.id]).etat === "fait") fait += duree(x); });
    return total ? Math.round(100 * fait / total) : 0;
  }
  function verifierEspace(v, etat, t) {
    var taches = tableau(t.taches), membres = tableau(t.membres), e = objet(etat && etat.taches);
    var de = function (id) { return objet(e[id]); };
    var debut = function (x) { var s = de(x.id).seance; return s === undefined ? null : s; };
    var fin = function (x) { return debut(x) === null ? null : debut(x) + duree(x) - 1; };
    var toutes = function (f) { return taches.length > 0 && taches.every(f); };
    switch (v.type) {
      case "responsable": return tableau(v.parmi).indexOf(de(v.tache).qui) >= 0;
      case "attribuees": return toutes(function (x) { return !!parId(membres, de(x.id).qui); });
      case "atouts": return toutes(function (x) { var m = parId(membres, de(x.id).qui); return !!m && (!x.atout || tableau(m.atouts).indexOf(x.atout) >= 0); });
      case "equilibre": {
        if (!toutes(function (x) { return !!parId(membres, de(x.id).qui); })) return false;
        var ch = charges(t, etat), vals = Object.keys(ch).map(function (k) { return ch[k]; });
        return Math.max.apply(null, vals) - Math.min.apply(null, vals) <= (v.ecart === undefined ? 1 : v.ecart);
      }
      case "testeurs": return toutes(function (x) { var m = parId(membres, de(x.id).testeur); return !!m && m.id !== de(x.id).qui; });
      case "testeur": { var tt = de(v.tache); return !!parId(membres, tt.testeur) && tt.testeur !== tt.qui; }
      case "etat": return (de(v.tache).etat || "afaire") === v.etat;
      case "encoursMax": return membres.every(function (m) { return taches.filter(function (x) { return de(x.id).qui === m.id && de(x.id).etat === "encours"; }).length <= v.max; });
      case "planifie": return toutes(function (x) { return debut(x) !== null; });
      case "debut": return de(v.tache).seance === v.seance;
      case "ordre": return toutes(function (x) { return debut(x) !== null && tableau(x.apres).every(function (p) { var a = parId(taches, p); return !a || (fin(a) !== null && debut(x) > fin(a)); }); });
      case "delai": return toutes(function (x) { return fin(x) !== null && fin(x) <= v.max; });
      case "sansChevauchement": return toutes(function (x) { return debut(x) !== null; }) && taches.every(function (x, i) {
        return taches.every(function (y, j) { return j <= i || !de(x.id).qui || de(x.id).qui !== de(y.id).qui || fin(x) < debut(y) || fin(y) < debut(x); });
      });
      case "rappel": { var r = de(v.tache).rappel; return r !== null && r !== undefined && r >= v.min && r <= v.max; }
      case "note": return tableau(etat && etat.journal).some(function (n) { return n.genre === v.genre && (!v.tache || n.tache === v.tache) && String(n.texte).replace(/\s+/g, " ").trim().length >= (v.longueur || 10); });
    }
    return false;
  }

  // ------------------------------------------------------------------ chantier : le projet joué séance par séance
  /** Une tâche demande duree × 2 points de travail : 2 par séance si le membre a l'atout utile (ou si aucun n'est demandé), 1 sinon.
   *  Une fois faite, elle passe en test : un AUTRE membre que son auteur la teste pendant une séance, et elle est finie. */
  function simuler(t, reponse) {
    var tours = nettoyerChantier(t, reponse).tours, limite = Number(t.seances) || 12;
    var s = { seance: 0, taches: {}, journal: [], livre: null, termine: false };
    tableau(t.taches).forEach(function (x) { s.taches[x.id] = { points: 0, total: duree(x) * 2, etat: "afaire", auteur: "" }; });
    var nom = function (id) { return (parId(t.membres, id) || {}).nom || id; }, tache = function (id) { return (parId(t.taches, id) || {}).nom || id; };
    for (var k = 0; k < tours.length && !s.livre; k++) {
      var n = k + 1, debut = {}, notes = [];
      evenements(t, n).forEach(function (ev) {
        if (ev.type !== "retour" || !s.taches[ev.tache]) return;
        var x = s.taches[ev.tache];
        x.total += Number(ev.plus) || 1;
        if (x.etat === "entest" || x.etat === "fait") x.etat = "encours";
        notes.push("« " + tache(ev.tache) + " » demande plus de travail.");
      });
      Object.keys(s.taches).forEach(function (id) { debut[id] = s.taches[id].etat; });
      var possible = {};
      tableau(t.membres).forEach(function (m) { possible[m.id] = disponibles(t, s, m.id, n); });
      tableau(t.membres).forEach(function (m) {
        var id = tours[k][m.id];
        if (!id || possible[m.id].indexOf(id) < 0) return;
        var x = s.taches[id];
        if (debut[id] === "entest") { if (x.etat === "entest") { x.etat = "fait"; notes.push(nom(m.id) + " a testé « " + tache(id) + " » : c'est fait."); } return; }
        if (!x.auteur) x.auteur = m.id;
        x.points = Math.min(x.total, x.points + force(t, m.id, id));
        x.etat = x.points >= x.total ? "entest" : "encours";
      });
      Object.keys(s.taches).forEach(function (id) { if (s.taches[id].etat === "entest" && debut[id] !== "entest") notes.push("« " + tache(id) + " » est à tester."); });
      s.seance = n;
      s.journal.push({ seance: n, notes: notes });
      if (Object.keys(s.taches).every(function (id) { return s.taches[id].etat === "fait"; })) s.livre = n;
    }
    s.termine = !!s.livre || s.seance >= limite;
    return s;
  }
  function force(t, membre, id) {
    var m = parId(t.membres, membre), x = parId(t.taches, id);
    return !x || !x.atout || (m && tableau(m.atouts).indexOf(x.atout) >= 0) ? 2 : 1;
  }
  function evenements(t, seance) { return tableau(t.evenements).filter(function (e) { return e.seance === seance; }); }
  function absent(t, membre, seance) { return evenements(t, seance).some(function (e) { return e.type === "absent" && e.qui === membre; }); }
  /** Tâches que ce membre peut mener à cette séance (dépendances finies ; jamais tester son propre travail). */
  function disponibles(t, s, membre, seance) {
    if (absent(t, membre, seance)) return [];
    return tableau(t.taches).filter(function (x) {
      var e = s.taches[x.id];
      if (e.etat === "fait") return false;
      if (e.etat === "entest") return e.auteur !== membre;
      return tableau(x.apres).every(function (p) { return !s.taches[p] || s.taches[p].etat === "fait"; });
    }).map(function (x) { return x.id; });
  }
  function medaille(t, seances) {
    if (!t.medailles || !seances) return null;
    return seances <= t.medailles.or ? "or" : seances <= t.medailles.argent ? "argent" : "bronze";
  }

  // ------------------------------------------------------------------ correction (appelée par TheorieEngine.gradeTask)
  /** r : résultat préparé par le moteur ; outils : { detail, partiel, noterConditions }. */
  function noter(t, reponse, r, outils) {
    var bons = 0, total = 0, rates = [], rep = nettoyer(t, reponse);
    if (t.type === "espace") {
      var depart = nettoyerEspace(t.depart);
      return outils.noterConditions(r, tableau(t.verifs), function (v, e) { return verifierEspace(v, e, t); }, reponse && typeof reponse === "object" ? rep : depart, depart, outils.partiel);
    }
    if (t.type === "chantier") {
      var s = simuler(t, rep), ids = Object.keys(s.taches), faites = ids.filter(function (id) { return s.taches[id].etat === "fait"; }).length;
      r.ok = !!s.livre;
      if (r.ok) { r.score = r.points; r.seances = s.livre; r.medaille = medaille(t, s.livre); return r; }
      r.message = !s.seance ? "Le projet n'a pas commencé : attribue les tâches et joue la première séance." : s.termine ? "Le délai est passé : " + faites + " tâche(s) finie(s) sur " + ids.length + ". Reviens en arrière et change ta répartition." : "Le projet n'est pas encore livré : " + faites + " tâche(s) finie(s) sur " + ids.length + ".";
      r.score = outils.partiel ? Math.min(r.points - 0.5, demi(r.points * faites / ids.length)) : 0;
      return r;
    }
    if (t.type === "canevas") {
      var sol = objet(t.solution);
      tableau(t.fiches).forEach(function (f) { total++; if (possede(rep, f.id) && rep[f.id] === sol[f.id]) bons++; else rates.push("« " + (f.texte.length > 60 ? f.texte.slice(0, 57) + "…" : f.texte) + " »"); });
      if (!Object.keys(rep).length) r.message = "Le canevas est vide : range les fiches dans les rubriques.";
      else if (rates.length) r.message = outils.detail ? "À revoir : " + rates.slice(0, 3).join(", ") + (rates.length > 3 ? " (et " + (rates.length - 3) + " autre(s))" : "") + "." : rates.length + " fiche(s) sur " + total + " à revoir.";
    } else { // recette
      var so = objet(t.solution), sansConstat = 0;
      tableau(t.criteres).forEach(function (c) {
        var a = so[c.id], b = rep[c.id];
        total++;
        if (a && b && a.v === b.v && (a.v === "ok" || a.c === b.c)) bons++;
        else { rates.push("« " + c.texte + " »"); if (b && b.v === "non" && b.c === null) sansConstat++; }
      });
      if (!Object.keys(rep).length) r.message = "La fiche de contrôle est vide : essaie le produit, puis donne un verdict à chaque critère.";
      else if (rates.length) r.message = (outils.detail ? "Refais l'essai pour : " + rates.slice(0, 2).join(", ") + (rates.length > 2 ? " (et " + (rates.length - 2) + " autre(s))" : "") + "." : rates.length + " critère(s) sur " + total + " à revoir.") + (sansConstat ? " Un critère non conforme demande un constat." : "");
    }
    r.ok = total > 0 && bons === total;
    if (r.ok) { r.score = r.points; r.message = ""; return r; }
    r.score = outils.partiel && total ? Math.max(0, Math.min(r.points - 0.5, demi(r.points * bons / total))) : 0;
    return r;
  }

  // ------------------------------------------------------------------ espace d'équipe : le vrai projet
  function creerProjet(nom) {
    return { nom: texte(nom, 60) || "Notre projet", seances: 10, debut: "", rythme: 7, canevas: {}, taches: [], etat: {}, criteres: [], bilan: { marche: "", ameliorer: "", mode: "", support: "" }, journal: [] };
  }
  /** Joue une opération sur un projet (modifié sur place). ctx : { qui (id du membre), le (date ISO), membres[] }. Rend "" ou un message d'erreur. */
  function appliquer(p, op, ctx) {
    op = objet(op); ctx = ctx || {};
    var x = parId(p.taches, op.tache), v = op.valeur;
    var membre = function (id) { return id === "" || tableau(ctx.membres).some(function (m) { return m.id === id; }); };
    switch (op.type) {
      case "parametres":
        if (op.nom !== undefined) { if (!texte(op.nom, 60).trim()) return "Donne un nom au projet."; p.nom = texte(op.nom, 60).trim(); }
        if (op.seances !== undefined) { var n = entier(op.seances, 2, 40); if (n === null) return "Le projet dure de 2 à 40 séances."; p.seances = n; }
        if (op.debut !== undefined) { if (op.debut !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(String(op.debut))) return "Date illisible."; p.debut = String(op.debut); }
        if (op.rythme !== undefined) { var ry = entier(op.rythme, 1, 30); if (ry === null) return "Rythme : de 1 à 30 jours entre deux séances."; p.rythme = ry; }
        return "";
      case "canevas":
        if (RUBRIQUES.indexOf(op.rubrique) < 0) return "Rubrique inconnue.";
        p.canevas[op.rubrique] = texte(v, 900); return "";
      case "ajouterTache":
        if (p.taches.length >= 40) return "40 tâches au plus : regroupe les plus petites.";
        if (!idPropre(op.id) || parId(p.taches, op.id)) return "Tâche déjà ajoutée.";
        if (!texte(op.nom, 80).trim()) return "Donne un nom à la tâche.";
        p.taches.push({ id: op.id, nom: texte(op.nom, 80).trim(), duree: entier(op.duree, 1, 20) || 1, apres: [] });
        p.etat[op.id] = etatTache({}); return "";
      case "modifierTache":
        if (!x) return "Cette tâche n'existe plus.";
        if (op.nom !== undefined) { if (!texte(op.nom, 80).trim()) return "Donne un nom à la tâche."; x.nom = texte(op.nom, 80).trim(); }
        if (op.duree !== undefined) { var du = entier(op.duree, 1, 20); if (du === null) return "Une tâche dure de 1 à 20 séances."; x.duree = du; }
        if (op.apres !== undefined) {
          var liste = tableau(op.apres).filter(function (id) { return id !== x.id && parId(p.taches, id); }).slice(0, 10);
          // Pas de cercle : une tâche ne peut pas attendre une tâche qui l'attend déjà
          var attend = function (id, vus) { if (id === x.id) return true; if (vus[id]) return false; vus[id] = 1; return tableau((parId(p.taches, id) || {}).apres).some(function (y) { return attend(y, vus); }); };
          if (liste.some(function (id) { return attend(id, {}); })) return "Impossible : les deux tâches s'attendraient l'une l'autre.";
          x.apres = liste;
        }
        return "";
      case "supprimerTache":
        if (!x) return "";
        p.taches = p.taches.filter(function (y) { return y !== x; }); delete p.etat[x.id];
        p.taches.forEach(function (y) { y.apres = tableau(y.apres).filter(function (id) { return id !== x.id; }); });
        return "";
      case "regler": {
        if (!x) return "Cette tâche n'existe plus.";
        var e = p.etat[x.id] || (p.etat[x.id] = etatTache({}));
        if (op.champ === "qui" || op.champ === "testeur") { v = texte(v, 20); if (!membre(v)) return "Ce membre n'est plus dans l'équipe."; e[op.champ] = v; }
        else if (op.champ === "seance" || op.champ === "rappel") e[op.champ] = entier(v, 1, p.seances);
        else if (op.champ === "etat" && ETATS.indexOf(v) >= 0) e.etat = v;
        else return "Réglage inconnu.";
        return "";
      }
      case "note":
        if (p.journal.length >= MAX_NOTES) return "Le journal est plein (" + MAX_NOTES + " notes).";
        if (texte(op.texte, 300).trim().length < 3) return "Écris d'abord ta note.";
        p.journal.push({ genre: GENRES.indexOf(op.genre) >= 0 ? op.genre : "avancement", tache: x ? x.id : "", texte: texte(op.texte, 300).trim(), qui: texte(ctx.qui, 20), le: texte(ctx.le, 30) });
        return "";
      case "ajouterCritere":
        if (p.criteres.length >= 20) return "20 critères au plus.";
        if (!idPropre(op.id) || parId(p.criteres, op.id)) return "Critère déjà ajouté.";
        if (!texte(op.texte, 160).trim()) return "Écris le critère à contrôler.";
        p.criteres.push({ id: op.id, texte: texte(op.texte, 160).trim(), v: "", constat: "" }); return "";
      case "critere": {
        var c = parId(p.criteres, op.critere);
        if (!c) return "Ce critère n'existe plus.";
        if (op.v !== undefined) c.v = ["ok", "partiel", "non"].indexOf(op.v) >= 0 ? op.v : "";
        if (op.constat !== undefined) c.constat = texte(op.constat, 300);
        return "";
      }
      case "supprimerCritere": p.criteres = p.criteres.filter(function (y) { return y.id !== op.critere; }); return "";
      case "bilan":
        if (["marche", "ameliorer", "support", "mode"].indexOf(op.champ) < 0) return "Champ inconnu.";
        p.bilan[op.champ] = op.champ === "mode" ? (MODES.indexOf(v) >= 0 ? v : "") : texte(v, 900); return "";
    }
    return "Action inconnue.";
  }
  /** Écussons de l'équipe : ce que le projet a déjà franchi (aucun effet sur les notes). */
  function ecussons(p) {
    var plein = function (v) { return String(v || "").trim().length >= 10; }, n = p.taches.length;
    var compte = function (etat) { return p.taches.filter(function (x) { return objet(p.etat[x.id]).etat === etat; }).length; };
    return [
      { id: "cahier", icone: "📋", nom: "Cahier complété", ok: RUBRIQUES.every(function (r) { return plein(p.canevas[r]); }), aide: "Remplis les 9 rubriques du cahier des charges." },
      { id: "plan", icone: "🗓️", nom: "Cap fixé", ok: n >= 4 && p.taches.every(function (x) { var e = objet(p.etat[x.id]); return e.qui && e.seance; }), aide: "Au moins 4 tâches, chacune avec un responsable et une séance." },
      { id: "depart", icone: "🚀", nom: "Décollage", ok: compte("fait") >= 1, aide: "Termine une première tâche." },
      { id: "traces", icone: "📓", nom: "Mémoire de bord", ok: p.journal.length >= 5, aide: "Écris 5 notes dans le journal de bord." },
      { id: "controle", icone: "🔎", nom: "Produit contrôlé", ok: p.criteres.length >= 3 && p.criteres.every(function (c) { return !!c.v; }), aide: "Au moins 3 critères, tous contrôlés." },
      { id: "bilan", icone: "🏁", nom: "Mission bouclée", ok: n > 0 && compte("fait") === n && plein(p.bilan.marche) && plein(p.bilan.ameliorer) && !!p.bilan.mode, aide: "Toutes les tâches faites, le mode de présentation choisi et le bilan écrit." },
    ];
  }

  root.AstroProjet = { ETATS: ETATS, RUBRIQUES: RUBRIQUES, GENRES: GENRES, MODES: MODES, MAX_NOTES: MAX_NOTES, nettoyer: nettoyer, noter: noter, verifierEspace: verifierEspace, charges: charges, avancement: avancement,
    simuler: simuler, force: force, evenements: evenements, absent: absent, disponibles: disponibles, medaille: medaille, creerProjet: creerProjet, appliquer: appliquer, ecussons: ecussons, etatTache: etatTache };
  if (typeof module !== "undefined" && module.exports) module.exports = root.AstroProjet;
})(typeof globalThis !== "undefined" ? globalThis : this);
