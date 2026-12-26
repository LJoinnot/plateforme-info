// vues/portail.js — Menu de départ de la plateforme : la carte stellaire (une planète par module du registre
// modules/modules.json, voir carte-stellaire.js).
// L'élève ne voit que les planètes ouvertes par le professeur (planetes.js) ; le professeur les voit toutes.
import { el } from "../outils.js";
import { chargerRegistre } from "../planetes.js";
import { session } from "../session.js";
import { carteStellaire } from "../carte-stellaire.js";
import { academie } from "../academie.js";

export async function vuePortail() {
  const u = session.get();
  const prof = u.role === "prof";
  const registre = await chargerRegistre();
  const noeud = el("div", { className: "portail", id: "vuePortail" });
  noeud.append(el("h1", {}, prof ? "🛰️ Centre de contrôle (espace enseignant)" : `🛰️ Centre de contrôle · Bonjour ${u.prenom} !`));
  noeud.append(el("p", { className: "sous-titre" }, prof ? "Les élèves ne voient que les planètes que tu as cochées dans le panneau enseignant." : "Choisis la planète où tu veux t'entraîner."));

  // Une galaxie par année (champ « annee » du registre) : celle de la classe de l'élève s'ouvre d'abord
  // (une galaxie dont toutes les planètes sont masquées n'apparaît qu'au professeur)
  // Le professeur voit aussi les galaxies encore vides (champ « galaxies » du registre : la 5e pour l'instant).
  const annees = [...new Set(registre.modules.filter((m) => prof || m.etat !== "masque").map((m) => m.annee || "3e").concat(prof ? registre.galaxies || [] : []))].sort();
  const chiffre = (/^\s*([3-6])/.exec(String(u.classe || "")) || [])[1];
  const deLaClasse = chiffre ? chiffre + "e" : "3e";
  let annee = sessionStorage.getItem("plateforme-calc:galaxie") || deLaClasse;
  if (!annees.includes(annee)) annee = annees.includes(deLaClasse) ? deLaClasse : annees[0] || deLaClasse;
  const NOMS_GALAXIES = { "3e": "Galaxie des 3e", "4e": "Galaxie des 4e", "5e": "Galaxie des 5e", "6e": "Galaxie des 6e" };
  const onglets = el("div", { className: "galaxies", role: "tablist", "aria-label": "Galaxies" });
  const zoneCarte = el("div", { className: "galaxie-carte" });
  let carte = null;
  const afficher = (a) => {
    annee = a;
    try { sessionStorage.setItem("plateforme-calc:galaxie", a); } catch (e) { /* ignore */ }
    onglets.querySelectorAll("button").forEach((b) => { const on = b.dataset.annee === a; b.classList.toggle("actif", on); b.setAttribute("aria-selected", String(on)); });
    if (carte) { carte.arreter(); carte.noeud.remove(); }
    carte = carteStellaire(registre, { prof, annee: a });
    zoneCarte.prepend(carte.noeud);
    if (zoneCarte.isConnected) carte.demarrer();
  };
  annees.forEach((a) => onglets.append(el("button", { type: "button", role: "tab", className: "galaxie-onglet", dataset: { annee: a }, onclick: () => afficher(a) }, "🌌 " + (NOMS_GALAXIES[a] || a))));
  if (annees.length > 1) noeud.append(onglets);
  noeud.append(zoneCarte);
  afficher(annee);

  // Easter egg final : un parchemin scellé apparaît sur la carte quand l'élève a tout en shiny (Parchemin.gs)
  const secret = el("a", { className: "parchemin-secret", href: "#/parchemin", id: "lienParchemin", hidden: true, title: "Un parchemin scellé…", "aria-label": "Un parchemin scellé est apparu" }, "📜");
  zoneCarte.append(secret);
  const montrer = (e) => { secret.hidden = !(e && e.parchemin); };
  const desabonner = academie.abonner(montrer);
  montrer(academie.etat());
  academie.charger();

  // Motivation collective : le vaisseau de la classe (Equipage.gs)
  noeud.append(el("div", { className: "raccourcis" },
    el("a", { className: "carte raccourci raccourci-equipage", href: "#/equipage", id: "lienEquipage" },
      el("strong", {}, "🚀 Pont de commandement"),
      el("span", {}, prof ? "Vaisseaux des classes, pluie de météores" : "Le vaisseau de ta classe, la mission de la semaine"))));

  // L'épreuve et les résultats se trouvent d'habitude dans la planète Tableur : si elle est masquée, on les propose ici.
  if (!prof && !registre.modules.some((m) => m.id === "tableur" && m.etat === "actif")) noeud.append(el("div", { className: "raccourcis" },
    el("a", { className: "carte raccourci", href: "#/sommatif", id: "lienSommatif" }, el("strong", {}, "🎯 Évaluation sommative"), el("span", {}, "Accessible quand ton professeur l'ouvre")),
    el("a", { className: "carte raccourci", href: "#/resultats", id: "lienResultats" }, el("strong", {}, "📊 Mes résultats"), el("span", {}, "Formatif et sommatif publiés"))));

  // L'album et les résultats appartiennent à chaque module (le CMD a les siens) : ils sont dans le module, pas ici.
  if (prof) noeud.append(el("div", { className: "raccourcis" },
    el("a", { className: "carte raccourci", href: "#/prof" }, el("strong", {}, "⚙️ Panneau enseignant"), el("span", {}, "Planètes disponibles, élèves, épreuves, publication"))));
  return { noeud, apresAffichage: () => carte.demarrer(), quitter: () => { if (carte) carte.arreter(); desabonner(); } };
}
