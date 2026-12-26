// modules.js — Modules « théoriques » qui partagent le même noyau (activités, simulateurs, démonstrations, serveur Theorie.gs).
// id = identifiant du registre modules/modules.json ; app = album de cartes et préfixe des exercices (mat-…, log-…, cla-…, txt-…, dia-…).
export const MODULES_THEORIE = {
  materiel: { id: "materiel", app: "mat", route: "#/materiel", titre: "Le matériel", contenu: "modules/materiel/contenu/", ambiance: "materiel" },
  logiciels: { id: "logiciels", app: "log", route: "#/logiciels", titre: "Logiciels et systèmes", contenu: "modules/logiciels/contenu/", ambiance: "logiciels" },
  // Même noyau, avec leurs propres activités : clavier AZERTY belge dessiné (frappe, raccourcis, touches) et traitement de texte AstroTexte
  clavier: { id: "clavier", app: "cla", route: "#/clavier", titre: "Utiliser le clavier", contenu: "modules/clavier/contenu/", ambiance: "clavier" },
  "traitement-texte": { id: "traitement-texte", app: "txt", route: "#/traitement-texte", titre: "Traitement de texte", contenu: "modules/traitement-texte/contenu/", ambiance: "traitement-texte" },
  // Logiciel de présentation AstroDiapo (diapositives, transitions, animations, diaporama)
  presentations: { id: "presentations", app: "dia", route: "#/presentations", titre: "Présentations", contenu: "modules/presentations/contenu/", ambiance: "presentations" },
  // Galaxie des 4e : programmation (blocs → Python de l'éditeur → Python) avec la carte AstroBit, le rover et le drone simulés ;
  // sécurité (comptes, fichiers, données). Activité « programme » : modules/programmation/js/atelier.js.
  blocs: { id: "blocs", app: "blo", route: "#/blocs", titre: "Programmation par blocs", contenu: "modules/programmation/contenu/blocs/", ambiance: "blocs" },
  "python-editeur": { id: "python-editeur", app: "mpy", route: "#/python-editeur", titre: "Python de l'éditeur", contenu: "modules/programmation/contenu/python-editeur/", ambiance: "python-editeur" },
  python: { id: "python", app: "pyt", route: "#/python", titre: "Python", contenu: "modules/programmation/contenu/python/", ambiance: "python" },
  securite: { id: "securite", app: "sec", route: "#/securite", titre: "Sécurité", contenu: "modules/securite/contenu/", ambiance: "securite" },
  // Galaxie des 5e : C# des bases aux tableaux à deux dimensions et aux méthodes ; activité « programme » (langage « csharp ») :
  // éditeur, console et pas à pas (modules/programmation/js/atelier-csharp.js), corrigés par le moteur partagé AstroCsharp.
  csharp: { id: "csharp", app: "csh", route: "#/csharp", titre: "C#", contenu: "modules/programmation/contenu/csharp/", ambiance: "csharp" },
  // Galaxie des 6e : réseau (vocabulaire, topologies, adressage, modèles, câbles, routage, dépannage) ; activité « reseau » : simulateur
  // AstroRéseau (modules/reseau/js/astroreseau.js), corrigé par le moteur partagé AstroReseau.
  reseau: { id: "reseau", app: "res", route: "#/reseau", titre: "Réseau", contenu: "modules/reseau/contenu/", ambiance: "reseau" },
  // Galaxie des 6e : programmation orientée objet en C# (UAA 14) ; même atelier que « csharp » avec l'option « objets » : mémoire,
  // diagramme de classes et arène (modules/programmation/js/objets.js).
  // Programmation séquentielle des 3e (unité 2) : le robot Bipo, en blocs puis en Python (langages « robot-blocs » et « robot »)
  programmation: { id: "programmation", app: "pro", route: "#/programmation", titre: "Programmation", contenu: "modules/programmation/contenu/programmation/", ambiance: "programmation" },
  poo: { id: "poo", app: "poo", route: "#/poo", titre: "Programmation orientée objet", contenu: "modules/programmation/contenu/poo/", ambiance: "poo" },
  // Galaxie des 5e : kit de survie pour un projet de jeu en C# (2D, 3D ou 2D isométrique) qui se passe dans l'école. Ni formatif ni sommatif.
  // Activité « scene » : mini-éditeur AstroStudio (modules/unity/js/astrostudio.js), corrigé par le moteur de jeu simulé AstroMoteur.
  unity: { id: "unity", app: "uni", route: "#/unity", titre: "Unity : kit de survie", contenu: "modules/unity/contenu/", ambiance: "unity", css: "modules/unity/css/astrostudio.css" },
  // Galaxie des 5e : projet et cahier des charges (unité 9 du référentiel). Activités « canevas », « espace » (tableau et Gantt), « recette »
  // et « chantier » (modules/projet/js), corrigées par le moteur partagé AstroProjet ; espace d'équipe du vrai projet : #/projet/equipe.
  projet: { id: "projet", app: "prj", route: "#/projet", titre: "Projet", contenu: "modules/projet/contenu/", ambiance: "projet", css: "modules/projet/css/projet5.css",
    equipe: { id: "raccourciEquipe", href: "#/projet/equipe", titre: "🧑‍🚀 Mon projet d'équipe", texte: "Cahier des charges, tâches, planning et journal de ton vrai projet", texteProf: "Suivre et commenter les projets des équipes" } },
};
export const moduleParApp = (app) => Object.values(MODULES_THEORIE).find((m) => m.app === app) || null;
