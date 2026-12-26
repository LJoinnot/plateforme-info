// equipe.js — Espace d'équipe de la planète « Projet » des 5e (#/projet/equipe) : le vrai projet, seul, en binôme ou en trinôme.
// Cahier des charges, tâches (tableau à quatre colonnes, Gantt, rappels, journal de bord), contrôle du produit et bilan.
// Chaque geste est une opération jouée tout de suite à l'écran (AstroProjet.appliquer), puis envoyée au serveur (Projet.gs) qui la
// rejoue sur la version du classeur : deux membres peuvent travailler en même temps. Ce qui n'est pas encore envoyé reste sur ce PC.
import { el, notifier, confirmer, copier, chargerCss, chargerScript } from "../../../noyau/js/outils.js";
import { appeler, ErreurApi } from "../../../noyau/js/api.js";
import { session } from "../../../noyau/js/session.js";
import { boutonCentre } from "../../../noyau/js/navigation.js";
import { EspaceProjet } from "./espace.js";

const RELECTURE_MS = 60000, ENVOI_MS = 700;
const RUBRIQUES = [
  ["contexte", "🌍 Contexte", "Pourquoi ce projet ? D'où vient l'idée, quel besoin ou quel problème ?"],
  ["final", "🎯 Objectif final", "Le produit terminé, en une phrase qu'on pourra vérifier."],
  ["operationnels", "🪜 Objectifs opérationnels", "Les résultats intermédiaires, un par ligne, chacun vérifiable."],
  ["public", "👥 Public cible", "Pour qui ? Âge, besoins, matériel utilisé."],
  ["limites", "🚧 Limites", "Ce que le projet ne fera pas."],
  ["delais", "⏳ Délais", "Date de fin, étapes importantes, nombre de séances."],
  ["documentaires", "📚 Ressources documentaires", "Cours, aide en ligne, images et sons, avec leur licence."],
  ["humaines", "🧑‍🚀 Ressources humaines", "Qui fait partie de l'équipe, qui peut aider, avec quels atouts ?"],
  ["materielles", "🖥️ Ressources matérielles", "Ordinateurs, logiciels, espace de stockage, matériel à réserver."],
];
const MODES = [["", "à choisir…"], ["demo", "Démonstration en direct"], ["diaporama", "Diaporama"], ["video", "Vidéo de présentation"], ["affiche", "Affiche ou infographie"], ["page", "Page Web"], ["notice", "Notice d'utilisation"]];
const VERDICTS = [["", "à contrôler"], ["ok", "✅ conforme"], ["partiel", "🟡 en partie"], ["non", "❌ non conforme"]];
const PANNEAUX = [["cahier", "📋 Cahier des charges"], ["taches", "🗂️ Tâches et planning"], ["controle", "🔎 Contrôle"], ["bilan", "🏁 Présentation et bilan"], ["equipe", "👥 Équipe"]];
const idNeuf = (p) => p + Math.random().toString(36).slice(2, 10);
const jour = (d) => d.toLocaleDateString("fr-BE", { day: "numeric", month: "numeric" });
const message = (err, defaut) => (err instanceof ErreurApi ? err.message : defaut);

export async function vueEquipe() {
  await chargerCss("modules/theorie/css/theorie.css"); // fenêtres et boutons des simulateurs
  await Promise.all([chargerCss("modules/projet/css/projet5.css"), chargerScript("modules/projet/js/moteur/astro-projet.js")]);
  const A = window.AstroProjet, u = session.get(), prof = u.role === "prof";
  const CLE = `plateforme-calc:${u.idLocal}:projet-attente`;
  const zone = el("div", { className: "equ" });
  const noeud = el("div", { id: "vueEquipe" }, boutonCentre(), el("a", { className: "bouton secondaire", href: "#/projet" }, "← Parcours Projet"),
    el("h1", {}, prof ? "Projets des équipes" : "Mon projet d'équipe"), zone);
  let e = null, panneau = "cahier", espace = null, attente = [], lot = null, enCours = false, minuterieEnvoi = null, minuterie = null, retard = null, appui = false, ferme = false;
  let tacheOuverte = "", echecs = 0;
  const saisies = {}; // textes commencés mais pas encore ajoutés : ils survivent à un nouveau dessin de l'écran
  const suivre = (champ) => { if (saisies[champ.id] !== undefined) champ.value = saisies[champ.id]; champ.addEventListener("input", () => { saisies[champ.id] = champ.value; }); return champ; };
  const vider = (...ids) => ids.forEach((id) => { delete saisies[id]; });
  const etatEnvoi = el("p", { className: "petit", id: "equEnvoi", role: "status" });

  // ------------------------------------------------------------------ envoi des opérations
  const garder = () => { try { if (attente.length || lot) localStorage.setItem(CLE, JSON.stringify({ equipe: e && e.id, lot, attente })); else localStorage.removeItem(CLE); } catch (err) { /* stockage plein : l'envoi continue */ } };
  const direEnvoi = () => { etatEnvoi.textContent = attente.length || lot ? (echecs ? "⏳ Pas encore enregistré : nouvel essai dans un instant. Tes changements sont gardés sur ce PC." : "⏳ Enregistrement…") : "✔ Projet enregistré"; };
  const moi = () => (e.membres.find((m) => m.id === e.moi) || {}).nom || "";
  function rejouer(p, ops) {
    ops.forEach((op) => { if (!A.appliquer(p, op, { qui: e.moi, le: new Date().toISOString(), membres: e.membres }) && op.type === "note") p.journal[p.journal.length - 1].auteur = moi(); });
    return p;
  }
  /** Joue une opération à l'écran et la met en route vers le classeur. Rend "" ou un message d'erreur. */
  function agir(op) {
    const erreur = A.appliquer(e.projet, op, { qui: e.moi, le: new Date().toISOString(), membres: e.membres });
    if (erreur) { notifier(erreur, "erreur"); return erreur; }
    if (op.type === "note") e.projet.journal[e.projet.journal.length - 1].auteur = moi();
    // Un même texte retouché dix fois ne part qu'une fois
    const dernier = attente[attente.length - 1];
    if (dernier && ["canevas", "bilan"].includes(op.type) && dernier.type === op.type && dernier.rubrique === op.rubrique && dernier.champ === op.champ) attente.pop();
    attente.push(op); garder(); direEnvoi(); majTete();
    clearTimeout(minuterieEnvoi); minuterieEnvoi = setTimeout(envoyer, ENVOI_MS);
    return "";
  }
  async function envoyer() {
    clearTimeout(minuterieEnvoi);
    if (enCours || (!attente.length && !lot)) return;
    enCours = true;
    if (!lot) lot = { id: idNeuf("l"), ops: attente.splice(0, 60) };
    garder(); direEnvoi();
    try {
      const r = await appeler("projet.agir", { equipe: e.id, ops: lot.ops, lot: lot.id }, { essais: 2 });
      lot = null; echecs = 0;
      (r.refus || []).slice(0, 2).forEach((x) => notifier(x, "erreur"));
      recevoir(r.equipe);
    } catch (err) {
      if (err instanceof ErreurApi && !err.reseau) { notifier(err.message, "erreur"); if (!err.session) { lot = null; attente = []; garder(); enCours = false; charger(); return; } }
      echecs++;
    }
    enCours = false; garder(); direEnvoi();
    if ((attente.length || lot) && !ferme) minuterieEnvoi = setTimeout(envoyer, echecs ? Math.min(30000, 3000 * echecs) : ENVOI_MS);
  }
  /** Version du classeur reçue : on rejoue dessus ce qui n'est pas encore parti. L'écran ne bouge pas pendant que l'élève écrit. */
  function recevoir(equipe) {
    if (!equipe) { e = null; dessiner(); return; }
    e = equipe;
    rejouer(e.projet, [...(lot ? lot.ops : []), ...attente]);
    if (espace) { espace.p = e.projet; espace.membres = e.membres; }
    if (occupe()) { retard = true; majTete(); } else dessiner();
  }
  /** L'élève écrit, tient le bouton de la souris ou modifie une tâche : redessiner maintenant lui ferait perdre son geste. */
  function occupe() {
    const a = document.activeElement;
    return appui || (panneau === "taches" && !!e && e.projet.taches.some((x) => x.id === tacheOuverte)) || !!(a && zone.contains(a) && /^(TEXTAREA|INPUT|SELECT)$/.test(a.tagName));
  }
  const rattraper = () => setTimeout(() => { if (retard && !occupe()) dessiner(); }, 200);
  const relacher = () => { appui = false; if (retard) rattraper(); };
  noeud.addEventListener("pointerdown", () => { appui = true; });
  ["pointerup", "pointercancel"].forEach((t) => window.addEventListener(t, relacher));
  noeud.addEventListener("focusout", () => { if (retard) rattraper(); });

  async function charger() {
    try {
      const r = await appeler("projet.etat", e && !prof ? { equipe: e.id, connue: e.version } : prof && e ? { equipe: e.id } : {}, { essais: 2 });
      if (ferme || r.inchange) return;
      if (prof) { if (r.equipe) { e = r.equipe; } dessiner(r.equipes); return; }
      const premier = !e;
      if (r.equipe && premier) { // ce qui n'était pas parti la dernière fois sur ce PC
        try { const g = JSON.parse(localStorage.getItem(CLE)); if (g && g.equipe === r.equipe.id) { attente = [...g.attente]; lot = g.lot; } else localStorage.removeItem(CLE); } catch (err) { /* rien à reprendre */ }
      }
      recevoir(r.equipe);
      if (attente.length || lot) envoyer();
    } catch (err) { if (!e) zone.replaceChildren(el("p", { className: "carte message-erreur" }, message(err, "L'espace d'équipe ne répond pas. Réessaie dans un instant."))); }
  }

  // ------------------------------------------------------------------ calendrier et rappels
  const dateSeance = (k) => { if (!e.projet.debut) return null; const [a, m, j] = e.projet.debut.split("-").map(Number); return new Date(a, m - 1, j + (k - 1) * e.projet.rythme); };
  /** Séance du jour, ou la prochaine. null sans date de départ. */
  function seanceActuelle() {
    if (!e.projet.debut) return null;
    const auj = new Date(); auj.setHours(0, 0, 0, 0);
    for (let k = 1; k <= e.projet.seances; k++) if (dateSeance(k) >= auj) return k;
    return e.projet.seances + 1;
  }
  function alertes() {
    const n = seanceActuelle(), liste = [];
    if (n === null) return liste;
    e.projet.taches.forEach((x) => {
      const t = e.projet.etat[x.id] || {}; if (t.etat === "fait") return;
      if (t.seance && t.seance + x.duree - 1 < n) liste.push(["🔴", `« ${x.nom} » aurait dû finir à la séance ${t.seance + x.duree - 1}.`]);
      else if (t.rappel && t.rappel <= n) liste.push(["⏰", `Rappel : « ${x.nom} »${t.seance ? `, prévue à la séance ${t.seance}` : ""}.`]);
      else if (t.seance === n && t.etat === "afaire") liste.push(["▶", `« ${x.nom} » commence à cette séance.`]);
    });
    return liste;
  }

  // ------------------------------------------------------------------ dessin
  const tete = el("section", { className: "carte", id: "equTete" }), ecussons = el("ul", { className: "equ-ecussons", id: "equEcussons" });
  function majTete() {
    if (!e) return;
    const p = e.projet, pc = A.avancement({ taches: p.taches }, { taches: p.etat }), n = seanceActuelle(), al = alertes();
    tete.replaceChildren(el("div", { className: "equ-tete" }, el("h2", {}, "🗂️ " + p.nom), el("p", {}, `${e.membres.map((m) => `${m.icone} ${m.nom}`).join(" · ") || "Plus aucun membre"}`),
      el("p", {}, n === null ? `${p.seances} séances` : n > p.seances ? "Toutes les séances sont passées" : `Prochaine séance : ${n} sur ${p.seances} (${jour(dateSeance(n))})`)),
    el("div", { className: "jauge", role: "progressbar", "aria-label": "Avancement du projet", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(pc) }, el("span", { style: `width:${pc}%` })),
    el("p", {}, `Avancement : ${pc} %` + (p.taches.length ? ` (${p.taches.filter((x) => (p.etat[x.id] || {}).etat === "fait").length} tâche(s) faite(s) sur ${p.taches.length})` : "")),
    ...(al.length ? [el("ul", { className: "equ-rappels", id: "equRappels" }, ...al.slice(0, 6).map(([i, t]) => el("li", {}, `${i} ${t}`)))] : []),
    ...(e.commentaire && !prof ? [el("blockquote", { className: "equ-commentaire", id: "equCommentaire" }, el("strong", {}, "💬 Ton professeur : "), e.commentaire)] : []),
    ...(prof ? [] : [etatEnvoi]));
    ecussons.replaceChildren(...A.ecussons(p).map((x) => el("li", { className: x.ok ? "gagne" : "", dataset: { ecusson: x.id } }, el("span", { "aria-hidden": "true" }, x.icone), el("strong", {}, x.nom), el("small", {}, x.ok ? "Gagné !" : x.aide))));
  }
  function dessiner(equipes) {
    retard = null;
    if (ferme) return;
    if (espace) { espace.detruire(); }
    if (!e) { espace = null; zone.replaceChildren(...(prof ? listeProf(equipes || []) : accueil())); return; }
    majTete(); if (!prof) direEnvoi();
    const onglets = el("div", { className: "esp-onglets", role: "tablist" }, ...PANNEAUX.map(([k, nom]) => el("button", { type: "button", role: "tab", className: "esp-onglet" + (k === panneau ? " actif" : ""), "aria-selected": String(k === panneau), dataset: { panneau: k }, onclick: () => { panneau = k; dessiner(); } }, nom)));
    const corps = el("div", { className: "equ-zone" }, ...{ cahier, taches, controle, bilan, equipe }[panneau]());
    zone.replaceChildren(...(prof ? [panneauProf()] : []), tete, el("div", { className: "fenetre esp", id: "equFenetre" }, onglets, corps), el("section", { className: "carte" }, el("h2", {}, "🎖️ Écussons de l'équipe"), ecussons));
    if (panneau === "taches" && espace) espace.fleches();
  }
  const zoneTexte = (valeur, op, { rows = 3, max = 900, etiquette, cle }) => {
    let m = null; const t = el("textarea", { className: "esp-champ", rows, maxLength: max, "aria-label": etiquette, disabled: prof, dataset: { texte: cle } });
    const poser = () => { clearTimeout(m); if (t.value !== t.dataset.pose) { t.dataset.pose = t.value; agir(op(t.value)); } };
    t.value = valeur || ""; t.dataset.pose = t.value;
    t.addEventListener("input", () => { clearTimeout(m); m = setTimeout(poser, 1200); }); t.addEventListener("change", poser);
    return t;
  };
  const cahier = () => [
    el("p", { className: "esp-aide" }, prof ? "Le cahier des charges de l'équipe." : "Remplissez les neuf rubriques avant de commencer à programmer. Tout le monde peut écrire ; une rubrique se modifie à un seul endroit à la fois."),
    el("div", { className: "equ-grille" }, ...RUBRIQUES.map(([k, nom, aide]) => el("div", { className: "equ-bloc" }, el("strong", {}, nom), el("small", {}, aide), zoneTexte(e.projet.canevas[k], (v) => ({ type: "canevas", rubrique: k, valeur: v }), { rows: 4, etiquette: nom, cle: k }))))];

  function taches() {
    const nom = el("input", { type: "text", className: "esp-champ", id: "equTacheNom", maxLength: 80, placeholder: "Dessiner la carte du niveau 1" }), duree = el("input", { type: "number", className: "esp-champ", id: "equTacheDuree", min: 1, max: 20, value: "1" });
    suivre(nom); suivre(duree);
    const ajout = prof ? null : el("form", { className: "equ-form", id: "equAjoutTache", onsubmit: (ev) => { ev.preventDefault(); if (!agir({ type: "ajouterTache", id: idNeuf("t"), nom: nom.value, duree: Number(duree.value) || 1 })) { vider(nom.id, duree.id); dessiner(); const n = zone.querySelector("#equTacheNom"); if (n) n.focus(); } } },
      el("label", { className: "esp-reglage large" }, el("span", {}, "Nouvelle tâche (commence par un verbe)"), nom), el("label", { className: "esp-reglage" }, el("span", {}, "Durée en séances"), duree), el("button", { type: "submit", className: "expl-outil" }, "➕ Ajouter la tâche"));
    const n = seanceActuelle(), vue = espace ? espace.vue : null, brouillon = espace ? espace.brouillon : null;
    espace = new EspaceProjet({ membres: e.membres, sansAvancement: true, aujourdhui: n || undefined, edition: prof ? null : (x) => el("button", { type: "button", className: "expl-outil", dataset: { editer: x.id }, onclick: () => { tacheOuverte = tacheOuverte === x.id ? "" : x.id; dessiner(); const f = zone.querySelector("#equEdition input"); if (f) f.focus(); } }, "✏️ Modifier la tâche") },
      { projet: e.projet, lectureSeule: prof, onOp: agir, etiquette: (k) => { const d = dateSeance(k); return d ? jour(d) : ""; } });
    if (vue) { espace.vue = vue; if (brouillon) espace.brouillon = brouillon; espace.dessiner(); }
    return [ajout, edition(), espace.noeud].filter(Boolean);
  }
  function edition() {
    const x = e.projet.taches.find((y) => y.id === tacheOuverte); if (!x || prof) return null;
    const nom = el("input", { type: "text", className: "esp-champ", maxLength: 80, value: x.nom, "aria-label": "Nom de la tâche" }), duree = el("input", { type: "number", className: "esp-champ", min: 1, max: 20, value: String(x.duree) });
    const coches = e.projet.taches.filter((y) => y !== x).map((y) => el("input", { type: "checkbox", value: y.id, checked: (x.apres || []).includes(y.id) }));
    return el("form", { className: "equ-bloc", id: "equEdition", onsubmit: (ev) => { ev.preventDefault(); if (!agir({ type: "modifierTache", tache: x.id, nom: nom.value, duree: Number(duree.value), apres: coches.filter((c) => c.checked).map((c) => c.value) })) { tacheOuverte = ""; dessiner(); } } },
      el("strong", {}, "✏️ Modifier la tâche"), el("div", { className: "equ-form" }, el("label", { className: "esp-reglage large" }, el("span", {}, "Nom"), nom), el("label", { className: "esp-reglage" }, el("span", {}, "Durée en séances"), duree)),
      coches.length ? el("fieldset", { className: "equ-apres" }, el("legend", {}, "Doit attendre la fin de :"), ...coches.map((c) => el("label", {}, c, " " + e.projet.taches.find((y) => y.id === c.value).nom))) : null,
      el("div", { className: "equ-form" }, el("button", { type: "submit", className: "expl-outil" }, "✔ Enregistrer"), el("button", { type: "button", className: "expl-outil", onclick: () => { tacheOuverte = ""; dessiner(); } }, "Annuler"),
        el("button", { type: "button", className: "expl-outil", id: "equSupprimerTache", onclick: async () => { if (await confirmer("Supprimer cette tâche ?", `« ${x.nom} » disparaîtra du tableau et du planning de toute l'équipe.`, "Supprimer")) { tacheOuverte = ""; agir({ type: "supprimerTache", tache: x.id }); dessiner(); } } }, "🗑 Supprimer la tâche")));
  }
  function controle() {
    const c = el("input", { type: "text", className: "esp-champ", id: "equCritere", maxLength: 160, placeholder: "Le joueur peut finir le niveau 1 au clavier" });
    suivre(c);
    return [el("p", { className: "esp-aide" }, "Un critère se vérifie en essayant le produit : reprenez chaque objectif opérationnel du cahier des charges. Une personne qui n'a pas programmé la partie testée voit mieux les défauts."),
      prof ? null : el("form", { className: "equ-form", id: "equAjoutCritere", onsubmit: (ev) => { ev.preventDefault(); if (!agir({ type: "ajouterCritere", id: idNeuf("c"), texte: c.value })) { vider(c.id); dessiner(); const n = zone.querySelector("#equCritere"); if (n) n.focus(); } } }, el("label", { className: "esp-reglage large" }, el("span", {}, "Critère à contrôler"), c), el("button", { type: "submit", className: "expl-outil" }, "➕ Ajouter le critère")),
      e.projet.criteres.length ? el("div", { className: "equ-grille" }, ...e.projet.criteres.map((x) => el("div", { className: "equ-bloc", dataset: { critere: x.id } }, el("strong", {}, x.texte),
        el("select", { className: "esp-champ", disabled: prof, "aria-label": "Verdict", onchange: (ev) => { agir({ type: "critere", critere: x.id, v: ev.target.value }); } }, ...VERDICTS.map(([v, nom]) => el("option", { value: v, selected: v === x.v }, nom))),
        zoneTexte(x.constat, (v) => ({ type: "critere", critere: x.id, constat: v }), { rows: 2, max: 300, etiquette: "Constat : ce que l'essai a montré", cle: "constat" }),
        prof ? null : el("button", { type: "button", className: "expl-outil", onclick: () => { agir({ type: "supprimerCritere", critere: x.id }); dessiner(); } }, "🗑 Retirer")))) : el("p", { className: "esp-aide" }, "Aucun critère pour l'instant.")].filter(Boolean);
  }
  const bilan = () => [el("div", { className: "equ-grille" },
    el("div", { className: "equ-bloc" }, el("strong", {}, "📣 Mode de présentation"), el("small", {}, "Choisissez-le selon le public et le produit."), el("select", { className: "esp-champ", id: "equMode", disabled: prof, "aria-label": "Mode de présentation", onchange: (ev) => agir({ type: "bilan", champ: "mode", valeur: ev.target.value }) }, ...MODES.map(([v, nom]) => el("option", { value: v, selected: v === e.projet.bilan.mode }, nom))),
      el("small", {}, "Plan de la présentation, qui dit quoi, matériel à prévoir :"), zoneTexte(e.projet.bilan.support, (v) => ({ type: "bilan", champ: "support", valeur: v }), { rows: 4, etiquette: "Plan de la présentation", cle: "support" })),
    el("div", { className: "equ-bloc" }, el("strong", {}, "👍 Ce qui a fonctionné"), el("small", {}, "Dans le produit et dans la manière de travailler, avec un exemple précis."), zoneTexte(e.projet.bilan.marche, (v) => ({ type: "bilan", champ: "marche", valeur: v }), { rows: 6, etiquette: "Ce qui a fonctionné", cle: "marche" })),
    el("div", { className: "equ-bloc" }, el("strong", {}, "🔧 Ce qui devrait être amélioré"), el("small", {}, "Le défaut constaté, sa cause et ce que vous feriez la prochaine fois."), zoneTexte(e.projet.bilan.ameliorer, (v) => ({ type: "bilan", champ: "ameliorer", valeur: v }), { rows: 6, etiquette: "Ce qui devrait être amélioré", cle: "ameliorer" })))];
  function equipe() {
    const p = e.projet, nom = el("input", { type: "text", className: "esp-champ", id: "equNom", maxLength: 60, value: p.nom, disabled: prof }), n = el("input", { type: "number", className: "esp-champ", id: "equSeances", min: 2, max: 40, value: String(p.seances), disabled: prof }), d = el("input", { type: "date", className: "esp-champ", id: "equDebut", value: p.debut, disabled: prof }), r = el("input", { type: "number", className: "esp-champ", id: "equRythme", min: 1, max: 30, value: String(p.rythme), disabled: prof });
    return [el("div", { className: "equ-grille" },
      el("form", { className: "equ-bloc", id: "equReglages", onsubmit: (ev) => { ev.preventDefault(); if (!agir({ type: "parametres", nom: nom.value, seances: Number(n.value), debut: d.value, rythme: Number(r.value) })) { notifier("Réglages enregistrés.", "succes"); dessiner(); } } }, el("strong", {}, "⚙️ Le projet"),
        ...[["Nom du projet", nom], ["Nombre de séances", n], ["Première séance", d], ["Jours entre deux séances", r]].map(([t, c]) => el("label", { className: "esp-reglage" }, el("span", {}, t), c)), prof ? null : el("button", { type: "submit", className: "expl-outil" }, "✔ Enregistrer les réglages")),
      el("div", { className: "equ-bloc" }, el("strong", {}, "👥 Les membres"), ...e.membres.map((m) => el("p", {}, `${m.icone} ${m.nom}${m.id === e.moi ? " (toi)" : ""}`)),
        prof ? null : e.membres.length < 3 ? el("div", {}, el("small", {}, "Code à donner à un ou une camarade de ta classe pour rejoindre l'équipe (3 membres au plus) :"), el("p", { className: "equ-code", id: "equCode" }, e.id), el("button", { type: "button", className: "expl-outil", onclick: () => copier(e.id).then(() => notifier("Code copié.", "succes")).catch(() => {}) }, "📋 Copier le code")) : el("small", {}, "L'équipe est complète."),
        prof ? null : el("button", { type: "button", className: "expl-outil", id: "equQuitter", onclick: async () => {
          if (!(await confirmer("Quitter cette équipe ?", "Tu ne verras plus le projet et tes tâches n'auront plus de responsable. Tes notes restent dans le journal.", "Quitter l'équipe"))) return;
          await envoyer();
          try { await appeler("projet.quitter"); attente = []; lot = null; e = null; garder(); dessiner(); } catch (err) { notifier(message(err, "Impossible de quitter l'équipe maintenant."), "erreur"); }
        } }, "🚪 Quitter l'équipe")))];
  }
  function accueil() {
    const nom = el("input", { type: "text", className: "champ", id: "equNouveauNom", maxLength: 60, placeholder: "Panique à la cantine", required: true }), code = el("input", { type: "text", className: "champ", id: "equRejoindreCode", maxLength: 8, autocomplete: "off", placeholder: "5 caractères", required: true });
    const lancer = (action, donnees) => async (ev) => { ev.preventDefault(); const b = ev.target.querySelector("button"); b.disabled = true; try { const r = await appeler(action, donnees()); panneau = action === "projet.creer" ? "equipe" : "cahier"; recevoir(r.equipe); } catch (err) { notifier(message(err, "L'espace d'équipe ne répond pas."), "erreur"); } b.disabled = false; };
    return [el("p", {}, "Ici, tu mènes ton vrai projet, seul, à deux ou à trois : cahier des charges, tâches à répartir, planning, rappels, journal de bord, contrôle et bilan. Ton professeur peut lire et commenter."),
      el("div", { className: "equ-grille" }, el("form", { className: "carte", id: "equCreer", onsubmit: lancer("projet.creer", () => ({ nom: nom.value })) }, el("h2", {}, "🚀 Créer un projet"), el("p", {}, "Tu recevras un code à donner à tes coéquipiers."), el("label", {}, "Nom du projet ", nom), " ", el("button", { type: "submit", className: "bouton principal" }, "Créer")),
        el("form", { className: "carte", id: "equRejoindre", onsubmit: lancer("projet.rejoindre", () => ({ equipe: code.value })) }, el("h2", {}, "🤝 Rejoindre une équipe"), el("p", {}, "Demande le code à un membre de l'équipe."), el("label", {}, "Code de l'équipe ", code), " ", el("button", { type: "submit", className: "bouton principal" }, "Rejoindre")))];
  }
  // ------------------------------------------------------------------ professeur : lire, commenter, corriger une équipe
  function listeProf(equipes) {
    if (!equipes.length) return [el("p", { className: "carte" }, "Aucune équipe n'a encore créé de projet.")];
    const classes = [...new Set(equipes.map((x) => x.classe))].sort();
    return classes.map((c) => el("section", { className: "carte" }, el("h2", {}, c), el("div", { className: "equ-grille" }, ...equipes.filter((x) => x.classe === c).map((x) => el("button", { type: "button", className: "bouton secondaire equ-fiche", dataset: { equipe: x.id }, onclick: async () => { try { const r = await appeler("projet.etat", { equipe: x.id }); e = r.equipe; panneau = "cahier"; dessiner(r.equipes); } catch (err) { notifier(message(err, "Impossible d'ouvrir ce projet."), "erreur"); } } },
      el("strong", {}, x.nom), el("small", {}, x.membres.join(", ") || "plus aucun membre"), el("small", {}, `${x.avancement} % · ${x.ecussons} écusson(s) sur 6 · ${x.notes} note(s)`), el("small", {}, x.maj ? "modifié le " + new Date(x.maj).toLocaleDateString("fr-BE") : ""))))));
  }
  function panneauProf() {
    const t = el("textarea", { className: "champ", id: "equTexteProf", rows: 3, maxLength: 1500, "aria-label": "Commentaire pour l'équipe" }); t.value = e.commentaire;
    const geste = (donnees, dit) => async () => { try { const r = await appeler("admin.projet", { equipe: e.id, ...donnees() }); e = r.equipe; notifier(dit, "succes"); if (e) dessiner(); else charger(); } catch (err) { notifier(message(err, "Action impossible."), "erreur"); } };
    const choix = el("select", { className: "champ", "aria-label": "Membre à retirer" }, ...e.membres.map((m) => el("option", { value: m.id }, m.nom)));
    return el("section", { className: "carte", id: "equProf" }, el("div", { className: "equ-form" }, el("button", { type: "button", className: "bouton secondaire", onclick: () => { e = null; charger(); } }, "← Toutes les équipes")),
      el("h2", {}, `Commentaire pour l'équipe (${e.classe})`), t, el("div", { className: "equ-form" }, el("button", { type: "button", className: "bouton principal", id: "equCommenter", onclick: geste(() => ({ geste: "commenter", texte: t.value }), "Commentaire envoyé à l'équipe.") }, "Enregistrer le commentaire"),
        e.membres.length ? choix : null, e.membres.length ? el("button", { type: "button", className: "bouton secondaire", onclick: geste(() => ({ geste: "retirer", membre: choix.value }), "Membre retiré.") }, "Retirer ce membre") : null,
        el("button", { type: "button", className: "bouton secondaire", id: "equDissoudre", onclick: async () => { if (await confirmer("Supprimer ce projet ?", "Le projet et son journal seront effacés du classeur, sans retour possible.", "Supprimer")) geste(() => ({ geste: "dissoudre" }), "Projet supprimé.")(); } }, "Supprimer le projet")));
  }

  zone.append(el("p", { className: "carte" }, "Ouverture de l'espace d'équipe…"));
  const enLigne = () => { echecs = 0; envoyer(); };
  window.addEventListener("online", enLigne);
  return {
    noeud,
    async apresAffichage() { await charger(); minuterie = setInterval(() => { if (!document.hidden && !prof && e && !enCours && !attente.length && !lot) charger(); }, RELECTURE_MS); },
    async quitter() {
      if (document.activeElement && zone.contains(document.activeElement)) document.activeElement.blur(); // pose le texte en cours
      if (!prof && e && (attente.length || lot)) await Promise.race([envoyer(), new Promise((ok) => setTimeout(ok, 4000))]);
      ferme = true; clearInterval(minuterie); clearTimeout(minuterieEnvoi); window.removeEventListener("online", enLigne); ["pointerup", "pointercancel"].forEach((t) => window.removeEventListener(t, relacher)); if (espace) espace.detruire();
    },
  };
}
