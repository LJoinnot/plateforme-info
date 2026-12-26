// planetes.js — Planètes (modules) mises à disposition des élèves.
// Le professeur coche les planètes dans le panneau enseignant (« Planètes disponibles ») ; son choix vit dans le classeur
// (Configuration > PlanetesOuvertes) et arrive avec la session (connexion, puis vérification de chaque minute).
// Tant qu'il n'a rien enregistré, l'état du registre modules/modules.json s'applique (« actif » ou « masque »).
import { chargerJson } from "./outils.js";
import { session } from "./session.js";

/** Une planète peut être ouverte seulement si elle a un contenu (champ « entree » du registre). */
export const estConstruite = (m) => !!m.entree;

/** Registre avec l'état réel de chaque planète. ouvertes : liste d'identifiants choisis, ou null (registre tel quel). */
export function appliquerChoix(registre, ouvertes) {
  if (!Array.isArray(ouvertes)) return registre;
  return Object.assign({}, registre, { modules: registre.modules.map((m) => Object.assign({}, m, { etat: estConstruite(m) && ouvertes.includes(m.id) ? "actif" : "masque" })) });
}

/** Choix du professeur reçu avec la session (null = aucun choix enregistré). */
export function choixPlanetes() {
  const u = session.get();
  return u && Array.isArray(u.planetes) ? u.planetes : null;
}

export async function chargerRegistre() {
  return appliquerChoix(await chargerJson("modules/modules.json"), choixPlanetes());
}

/** Range dans la session le choix renvoyé par le serveur. Renvoie true s'il a changé. */
export function noterChoix(planetes) {
  const u = session.get();
  if (!u || planetes === undefined) return false; // ancien script Apps Script : rien à noter
  if (JSON.stringify(u.planetes || null) === JSON.stringify(planetes)) return false;
  u.planetes = planetes;
  session.set(u);
  return true;
}
