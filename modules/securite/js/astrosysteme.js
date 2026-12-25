// astrosysteme.js — Ordinateur simulé « AstroSystème » (planète Sécurité, galaxie des 4e ; unité 8 du référentiel).
// L'élève est l'administrateur d'un poste : il crée des profils d'utilisateurs, règle les droits d'accès aux dossiers et aux
// fichiers (lecture, écriture, exécution ; autoriser ou refuser ; héritage du dossier parent), limite des fonctions du système
// par compte, installe un certificat de sécurité, vérifie l'intégrité d'un fichier par son empreinte. Quatre vues au choix de
// l'activité (t.vues) : comptes, fichiers, certificats, terminal. L'invite de commandes agit sur le MÊME état que les fenêtres
// (net user, net localgroup, icacls, certutil -hashfile, certutil -addstore, dir, cd, del…). Aucun nom de marque.
// État = réponse corrigée par TheorieEngine (type « systeme ») :
//   { comptes: [{ nom, role: admin|standard|invite, mdp: 0 aucun | 1 faible | 2 solide }], droits: { chemin: { qui: "LE/X" } },
//     limites: { qui: [fonctions bloquées] }, certificats: { id: magasin }, supprimes: [chemins], empreintes: [chemins calculés] }
// Les mots de passe tapés ne sont jamais gardés : seul leur niveau de solidité l'est.
import { el } from "../../../noyau/js/outils.js";

const ROLES = { admin: ["Administrateur", "🛡️"], standard: ["Standard", "👤"], invite: ["Invité", "🧳"] };
const GROUPES = { administrateurs: "admin", utilisateurs: "standard", invites: "invite" };
export const FONCTIONS = { terminal: "Invite de commandes", parametres: "Paramètres du système", usb: "Clés USB et disques externes", boutique: "Boutique d'applications", camera: "Caméra et micro" };
const NOMS_DROITS = { L: "Lecture", E: "Écriture (modification)", X: "Exécution" };
const NOMS_VUES = { comptes: "👥 Comptes", fichiers: "📁 Fichiers et droits", certificats: "🔏 Certificats", terminal: "⌨️ Invite de commandes" };
const MAGASINS = { racine: "Autorités de certification racines de confiance", personnel: "Personnel" };
const TOUS = "Tous";
const S = () => window.TheorieEngine.systeme;
const norm = (x) => window.TheorieEngine.normaliser(x);
const copie = (x) => JSON.parse(JSON.stringify(x));
const nomDe = (ch) => ch.replace(/\/$/, "").split("/").pop();
const parentDe = (ch) => { const p = ch.replace(/\/$/, "").split("/"); p.pop(); return p.length ? p.join("/") + "/" : ""; };
const estDossier = (ch) => ch.endsWith("/");
const versCmd = (ch) => "C:\\" + ch.replace(/\/$/, "").replace(/\//g, "\\");

/** Niveau d'un mot de passe : 0 vide, 1 faible, 2 solide (12 caractères et 3 sortes de caractères, ou 20 caractères). */
export function niveauMotDePasse(m) {
  m = String(m || "");
  if (!m) return 0;
  const sortes = [/[a-zà-ÿ]/, /[A-ZÀ-Ý]/, /\d/, /[^A-Za-zÀ-ÿ\d]/].filter((r) => r.test(m)).length;
  return (m.length >= 12 && sortes >= 3) || m.length >= 20 ? 2 : 1;
}
const texteMdp = (n) => (n === 2 ? "🔑 mot de passe solide" : n === 1 ? "🔑 mot de passe faible" : "⚠️ sans mot de passe");
/** Droits « LEX » → notation de la commande icacls : (R), (W), (RX), (M)… */
function versIcacls(d) { return d === "LEX" ? "(M)" : d === "LX" ? "(RX)" : "(" + d.split("").map((x) => ({ L: "R", E: "W", X: "X" }[x])).join(",") + ")"; }
/** « R », « (RX) », « (R,W) », « M », « F »… → « LEX » (null si la notation est inconnue). */
function depuisIcacls(p) {
  const brut = String(p || "").toUpperCase().replace(/[()\s]/g, "");
  if (!brut) return null;
  const simples = { F: "LEX", M: "LEX", RX: "LX", R: "L", W: "E", X: "X", D: "E" };
  let o = "";
  for (const m of brut.split(",")) { if (!simples[m]) return null; o += simples[m]; }
  return ["L", "E", "X"].filter((x) => o.includes(x)).join("");
}

export class AstroSysteme {
  constructor(t, { onChange = () => {}, lectureSeule = false } = {}) {
    this.t = t; this.onChange = onChange; this.verrou = lectureSeule;
    this.session = t.session || "Capitaine";
    this.fichiers = t.fichiers || {};
    this.catalogue = t.certificats || [];
    this.fonctions = t.fonctions === false ? [] : Array.isArray(t.fonctions) ? t.fonctions : Object.keys(FONCTIONS);
    const dispo = ["comptes", ...(Object.keys(this.fichiers).length ? ["fichiers"] : []), ...(this.catalogue.length ? ["certificats"] : []), "terminal"];
    this.vues = (Array.isArray(t.vues) ? t.vues : dispo).filter((v) => NOMS_VUES[v]);
    this.depart = S().nettoyer(t.depart || {});
    this.etat = copie(this.depart);
    this.vue = this.vues[0];
    this.compte = null; this.chemin = null; this.principal = null; this.ouverts = {}; this.formulaire = null; this.cert = null; this.assistant = null;
    this.cwd = ""; this.lignes = []; this.historique = []; this.rang = 0; this.attente = null;
    this.onglets = el("div", { className: "gt-onglets sys-onglets", role: "tablist" });
    this.corps = el("div", { className: "sys-corps" });
    this.statut = el("div", { className: "expl-statut", role: "status" });
    this.boutonDepart = el("button", { type: "button", className: "expl-outil sys-depart", onclick: () => this.reinitialiser(true) }, "↺ Remettre l'ordinateur comme au départ");
    this.noeud = el("div", { className: "fenetre sys" },
      el("div", { className: "fenetre-barre" }, el("span", { className: "fenetre-titre" }, `🖥️ Poste de la station · session : ${this.session} (administrateur)`),
        el("span", { className: "fenetre-boutons", "aria-hidden": "true" }, el("span", {}, "–"), el("span", {}, "□"), el("span", {}, "×"))),
      this.onglets, this.corps, el("div", { className: "gt-pied sys-pied" }, this.statut, lectureSeule ? null : this.boutonDepart));
    this.ecrire(["Invite de commandes de la station. Tape « aide » pour voir les commandes.", ""]);
    this.dessiner();
  }

  // ------------------------------------------------------------------ état
  valeur() { return copie(this.etat); }
  restaurer(v) { if (v && typeof v === "object") { this.etat = S().nettoyer(v); this.dessiner(); } }
  verrouiller(oui) { this.verrou = oui; this.dessiner(); }
  reinitialiser(annoncer) {
    this.etat = copie(this.depart); this.compte = this.principal = this.formulaire = this.cert = this.assistant = null; this.ouverts = {};
    this.dessiner(); if (annoncer) { this.dire("L'ordinateur est revenu à son état de départ."); this.onChange(); }
  }
  change(message) { this.dessiner(); if (message) this.dire(message); this.onChange(); }
  dire(texte, erreur) { this.statut.textContent = texte; this.statut.classList.toggle("erreur", !!erreur); }
  compteDe(nom) { return S().compte(this.etat, nom); }
  chemins() { return Object.keys(this.fichiers).filter((c) => !this.etat.supprimes.includes(c)).sort((a, b) => a.localeCompare(b, "fr")); }
  principaux() { return [...this.etat.comptes.map((c) => c.nom), TOUS]; }
  certDe(id) { return this.catalogue.find((c) => c.id === id) || null; }

  // ------------------------------------------------------------------ actions (fenêtres, commandes et démonstrations)
  creerCompte(nom, role, niveau) {
    nom = String(nom || "").replace(/\s+/g, " ").trim();
    if (!nom) return this.refus("Donne un nom au compte.");
    if (!/^[A-Za-zÀ-ÿ0-9 _-]{2,20}$/.test(nom)) return this.refus("Le nom doit avoir de 2 à 20 lettres ou chiffres (espaces et tirets permis).");
    if (norm(nom) === norm(TOUS) || this.compteDe(nom)) return this.refus(`Le compte « ${nom} » existe déjà.`);
    if (this.etat.comptes.length >= 10) return this.refus("Cet ordinateur ne peut pas avoir plus de 10 comptes.");
    this.etat.comptes.push({ nom, role: ROLES[role] ? role : "standard", mdp: niveau || 0 });
    this.compte = nom; this.formulaire = null;
    this.change(`Le compte « ${nom} » (${ROLES[ROLES[role] ? role : "standard"][0].toLowerCase()}) a été créé${niveau ? "" : ", sans mot de passe"}.`);
    return true;
  }
  refus(texte) { this.dire(texte, true); return false; }
  supprimerCompte(nom) {
    const c = this.compteDe(nom);
    if (!c) return this.refus(`Le compte « ${nom} » n'existe pas.`);
    if (norm(c.nom) === norm(this.session)) return this.refus("Tu ne peux pas supprimer le compte de ta propre session.");
    this.etat.comptes = this.etat.comptes.filter((x) => x !== c);
    Object.values(this.etat.droits).forEach((e) => Object.keys(e).forEach((k) => { if (norm(k) === norm(c.nom)) delete e[k]; }));
    Object.keys(this.etat.limites).forEach((k) => { if (norm(k) === norm(c.nom)) delete this.etat.limites[k]; });
    this.etat = S().nettoyer(this.etat);
    if (this.compte === c.nom) this.compte = null;
    this.change(`Le compte « ${c.nom} » a été supprimé, avec ses droits.`);
    return true;
  }
  changerRole(nom, role) {
    const c = this.compteDe(nom);
    if (!c || !ROLES[role]) return this.refus(`Le compte « ${nom} » n'existe pas.`);
    if (norm(c.nom) === norm(this.session) && role !== "admin") return this.refus("Tu ne peux pas retirer les droits d'administrateur de ta propre session : plus personne ne pourrait régler l'ordinateur.");
    c.role = role;
    this.change(`« ${c.nom} » est maintenant un compte ${ROLES[role][0].toLowerCase()}.`);
    return true;
  }
  definirMotDePasse(nom, niveau) {
    const c = this.compteDe(nom);
    if (!c) return this.refus(`Le compte « ${nom} » n'existe pas.`);
    c.mdp = niveau;
    this.change(niveau === 2 ? `Mot de passe solide enregistré pour « ${c.nom} ».` : niveau === 1 ? `Mot de passe enregistré pour « ${c.nom} », mais il est faible.` : `« ${c.nom} » n'a plus de mot de passe.`);
    return true;
  }
  limiter(nom, fonction, bloque) {
    const c = this.compteDe(nom);
    if (!c) return this.refus(`Le compte « ${nom} » n'existe pas.`);
    if (c.role === "admin") return this.refus("Un administrateur a accès à tout : on ne peut pas lui bloquer une fonction.");
    const l = new Set(this.etat.limites[c.nom] || []);
    if (bloque) l.add(fonction); else l.delete(fonction);
    if (l.size) this.etat.limites[c.nom] = [...l]; else delete this.etat.limites[c.nom];
    this.change(`${FONCTIONS[fonction] || fonction} : ${bloque ? "bloqué" : "autorisé"} pour « ${c.nom} ».`);
    return true;
  }
  /** Règle l'entrée d'un compte (ou de « Tous ») sur un chemin : droits = "LE/X" (autorisés/refusés) ; vide = entrée retirée. */
  reglerDroits(chemin, qui, droits, message) {
    const d = S().ecrireDroits(S().lireDroits(droits));
    const e = this.etat.droits[chemin] || (this.etat.droits[chemin] = {});
    Object.keys(e).forEach((k) => { if (norm(k) === norm(qui)) delete e[k]; });
    if (d) e[qui] = d;
    if (!Object.keys(e).length) delete this.etat.droits[chemin];
    this.change(message || `Droits de « ${qui} » sur ${nomDe(chemin)} : ${this.lireEnClair(d)}.`);
  }
  lireEnClair(d) {
    const x = S().lireDroits(d), noms = (s) => s.split("").map((c) => NOMS_DROITS[c].split(" ")[0].toLowerCase()).join(", ");
    return [x.a ? "autorisé : " + noms(x.a) : "", x.r ? "refusé : " + noms(x.r) : ""].filter(Boolean).join(" ; ") || "aucune entrée";
  }
  entree(chemin, qui) { const e = this.etat.droits[chemin] || {}; const k = Object.keys(e).find((x) => norm(x) === norm(qui)); return S().lireDroits(k ? e[k] : ""); }
  calculerEmpreinte(chemin) {
    const f = this.fichiers[chemin];
    if (!f || !f.empreinte) return null;
    if (!this.etat.empreintes.includes(chemin)) { this.etat.empreintes.push(chemin); this.onChange(); }
    return f.empreinte;
  }
  supprimerFichier(chemin) {
    if (!(chemin in this.fichiers) || this.etat.supprimes.includes(chemin)) return this.refus("Ce fichier est introuvable.");
    if (estDossier(chemin)) return this.refus("Ici, seuls les fichiers peuvent être supprimés.");
    this.etat.supprimes.push(chemin);
    if (this.chemin === chemin) this.chemin = null;
    this.change(`« ${nomDe(chemin)} » a été supprimé.`);
    return true;
  }
  installerCertificat(id, magasin) {
    const c = this.certDe(id);
    if (!c) return this.refus("Ce certificat est introuvable.");
    this.etat.certificats[id] = magasin === "personnel" ? "personnel" : "racine";
    this.assistant = null;
    this.change(`Le certificat « ${c.nom} » est installé dans le magasin « ${MAGASINS[this.etat.certificats[id]]} ».`);
    return true;
  }
  retirerCertificat(id) {
    const c = this.certDe(id);
    if (!c || !this.etat.certificats[id]) return this.refus("Ce certificat n'est pas installé.");
    if (c.systeme) return this.refus("Ce certificat est livré avec le système : il reste en place.");
    delete this.etat.certificats[id];
    this.change(`Le certificat « ${c.nom} » a été retiré.`);
    return true;
  }
  /** État d'un site de test : sûr si son autorité est dans les autorités de confiance et si son certificat est en ordre. */
  etatSite(s) {
    const a = this.certDe(s.autorite);
    if (s.expire) return [false, "certificat expiré"];
    if (!a || this.etat.certificats[s.autorite] !== "racine") return [false, `autorité « ${a ? a.nom : s.autorite} » inconnue de cet ordinateur`];
    return [true, `connexion chiffrée, identité garantie par « ${a.nom} »`];
  }

  // ------------------------------------------------------------------ affichage
  /** Bouton d'action : désactivé quand l'activité est verrouillée (sauf « toujours » : simple consultation). */
  bouton(texte, action, classe = "expl-outil", { toujours = false, attrs = {} } = {}) { return el("button", { type: "button", className: classe, disabled: this.verrou && !toujours, onclick: action, ...attrs }, texte); }
  dessiner() {
    if (!this.vues.includes(this.vue)) this.vue = this.vues[0];
    this.onglets.replaceChildren(...this.vues.map((v) => el("button", { type: "button", role: "tab", className: "gt-onglet" + (v === this.vue ? " actif" : ""), "aria-selected": String(v === this.vue), dataset: { vue: v },
      onclick: () => { this.vue = v; this.dessiner(); } }, NOMS_VUES[v])));
    this.onglets.hidden = this.vues.length < 2;
    this.boutonDepart.disabled = this.verrou;
    this.corps.className = "sys-corps sys-vue-" + this.vue;
    this.corps.replaceChildren(...{ comptes: () => this.vueComptes(), fichiers: () => this.vueFichiers(), certificats: () => this.vueCertificats(), terminal: () => this.vueTerminal() }[this.vue]().filter(Boolean));
    if (this.vue === "terminal") { this.sortie.scrollTop = this.sortie.scrollHeight; }
  }

  vueComptes() {
    const liste = el("div", { className: "sys-liste", role: "listbox", "aria-label": "Comptes de l'ordinateur" }, ...this.etat.comptes.map((c) =>
      el("button", { type: "button", role: "option", className: "sys-ligne" + (this.compte === c.nom ? " choisi" : ""), "aria-selected": String(this.compte === c.nom), dataset: { compte: c.nom },
        onclick: () => { this.compte = c.nom; this.formulaire = null; this.dessiner(); } },
        el("span", { className: "sys-avatar", "aria-hidden": "true" }, ROLES[c.role][1]),
        el("span", { className: "sys-ligne-texte" }, el("strong", {}, c.nom + (norm(c.nom) === norm(this.session) ? " (toi)" : "")), el("small", {}, `${ROLES[c.role][0]} · ${texteMdp(c.mdp)}`)))),
    );
    const colonne = el("div", { className: "sys-colonne" }, liste, this.verrou ? null : this.bouton("➕ Ajouter un compte", () => { this.formulaire = "ajout"; this.compte = null; this.dessiner(); }, "bouton secondaire petit sys-ajouter"));
    const c = this.compte && this.compteDe(this.compte);
    const detail = this.formulaire === "ajout" ? this.formulaireCompte() : c ? this.detailCompte(c) : el("p", { className: "sys-vide" }, "Choisis un compte pour voir son type, son mot de passe et les fonctions qu'il peut utiliser.");
    return [el("div", { className: "sys-deux" }, colonne, el("div", { className: "sys-detail" }, detail))];
  }
  champMotDePasse(surNiveau) {
    const champ = el("input", { type: "password", className: "sys-champ", autocomplete: "new-password", maxLength: 60, "aria-label": "Mot de passe" });
    const jauge = el("small", { className: "sys-jauge" }, "Pas de mot de passe : n'importe qui pourrait ouvrir la session.");
    champ.addEventListener("input", () => {
      const n = niveauMotDePasse(champ.value); surNiveau(n);
      jauge.textContent = n === 2 ? "Solide." : n === 1 ? "Faible : vise au moins 12 caractères, avec majuscules, minuscules, chiffres ou symboles." : "Pas de mot de passe : n'importe qui pourrait ouvrir la session.";
      jauge.dataset.niveau = n;
    });
    return [champ, jauge, el("small", { className: "sys-note" }, "Le mot de passe tapé n'est pas enregistré : seul son niveau de solidité est retenu.")];
  }
  formulaireCompte() {
    let niveau = 0;
    const nom = el("input", { type: "text", className: "sys-champ", maxLength: 20, autocomplete: "off", "aria-label": "Nom du compte" });
    const role = el("select", { className: "sys-champ", "aria-label": "Type de compte" }, ...Object.entries(ROLES).map(([id, [n]]) => el("option", { value: id, selected: id === "standard" }, n)));
    const creer = () => this.creerCompte(nom.value, role.value, niveau);
    const f = el("form", { className: "sys-formulaire", onsubmit: (e) => { e.preventDefault(); creer(); } },
      el("h4", {}, "Nouveau compte"),
      el("label", {}, el("span", {}, "Nom d'utilisateur"), nom),
      el("label", {}, el("span", {}, "Type de compte"), role),
      el("label", {}, el("span", {}, "Mot de passe"), ...this.champMotDePasse((n) => { niveau = n; })),
      el("div", { className: "sys-actions" }, el("button", { type: "submit", className: "bouton principal petit" }, "Créer le compte"), this.bouton("Annuler", () => { this.formulaire = null; this.dessiner(); }, "bouton secondaire petit")));
    requestAnimationFrame(() => nom.isConnected && nom.focus());
    return f;
  }
  detailCompte(c) {
    const moi = norm(c.nom) === norm(this.session);
    const roles = el("div", { className: "sys-segments", role: "group", "aria-label": "Type de compte" }, ...Object.entries(ROLES).map(([id, [n, icone]]) =>
      this.bouton(`${icone} ${n}`, () => this.changerRole(c.nom, id), "sys-segment" + (c.role === id ? " actif" : ""), { attrs: { "aria-pressed": String(c.role === id), dataset: { role: id } } })));
    let niveau = 0;
    const mdp = this.formulaire === "mdp" ? el("form", { className: "sys-formulaire", onsubmit: (e) => { e.preventDefault(); this.formulaire = null; this.definirMotDePasse(c.nom, niveau); } },
      el("label", {}, el("span", {}, "Nouveau mot de passe"), ...this.champMotDePasse((n) => { niveau = n; })),
      el("div", { className: "sys-actions" }, el("button", { type: "submit", className: "bouton principal petit" }, "Enregistrer"), this.bouton("Annuler", () => { this.formulaire = null; this.dessiner(); }, "bouton secondaire petit")))
      : el("p", { className: "sys-rangee" }, el("span", {}, texteMdp(c.mdp)), this.bouton("Changer le mot de passe…", () => { this.formulaire = "mdp"; this.dessiner(); }));
    const limites = !this.fonctions.length ? null : c.role === "admin"
      ? el("p", { className: "sys-note" }, "Un administrateur peut tout faire sur l'ordinateur : installer, supprimer, régler les autres comptes. C'est pour cela qu'on ne travaille pas tous les jours avec ce compte.")
      : el("div", { className: "sys-limites" }, ...this.fonctions.map((f) => {
        const bloque = S().fonctionBloquee(this.etat, c.nom, f);
        return el("label", { className: "sys-limite" + (bloque ? " bloque" : "") }, el("input", { type: "checkbox", checked: !bloque, disabled: this.verrou, dataset: { fonction: f }, onchange: (e) => this.limiter(c.nom, f, !e.target.checked) }),
          el("span", {}, FONCTIONS[f] || f), el("small", {}, bloque ? "bloqué" : "autorisé"));
      }));
    return el("div", { className: "sys-fiche" },
      el("h4", {}, `${ROLES[c.role][1]} ${c.nom}`),
      el("p", { className: "sys-etiquette" }, "Type de compte"), roles,
      el("p", { className: "sys-note" }, { admin: "Administrateur : tous les droits sur l'ordinateur.", standard: "Standard : utilise l'ordinateur et ses propres fichiers, sans pouvoir toucher aux réglages de sécurité.", invite: "Invité : compte de passage, pour quelqu'un qui ne fait qu'emprunter l'ordinateur." }[c.role]),
      el("p", { className: "sys-etiquette" }, "Authentification"), mdp,
      this.fonctions.length ? el("p", { className: "sys-etiquette" }, "Fonctions du système") : null, limites,
      moi ? null : el("p", { className: "sys-rangee" }, this.bouton("🗑 Supprimer ce compte", () => this.supprimerCompte(c.nom), "expl-outil sys-danger")));
  }

  vueFichiers() {
    const chemins = this.chemins();
    const arbre = el("div", { className: "sys-liste sys-arbre", role: "tree", "aria-label": "Dossiers et fichiers" }, ...chemins.map((ch) => {
      const prof = ch.replace(/\/$/, "").split("/").length - 1, regle = !!this.etat.droits[ch];
      return el("button", { type: "button", role: "treeitem", className: "sys-ligne sys-noeud" + (this.chemin === ch ? " choisi" : ""), "aria-selected": String(this.chemin === ch), style: `padding-left:${0.5 + prof * 1.1}rem`, dataset: { chemin: ch },
        onclick: () => { this.chemin = ch; this.principal = null; this.dessiner(); } },
        el("span", { "aria-hidden": "true" }, estDossier(ch) ? "📁" : "📄"), el("span", { className: "sys-ligne-texte" }, nomDe(ch)), regle ? el("span", { className: "sys-pastille", title: "Des droits sont réglés ici" }, "🔐") : null);
    }));
    const annonce = this.t.annonce ? el("div", { className: "sys-annonce" }, el("strong", {}, "🌐 " + this.t.annonce.titre), ...this.t.annonce.lignes.map((l) => el("p", {}, el("span", {}, l.nom + " · empreinte SHA-256 : "), el("code", { className: "sys-hex" }, l.empreinte)))) : null;
    const detail = this.chemin && chemins.includes(this.chemin) ? this.detailFichier(this.chemin) : el("p", { className: "sys-vide" }, "Choisis un dossier ou un fichier pour voir qui a le droit de le lire, de le modifier ou de l'exécuter.");
    return [annonce, el("div", { className: "sys-deux" }, arbre, el("div", { className: "sys-detail" }, detail))];
  }
  detailFichier(ch) {
    const f = this.fichiers[ch] || {}, dossier = estDossier(ch);
    const explicites = Object.keys(this.etat.droits[ch] || {});
    const affiches = [...new Set([...explicites, ...((this.ouverts[ch]) || [])])];
    if (this.principal && !affiches.some((p) => norm(p) === norm(this.principal))) this.principal = null;
    if (!this.principal && affiches.length) this.principal = affiches[0];
    // Entrées héritées des dossiers parents
    const herites = [];
    for (let p = parentDe(ch); p; p = parentDe(p)) Object.entries(this.etat.droits[p] || {}).forEach(([qui, d]) => herites.push(`${qui} : ${this.lireEnClair(d)} (hérité de ${nomDe(p)})`));
    const restants = this.principaux().filter((p) => !affiches.some((a) => norm(a) === norm(p)));
    const ajout = el("select", { className: "sys-champ sys-ajout-principal", disabled: this.verrou || !restants.length, "aria-label": "Ajouter un compte à la liste",
      onchange: (e) => { if (!e.target.value) return; (this.ouverts[ch] = this.ouverts[ch] || []).push(e.target.value); this.principal = e.target.value; this.dessiner(); } },
      el("option", { value: "" }, "➕ Ajouter…"), ...restants.map((p) => el("option", { value: p }, p === TOUS ? "Tous les utilisateurs" : p)));
    const noms = el("div", { className: "sys-principaux", role: "listbox", "aria-label": "Comptes ayant une entrée ici" }, ...affiches.map((p) =>
      el("button", { type: "button", role: "option", className: "sys-principal" + (norm(p) === norm(this.principal || "") ? " actif" : ""), "aria-selected": String(norm(p) === norm(this.principal || "")), dataset: { principal: p },
        onclick: () => { this.principal = p; this.dessiner(); } }, p === TOUS ? "👥 Tous les utilisateurs" : "👤 " + p)), ajout);
    let table = el("p", { className: "sys-note" }, "Aucun droit n'est réglé directement ici. Ajoute un compte (ou « Tous les utilisateurs ») pour lui donner ou lui refuser un droit.");
    if (this.principal) {
      const p = this.principal, e = this.entree(ch, p);
      const basculer = (lettre, colonne, coche) => {
        const d = this.entree(ch, p), autre = colonne === "a" ? "r" : "a";
        if (!(this.ouverts[ch] = this.ouverts[ch] || []).some((x) => norm(x) === norm(p))) this.ouverts[ch].push(p); // reste dans la liste même sans droit coché
        d[colonne] = d[colonne].replace(lettre, "") + (coche ? lettre : ""); if (coche) d[autre] = d[autre].replace(lettre, "");
        this.reglerDroits(ch, p, d.a + "/" + d.r);
      };
      const caseDroit = (lettre, colonne) => el("td", {}, el("input", { type: "checkbox", checked: e[colonne].includes(lettre), disabled: this.verrou, "aria-label": `${colonne === "a" ? "Autoriser" : "Refuser"} ${NOMS_DROITS[lettre]}`,
        dataset: { droit: lettre, colonne }, onchange: (ev) => basculer(lettre, colonne, ev.target.checked) }));
      table = el("div", {}, el("table", { className: "sys-droits" },
        el("thead", {}, el("tr", {}, el("th", {}, `Autorisations pour ${p === TOUS ? "tous les utilisateurs" : p}`), el("th", {}, "Autoriser"), el("th", {}, "Refuser"))),
        el("tbody", {}, ...["L", "E", "X"].map((l) => el("tr", {}, el("td", {}, NOMS_DROITS[l]), caseDroit(l, "a"), caseDroit(l, "r"))))),
        this.bouton("Retirer de la liste", () => { this.ouverts[ch] = (this.ouverts[ch] || []).filter((x) => norm(x) !== norm(p)); this.principal = null; this.reglerDroits(ch, p, "", `« ${p} » n'a plus d'entrée sur ${nomDe(ch)}.`); }));
    }
    const effectifs = el("table", { className: "sys-effectifs" },
      el("thead", {}, el("tr", {}, el("th", {}, "Accès effectifs"), ...["L", "E", "X"].map((l) => el("th", { title: NOMS_DROITS[l] }, NOMS_DROITS[l].split(" ")[0])))),
      el("tbody", {}, ...this.etat.comptes.map((c) => { const d = S().droitsEffectifs(this.etat, c.nom, ch);
        return el("tr", { dataset: { effectif: c.nom } }, el("td", {}, `${ROLES[c.role][1]} ${c.nom}`), ...["L", "E", "X"].map((l) => el("td", { className: d.includes(l) ? "oui" : "non", dataset: { droit: l } }, d.includes(l) ? "✅" : "⛔"))); })));
    const empreinte = f.empreinte ? el("div", { className: "sys-empreinte" },
      this.bouton("🔎 Calculer l'empreinte SHA-256", () => { this.calculerEmpreinte(ch); this.dessiner(); this.dire(`Empreinte de « ${nomDe(ch)} » calculée.`); }, "expl-outil sys-calculer"),
      this.etat.empreintes.includes(ch) ? el("code", { className: "sys-hex", dataset: { empreinte: ch } }, f.empreinte) : el("small", {}, "L'empreinte est le « numéro de contrôle » du fichier : un seul octet changé, et elle est toute différente.")) : null;
    return el("div", { className: "sys-fiche" },
      el("h4", {}, `${dossier ? "📁" : "📄"} ${nomDe(ch)}`),
      el("p", { className: "sys-note sys-chemin" }, versCmd(ch) + (f.taille ? " · " + f.taille : "")),
      empreinte,
      el("p", { className: "sys-etiquette" }, "Sécurité : comptes et groupes"), noms, table,
      herites.length ? el("ul", { className: "sys-herites" }, ...herites.map((h) => el("li", {}, h))) : null,
      effectifs,
      el("p", { className: "sys-note" }, "Les droits d'un dossier s'appliquent à tout ce qu'il contient. Un refus l'emporte toujours sur une autorisation. Un administrateur garde tous les droits."),
      !dossier && this.t.suppression ? el("p", { className: "sys-rangee" }, this.bouton("🗑 Supprimer ce fichier", () => this.supprimerFichier(ch), "expl-outil sys-danger")) : null);
  }

  vueCertificats() {
    const ligne = (c) => {
      const installe = this.etat.certificats[c.id], ouvert = this.cert === c.id;
      return el("div", { className: "sys-cert" + (ouvert ? " ouvert" : ""), dataset: { certificat: c.id } },
        el("div", { className: "sys-cert-tete" }, el("span", { className: "sys-ligne-texte" }, el("strong", {}, (installe ? "🔏 " : "📄 ") + (installe ? c.nom : c.fichier || c.nom)), el("small", {}, installe ? `Magasin : ${MAGASINS[installe]}` : "Fichier de certificat reçu, pas encore installé")),
          this.bouton(ouvert ? "Fermer" : "Détails", () => { this.cert = ouvert ? null : c.id; this.assistant = null; this.dessiner(); }, "expl-outil", { toujours: true }),
          installe ? (c.systeme ? null : this.bouton("Retirer", () => this.retirerCertificat(c.id), "expl-outil sys-danger")) : this.bouton("Installer…", () => { this.cert = c.id; this.assistant = { id: c.id, magasin: "racine" }; this.dessiner(); }, "expl-outil sys-installer")),
        ouvert ? el("dl", { className: "sys-cert-detail" }, ...[["Délivré à", c.nom], ["Délivré par", c.emetteur || c.nom], ["Valide", `du ${c.debut || "?"} au ${c.fin || "?"}`], ["Empreinte SHA-256", c.empreinte]].flatMap(([k, v]) => [el("dt", {}, k), el("dd", { className: k.startsWith("Empreinte") ? "sys-hex" : "" }, v)])) : null,
        this.assistant && this.assistant.id === c.id ? this.assistantCertificat(c) : null);
    };
    const installes = this.catalogue.filter((c) => this.etat.certificats[c.id]), recus = this.catalogue.filter((c) => !this.etat.certificats[c.id]);
    const sites = (this.t.sites || []).map((s) => { const [ok, pourquoi] = this.etatSite(s);
      return el("p", { className: "sys-site " + (ok ? "sys-sur" : "sys-refuse"), dataset: { site: s.adresse } }, el("span", { className: "sys-barre-adresse" }, (ok ? "🔒 " : "⚠️ ") + s.adresse), el("small", {}, (ok ? "Connexion sécurisée : " : "Connexion non sécurisée : ") + pourquoi)); });
    return [el("div", { className: "sys-certs" },
      this.t.date ? el("p", { className: "sys-note" }, "Date du jour sur cet ordinateur : " + this.t.date) : null,
      sites.length ? el("p", { className: "sys-etiquette" }, "Navigateur : sites de la station") : null, ...sites,
      el("p", { className: "sys-etiquette" }, "Certificats installés sur cet ordinateur"), ...(installes.length ? installes.map(ligne) : [el("p", { className: "sys-vide" }, "Aucun certificat installé.")]),
      recus.length ? el("p", { className: "sys-etiquette" }, "Fichiers de certificat reçus") : null, ...recus.map(ligne))];
  }
  assistantCertificat(c) {
    const a = this.assistant;
    return el("div", { className: "sys-assistant" },
      el("strong", {}, "Assistant d'installation de certificat"),
      el("p", {}, "Dans quel magasin ranger ce certificat ?"),
      ...Object.entries(MAGASINS).map(([id, nom]) => el("label", { className: "sys-radio" }, el("input", { type: "radio", name: "magasin-" + c.id, value: id, checked: a.magasin === id, disabled: this.verrou, onchange: () => { a.magasin = id; } }), el("span", {}, nom))),
      el("p", { className: "sys-avertissement" }, "⚠️ Installer une autorité, c'est lui faire confiance pour TOUS les sites qu'elle garantit. Vérifie d'abord son empreinte auprès de la personne qui te l'a remise : ", el("code", { className: "sys-hex" }, c.empreinte)),
      el("div", { className: "sys-actions" }, this.bouton("Installer le certificat", () => this.installerCertificat(c.id, a.magasin), "bouton principal petit sys-confirmer"), this.bouton("Annuler", () => { this.assistant = null; this.dessiner(); }, "bouton secondaire petit")));
  }

  // ------------------------------------------------------------------ invite de commandes
  invite() { return versCmd(this.cwd) + ">"; }
  ecrire(lignes, classe) { (Array.isArray(lignes) ? lignes : [lignes]).forEach((l) => this.lignes.push([String(l), classe || ""])); if (this.lignes.length > 300) this.lignes.splice(0, this.lignes.length - 300); }
  vueTerminal() {
    this.sortie = el("div", { className: "sys-sortie", role: "log", "aria-live": "polite", tabIndex: 0 }, ...this.lignes.map(([l, c]) => el("div", { className: c }, l || "\u00a0")));
    const secret = !!this.attente; // « net user Nom * /add » : le mot de passe se tape sans s'afficher
    this.champ = el("input", { type: secret ? "password" : "text", className: "sys-commande", autocomplete: secret ? "new-password" : "off", autocapitalize: "off", maxLength: 160, disabled: this.verrou, "aria-label": secret ? "Mot de passe (il ne s'affiche pas)" : "Commande à exécuter" });
    this.champ.setAttribute("spellcheck", "false");
    this.champ.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault(); this.rang = Math.max(0, Math.min(this.historique.length, this.rang + (e.key === "ArrowUp" ? -1 : 1)));
        this.champ.value = this.historique[this.rang] || "";
      }
    });
    const f = el("form", { className: "sys-saisie", onsubmit: (e) => { e.preventDefault(); const c = this.champ.value; this.champ.value = ""; this.lancer(c); requestAnimationFrame(() => this.champ && this.champ.isConnected && this.champ.focus()); } },
      el("span", { className: "sys-invite" }, secret ? this.attente.invite : this.invite()), this.champ, el("button", { type: "submit", className: "bouton principal petit", disabled: this.verrou }, "Entrée"));
    return [el("div", { className: "sys-terminal" }, this.sortie, f)];
  }
  /** Exécute une ligne de commande et l'ajoute à l'écran. */
  lancer(ligne) {
    ligne = String(ligne || "").trim().slice(0, 160);
    if (this.attente) { // réponse à une question de la commande précédente (mot de passe masqué)
      const { invite, suite } = this.attente; this.attente = null;
      this.ecrire(invite + "*".repeat(Math.min(ligne.length, 12)), "sys-tape");
      this.ecrire([...suite(ligne), ""]);
      this.dessiner(); this.onChange();
      return;
    }
    this.ecrire(this.invite() + ligne, "sys-tape");
    if (ligne) { this.historique.push(ligne); if (this.historique.length > 40) this.historique.shift(); this.rang = this.historique.length; }
    const avant = JSON.stringify(this.etat);
    let sortie = [];
    try { sortie = ligne ? this.commande(ligne) : []; } catch (e) { sortie = ["Erreur : " + e.message]; }
    if (sortie === "cls") this.lignes = []; else this.ecrire([...sortie, ""]);
    this.etat = S().nettoyer(this.etat);
    this.dessiner();
    if (JSON.stringify(this.etat) !== avant) this.onChange();
  }
  /** Chemin tapé (C:\Partage\Notes, ..\Cours, "Mon dossier") → clé de l'arborescence ("" = racine), ou null. */
  resoudre(arg, { dossier = null } = {}) {
    let p = String(arg || "").replace(/^"|"$/g, "").replace(/\\/g, "/");
    const absolu = /^(c:)?\//i.test(p);
    p = p.replace(/^c:/i, "");
    const morceaux = (absolu ? [] : this.cwd.replace(/\/$/, "").split("/").filter(Boolean));
    for (const m of p.split("/").filter(Boolean)) { if (m === ".") continue; if (m === "..") morceaux.pop(); else morceaux.push(m); }
    if (!morceaux.length) return dossier === false ? null : "";
    const voulu = norm(morceaux.join("/"));
    const trouve = this.chemins().filter((c) => norm(c.replace(/\/$/, "")) === voulu && (dossier === null || estDossier(c) === dossier));
    return trouve.length ? trouve[0] : null;
  }
  principalTape(nom) {
    const brut = String(nom || "").replace(/^"|"$/g, "").replace(/^.*\\/, "");
    if (["tous", "tout le monde", "everyone"].includes(norm(brut))) return TOUS;
    const c = this.compteDe(brut);
    return c ? c.nom : null;
  }
  commande(ligne) {
    const mots = ligne.match(/"[^"]*"|\S+/g) || [], cmd = norm(mots[0]), args = mots.slice(1);
    const ok = "La commande s'est terminée correctement.";
    const sans = (texte) => [texte];
    switch (cmd) {
      case "aide": case "help": return ["Commandes de cette invite :",
        "  dir [chemin]                         contenu d'un dossier", "  cd chemin   ·   cd ..                changer de dossier", "  whoami                               compte de la session",
        "  net user                             liste des comptes", "  net user Nom MotDePasse /add         créer un compte standard", "  net user Nom * /add                  idem, le mot de passe est demandé sans s'afficher", "  net user Nom /delete                 supprimer un compte",
        "  net localgroup Administrateurs Nom /add   (ou /delete)   donner ou retirer le rôle d'administrateur",
        "  icacls chemin                        voir les droits d'accès", "  icacls chemin /grant Nom:(R)         autoriser : R lecture, W écriture, RX lecture et exécution, M modification",
        "  icacls chemin /deny Nom:(W)          refuser un droit", "  icacls chemin /remove Nom            retirer toutes les entrées d'un compte",
        "  certutil -hashfile fichier SHA256    empreinte d'un fichier", "  certutil -addstore Root fichier.cer  installer un certificat d'autorité", "  del fichier                          supprimer un fichier", "  cls                                  effacer l'écran"];
      case "cls": return "cls";
      case "whoami": return ["station\\" + norm(this.session)];
      case "cd": case "chdir": {
        if (!args.length) return [versCmd(this.cwd)];
        const d = this.resoudre(args.join(" "), { dossier: true });
        if (d === null) return sans("Le chemin d'accès spécifié est introuvable.");
        this.cwd = d; return [];
      }
      case "dir": {
        const d = args.length ? this.resoudre(args.join(" "), { dossier: true }) : this.cwd;
        if (d === null) return sans("Fichier introuvable");
        const enfants = this.chemins().filter((c) => parentDe(c) === d);
        return [" Répertoire de " + versCmd(d), "", ...enfants.map((c) => (estDossier(c) ? "    <REP>      " : "    " + ((this.fichiers[c] || {}).taille || "1 Ko").padEnd(11)) + nomDe(c)), `    ${enfants.filter((c) => !estDossier(c)).length} fichier(s), ${enfants.filter(estDossier).length} dossier(s)`];
      }
      case "del": case "erase": {
        if (!this.t.suppression) return sans("Accès refusé : la suppression n'est pas permise dans cet exercice.");
        const f = this.resoudre(args.join(" "), { dossier: false });
        if (f === null) return sans("Impossible de trouver " + (args.join(" ") || "le fichier"));
        this.etat.supprimes.push(f); return [];
      }
      case "net": return this.commandeNet(args, ok);
      case "icacls": return this.commandeIcacls(args);
      case "certutil": return this.commandeCertutil(args, ok);
    }
    return [`'${mots[0]}' n'est pas reconnu en tant que commande interne ou externe, un programme exécutable ou un fichier de commandes.`];
  }
  commandeNet(args, ok) {
    const sous = norm(args[0]), options = args.filter((a) => a.startsWith("/")).map(norm), reste = args.slice(1).filter((a) => !a.startsWith("/"));
    if (sous === "user" || sous === "users") {
      if (!reste.length) return ["Comptes d'utilisateurs de \\\\STATION", "-".repeat(40), ...this.etat.comptes.map((c) => "  " + c.nom), ok];
      const nom = reste[0].replace(/^"|"$/g, "");
      if (options.includes("/add")) {
        if (this.compteDe(nom)) return ["Le compte existe déjà."];
        if (reste[1] === "*") { this.attente = { invite: "Entrez un mot de passe pour l'utilisateur : ", suite: (m) => (this.creerCompte(nom, "standard", niveauMotDePasse(m)) ? [ok] : [this.statut.textContent]) }; return []; }
        const n = niveauMotDePasse(reste[1] || "");
        if (!this.creerCompte(nom, "standard", n)) return [this.statut.textContent];
        return n ? [ok] : [ok, "Attention : ce compte n'a pas de mot de passe (net user Nom MotDePasse /add)."];
      }
      if (options.includes("/delete")) return this.supprimerCompte(nom) ? [ok] : [this.statut.textContent];
      const c = this.compteDe(nom);
      if (!c) return ["Le nom d'utilisateur est introuvable."];
      if (reste[1]) { this.definirMotDePasse(c.nom, niveauMotDePasse(reste[1])); return [ok]; }
      return [`Nom d'utilisateur           ${c.nom}`, `Type de compte              ${ROLES[c.role][0]}`, `Mot de passe exigé          ${c.mdp ? "Oui" : "Non"}`, `Fonctions bloquées          ${(this.etat.limites[c.nom] || []).map((f) => FONCTIONS[f] || f).join(", ") || "aucune"}`, ok];
    }
    if (sous === "localgroup") {
      if (!reste.length) return ["Groupes de \\\\STATION", "-".repeat(40), "  *Administrateurs", "  *Invités", "  *Utilisateurs", ok];
      const role = GROUPES[norm(reste[0])];
      if (!role) return ["Le groupe local spécifié n'existe pas."];
      if (!reste[1]) return [`Membres du groupe ${reste[0]}`, "-".repeat(40), ...this.etat.comptes.filter((c) => c.role === role).map((c) => "  " + c.nom), ok];
      const c = this.compteDe(reste[1].replace(/^"|"$/g, ""));
      if (!c) return ["Le nom d'utilisateur est introuvable."];
      if (options.includes("/add")) return this.changerRole(c.nom, role) ? [ok] : [this.statut.textContent];
      if (options.includes("/delete")) return c.role !== role ? ["Ce compte n'est pas membre de ce groupe."] : this.changerRole(c.nom, "standard") ? [ok] : [this.statut.textContent];
      return ["Syntaxe : net localgroup Groupe Nom /add   ou   /delete"];
    }
    return ["Syntaxe : net user …   ou   net localgroup …   (tape « aide »)"];
  }
  commandeIcacls(args) {
    if (!args.length) return ["Syntaxe : icacls chemin [/grant Nom:(R)] [/deny Nom:(W)] [/remove Nom]"];
    const ch = this.resoudre(args[0]);
    if (ch === null || ch === "") return [args[0] + " : Le fichier spécifié est introuvable.", "0 fichiers correctement traités ; échec du traitement de 1 fichiers"];
    let faits = 0;
    for (let i = 1; i < args.length; i++) {
      const option = norm(args[i]), cible = args[i + 1];
      if (!/^\/(grant(:r)?|deny|remove(:g|:d)?)$/.test(option)) return ["Paramètre non valide « " + args[i] + " »"];
      if (!cible) return ["Il manque le nom du compte après " + args[i]];
      i++;
      const [nomBrut, perm] = cible.split(/:(?=[^:]*$)/), qui = this.principalTape(nomBrut);
      if (!qui) return [`${nomBrut} : Le mappage entre les noms de compte et les identifiants de sécurité n'a pas été effectué (compte inconnu).`];
      const e = this.entree(ch, qui);
      if (option.startsWith("/remove")) {
        if (option.endsWith(":g")) e.a = ""; else if (option.endsWith(":d")) e.r = ""; else { e.a = ""; e.r = ""; }
      } else {
        const d = depuisIcacls(perm);
        if (d === null) return [`Droit non reconnu « ${perm || ""} » : utilise R, W, RX, M ou F, par exemple ${qui}:(R)`];
        if (option === "/deny") { e.r = d; e.a = e.a.split("").filter((x) => !d.includes(x)).join(""); }
        else { e.a = option === "/grant:r" ? d : e.a + d; e.r = e.r.split("").filter((x) => !d.includes(x)).join(""); }
      }
      this.reglerDroits(ch, qui, e.a + "/" + e.r);
      faits++;
    }
    const lignes = [];
    const montrer = (c, herite) => Object.entries(this.etat.droits[c] || {}).forEach(([qui, d]) => { const x = S().lireDroits(d);
      const nom = qui === TOUS ? TOUS : "STATION\\" + qui;
      if (x.r) lignes.push(`${nom}:${herite ? "(I)" : ""}(DENY)${versIcacls(x.r)}`);
      if (x.a) lignes.push(`${nom}:${herite ? "(I)" : ""}${versIcacls(x.a)}`); });
    montrer(ch, false);
    for (let p = parentDe(ch); p; p = parentDe(p)) montrer(p, true);
    lignes.push("STATION\\Administrateurs:(F)");
    const tete = versCmd(ch) + " ";
    return faits ? [`fichier traité : ${versCmd(ch)}`, "1 fichiers correctement traités ; échec du traitement de 0 fichiers"]
      : [...lignes.map((l, i) => (i ? " ".repeat(Math.min(tete.length, 8)) : tete) + l), "", "1 fichiers correctement traités ; échec du traitement de 0 fichiers"];
  }
  commandeCertutil(args, ok) {
    const verbe = norm(args[0]);
    if (verbe === "-hashfile") {
      const f = this.resoudre(args[1], { dossier: false });
      const algo = (args[2] || "SHA1").toUpperCase();
      if (f === null) return ["CertUtil: -hashfile ÉCHEC de la commande : le fichier spécifié est introuvable."];
      if (algo !== "SHA256") return [`Ici, seule l'empreinte SHA256 est disponible : certutil -hashfile ${args[1]} SHA256`];
      const h = this.calculerEmpreinte(f);
      if (!h) return ["CertUtil: -hashfile ÉCHEC de la commande : ce fichier ne peut pas être lu."];
      return [`Hachage SHA256 de ${nomDe(f)} :`, h, "CertUtil: -hashfile " + ok];
    }
    if (verbe === "-addstore") {
      const magasin = norm(args[1]) === "root" ? "racine" : norm(args[1]) === "my" ? "personnel" : null;
      const c = this.catalogue.find((x) => x.fichier && norm(x.fichier) === norm(String(args[2] || "").replace(/^"|"$/g, "").replace(/^.*[\\/]/, "")));
      if (!magasin) return ["Magasin inconnu : utilise Root (autorités racines de confiance) ou My (personnel)."];
      if (!c) return ["CertUtil: -addstore ÉCHEC de la commande : fichier de certificat introuvable."];
      this.installerCertificat(c.id, magasin);
      return [`Certificat « ${c.nom} » ajouté au magasin.`, "CertUtil: -addstore " + ok];
    }
    return ["Syntaxe : certutil -hashfile fichier SHA256   ou   certutil -addstore Root fichier.cer"];
  }

  // ------------------------------------------------------------------ démonstrations des leçons
  /** Joue une étape de démonstration : { action: onglet | compte | creer | role | limite | fichier | droit | empreinte | certificat | installer | commande (texte tapé dans « commande »), … }. */
  async jouerPas(p, signal, attendre) {
    const montrer = (vue) => { if (this.vues.includes(vue) && this.vue !== vue) { this.vue = vue; this.dessiner(); } };
    const pointer = (sel) => { const n = this.corps.querySelector(sel); if (n) { n.classList.add("sys-pointe"); n.scrollIntoView && n.scrollIntoView({ block: "nearest" }); } };
    switch (p.action) {
      case "onglet": montrer(p.valeur); break;
      case "compte": montrer("comptes"); this.compte = p.nom; this.formulaire = null; this.dessiner(); pointer(".sys-ligne.choisi"); break;
      case "creer": montrer("comptes"); this.creerCompte(p.nom, p.role || "standard", p.mdp === undefined ? 2 : p.mdp); pointer(".sys-ligne.choisi"); break;
      case "role": montrer("comptes"); this.compte = p.nom; this.changerRole(p.nom, p.role); pointer(".sys-segment.actif"); break;
      case "limite": montrer("comptes"); this.compte = p.nom; this.limiter(p.nom, p.fonction, p.bloque !== false); pointer(`.sys-limite input[data-fonction="${p.fonction}"]`); break;
      case "fichier": montrer("fichiers"); this.chemin = p.chemin; this.principal = null; this.dessiner(); pointer(".sys-noeud.choisi"); break;
      case "droit": montrer("fichiers"); this.chemin = p.chemin; this.principal = p.qui; (this.ouverts[p.chemin] = this.ouverts[p.chemin] || []).push(p.qui); this.reglerDroits(p.chemin, p.qui, p.droits); pointer(".sys-droits"); break;
      case "empreinte": montrer("fichiers"); this.chemin = p.chemin; this.calculerEmpreinte(p.chemin); this.dessiner(); pointer(".sys-empreinte"); break;
      case "certificat": montrer("certificats"); this.cert = p.id; this.assistant = null; this.dessiner(); pointer(`[data-certificat="${p.id}"]`); break;
      case "installer": montrer("certificats"); this.cert = p.id; this.assistant = { id: p.id, magasin: p.magasin || "racine" }; this.dessiner(); pointer(".sys-assistant"); await attendre(1600); if (signal.annule) return; this.installerCertificat(p.id, p.magasin || "racine"); break;
      case "commande": {
        montrer("terminal");
        for (const ch of String(p.commande || "")) { if (signal.annule) return; this.champ.value += ch; await attendre(45); }
        await attendre(500); if (signal.annule) return;
        this.champ.value = ""; this.lancer(p.commande);
        break;
      }
    }
  }
  detruire() { this.noeud.remove(); }
}

/** Fabrique pour activites.js (type « systeme »). */
export function activiteSysteme(t, opts) {
  const s = new AstroSysteme(t, { onChange: opts.onChange });
  return { noeud: s.noeud, valeur: () => s.valeur(), restaurer: (v) => s.restaurer(v), verrouiller: (oui) => s.verrouiller(oui), reinitialiser: () => s.reinitialiser(false), systeme: s };
}
