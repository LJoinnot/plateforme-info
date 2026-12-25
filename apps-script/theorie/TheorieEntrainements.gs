// TheorieEntrainements.gs — COPIE AUTOMATIQUE des entraînements publics (modules/materiel et modules/logiciels). Ne pas modifier : lancer node tools/sync-engine.js
var THEORIE_ENTRAINEMENTS = {
 "mat-01-e1": {
  "titre": "Entrée, traitement, sortie ou stockage ?",
  "module": "mat-01",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Entrée",
     "Traitement",
     "Sortie",
     "Stockage"
    ],
    "elements": [
     "Clavier",
     "Souris",
     "Micro",
     "Webcam",
     "Processeur",
     "Écran",
     "Imprimante",
     "Haut-parleurs",
     "Disque dur",
     "SSD",
     "Clé USB"
    ],
    "solution": [
     0,
     0,
     0,
     0,
     1,
     2,
     2,
     2,
     3,
     3,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Dans la mémoire vive",
     "Dans le stockage (disque dur ou SSD)",
     "Dans le processeur",
     "Dans l'écran"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "mat-01-e2": {
  "titre": "Les familles d'appareils",
  "module": "mat-01",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Serveur",
     "Ordinateur portable",
     "Smartphone",
     "Ordinateur embarqué",
     "Ordinateur fixe"
    ],
    "droite": [
     "allumé jour et nuit, il fournit des pages web ou des fichiers à d'autres ordinateurs",
     "écran, clavier et batterie dans un seul boîtier qui se replie",
     "tient dans la poche, écran tactile, se connecte au réseau mobile",
     "caché dans un objet : voiture, lave-linge, montre",
     "une tour et un écran séparés, posés sur un bureau"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un processeur",
     "De la mémoire vive",
     "Un clavier physique",
     "Un stockage",
     "Une imprimante"
    ],
    "bonnes": [
     0,
     1,
     3
    ],
    "points": 1
   }
  ]
 },
 "mat-02-e1": {
  "titre": "L'escalier des unités",
  "module": "mat-02",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Mo",
     "bit",
     "To",
     "Ko",
     "octet",
     "Go"
    ],
    "ordre": [
     1,
     4,
     3,
     0,
     5,
     2
    ],
    "points": 1
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Une lettre de l'alphabet",
     "Une page de texte",
     "Une photo de téléphone",
     "Un film en haute définition",
     "Un disque dur externe"
    ],
    "droite": [
     "1 octet",
     "2 Ko",
     "3 Mo",
     "4 Go",
     "2 To"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "2",
     "8",
     "10",
     "1 000"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "mat-02-e2": {
  "titre": "Convertir les unités",
  "module": "mat-02",
  "taches": [
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 2000,
    "points": 1,
    "unite": "Mo"
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 3.5,
    "points": 1,
    "unite": "Mo"
   },
   {
    "id": "n3",
    "type": "nombre",
    "attendu": 500,
    "points": 1,
    "unite": "Go"
   },
   {
    "id": "n4",
    "type": "nombre",
    "attendu": 8,
    "points": 1,
    "unite": "films"
   },
   {
    "id": "n5",
    "type": "nombre",
    "attendu": 200,
    "points": 1,
    "unite": "photos"
   }
  ]
 },
 "mat-03-e1": {
  "titre": "Légender l'intérieur de la tour",
  "module": "mat-03",
  "taches": [
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/boitier.svg",
    "zones": [
     {
      "id": "processeur",
      "x": 49.7,
      "y": 17.3
     },
     {
      "id": "ram",
      "x": 68.5,
      "y": 11.6
     },
     {
      "id": "gpu",
      "x": 36.6,
      "y": 51.6
     },
     {
      "id": "cartemere",
      "x": 80,
      "y": 71
     },
     {
      "id": "hdd",
      "x": 9.8,
      "y": 12.9
     },
     {
      "id": "ssd",
      "x": 11,
      "y": 38.2
     },
     {
      "id": "ventilateur",
      "x": 18.8,
      "y": 64.4
     },
     {
      "id": "alim",
      "x": 8.5,
      "y": 79.3
     }
    ],
    "etiquettes": [
     "Processeur",
     "Mémoire vive (RAM)",
     "Carte graphique",
     "Carte mère",
     "Disque dur (HDD)",
     "SSD",
     "Ventilateur",
     "Alimentation",
     "Clé USB"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "points": 3
   }
  ]
 },
 "mat-03-e2": {
  "titre": "Qui fait quoi ?",
  "module": "mat-03",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Processeur",
     "Mémoire vive",
     "SSD",
     "Carte mère",
     "Alimentation",
     "Carte graphique"
    ],
    "droite": [
     "exécute les instructions et fait les calculs",
     "garde temporairement les programmes ouverts et les documents en cours",
     "conserve les fichiers et le système, même éteint",
     "relie tous les composants entre eux",
     "fournit un courant adapté aux composants",
     "calcule les images envoyées à l'écran"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4,
     5
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Que l'écran est bien branché",
     "Que les ventilateurs ne sont pas bouchés par la poussière",
     "Qu'il y a assez de place sur le SSD",
     "Que le clavier fonctionne"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "mat-03-e3": {
  "titre": "Mémoire vive ou stockage ?",
  "module": "mat-03",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Mémoire vive (RAM)",
     "Stockage (disque dur, SSD)"
    ],
    "elements": [
     "S'efface quand on éteint",
     "Garde les fichiers pendant des années",
     "Plus elle est grande, plus on peut ouvrir de programmes en même temps",
     "C'est là qu'est installé le système d'exploitation",
     "Contient les programmes en cours d'utilisation",
     "Capacité courante : de 512 Go à 2 To",
     "Très rapide mais temporaire",
     "On y enregistre ses photos"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0,
     1,
     0,
     1
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le disque dur (HDD)",
     "Le SSD"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Parce que le SSD lit les données beaucoup plus vite",
     "Parce que le SSD a plus de mémoire vive",
     "Parce que le SSD a un meilleur processeur",
     "Parce que le SSD consomme plus"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "mat-04-e1": {
  "titre": "Entrée, sortie ou les deux ?",
  "module": "mat-04",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Entrée",
     "Sortie",
     "Entrée-sortie"
    ],
    "elements": [
     "Clavier",
     "Webcam",
     "Scanner",
     "Manette de jeu",
     "Écran",
     "Imprimante",
     "Vidéoprojecteur",
     "Haut-parleurs",
     "Clé USB",
     "Écran tactile",
     "Disque dur externe",
     "Casque-micro"
    ],
    "solution": [
     0,
     0,
     0,
     0,
     1,
     1,
     1,
     1,
     2,
     2,
     2,
     2
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "d'entrée",
     "de sortie",
     "d'entrée-sortie"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "mat-04-e2": {
  "titre": "Légender les prises",
  "module": "mat-04",
  "taches": [
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/connecteurs.svg",
    "zones": [
     {
      "id": "usba",
      "x": 11,
      "y": 24
     },
     {
      "id": "usbc",
      "x": 31,
      "y": 24
     },
     {
      "id": "hdmi",
      "x": 46,
      "y": 24
     },
     {
      "id": "rj45",
      "x": 64.8,
      "y": 24
     },
     {
      "id": "jack",
      "x": 81,
      "y": 24
     },
     {
      "id": "alim",
      "x": 11,
      "y": 62
     }
    ],
    "etiquettes": [
     "USB (type A)",
     "USB-C",
     "HDMI",
     "Réseau (RJ45)",
     "Jack audio",
     "Alimentation",
     "Bluetooth"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     4,
     5
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Réseau (RJ45)",
     "HDMI",
     "Jack audio",
     "Alimentation"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Éteindre l'écran",
     "L'éjecter depuis l'ordinateur",
     "Débrancher la souris",
     "Rien, on peut la retirer n'importe quand"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "mat-05-e1": {
  "titre": "Décoder une fiche technique",
  "module": "mat-05",
  "taches": [
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 16,
    "points": 1,
    "unite": "Go"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un SSD",
     "Un disque dur (HDD)",
     "Une clé USB",
     "De la mémoire vive"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Il n'a pas de carte graphique",
     "Son stockage est plus lent (disque dur et pas SSD)",
     "Il n'a pas de prise HDMI",
     "Il a moins de mémoire vive"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Jouer à des jeux récents (il a une carte graphique dédiée)",
     "Le transporter tous les jours à l'école",
     "Se connecter en Wi-Fi au fond du jardin"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "mat-05-e2": {
  "titre": "Configurer le PC de Léa",
  "module": "mat-05",
  "taches": [
   {
    "id": "k1",
    "type": "configurateur",
    "categories": [
     {
      "id": "cpu",
      "nom": "Processeur",
      "options": [
       {
        "id": "cpu4",
        "nom": "4 cœurs, 3,0 GHz",
        "prix": 120,
        "coeurs": 4
       },
       {
        "id": "cpu8",
        "nom": "8 cœurs, 4,2 GHz",
        "prix": 260,
        "coeurs": 8
       },
       {
        "id": "cpu16",
        "nom": "16 cœurs, 5,0 GHz",
        "prix": 520,
        "coeurs": 16
       }
      ]
     },
     {
      "id": "ram",
      "nom": "Mémoire vive",
      "options": [
       {
        "id": "ram8",
        "nom": "8 Go",
        "prix": 40,
        "go": 8
       },
       {
        "id": "ram16",
        "nom": "16 Go",
        "prix": 70,
        "go": 16
       },
       {
        "id": "ram32",
        "nom": "32 Go",
        "prix": 130,
        "go": 32
       }
      ]
     },
     {
      "id": "stockage",
      "nom": "Stockage",
      "options": [
       {
        "id": "hdd2",
        "nom": "Disque dur 2 To",
        "prix": 60,
        "type": "HDD",
        "go": 2000
       },
       {
        "id": "ssd512",
        "nom": "SSD 512 Go",
        "prix": 55,
        "type": "SSD",
        "go": 512
       },
       {
        "id": "ssd1",
        "nom": "SSD 1 To",
        "prix": 90,
        "type": "SSD",
        "go": 1000
       }
      ]
     },
     {
      "id": "gpu",
      "nom": "Carte graphique",
      "options": [
       {
        "id": "gpu0",
        "nom": "Intégrée au processeur",
        "prix": 0,
        "dediee": "non"
       },
       {
        "id": "gpu1",
        "nom": "Dédiée, milieu de gamme",
        "prix": 320,
        "dediee": "oui"
       },
       {
        "id": "gpu2",
        "nom": "Dédiée, haut de gamme",
        "prix": 750,
        "dediee": "oui"
       }
      ]
     },
     {
      "id": "boitier",
      "nom": "Boîtier et alimentation",
      "options": [
       {
        "id": "boit1",
        "nom": "Boîtier simple + alimentation 450 W",
        "prix": 90
       },
       {
        "id": "boit2",
        "nom": "Boîtier ventilé + alimentation 650 W",
        "prix": 140
       }
      ]
     }
    ],
    "points": 4,
    "budget": 950,
    "verifs": [
     {
      "type": "complet",
      "message": "Il manque un choix dans une catégorie."
     },
     {
      "type": "egal",
      "categorie": "gpu",
      "attr": "dediee",
      "valeur": "oui",
      "message": "Pour les jeux récents, Léa a besoin d'une carte graphique dédiée."
     },
     {
      "type": "min",
      "categorie": "ram",
      "attr": "go",
      "valeur": 16,
      "message": "Léa veut au moins 16 Go de mémoire vive."
     },
     {
      "type": "egal",
      "categorie": "stockage",
      "attr": "type",
      "valeur": "SSD",
      "message": "Le stockage doit être un SSD (démarrage rapide)."
     },
     {
      "type": "max",
      "attr": "prix",
      "valeur": 950,
      "message": "Le total dépasse le budget de 950 €."
     }
    ]
   }
  ]
 },
 "log-01-e1": {
  "titre": "Matériel ou logiciel ?",
  "module": "log-01",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Matériel",
     "Logiciel"
    ],
    "elements": [
     "Processeur",
     "Clavier",
     "Clé USB",
     "Barrette de mémoire vive",
     "Système d'exploitation",
     "Navigateur web",
     "Jeu vidéo",
     "Pilote d'imprimante",
     "Antivirus"
    ],
    "solution": [
     0,
     0,
     0,
     0,
     1,
     1,
     1,
     1,
     1
    ],
    "points": 2
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Système d'exploitation",
     "Application"
    ],
    "elements": [
     "Le programme qui affiche le bureau et gère les fichiers",
     "Le programme qui partage la mémoire entre les logiciels ouverts",
     "Un traitement de texte",
     "Un logiciel de retouche photo",
     "Un jeu de course"
    ],
    "solution": [
     0,
     0,
     1,
     1,
     1
    ],
    "points": 2
   }
  ]
 },
 "log-01-e2": {
  "titre": "Le rôle du système et le démarrage",
  "module": "log-01",
  "taches": [
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Gérer les fichiers",
     "Piloter les périphériques",
     "Écrire tes exposés à ta place",
     "Partager la mémoire vive entre les programmes",
     "Fabriquer le processeur"
    ],
    "bonnes": [
     0,
     1,
     3
    ],
    "points": 1
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Le système est copié du stockage vers la mémoire vive",
     "Le courant arrive dans les composants",
     "Le bureau apparaît",
     "Le micrologiciel vérifie le matériel",
     "L'écran de connexion s'affiche"
    ],
    "ordre": [
     1,
     3,
     0,
     4,
     2
    ],
    "points": 2
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Un pilote",
     "Un processeur",
     "Un navigateur",
     "Une barrette"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Débrancher la prise",
     "Appuyer longtemps sur le bouton",
     "Passer par le menu du système : Arrêter"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "log-02-e1": {
  "titre": "Reconnaître les systèmes",
  "module": "log-02",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Ordinateurs",
     "Smartphones et tablettes"
    ],
    "elements": [
     "Windows",
     "macOS",
     "ChromeOS",
     "Android",
     "iOS"
    ],
    "solution": [
     0,
     0,
     0,
     1,
     1
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Linux",
     "iOS",
     "Android",
     "Aucun : les serveurs n'ont pas de système"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Il est vendu sans boîte",
     "Son code est public : on peut l'étudier, le modifier et le partager",
     "Il fonctionne sans électricité",
     "Il n'a pas d'interface graphique"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Oui, toujours",
     "Non : une application est faite pour un système précis"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "log-02-e2": {
  "titre": "Graphique ou ligne de commande ?",
  "module": "log-02",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Interface graphique",
     "Ligne de commande"
    ],
    "elements": [
     "Icônes",
     "Fenêtres qu'on réduit ou agrandit",
     "Pointeur de la souris",
     "Invite qui attend une commande",
     "Commande tapée au clavier",
     "Réponse en texte seulement"
    ],
    "solution": [
     0,
     0,
     0,
     1,
     1,
     1
    ],
    "points": 2
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Bureau",
     "Barre des tâches",
     "Menu de démarrage",
     "Fenêtre"
    ],
    "droite": [
     "le fond d'écran avec des raccourcis, affiché après la connexion",
     "la bande qui montre les programmes ouverts et l'heure",
     "la liste pour lancer les programmes installés",
     "le cadre dans lequel une application s'affiche"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Elle est plus jolie",
     "Elle permet de répéter vite une tâche ou de gérer un serveur à distance",
     "Il n'y a rien à retenir"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "log-02-e3": {
  "titre": "L'histoire des systèmes",
  "module": "log-02",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Android",
     "MS-DOS",
     "Windows 95",
     "Unix",
     "Windows 11",
     "Macintosh"
    ],
    "ordre": [
     3,
     1,
     5,
     2,
     0,
     4
    ],
    "points": 2
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Windows 95",
     "Linux",
     "Macintosh (1984)",
     "Android",
     "Windows 11"
    ],
    "droite": [
     "le bouton Démarrer et la barre des tâches",
     "un système libre, partagé gratuitement",
     "la souris, les icônes et les fenêtres",
     "le système de la plupart des smartphones",
     "la barre des tâches centrée"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un étudiant finlandais, Linus Torvalds",
     "Une grande entreprise américaine",
     "Le fabricant des premiers smartphones",
     "Personne : il s'est écrit tout seul"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "macOS",
     "Windows 11",
     "Linux avec GNOME"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Ses failles de sécurité ne sont plus corrigées",
     "Il devient plus rapide",
     "Il efface les fichiers",
     "Il ne s'allume plus"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "log-03-e1": {
  "titre": "Ranger le dossier Documents",
  "module": "log-03",
  "taches": [
   {
    "id": "x1",
    "type": "explorateur",
    "depart": {
     "Bureau/": "",
     "Documents/": "",
     "Documents/photosynthese.odt": "La photosynthèse",
     "Documents/IMG_2041.jpg": "@3,1 Mo",
     "Documents/copie de copie.txt": "brouillon inutile",
     "Documents/respiration.odt": "La respiration",
     "Images/": "",
     "Musique/": "",
     "Téléchargements/": ""
    },
    "points": 4,
    "verifs": [
     {
      "type": "existe",
      "chemin": "Documents/Sciences/",
      "message": "Le dossier Sciences n'existe pas dans Documents."
     },
     {
      "type": "existe",
      "chemin": "Documents/Sciences/photosynthese.odt",
      "message": "photosynthese.odt n'est pas dans Sciences."
     },
     {
      "type": "existe",
      "chemin": "Documents/Sciences/respiration.odt",
      "message": "respiration.odt n'est pas dans Sciences."
     },
     {
      "type": "existe",
      "chemin": "Documents/volcan.jpg",
      "message": "La photo volcan.jpg n'est pas dans Documents."
     },
     {
      "type": "absent",
      "chemin": "Documents/IMG_2041.jpg",
      "message": "IMG_2041.jpg porte encore son ancien nom."
     },
     {
      "type": "corbeille",
      "nom": "copie de copie.txt",
      "message": "copie de copie.txt n'est pas dans la corbeille."
     }
    ]
   }
  ]
 },
 "log-03-e2": {
  "titre": "Extensions et chemins",
  "module": "log-03",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     ".jpg",
     ".mp3",
     ".mp4",
     ".odt",
     ".exe",
     ".pdf"
    ],
    "droite": [
     "image",
     "musique, son",
     "vidéo",
     "document de traitement de texte",
     "programme",
     "document à lire ou imprimer tel quel"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4,
     5
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Une image",
     "Un programme, peut-être dangereux",
     "Un dossier"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Utilisateurs",
     "Noah",
     "Documents",
     "Sciences"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Documents",
     "Utilisateurs",
     "exposé.odt",
     "C:",
     "Noah"
    ],
    "ordre": [
     3,
     1,
     4,
     0,
     2
    ],
    "points": 1
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Elle devient une vidéo",
     "Le fichier ne change pas, mais il risque de ne plus s'ouvrir correctement",
     "Elle est supprimée"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "log-04-e1": {
  "titre": "Les catégories de logiciels",
  "module": "log-04",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Bureautique",
     "Multimédia",
     "Sécurité",
     "Communication"
    ],
    "elements": [
     "Tableur « Calculo »",
     "Traitement de texte « Plume »",
     "Lecteur vidéo « CinéBox »",
     "Retouche photo « Pixelia »",
     "Antivirus « Bouclier »",
     "Gestionnaire de mots de passe « Coffre »",
     "Messagerie « Hibou »",
     "Appels vidéo « Visio+ »"
    ],
    "solution": [
     0,
     0,
     1,
     1,
     2,
     2,
     3,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un lien reçu d'un inconnu",
     "Le site officiel de l'éditeur ou le magasin d'applications du système",
     "Un site qui propose la version payante gratuitement"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Oui",
     "Non : il faut le désinstaller par les paramètres du système"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "log-04-e2": {
  "titre": "Licences et installation",
  "module": "log-04",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Libre",
     "Gratuit (gratuiciel)",
     "Payant",
     "Essai"
    ],
    "droite": [
     "code public : on peut l'étudier, le modifier et le partager",
     "gratuit, mais code secret et non modifiable",
     "il faut acheter une licence ou un abonnement",
     "gratuit pendant un temps limité, puis payant"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Lire et accepter la licence",
     "Attendre la fin de la copie des fichiers",
     "Télécharger depuis une source sûre",
     "Décocher les programmes en plus",
     "Lancer le programme d'installation"
    ],
    "ordre": [
     2,
     4,
     0,
     3,
     1
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "À ralentir l'ordinateur",
     "À corriger des erreurs et des failles de sécurité",
     "À changer le fond d'écran"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "log-05-e1": {
  "titre": "Le jeu bloqué",
  "module": "log-05",
  "taches": [
   {
    "id": "p1",
    "type": "processus",
    "points": 3,
    "processus": [
     {
      "id": "noyau",
      "nom": "Noyau du système",
      "systeme": true,
      "cpu": 1.1,
      "memoire": 300
     },
     {
      "id": "impression",
      "nom": "Service d'impression",
      "systeme": true,
      "cpu": 0.2,
      "memoire": 40
     },
     {
      "id": "fenetres",
      "nom": "Gestionnaire de fenêtres",
      "systeme": true,
      "cpu": 0.9,
      "memoire": 170
     },
     {
      "id": "traitement",
      "nom": "Traitement de texte",
      "icone": "📝",
      "cpu": 0.6,
      "memoire": 260
     },
     {
      "id": "jeu",
      "nom": "Galaxie 3",
      "icone": "🎮",
      "cpu": 97,
      "memoire": 3400,
      "etat": "Ne répond pas",
      "bloque": true
     },
     {
      "id": "messagerie",
      "nom": "Messagerie",
      "icone": "💬",
      "cpu": 0.4,
      "memoire": 210
     }
    ],
    "verifs": [
     {
      "type": "ferme",
      "id": "jeu",
      "message": "Le jeu bloqué tourne toujours."
     },
     {
      "type": "garde",
      "id": "traitement",
      "message": "Tu as fermé le traitement de texte : ton travail non enregistré est perdu !"
     },
     {
      "type": "garde",
      "id": "messagerie",
      "message": "La messagerie fonctionnait : il ne fallait pas la fermer."
     },
     {
      "type": "garde",
      "id": "noyau",
      "message": "Tu as arrêté un processus du système !"
     },
     {
      "type": "garde",
      "id": "impression",
      "message": "Tu as arrêté un processus du système !"
     },
     {
      "type": "garde",
      "id": "fenetres",
      "message": "Tu as arrêté un processus du système !"
     }
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Ctrl+C",
     "Ctrl+Maj+Échap",
     "Alt+F4",
     "F2"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "log-05-e2": {
  "titre": "Les bons réflexes",
  "module": "log-05",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Solide",
     "Faible"
    ],
    "elements": [
     "123456",
     "lucas2011",
     "motdepasse",
     "Girafe!Bleue-Danse7Fois",
     "Ma-Tante#Mange42Pommes",
     "azerty"
    ],
    "solution": [
     1,
     1,
     1,
     0,
     0,
     1
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Je l'ouvre pour voir",
     "Je ne l'ouvre pas et je préviens un adulte ou le service informatique",
     "Je la transfère à mes amis"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Une seule copie sur le même ordinateur",
     "Trois copies, sur deux supports différents, dont une hors de la maison",
     "Aucune : les ordinateurs ne tombent jamais en panne"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Antivirus",
     "Pare-feu",
     "Mise à jour",
     "Double authentification"
    ],
    "droite": [
     "détecte et bloque les logiciels malveillants",
     "filtre ce qui entre et sort par le réseau",
     "bouche les failles de sécurité",
     "demande un code en plus du mot de passe"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   }
  ]
 },
 "cla-01-e1": {
  "titre": "Trouve la touche",
  "module": "cla-01",
  "taches": [
   {
    "id": "t1",
    "type": "touche",
    "acceptes": [
     "Enter",
     "NumpadEnter"
    ],
    "points": 1
   },
   {
    "id": "t2",
    "type": "touche",
    "acceptes": [
     "Backspace"
    ],
    "points": 1
   },
   {
    "id": "t3",
    "type": "touche",
    "acceptes": [
     "Delete"
    ],
    "points": 1
   },
   {
    "id": "t4",
    "type": "touche",
    "acceptes": [
     "CapsLock"
    ],
    "points": 1
   },
   {
    "id": "t5",
    "type": "touche",
    "acceptes": [
     "Escape"
    ],
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Les touches de fonction",
     "Le pavé numérique",
     "Les touches de déplacement"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "cla-01-e2": {
  "titre": "À quoi sert cette touche ?",
  "module": "cla-01",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Tab",
     "Échap",
     "Suppr",
     "Retour arrière",
     "Entrée"
    ],
    "droite": [
     "Passer au champ suivant d'un formulaire",
     "Fermer un menu ou annuler",
     "Effacer à droite du curseur",
     "Effacer à gauche du curseur",
     "Valider ou changer de paragraphe"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 2
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Lettres et signes",
     "Fonction",
     "Contrôle",
     "Déplacement",
     "Pavé numérique"
    ],
    "elements": [
     "W",
     "F5",
     "Ctrl",
     "Flèche gauche",
     "Verr Num",
     "Alt Gr",
     "Fin",
     "ù"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     4,
     2,
     3,
     0
    ],
    "points": 2
   },
   {
    "id": "t1",
    "type": "touche",
    "acceptes": [
     "AltRight"
    ],
    "points": 1
   },
   {
    "id": "t2",
    "type": "touche",
    "acceptes": [
     "Comma"
    ],
    "points": 1
   }
  ]
 },
 "cla-02-e1": {
  "titre": "La rangée de repos",
  "module": "cla-02",
  "taches": [
   {
    "id": "f1",
    "type": "frappe",
    "modele": "ff jj ff jj dd kk dd kk fd jk fd jk",
    "precision": 90,
    "points": 2
   },
   {
    "id": "f2",
    "type": "frappe",
    "modele": "qsdf jklm qsdf jklm sdf lkj qsd mlk",
    "precision": 90,
    "points": 2
   },
   {
    "id": "f3",
    "type": "frappe",
    "modele": "fgf jhj fgf jhj gh hg ghj fgh",
    "precision": 90,
    "points": 2
   }
  ]
 },
 "cla-02-e2": {
  "titre": "La rangée du haut",
  "module": "cla-02",
  "taches": [
   {
    "id": "f1",
    "type": "frappe",
    "modele": "qaq szs ded frf juj kik lol mpm",
    "precision": 90,
    "points": 2
   },
   {
    "id": "f2",
    "type": "frappe",
    "modele": "le sel du lac, la mer de sable, le roi a ri",
    "precision": 92,
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "L'index gauche",
     "Le majeur gauche",
     "L'annulaire droit"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "cla-02-e3": {
  "titre": "Tout l'alphabet",
  "module": "cla-02",
  "taches": [
   {
    "id": "f1",
    "type": "frappe",
    "modele": "fvf jnj dcd sxs qwq fbf jnj",
    "precision": 90,
    "points": 2
   },
   {
    "id": "f2",
    "type": "frappe",
    "modele": "voix ambigue d un coeur qui au zephyr prefere les jattes de kiwis",
    "precision": 92,
    "points": 2
   }
  ]
 },
 "cla-03-e1": {
  "titre": "Où sont les signes ?",
  "module": "cla-03",
  "taches": [
   {
    "id": "t1",
    "type": "touche",
    "acceptes": [
     "Digit2"
    ],
    "points": 1
   },
   {
    "id": "t2",
    "type": "touche",
    "acceptes": [
     "KeyE"
    ],
    "points": 1
   },
   {
    "id": "t3",
    "type": "touche",
    "acceptes": [
     "KeyM"
    ],
    "points": 1
   },
   {
    "id": "t4",
    "type": "touche",
    "acceptes": [
     "Equal"
    ],
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Alt Gr + e",
     "^ puis e",
     "Maj + e"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Que Verr. Maj n'est pas allumé",
     "Que la souris est branchée",
     "Que l'écran est allumé"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "cla-03-e2": {
  "titre": "Phrases avec majuscules et chiffres",
  "module": "cla-03",
  "taches": [
   {
    "id": "f1",
    "type": "frappe",
    "modele": "Léa et Théo vont à Liège en été.",
    "precision": 92,
    "points": 2
   },
   {
    "id": "f2",
    "type": "frappe",
    "modele": "Le cours commence à 8h25 ; il dure 50 minutes.",
    "precision": 92,
    "points": 2
   },
   {
    "id": "f3",
    "type": "frappe",
    "modele": "Envoie ton devoir à secretariat@ecole.be avant le 15/03 !",
    "precision": 92,
    "points": 2
   }
  ]
 },
 "cla-04-e1": {
  "titre": "Les raccourcis de base",
  "module": "cla-04",
  "taches": [
   {
    "id": "r1",
    "type": "raccourci",
    "acceptes": [
     "Ctrl+C"
    ],
    "points": 1
   },
   {
    "id": "r2",
    "type": "raccourci",
    "acceptes": [
     "Ctrl+V"
    ],
    "points": 1
   },
   {
    "id": "r3",
    "type": "raccourci",
    "acceptes": [
     "Ctrl+Z"
    ],
    "points": 1
   },
   {
    "id": "r4",
    "type": "raccourci",
    "acceptes": [
     "Ctrl+A"
    ],
    "points": 1
   },
   {
    "id": "r5",
    "type": "raccourci",
    "acceptes": [
     "Ctrl+S"
    ],
    "points": 1
   }
  ]
 },
 "cla-04-e2": {
  "titre": "Raccourcis des fenêtres et du texte",
  "module": "cla-04",
  "taches": [
   {
    "id": "r1",
    "type": "raccourci",
    "acceptes": [
     "Alt+Tab"
    ],
    "points": 1
   },
   {
    "id": "r2",
    "type": "raccourci",
    "acceptes": [
     "Système+L"
    ],
    "points": 1
   },
   {
    "id": "r3",
    "type": "raccourci",
    "acceptes": [
     "Ctrl+F"
    ],
    "points": 1
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Ctrl+X",
     "Ctrl+P",
     "F2",
     "Alt+F4",
     "Ctrl+Y"
    ],
    "droite": [
     "Couper",
     "Imprimer",
     "Renommer un fichier",
     "Fermer la fenêtre",
     "Rétablir"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Ctrl+Maj+→",
     "Alt+→",
     "Fin"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "cla-05-e1": {
  "titre": "Défi : 15 mots par minute",
  "module": "cla-05",
  "taches": [
   {
    "id": "f1",
    "type": "frappe",
    "modele": "Le vaisseau quitte la station et file vers la Lune.",
    "precision": 92,
    "points": 2,
    "vitesse": 15
   }
  ]
 },
 "cla-05-e2": {
  "titre": "Un vrai paragraphe",
  "module": "cla-05",
  "taches": [
   {
    "id": "f1",
    "type": "frappe",
    "modele": "Dans notre école, chaque élève apprend à taper avec ses dix doigts. Au début, on va lentement ; ensuite, la vitesse arrive toute seule. Le plus important, c'est de regarder l'écran et pas le clavier.",
    "precision": 95,
    "points": 3
   }
  ]
 },
 "txt-01-e1": {
  "titre": "Les parties de l'écran",
  "module": "txt-01",
  "taches": [
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/interface.svg",
    "zones": [
     {
      "id": "titre",
      "x": 70,
      "y": 3
     },
     {
      "id": "onglets",
      "x": 31,
      "y": 8.6
     },
     {
      "id": "ruban",
      "x": 63,
      "y": 16
     },
     {
      "id": "regle",
      "x": 50,
      "y": 26.5
     },
     {
      "id": "page",
      "x": 60,
      "y": 72
     },
     {
      "id": "etat",
      "x": 20,
      "y": 97.6
     },
     {
      "id": "zoom",
      "x": 90,
      "y": 97.6
     }
    ],
    "etiquettes": [
     "Barre de titre",
     "Onglets",
     "Ruban",
     "Règle",
     "Page",
     "Barre d'état",
     "Zoom",
     "Barre des tâches"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "À la fin de chaque ligne",
     "Seulement pour commencer un nouveau paragraphe",
     "Jamais"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Le document est important",
     "Il y a des changements pas encore enregistrés",
     "Le document est en PDF"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "txt-01-e2": {
  "titre": "Taper et corriger un texte",
  "module": "txt-01",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Bonjoure la classe !</p>",
    "verifs": [
     {
      "type": "absent",
      "message": "Il reste la faute « Bonjoure ».",
      "texte": "Bonjoure"
     },
     {
      "type": "contient",
      "message": "Le mot « Bonjour » doit rester au début.",
      "texte": "Bonjour la classe"
     },
     {
      "type": "contient",
      "message": "Il manque « Chère Madame, ».",
      "texte": "Chère Madame,"
     },
     {
      "type": "contient",
      "message": "Il manque la phrase sur l'absence de jeudi.",
      "texte": "Je serai absent jeudi pour un rendez-vous chez le dentiste."
     },
     {
      "type": "contient",
      "message": "Il manque « Merci de votre compréhension. ».",
      "texte": "Merci de votre compréhension."
     },
     {
      "type": "ordre",
      "message": "« Chère Madame, » doit venir avant la phrase sur l'absence.",
      "premier": "Chère Madame",
      "second": "Je serai absent"
     }
    ],
    "points": 6
   }
  ]
 },
 "txt-02-e1": {
  "titre": "Gras, italique, souligné",
  "module": "txt-02",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>La fusée décolle demain matin. Ne sois pas en retard et prends ton casque.</p>",
    "verifs": [
     {
      "type": "format",
      "message": "« fusée » n'est pas en gras.",
      "texte": "fusée",
      "prop": "g",
      "valeur": true
     },
     {
      "type": "format",
      "message": "« demain matin » n'est pas souligné en entier.",
      "texte": "demain matin",
      "prop": "s",
      "valeur": true
     },
     {
      "type": "format",
      "message": "« casque » n'est pas en italique.",
      "texte": "casque",
      "prop": "i",
      "valeur": true
     }
    ],
    "points": 3
   },
   {
    "id": "d2",
    "type": "document",
    "depart": "<p>Consignes de sécurité</p><p>On ne court pas dans le couloir.</p>",
    "verifs": [
     {
      "type": "format",
      "message": "Le premier paragraphe n'est pas entièrement en gras.",
      "texte": "Consignes de sécurité",
      "prop": "g",
      "valeur": true
     },
     {
      "type": "format",
      "message": "Le deuxième paragraphe ne doit pas être en gras.",
      "texte": "On ne court pas",
      "prop": "g",
      "valeur": false,
      "garde": true
     }
    ],
    "points": 2
   }
  ]
 },
 "txt-02-e2": {
  "titre": "Police, taille et couleurs",
  "module": "txt-02",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Club d'astronomie</p><p>Rendez-vous au local 12 mercredi après les cours.</p>",
    "verifs": [
     {
      "type": "format",
      "message": "Le titre n'est pas en police « Affiche ».",
      "texte": "Club d'astronomie",
      "prop": "p",
      "valeur": "Affiche"
     },
     {
      "type": "format",
      "message": "Le titre n'est pas en taille 28.",
      "texte": "Club d'astronomie",
      "prop": "z",
      "valeur": 28
     },
     {
      "type": "format",
      "message": "Le titre n'est pas en Rouge foncé (nuancier de la couleur de police).",
      "texte": "Club d'astronomie",
      "prop": "c",
      "valeur": "#c00000"
     },
     {
      "type": "format",
      "message": "« mercredi » n'est pas surligné en jaune.",
      "texte": "mercredi",
      "prop": "f",
      "valeur": "#ffff00"
     }
    ],
    "points": 4
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Helvète",
     "Romaine",
     "Moderne"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "txt-03-e1": {
  "titre": "Aligner les paragraphes",
  "module": "txt-03",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Arlon, le 14 décembre</p><p>Invitation</p><p>Chers parents, nous avons le plaisir de vous inviter au marché de Noël de l'école, le vendredi 19 décembre à partir de 17 heures. Les élèves de 3e y vendront les objets qu'ils ont fabriqués pendant le cours d'éducation plastique, au profit de leur voyage de fin d'année.</p><p>La direction</p>",
    "verifs": [
     {
      "type": "paragraphe",
      "message": "La date n'est pas alignée à droite.",
      "texte": "Arlon, le 14 décembre",
      "prop": "al",
      "valeur": "droite"
     },
     {
      "type": "paragraphe",
      "message": "Le titre « Invitation » n'est pas centré.",
      "texte": "Invitation",
      "prop": "al",
      "valeur": "centre"
     },
     {
      "type": "paragraphe",
      "message": "Le texte n'est pas justifié.",
      "texte": "Chers parents",
      "prop": "al",
      "valeur": "justifie"
     },
     {
      "type": "paragraphe",
      "message": "La signature n'est pas alignée à droite.",
      "texte": "La direction",
      "prop": "al",
      "valeur": "droite"
     }
    ],
    "points": 4
   }
  ]
 },
 "txt-03-e2": {
  "titre": "Listes et interligne",
  "module": "txt-03",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Cette semaine, nous construisons une maquette du système solaire. Chaque groupe apporte son matériel et suit les étapes ci-dessous.</p><p>Matériel :</p><p>des boules de polystyrène</p><p>de la peinture</p><p>des pics en bois</p><p>Étapes :</p><p>Peindre les planètes</p><p>Laisser sécher</p><p>Fixer les planètes sur le support</p>",
    "verifs": [
     {
      "type": "paragraphe",
      "message": "« des boules de polystyrène » n'est pas dans une liste à puces.",
      "texte": "des boules de polystyrène",
      "prop": "liste",
      "valeur": "puces"
     },
     {
      "type": "paragraphe",
      "message": "« de la peinture » n'est pas dans la liste à puces.",
      "texte": "de la peinture",
      "prop": "liste",
      "valeur": "puces"
     },
     {
      "type": "paragraphe",
      "message": "« des pics en bois » n'est pas dans la liste à puces.",
      "texte": "des pics en bois",
      "prop": "liste",
      "valeur": "puces"
     },
     {
      "type": "paragraphe",
      "message": "« Peindre les planètes » n'est pas dans une liste numérotée.",
      "texte": "Peindre les planètes",
      "prop": "liste",
      "valeur": "numeros"
     },
     {
      "type": "paragraphe",
      "message": "« Laisser sécher » n'est pas numéroté.",
      "texte": "Laisser sécher",
      "prop": "liste",
      "valeur": "numeros"
     },
     {
      "type": "paragraphe",
      "message": "« Fixer les planètes » n'est pas numéroté.",
      "texte": "Fixer les planètes",
      "prop": "liste",
      "valeur": "numeros"
     },
     {
      "type": "paragraphe",
      "message": "Le paragraphe d'introduction n'est pas en interligne 1,5.",
      "texte": "Cette semaine",
      "prop": "il",
      "valeur": 1.5
     }
    ],
    "points": 7
   }
  ]
 },
 "txt-04-e1": {
  "titre": "Structurer avec les titres",
  "module": "txt-04",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Les volcans</p><p>Comment naît un volcan ?</p><p>Sous la croûte terrestre, la roche fondue (le magma) remonte par des fissures et sort à la surface.</p><p>Les volcans célèbres</p><p>Le Vésuve, en Italie, a enseveli la ville de Pompéi en l'an 79.</p>",
    "verifs": [
     {
      "type": "paragraphe",
      "message": "« Les volcans » n'a pas le style Titre 1.",
      "texte": "Les volcans",
      "prop": "t",
      "valeur": "h1"
     },
     {
      "type": "paragraphe",
      "message": "« Comment naît un volcan ? » n'a pas le style Titre 2.",
      "texte": "Comment naît un volcan",
      "prop": "t",
      "valeur": "h2"
     },
     {
      "type": "paragraphe",
      "message": "« Les volcans célèbres » n'a pas le style Titre 2.",
      "texte": "Les volcans célèbres",
      "prop": "t",
      "valeur": "h2"
     },
     {
      "type": "compte",
      "message": "Il doit y avoir un seul Titre 1.",
      "bloc": "h1",
      "n": 1
     }
    ],
    "points": 4
   }
  ]
 },
 "txt-04-e2": {
  "titre": "Le saut de page",
  "module": "txt-04",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Mon exposé sur la Lune</p><p>La Lune tourne autour de la Terre en 27 jours environ. Elle est éclairée par le Soleil.</p><p><br></p><p><br></p><p><br></p><p><br></p><p><br></p><p><br></p><p>Annexe : les sources</p><p>Encyclopédie de la classe, page 112.</p>",
    "verifs": [
     {
      "type": "saut",
      "message": "Il n'y a pas de saut de page juste avant « Annexe : les sources ».",
      "avant": "Annexe : les sources"
     },
     {
      "type": "videsMax",
      "message": "Il reste plusieurs paragraphes vides à la suite.",
      "max": 1
     }
    ],
    "points": 2
   }
  ]
 },
 "txt-05-e1": {
  "titre": "Insérer un tableau",
  "module": "txt-05",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Programme de la semaine</p>",
    "verifs": [
     {
      "type": "tableau",
      "message": "Il n'y a pas de tableau de 2 colonnes et 3 lignes.",
      "lignes": 3,
      "colonnes": 2
     },
     {
      "type": "cellule",
      "message": "La première cellule doit contenir « Jour ».",
      "ligne": 0,
      "colonne": 0,
      "texte": "Jour"
     },
     {
      "type": "cellule",
      "message": "La cellule en haut à droite doit contenir « Activité ».",
      "ligne": 0,
      "colonne": 1,
      "texte": "Activité"
     },
     {
      "type": "cellule",
      "message": "La deuxième ligne doit être « Lundi » | « Piscine ».",
      "ligne": 1,
      "colonne": 1,
      "texte": "Piscine"
     },
     {
      "type": "cellule",
      "message": "La troisième ligne doit être « Mardi » | « Musée ».",
      "ligne": 2,
      "colonne": 1,
      "texte": "Musée"
     },
     {
      "type": "ligneTableau",
      "message": "La première ligne du tableau n'est pas en gras.",
      "ligne": 0,
      "prop": "g",
      "valeur": true
     }
    ],
    "points": 6
   }
  ]
 },
 "txt-05-e2": {
  "titre": "Image et mise en page",
  "module": "txt-05",
  "taches": [
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Exposé : les planètes</p><p>Par Léa et Théo</p>",
    "verifs": [
     {
      "type": "image",
      "message": "Il n'y a pas d'image de planète centrée.",
      "src": "planete",
      "al": "centre"
     },
     {
      "type": "page",
      "message": "La page n'est pas en orientation paysage.",
      "prop": "orientation",
      "valeur": "paysage"
     },
     {
      "type": "page",
      "message": "Le pied de page ne contient pas « 3e B ».",
      "prop": "pied",
      "valeur": "3e B"
     }
    ],
    "points": 3
   }
  ]
 },
 "dia-01-e1": {
  "titre": "Les parties de l'écran",
  "module": "dia-01",
  "taches": [
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/interface.svg",
    "zones": [
     {
      "id": "titre",
      "x": 70,
      "y": 3
     },
     {
      "id": "onglets",
      "x": 31,
      "y": 8.6
     },
     {
      "id": "ruban",
      "x": 62,
      "y": 17
     },
     {
      "id": "miniatures",
      "x": 8,
      "y": 70
     },
     {
      "id": "diapo",
      "x": 50,
      "y": 75
     },
     {
      "id": "espace",
      "x": 55,
      "y": 36
     },
     {
      "id": "notes",
      "x": 60,
      "y": 88
     },
     {
      "id": "etat",
      "x": 15,
      "y": 97.6
     }
    ],
    "etiquettes": [
     "Barre de titre",
     "Onglets",
     "Ruban",
     "Volet des miniatures",
     "Diapositive",
     "Espace réservé",
     "Volet des notes",
     "Barre d'état",
     "Règle"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "points": 3
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "F5",
     "Maj+F5",
     "Échap",
     "Ctrl+M"
    ],
    "droite": [
     "Lancer le diaporama depuis le début",
     "Lancer depuis la diapositive affichée",
     "Quitter le diaporama",
     "Ajouter une nouvelle diapositive"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Dans le volet des notes",
     "Dans le volet des miniatures (en glissant)",
     "Dans l'onglet Animations"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Titre seul",
     "Deux contenus",
     "Diapositive de titre"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "dia-01-e2": {
  "titre": "Gérer les diapositives",
  "module": "dia-01",
  "taches": [
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "Le club d'astronomie",
       "sousTitre": "Présentation 2026"
      }
     ]
    },
    "verifs": [
     {
      "type": "nbDiapos",
      "message": "Il faut exactement deux diapositives.",
      "n": 2
     },
     {
      "type": "titreDiapo",
      "message": "La deuxième diapositive n'a pas le titre « Nos activités ».",
      "diapo": 1,
      "texte": "Nos activités"
     },
     {
      "type": "disposition",
      "message": "La diapositive « Nos activités » n'a pas la disposition « Titre et contenu ».",
      "titre": "Nos activités",
      "valeur": "titre-contenu"
     },
     {
      "type": "titreDiapo",
      "message": "La première diapositive doit garder son titre.",
      "diapo": 0,
      "texte": "Le club d'astronomie",
      "garde": true
     }
    ],
    "points": 3
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Les planètes",
       "contenu": [
        "Huit planètes"
       ]
      },
      {
       "disp": "titre-contenu",
       "titre": "Introduction",
       "contenu": [
        "Notre système solaire"
       ]
      },
      {
       "disp": "titre-contenu",
       "titre": "Conclusion",
       "contenu": [
        "Une étoile et huit planètes"
       ]
      },
      {
       "disp": "titre-contenu",
       "titre": "Le Soleil",
       "contenu": [
        "Une étoile"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "titreDiapo",
      "message": "La diapositive 1 doit être « Introduction ».",
      "diapo": 0,
      "texte": "Introduction"
     },
     {
      "type": "titreDiapo",
      "message": "La diapositive 2 doit être « Le Soleil ».",
      "diapo": 1,
      "texte": "Le Soleil"
     },
     {
      "type": "titreDiapo",
      "message": "La diapositive 3 doit être « Les planètes ».",
      "diapo": 2,
      "texte": "Les planètes"
     },
     {
      "type": "titreDiapo",
      "message": "La diapositive 4 doit être « Conclusion ».",
      "diapo": 3,
      "texte": "Conclusion"
     },
     {
      "type": "nbDiapos",
      "message": "Ne supprime aucune diapositive : il en faut quatre.",
      "n": 4,
      "garde": true
     }
    ],
    "points": 4
   },
   {
    "id": "d3",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "Bienvenue"
      },
      {
       "disp": "titre-contenu",
       "titre": "Nos horaires",
       "contenu": [
        "Mercredi : 13 h",
        "Vendredi : 16 h"
       ]
      },
      {
       "disp": "titre-contenu",
       "titre": "Brouillon",
       "contenu": [
        "Texte brouillon à effacer"
       ]
      },
      {
       "disp": "titre-seul",
       "titre": "Merci !"
      }
     ]
    },
    "verifs": [
     {
      "type": "absent",
      "message": "La diapositive « Brouillon » est toujours là.",
      "texte": "brouillon à effacer"
     },
     {
      "type": "nbDiapos",
      "message": "Il doit rester trois diapositives.",
      "n": 3
     },
     {
      "type": "disposition",
      "message": "« Nos horaires » n'a pas la disposition « Deux contenus ».",
      "titre": "Nos horaires",
      "valeur": "deux-contenus"
     }
    ],
    "points": 3
   }
  ]
 },
 "dia-02-e1": {
  "titre": "Puces et niveaux",
  "module": "dia-02",
  "taches": [
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Le système solaire",
       "contenu": [
        "Les planètes rocheuses",
        "Mercure",
        "Vénus",
        "Les planètes gazeuses",
        "Jupiter",
        "Saturne"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "puce",
      "message": "« Mercure » n'est pas une sous-puce.",
      "texte": "Mercure",
      "niv": 1
     },
     {
      "type": "puce",
      "message": "« Vénus » n'est pas une sous-puce.",
      "texte": "Vénus",
      "niv": 1
     },
     {
      "type": "puce",
      "message": "« Jupiter » n'est pas une sous-puce.",
      "texte": "Jupiter",
      "niv": 1
     },
     {
      "type": "puce",
      "message": "« Saturne » n'est pas une sous-puce.",
      "texte": "Saturne",
      "niv": 1
     },
     {
      "type": "puce",
      "message": "« Les planètes rocheuses » doit rester au premier niveau.",
      "texte": "Les planètes rocheuses",
      "niv": 0,
      "garde": true
     },
     {
      "type": "puce",
      "message": "« Les planètes gazeuses » doit rester au premier niveau.",
      "texte": "Les planètes gazeuses",
      "niv": 0,
      "garde": true
     }
    ],
    "points": 4
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Matériel"
      }
     ]
    },
    "verifs": [
     {
      "type": "puce",
      "message": "Il manque la puce « Un cahier ».",
      "texte": "Un cahier",
      "niv": 0
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Une latte ».",
      "texte": "Une latte",
      "niv": 0
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Un bic ».",
      "texte": "Un bic",
      "niv": 0
     },
     {
      "type": "nbPuces",
      "message": "Il faut exactement trois puces.",
      "titre": "Matériel",
      "n": 3
     }
    ],
    "points": 4
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Tab",
     "Entrée",
     "Maj+Tab"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Une nouvelle puce",
     "Une nouvelle diapositive",
     "Le diaporama démarre"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "dia-02-e2": {
  "titre": "Alléger une diapositive",
  "module": "dia-02",
  "taches": [
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Les abeilles",
       "contenu": [
        "Les abeilles fabriquent le miel dans la ruche avec le nectar des fleurs qu'elles butinent toute la journée."
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "puce",
      "message": "Il manque la puce « Fabriquent le miel ».",
      "texte": "Fabriquent le miel",
      "niv": 0
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Vivent dans la ruche ».",
      "texte": "Vivent dans la ruche",
      "niv": 0
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Butinent les fleurs ».",
      "texte": "Butinent les fleurs",
      "niv": 0
     },
     {
      "type": "absent",
      "message": "La longue phrase est encore là.",
      "texte": "qu'elles butinent"
     },
     {
      "type": "motsMax",
      "message": "Une puce a plus de 6 mots.",
      "titre": "Les abeilles",
      "max": 6
     }
    ],
    "points": 5
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Consignes",
       "contenu": [
        "Ranger son bureau",
        "Lever la main",
        "Écouter les autres"
       ],
       "taille": 14
      }
     ]
    },
    "verifs": [
     {
      "type": "tailleMin",
      "message": "Un texte de la diapositive fait moins de 28 points.",
      "titre": "Consignes",
      "valeur": 28
     },
     {
      "type": "format",
      "message": "« Écouter les autres » n'est pas en taille 28.",
      "texte": "Écouter les autres",
      "prop": "z",
      "valeur": 28
     }
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Des mots-clés plutôt que des phrases",
     "Un texte d'au moins 24 points",
     "Tout écrire en majuscules",
     "Une seule idée par diapositive"
    ],
    "bonnes": [
     0,
     1,
     3
    ],
    "points": 2
   }
  ]
 },
 "dia-03-e1": {
  "titre": "Thème, arrière-plan et contraste",
  "module": "dia-03",
  "taches": [
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "La forêt",
       "sousTitre": "Exposé de sciences"
      },
      {
       "disp": "titre-contenu",
       "titre": "Les arbres",
       "contenu": [
        "Le chêne",
        "Le hêtre"
       ]
      },
      {
       "disp": "titre-contenu",
       "titre": "Les animaux",
       "contenu": [
        "Le cerf",
        "Le renard"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "theme",
      "message": "Le thème « Canopée » n'est pas appliqué.",
      "valeur": "canopee"
     },
     {
      "type": "nbDiapos",
      "message": "Ne supprime aucune diapositive.",
      "n": 3,
      "garde": true
     }
    ],
    "points": 1
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Introduction",
       "contenu": [
        "Le sujet"
       ]
      },
      {
       "disp": "titre-seul",
       "titre": "Questions ?"
      }
     ]
    },
    "verifs": [
     {
      "type": "fond",
      "message": "La diapositive « Questions ? » n'a pas l'arrière-plan Bleu pâle.",
      "titre": "Questions",
      "valeur": "#e0f2fe"
     },
     {
      "type": "fond",
      "message": "La diapositive « Introduction » doit garder son arrière-plan blanc.",
      "titre": "Introduction",
      "valeur": "#ffffff",
      "garde": true
     }
    ],
    "points": 1
   },
   {
    "id": "d3",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Nos sorties",
       "contenu": [
        "Le musée",
        "La piscine"
       ],
       "fond": "#1e293b"
      }
     ]
    },
    "verifs": [
     {
      "type": "contraste",
      "message": "Un texte ne se lit pas bien sur son fond.",
      "titre": "Nos sorties",
      "min": 4.5
     }
    ],
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Jaune",
     "Bleu marine",
     "Gris très clair"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "dia-03-e2": {
  "titre": "Images et formes",
  "module": "dia-03",
  "taches": [
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Notre école",
       "contenu": [
        "Plus de 500 élèves",
        "Un grand jardin"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "objet",
      "message": "Il n'y a pas d'image de l'école.",
      "titre": "Notre école",
      "objet": "image",
      "src": "ecole"
     },
     {
      "type": "dansDiapo",
      "message": "Un objet dépasse de la diapositive.",
      "titre": "Notre école"
     }
    ],
    "points": 2
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Le club photo",
       "contenu": [
        "Le mardi à midi",
        "Local 12"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "objet",
      "message": "Il n'y a pas d'étoile avec le texte « Nouveau ! ».",
      "titre": "Le club photo",
      "objet": "forme",
      "forme": "etoile",
      "texte": "Nouveau"
     }
    ],
    "points": 1
   },
   {
    "id": "d3",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-seul",
       "titre": "Par ici !",
       "objets": [
        {
         "t": "forme",
         "forme": "fleche",
         "texte": "Suite",
         "x": 30,
         "y": 40,
         "l": 40,
         "h": 30
        }
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "objet",
      "message": "La flèche n'est pas verte.",
      "titre": "Par ici",
      "objet": "forme",
      "forme": "fleche",
      "rempl": "#00b050"
     },
     {
      "type": "objet",
      "message": "La flèche doit garder son texte « Suite ».",
      "titre": "Par ici",
      "objet": "forme",
      "forme": "fleche",
      "texte": "Suite",
      "garde": true
     }
    ],
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Mettre au premier plan",
     "Mettre à l'arrière-plan",
     "Supprimer l'image"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "dia-04-e1": {
  "titre": "Les transitions",
  "module": "dia-04",
  "taches": [
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "Les saisons"
      },
      {
       "disp": "titre-contenu",
       "titre": "Le printemps",
       "contenu": [
        "Les fleurs"
       ]
      },
      {
       "disp": "titre-contenu",
       "titre": "L'été",
       "contenu": [
        "Le soleil"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "transition",
      "message": "Toutes les diapositives n'ont pas la transition « Fondu ».",
      "tous": true,
      "valeur": "fondu"
     }
    ],
    "points": 1
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "Bienvenue",
       "sousTitre": "Journée portes ouvertes"
      },
      {
       "disp": "titre-contenu",
       "titre": "Au programme",
       "contenu": [
        "Visite",
        "Ateliers"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "auto",
      "message": "« Bienvenue » ne passe pas seule après 5 secondes.",
      "titre": "Bienvenue",
      "valeur": 5
     }
    ],
    "points": 1
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Transition",
     "Animation",
     "Aperçu",
     "Appliquer partout"
    ],
    "droite": [
     "Effet entre deux diapositives",
     "Effet sur un objet d'une diapositive",
     "Voir l'effet sans lancer le diaporama",
     "Même effet pour toutes les diapositives"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   }
  ]
 },
 "dia-04-e2": {
  "titre": "Les animations",
  "module": "dia-04",
  "taches": [
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Devinette",
       "contenu": [
        "Qu'est-ce qui a des dents mais ne mord pas ?"
       ],
       "objets": [
        {
         "t": "texte",
         "role": "libre",
         "texte": "Un peigne !",
         "x": 30,
         "y": 75,
         "l": 40,
         "h": 14
        }
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "animation",
      "message": "« Un peigne ! » n'a pas l'animation « Zoom » au clic.",
      "titre": "Devinette",
      "texte": "Un peigne",
      "effet": "zoom",
      "decl": "clic"
     }
    ],
    "points": 1
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-seul",
       "titre": "Les trois états de l'eau",
       "objets": [
        {
         "t": "texte",
         "role": "libre",
         "texte": "Gazeux",
         "x": 68,
         "y": 45,
         "l": 24,
         "h": 12
        },
        {
         "t": "texte",
         "role": "libre",
         "texte": "Solide",
         "x": 8,
         "y": 45,
         "l": 24,
         "h": 12
        },
        {
         "t": "texte",
         "role": "libre",
         "texte": "Liquide",
         "x": 38,
         "y": 45,
         "l": 24,
         "h": 12
        }
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "animation",
      "message": "« Solide » n'a pas l'animation « Entrée ».",
      "titre": "états",
      "texte": "Solide",
      "effet": "entree"
     },
     {
      "type": "animation",
      "message": "« Liquide » n'a pas l'animation « Entrée ».",
      "titre": "états",
      "texte": "Liquide",
      "effet": "entree"
     },
     {
      "type": "animation",
      "message": "« Gazeux » n'a pas l'animation « Entrée ».",
      "titre": "états",
      "texte": "Gazeux",
      "effet": "entree"
     },
     {
      "type": "ordreAnim",
      "message": "« Solide » doit apparaître avant « Liquide ».",
      "titre": "états",
      "premier": "Solide",
      "second": "Liquide"
     },
     {
      "type": "ordreAnim",
      "message": "« Liquide » doit apparaître avant « Gazeux ».",
      "titre": "états",
      "premier": "Liquide",
      "second": "Gazeux"
     }
    ],
    "points": 5
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "quand je clique",
     "toute seule, juste après l'animation d'avant",
     "en même temps que l'animation d'avant"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "dia-05-e1": {
  "titre": "La structure d'un exposé",
  "module": "dia-05",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Conclusion",
     "Diapositive de titre",
     "Merci ! Des questions ?",
     "Développement (une diapositive par idée)",
     "Sources",
     "Sommaire"
    ],
    "ordre": [
     1,
     5,
     3,
     0,
     4,
     2
    ],
    "points": 2
   },
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Conclusion",
       "contenu": [
        "Des reptiles géants"
       ]
      },
      {
       "disp": "titre",
       "titre": "Les dinosaures",
       "sousTitre": "Exposé d'histoire"
      },
      {
       "disp": "titre-contenu",
       "titre": "Sources",
       "contenu": [
        "Le grand livre des dinosaures"
       ]
      },
      {
       "disp": "titre-contenu",
       "titre": "Sommaire",
       "contenu": [
        "Leur disparition",
        "Conclusion"
       ]
      },
      {
       "disp": "titre-contenu",
       "titre": "Leur disparition",
       "contenu": [
        "Une météorite"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "titreDiapo",
      "message": "La diapositive 1 doit être celle du titre « Les dinosaures ».",
      "diapo": 0,
      "texte": "Les dinosaures"
     },
     {
      "type": "titreDiapo",
      "message": "La diapositive 2 doit être « Sommaire ».",
      "diapo": 1,
      "texte": "Sommaire"
     },
     {
      "type": "titreDiapo",
      "message": "La diapositive 3 doit être « Leur disparition ».",
      "diapo": 2,
      "texte": "Leur disparition"
     },
     {
      "type": "titreDiapo",
      "message": "La diapositive 4 doit être « Conclusion ».",
      "diapo": 3,
      "texte": "Conclusion"
     },
     {
      "type": "titreDiapo",
      "message": "La diapositive 5 doit être « Sources ».",
      "diapo": 4,
      "texte": "Sources"
     }
    ],
    "points": 5
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "Les volcans"
      },
      {
       "disp": "titre-contenu",
       "titre": "Conclusion",
       "contenu": [
        "La Terre est vivante"
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "titreDiapo",
      "message": "La troisième diapositive doit s'appeler « Sources ».",
      "diapo": 2,
      "texte": "Sources"
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Encyclopédie des volcans, 2024 ».",
      "texte": "Encyclopédie des volcans",
      "niv": 0,
      "titre": "Sources"
     },
     {
      "type": "nbDiapos",
      "message": "Il faut trois diapositives.",
      "n": 3
     }
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Dans les notes du présentateur",
     "Sur la diapositive, en tout petit",
     "Dans le titre"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "dia-05-e2": {
  "titre": "Notes et diaporama",
  "module": "dia-05",
  "taches": [
   {
    "id": "d1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "Les volcans"
      },
      {
       "disp": "titre-contenu",
       "titre": "L'éruption",
       "contenu": [
        "Lave",
        "Cendres"
       ]
      },
      {
       "disp": "titre-seul",
       "titre": "Merci !"
      }
     ]
    },
    "verifs": [
     {
      "type": "notes",
      "message": "Les notes de « L'éruption » ne contiennent pas « Montrer la vidéo ».",
      "titre": "L'éruption",
      "texte": "Montrer la vidéo"
     }
    ],
    "points": 1
   },
   {
    "id": "d2",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre-contenu",
       "titre": "Introduction",
       "contenu": [
        "Le sujet"
       ]
      },
      {
       "disp": "titre-seul",
       "titre": "Bonus"
      },
      {
       "disp": "titre-seul",
       "titre": "Merci !"
      }
     ]
    },
    "verifs": [
     {
      "type": "masquee",
      "message": "La diapositive « Bonus » n'est pas masquée.",
      "titre": "Bonus",
      "valeur": true
     },
     {
      "type": "masquee",
      "message": "« Introduction » ne doit pas être masquée.",
      "titre": "Introduction",
      "valeur": false,
      "garde": true
     }
    ],
    "points": 1
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "F5",
     "Maj+F5",
     "Échap",
     "←"
    ],
    "droite": [
     "Démarrer depuis le début",
     "Démarrer depuis la diapositive affichée",
     "Quitter",
     "Revenir à la diapositive précédente"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "regarde le public",
     "lis mes diapositives mot à mot, dos à la classe",
     "parle fort et lentement",
     "me suis entraîné avec un chronomètre"
    ],
    "bonnes": [
     0,
     2,
     3
    ],
    "points": 2
   }
  ]
 },
 "blo-01-e1": {
  "titre": "Au démarrage et toujours",
  "module": "blo-01",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Les 25 LED",
     "Les boutons A et B",
     "Le capteur de température",
     "La radio"
    ],
    "droite": [
     "Afficher des nombres et des dessins",
     "Réagir quand on appuie",
     "Mesurer la chaleur",
     "Envoyer des messages à une autre carte"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il répète ses blocs sans fin",
     "Il exécute ses blocs une seule fois, quand la carte s'allume",
     "Il attend qu'on appuie sur A"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 2000,
    "tolerance": 0,
    "points": 1,
    "unite": "ms"
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "La carte n'affiche pas le cœur.",
      "attendu": [
       "HEART"
      ]
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "La carte doit afficher 42, puis OK.",
      "attendu": [
       "42",
       "OK"
      ]
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base"
    ]
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Copier le fichier .hex sur la carte branchée en USB",
     "Tester le programme dans le simulateur",
     "Le programme démarre tout seul sur la carte",
     "Cliquer sur « Télécharger » : on reçoit un fichier .hex"
    ],
    "ordre": [
     1,
     3,
     0,
     2
    ],
    "points": 2
   }
  ]
 },
 "blo-01-e2": {
  "titre": "Des animations avec des pauses",
  "module": "blo-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Les icônes content et triste ne se suivent pas en boucle.",
      "attendu": [
       "HAPPY",
       "SAD",
       "HAPPY",
       "SAD"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut utiliser « toujours ».",
      "contient": "appel:basic.forever",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Il manque les pauses.",
      "contient": "appel:basic.pause",
      "min": 2
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Il faut « Bonjour » puis la flèche nord.",
      "attendu": [
       "BONJOUR",
       "NORTH"
      ]
     },
     {
      "type": "leds",
      "message": "L'écran n'est pas effacé à la fin.",
      "allumees": [],
      "exactes": true
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le cœur qui bat lentement",
     "Rien du tout",
     "Presque toujours le même dessin, le changement est trop rapide pour l'œil"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "blo-02-e1": {
  "titre": "Les boutons A et B",
  "module": "blo-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Le bouton A n'affiche pas « oui ».",
      "attendu": [
       "YES"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 500,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "Le bouton B n'affiche pas « non ».",
      "attendu": [
       "NO"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 500,
         "bouton": "B"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "B puis A doit afficher « non » puis « oui ».",
      "attendu": [
       "NO",
       "YES"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 500,
         "bouton": "B"
        },
        {
         "t": 2500,
         "bouton": "A"
        }
       ]
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": []
     }
    },
    "categories": [
     "base",
     "entrees"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Secouer n'affiche pas l'icône surpris.",
      "attendu": [
       "SURPRISED"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 500,
         "geste": "secouer"
        }
       ]
      }
     },
     {
      "type": "sons",
      "message": "Secouer ne joue aucun son.",
      "min": 1,
      "scenario": {
       "evenements": [
        {
         "t": 500,
         "geste": "secouer"
        }
       ]
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": []
     }
    },
    "categories": [
     "base",
     "entrees",
     "musique"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Rien : la carte attend qu'on appuie sur A",
     "Le cœur s'affiche",
     "Une erreur"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "blo-02-e2": {
  "titre": "Les capteurs",
  "module": "blo-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Avec 23 °C, la carte doit afficher 23 après un appui sur A.",
      "attendu": [
       "23"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 23
       },
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "Avec 8 °C, la carte doit afficher 8.",
      "attendu": [
       "8"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 8
       },
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        }
       ]
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": []
     }
    },
    "categories": [
     "base",
     "entrees"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Avec une lumière de 200, la carte doit afficher 200.",
      "attendu": [
       "200"
      ],
      "scenario": {
       "capteurs": {
        "lumiere": 200
       },
       "evenements": [
        {
         "t": 300,
         "logo": true
        }
       ]
      }
     },
     {
      "type": "sons",
      "message": "La note Do n'est pas jouée.",
      "notes": [
       262
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "logo": true
        }
       ]
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": []
     }
    },
    "categories": [
     "base",
     "entrees",
     "musique"
    ]
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Dans le vacarme (bruit 180), la carte doit afficher 180 après un appui sur A+B.",
      "attendu": [
       "180"
      ],
      "scenario": {
       "capteurs": {
        "son": 180
       },
       "evenements": [
        {
         "t": 300,
         "bouton": "AB"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "Dans le calme (bruit 12), la carte doit afficher 12.",
      "attendu": [
       "12"
      ],
      "scenario": {
       "capteurs": {
        "son": 12
       },
       "evenements": [
        {
         "t": 300,
         "bouton": "AB"
        }
       ]
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": []
     }
    },
    "categories": [
     "base",
     "entrees"
    ],
    "capteurs": [
     "son"
    ]
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Entrée (la carte reçoit une information)",
     "Sortie (la carte agit)"
    ],
    "elements": [
     "Bouton A",
     "Haut-parleur",
     "Capteur de lumière",
     "LED",
     "Accéléromètre",
     "Moteur du robot",
     "Microphone"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0,
     1,
     0
    ],
    "points": 2
   }
  ]
 },
 "blo-03-e1": {
  "titre": "Le compteur",
  "module": "blo-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Après trois appuis sur A, la carte doit afficher 1, 2 puis 3.",
      "attendu": [
       "1",
       "2",
       "3"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        },
        {
         "t": 2000,
         "bouton": "A"
        },
        {
         "t": 3700,
         "bouton": "A"
        }
       ]
      }
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "entrees",
     "variables"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "A, A, B, A doit afficher 1, 2, 0, 1.",
      "attendu": [
       "1",
       "2",
       "0",
       "1"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        },
        {
         "t": 2000,
         "bouton": "A"
        },
        {
         "t": 3700,
         "bouton": "B"
        },
        {
         "t": 5400,
         "bouton": "A"
        }
       ]
      }
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "inputs": {
         "CORPS": {
          "block": {
           "type": "variables_set",
           "fields": {
            "VAR": {
             "id": "score"
            }
           },
           "inputs": {
            "VALUE": {
             "shadow": {
              "type": "math_number",
              "fields": {
               "NUM": 0
              }
             }
            }
           }
          }
         }
        },
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_quand_bouton",
        "fields": {
         "BOUTON": "A"
        },
        "inputs": {
         "CORPS": {
          "block": {
           "type": "math_change",
           "fields": {
            "VAR": {
             "id": "score"
            }
           },
           "inputs": {
            "DELTA": {
             "shadow": {
              "type": "math_number",
              "fields": {
               "NUM": 1
              }
             }
            }
           },
           "next": {
            "block": {
             "type": "mb_montrer_nombre",
             "inputs": {
              "NOMBRE": {
               "block": {
                "type": "variables_get",
                "fields": {
                 "VAR": {
                  "id": "score"
                 }
                }
               }
              }
             }
            }
           }
          }
         }
        },
        "x": 320,
        "y": 20
       }
      ]
     },
     "variables": [
      {
       "name": "score",
       "id": "score"
      }
     ]
    },
    "categories": [
     "base",
     "entrees",
     "variables"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "10",
     "5",
     "8"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "structure",
      "message": "Il faut le bloc « choisir au hasard ».",
      "contient": "appel:randint",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Il faut réagir quand on secoue la carte.",
      "contient": "appel:input.on_gesture",
      "min": 1
     },
     {
      "type": "sansErreur",
      "message": "Le programme ne doit pas s'arrêter sur une erreur.",
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "geste": "secouer"
        }
       ]
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": []
     }
    },
    "categories": [
     "base",
     "entrees",
     "maths"
    ]
   }
  ]
 },
 "blo-03-e2": {
  "titre": "Si… sinon",
  "module": "blo-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Dans le noir (lumière 10), il faut l'icône endormi.",
      "attendu": [
       "ASLEEP"
      ],
      "scenario": {
       "capteurs": {
        "lumiere": 10
       },
       "duree": 2000
      }
     },
     {
      "type": "affichages",
      "message": "En pleine lumière (200), il faut l'icône content.",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "lumiere": 200
       },
       "duree": 2000
      }
     },
     {
      "type": "affichages",
      "message": "À 50 tout juste, ce n'est plus « plus petit que 50 » : il faut content.",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "lumiere": 50
       },
       "duree": 2000
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "entrees",
     "logique"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "À 35 °C, il faut CHAUD.",
      "attendu": [
       "CHAUD"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 35
       },
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "À 30 °C pile, il faut CHAUD (au moins 30).",
      "attendu": [
       "CHAUD"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 30
       },
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "À 2 °C, il faut FROID.",
      "attendu": [
       "FROID"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 2
       },
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "À 20 °C, il faut OK.",
      "attendu": [
       "OK"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 20
       },
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     }
    ],
    "points": 4,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": []
     }
    },
    "categories": [
     "base",
     "entrees",
     "logique",
     "texte"
    ]
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Dans le calme (bruit 20), il faut l'icône content.",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "son": 20
       },
       "duree": 2000
      }
     },
     {
      "type": "affichages",
      "message": "Dans le vacarme (bruit 200), il faut l'icône fâché.",
      "attendu": [
       "ANGRY"
      ],
      "scenario": {
       "capteurs": {
        "son": 200
       },
       "duree": 2000
      }
     },
     {
      "type": "affichages",
      "message": "Le calme, du bruit, puis le calme : il faut content, fâché, puis content.",
      "attendu": [
       "HAPPY",
       "ANGRY",
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "son": 20
       },
       "duree": 6000,
       "evenements": [
        {
         "t": 2000,
         "capteurs": {
          "son": 200
         }
        },
        {
         "t": 4000,
         "capteurs": {
          "son": 20
         }
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "À 100 tout juste, le bruit ne « dépasse » pas 100 : il faut content.",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "son": 100
       },
       "duree": 2000
      }
     }
    ],
    "points": 4,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "entrees",
     "logique"
    ],
    "capteurs": [
     "son"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "il fait plus de 20 °C OU il fait sombre",
     "il fait 20 °C pile",
     "il fait plus de 20 °C ET il fait sombre"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "blo-04-e1": {
  "titre": "Répéter et compter",
  "module": "blo-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Le cœur ne s'affiche pas trois fois.",
      "attendu": [
       "HEART",
       "HEART",
       "HEART"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut une boucle « répéter ».",
      "contient": "for",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Un seul bloc « montrer l'icône » : c'est la boucle qui répète !",
      "contient": "appel:basic.show_icon",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "boucles"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "La carte doit afficher 0, 1, 2, 3, 4, 5.",
      "attendu": [
       "0",
       "1",
       "2",
       "3",
       "4",
       "5"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle « pour ».",
      "contient": "for-range",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Un seul bloc « montrer nombre ».",
      "contient": "appel:basic.show_number",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "boucles",
     "variables"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "5",
     "4",
     "0"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "répéter 10 fois",
     "tant que",
     "pour index de 0 à 4"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "blo-04-e2": {
  "titre": "Dessiner avec les LED",
  "module": "blo-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "leds",
      "message": "La colonne du milieu n'est pas allumée (et seulement elle).",
      "allumees": [
       "2,0",
       "2,1",
       "2,2",
       "2,3",
       "2,4"
      ],
      "exactes": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle « pour ».",
      "contient": "for-range",
      "min": 1
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "led",
     "boucles",
     "variables"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "leds",
      "message": "La diagonale n'est pas allumée (et seulement elle).",
      "allumees": [
       "0,0",
       "1,1",
       "2,2",
       "3,3",
       "4,4"
      ],
      "exactes": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle « pour ».",
      "contient": "for-range",
      "min": 1
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "led",
     "boucles",
     "variables"
    ]
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 4,
    "tolerance": 0,
    "points": 1
   }
  ]
 },
 "blo-05-e1": {
  "titre": "Lire un logigramme",
  "module": "blo-05",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Ovale",
     "Rectangle",
     "Losange",
     "Parallélogramme"
    ],
    "droite": [
     "Le début ou la fin",
     "Une action",
     "Un test : oui ou non ?",
     "Une entrée ou une sortie"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/logigramme-veilleuse.svg",
    "zones": [
     {
      "x": 50,
      "y": 8.2
     },
     {
      "x": 50,
      "y": 24.6
     },
     {
      "x": 50,
      "y": 46
     },
     {
      "x": 21.2,
      "y": 68
     },
     {
      "x": 78.8,
      "y": 68
     }
    ],
    "etiquettes": [
     "Début",
     "Lire le niveau de lumière",
     "lumière < 50 ?",
     "Allumer la veilleuse",
     "Éteindre la veilleuse",
     "Fin"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 3
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 4,
    "tolerance": 0,
    "points": 1,
    "html": "<p><img class='schema-consigne' src='modules/programmation/contenu/blocs/medias/logigramme-bips.svg' alt='Logigramme : n reçoit 0. Tant que n est plus petit que 4 : jouer un bip, puis n reçoit n + 1. Sinon : fin.'></p>"
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "À 12 °C, il faut l'icône « triste ».",
      "attendu": [
       "SAD"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 12
       },
       "duree": 2000
      }
     },
     {
      "type": "affichages",
      "message": "À 4 °C, il faut l'icône « content ».",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 4
       },
       "duree": 2000
      }
     },
     {
      "type": "affichages",
      "message": "À 8 °C pile, la réponse au test « température > 8 ? » est non : il faut « content ».",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 8
       },
       "duree": 2000
      }
     },
     {
      "type": "structure",
      "message": "La flèche qui remonte est une boucle sans fin : il faut « toujours ».",
      "contient": "appel:basic.forever",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Le losange se traduit par un bloc « si… sinon ».",
      "contient": "if",
      "min": 1
     }
    ],
    "points": 5,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "entrees",
     "logique"
    ],
    "capteurs": [
     "temperature"
    ],
    "html": "<p><img class='schema-consigne' src='modules/programmation/contenu/blocs/medias/logigramme-frigo.svg' alt='Logigramme : lire la température. Si elle est plus grande que 8 : afficher l'icône triste, sinon afficher l'icône content. Puis recommencer.'></p>"
   }
  ]
 },
 "blo-05-e2": {
  "titre": "La chasse aux bugs",
  "module": "blo-05",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Corriger une seule chose",
     "Observer ce que fait le programme",
     "Tester à nouveau",
     "Chercher le bloc responsable",
     "Comparer avec ce qui était prévu"
    ],
    "ordre": [
     1,
     4,
     3,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "Il faut 3, 2, 1 puis la flèche nord, dans cet ordre.",
      "attendu": [
       "3",
       "2",
       "1",
       "NORTH"
      ],
      "exact": true
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "inputs": {
         "CORPS": {
          "block": {
           "type": "mb_montrer_nombre",
           "inputs": {
            "NOMBRE": {
             "shadow": {
              "type": "math_number",
              "fields": {
               "NUM": 2
              }
             }
            }
           },
           "next": {
            "block": {
             "type": "mb_montrer_fleche",
             "fields": {
              "FLECHE": "NORTH"
             },
             "next": {
              "block": {
               "type": "mb_montrer_nombre",
               "inputs": {
                "NOMBRE": {
                 "shadow": {
                  "type": "math_number",
                  "fields": {
                   "NUM": 3
                  }
                 }
                }
               },
               "next": {
                "block": {
                 "type": "mb_montrer_nombre",
                 "inputs": {
                  "NOMBRE": {
                   "shadow": {
                    "type": "math_number",
                    "fields": {
                     "NUM": 1
                    }
                   }
                  }
                 }
                }
               }
              }
             }
            }
           }
          }
         }
        },
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "sons",
      "message": "À 35 °C, l'alarme doit sonner (note Do).",
      "notes": [
       262
      ],
      "scenario": {
       "capteurs": {
        "temperature": 35
       },
       "duree": 1500
      }
     },
     {
      "type": "affichages",
      "message": "À 20 °C, il faut l'icône « oui ».",
      "attendu": [
       "YES"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 20
       },
       "duree": 1500
      }
     },
     {
      "type": "affichages",
      "message": "À 35 °C, la carte ne doit rien afficher : seulement sonner.",
      "attendu": [],
      "exact": true,
      "scenario": {
       "capteurs": {
        "temperature": 35
       },
       "duree": 1500
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_toujours",
        "inputs": {
         "CORPS": {
          "block": {
           "type": "controls_if",
           "inputs": {
            "IF0": {
             "block": {
              "type": "logic_compare",
              "fields": {
               "OP": "LT"
              },
              "inputs": {
               "A": {
                "block": {
                 "type": "mb_temperature"
                }
               },
               "B": {
                "shadow": {
                 "type": "math_number",
                 "fields": {
                  "NUM": 30
                 }
                }
               }
              }
             }
            },
            "DO0": {
             "block": {
              "type": "mb_jouer_note",
              "fields": {
               "NOTE": "C",
               "DUREE": "WHOLE"
              }
             }
            },
            "ELSE": {
             "block": {
              "type": "mb_montrer_icone",
              "fields": {
               "ICONE": "YES"
              }
             }
            }
           },
           "extraState": {
            "hasElse": true
           }
          }
         }
        },
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "entrees",
     "musique",
     "logique"
    ],
    "capteurs": [
     "temperature"
    ]
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "leds",
      "message": "La ligne du milieu n'est pas allumée en entier (5 LED, et seulement elles).",
      "allumees": [
       "0,2",
       "1,2",
       "2,2",
       "3,2",
       "4,2"
      ],
      "exactes": true
     },
     {
      "type": "structure",
      "message": "Garde la boucle « pour ».",
      "contient": "for-range",
      "min": 1
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "inputs": {
         "CORPS": {
          "block": {
           "type": "mb_pour",
           "fields": {
            "VAR": {
             "id": "index"
            }
           },
           "inputs": {
            "FIN": {
             "shadow": {
              "type": "math_number",
              "fields": {
               "NUM": 3
              }
             }
            },
            "CORPS": {
             "block": {
              "type": "mb_allumer",
              "inputs": {
               "X": {
                "block": {
                 "type": "variables_get",
                 "fields": {
                  "VAR": {
                   "id": "index"
                  }
                 }
                }
               },
               "Y": {
                "shadow": {
                 "type": "math_number",
                 "fields": {
                  "NUM": 2
                 }
                }
               }
              }
             }
            }
           }
          }
         }
        },
        "x": 20,
        "y": 20
       }
      ]
     },
     "variables": [
      {
       "name": "index",
       "id": "index"
      }
     ]
    },
    "categories": [
     "base",
     "led",
     "boucles",
     "variables"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Tout effacer et recommencer",
     "Changer des blocs au hasard jusqu'à ce que ça marche",
     "Observer précisément ce qu'il fait et le comparer à ce qui était prévu"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "blo-05-e3": {
  "titre": "Construis ton logigramme",
  "module": "blo-05",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Rectangle : une action",
     "Parallélogramme : entrée ou sortie",
     "Losange : un test"
    ],
    "elements": [
     "score ← score + 1",
     "Lire la température",
     "température > 30 ?",
     "Afficher l'icône « cœur »",
     "n ← 0",
     "n > 0 ?"
    ],
    "solution": [
     0,
     1,
     2,
     1,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "l1",
    "type": "logigramme",
    "langage": "makecode",
    "banque": [
     {
      "id": "lire",
      "texte": "Lire la température",
      "py": "t = input.temperature()",
      "genre": "es"
     },
     {
      "id": "t30",
      "texte": "température > 30 ?",
      "py": "t > 30",
      "genre": "test"
     },
     {
      "id": "t30b",
      "texte": "température < 30 ?",
      "py": "t < 30",
      "genre": "test"
     },
     {
      "id": "crane",
      "texte": "Afficher l'icône « crâne »",
      "py": "basic.show_icon(IconNames.SKULL)",
      "genre": "es"
     },
     {
      "id": "coeur",
      "texte": "Afficher l'icône « cœur »",
      "py": "basic.show_icon(IconNames.HEART)",
      "genre": "es"
     },
     {
      "id": "zero",
      "texte": "température ← 0",
      "py": "t = 0",
      "genre": "action"
     }
    ],
    "verifs": [
     {
      "type": "affichages",
      "message": "À 35 °C, il faut l'icône « crâne ».",
      "attendu": [
       "SKULL"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 35
       },
       "duree": 2500
      }
     },
     {
      "type": "affichages",
      "message": "À 20 °C, il faut l'icône « cœur ».",
      "attendu": [
       "HEART"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 20
       },
       "duree": 2500
      }
     },
     {
      "type": "affichages",
      "message": "À 30 °C pile, la réponse à « température > 30 ? » est Non : il faut le cœur.",
      "attendu": [
       "HEART"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 30
       },
       "duree": 2500
      }
     },
     {
      "type": "symboles",
      "message": "La carte doit surveiller sans arrêt : il faut la boucle « toujours ».",
      "symbole": "toujours",
      "min": 1,
      "garde": true
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie.",
      "garde": true
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "toujours",
       "v": "",
       "corps": [
        {
         "k": "es",
         "v": "lire"
        },
        {
         "k": "si",
         "v": "t30",
         "oui": [
          {
           "k": "es",
           "v": "crane"
          }
         ],
         "non": [
          {
           "k": "es",
           "v": "coeur"
          }
         ]
        }
       ]
      }
     ]
    },
    "points": 3,
    "symboles": [
     "action",
     "es",
     "si",
     "tantque",
     "toujours"
    ],
    "capteurs": [
     "temperature"
    ]
   },
   {
    "id": "l2",
    "type": "logigramme",
    "langage": "makecode",
    "banque": [
     {
      "id": "init",
      "texte": "n ← 3",
      "py": "n = 3",
      "genre": "action"
     },
     {
      "id": "t0",
      "texte": "n > 0 ?",
      "py": "n > 0",
      "genre": "test"
     },
     {
      "id": "t3",
      "texte": "n < 3 ?",
      "py": "n < 3",
      "genre": "test"
     },
     {
      "id": "aff",
      "texte": "Afficher le nombre n",
      "py": "basic.show_number(n)",
      "genre": "es"
     },
     {
      "id": "moins",
      "texte": "n ← n − 1",
      "py": "n -= 1",
      "genre": "action"
     },
     {
      "id": "plus",
      "texte": "n ← n + 1",
      "py": "n += 1",
      "genre": "action"
     },
     {
      "id": "oui",
      "texte": "Afficher l'icône « oui »",
      "py": "basic.show_icon(IconNames.YES)",
      "genre": "es"
     }
    ],
    "verifs": [
     {
      "type": "affichages",
      "message": "La carte doit afficher 3, 2, 1 puis l'icône « oui », et rien d'autre.",
      "attendu": [
       "3",
       "2",
       "1",
       "YES"
      ],
      "exact": true,
      "scenario": {
       "duree": 9000
      }
     },
     {
      "type": "symboles",
      "message": "Il faut une boucle « tant que… ».",
      "symbole": "tantque",
      "min": 1,
      "garde": true
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie.",
      "garde": true
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "action",
       "v": "init"
      },
      {
       "k": "tantque",
       "v": "t0",
       "corps": [
        {
         "k": "es",
         "v": "aff"
        },
        {
         "k": "action",
         "v": "moins"
        }
       ]
      },
      {
       "k": "es",
       "v": "oui"
      }
     ]
    },
    "points": 2
   },
   {
    "id": "l3",
    "type": "logigramme",
    "langage": "makecode",
    "banque": [
     {
      "id": "lire",
      "texte": "Lire la température",
      "py": "t = input.temperature()",
      "genre": "es"
     },
     {
      "id": "t10",
      "texte": "température < 10 ?",
      "py": "t < 10",
      "genre": "test"
     },
     {
      "id": "t30",
      "texte": "température > 30 ?",
      "py": "t > 30",
      "genre": "test"
     },
     {
      "id": "triste",
      "texte": "Afficher l'icône « triste »",
      "py": "basic.show_icon(IconNames.SAD)",
      "genre": "es"
     },
     {
      "id": "crane",
      "texte": "Afficher l'icône « crâne »",
      "py": "basic.show_icon(IconNames.SKULL)",
      "genre": "es"
     },
     {
      "id": "content",
      "texte": "Afficher l'icône « content »",
      "py": "basic.show_icon(IconNames.HAPPY)",
      "genre": "es"
     },
     {
      "id": "zero",
      "texte": "température ← 10",
      "py": "t = 10",
      "genre": "action"
     }
    ],
    "verifs": [
     {
      "type": "affichages",
      "message": "À 5 °C, il faut l'icône « triste ».",
      "attendu": [
       "SAD"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 5
       },
       "duree": 2500
      }
     },
     {
      "type": "affichages",
      "message": "À 35 °C, il faut l'icône « crâne ».",
      "attendu": [
       "SKULL"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 35
       },
       "duree": 2500
      }
     },
     {
      "type": "affichages",
      "message": "À 20 °C, il faut l'icône « content ».",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 20
       },
       "duree": 2500
      }
     },
     {
      "type": "affichages",
      "message": "À 10 °C pile et à 30 °C pile, il faut l'icône « content ».",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 10
       },
       "duree": 2500
      }
     },
     {
      "type": "affichages",
      "message": "À 30 °C pile, il faut l'icône « content ».",
      "attendu": [
       "HAPPY"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 30
       },
       "duree": 2500
      }
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie.",
      "garde": true
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "toujours",
       "v": "",
       "corps": [
        {
         "k": "es",
         "v": "lire"
        },
        {
         "k": "si",
         "v": "t10",
         "oui": [
          {
           "k": "es",
           "v": "triste"
          }
         ],
         "non": [
          {
           "k": "si",
           "v": "t30",
           "oui": [
            {
             "k": "es",
             "v": "crane"
            }
           ],
           "non": [
            {
             "k": "es",
             "v": "content"
            }
           ]
          }
         ]
        }
       ]
      }
     ]
    },
    "points": 4,
    "symboles": [
     "action",
     "es",
     "si",
     "tantque",
     "toujours"
    ],
    "capteurs": [
     "temperature"
    ]
   }
  ]
 },
 "blo-06-e1": {
  "titre": "Compose ta musique",
  "module": "blo-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "sons",
      "message": "Il faut Do, Ré, Mi, dans cet ordre.",
      "notes": [
       262,
       294,
       330
      ]
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "musique"
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "sons",
      "message": "La sirène doit alterner La et Do aigu, 4 fois.",
      "notes": [
       440,
       523,
       440,
       523,
       440,
       523,
       440,
       523
      ]
     },
     {
      "type": "structure",
      "message": "Il faut une boucle « répéter ».",
      "contient": "for",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Deux blocs « jouer la note » suffisent.",
      "contient": "appel:music.play_tone",
      "min": 2,
      "max": 2,
      "garde": true
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "musique",
     "boucles"
    ]
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "sons",
      "message": "Le bouton A doit jouer « power up ».",
      "notes": [
       262,
       330,
       392,
       523
      ],
      "scenario": {
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "sons",
      "message": "Le bouton B doit jouer « power down ».",
      "notes": [
       523,
       392,
       330,
       262,
       196
      ],
      "scenario": {
       "evenements": [
        {
         "t": 200,
         "bouton": "B"
        }
       ]
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": []
     }
    },
    "categories": [
     "base",
     "entrees",
     "musique"
    ]
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 500,
    "tolerance": 0,
    "points": 1,
    "unite": "ms"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le La",
     "Ils sont pareils",
     "Le Do aigu"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "blo-06-e2": {
  "titre": "Deux cartes qui se parlent",
  "module": "blo-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "radio",
      "message": "A puis B doit envoyer 1 puis 2, sur le groupe 7.",
      "envoye": [
       "1",
       "2"
      ],
      "groupe": 7,
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        },
        {
         "t": 900,
         "bouton": "B"
        }
       ]
      }
     },
     {
      "type": "structure",
      "message": "Il faut régler le groupe radio au démarrage.",
      "contient": "appel:radio.set_group",
      "min": 1
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "entrees",
     "radio"
    ],
    "radio": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "affichages",
      "message": "À la réception de 1, il faut le cœur.",
      "attendu": [
       "HEART"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "radio": 1,
         "groupe": 7
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "À la réception de 2, il faut l'icône « non ».",
      "attendu": [
       "NO"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "radio": 2,
         "groupe": 7
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "Un message d'un AUTRE groupe ne doit pas être reçu : règle bien le groupe 7.",
      "attendu": [
       "HEART"
      ],
      "exact": true,
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "radio": 2,
         "groupe": 3
        },
        {
         "t": 900,
         "radio": 1,
         "groupe": 7
        }
       ]
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "logique",
     "radio"
    ],
    "radio": true
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "radio",
      "message": "Secouer doit envoyer le texte SOS.",
      "envoye": [
       "SOS"
      ],
      "groupe": 7,
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "geste": "secouer"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "Un texte reçu (« ALLO ») doit défiler sur la carte.",
      "attendu": [
       "ALLO"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "radio": "ALLO",
         "groupe": 7
        }
       ]
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "categories": [
     "base",
     "entrees",
     "radio"
    ],
    "radio": true
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Chaque carte reçoit aussi les messages de l'autre équipe",
     "Rien de spécial",
     "Les cartes s'éteignent"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Oui, seul le destinataire peut le lire",
     "Non : toute carte réglée sur le même groupe peut l'écouter",
     "Oui, grâce au numéro de groupe"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "blo-07-e1": {
  "titre": "Premiers tours de roue",
  "module": "blo-07",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "rover",
      "message": "Le rover n'atteint pas la zone d'arrivée.",
      "zone": "arrivee",
      "scenario": {
       "arene": {
        "l": 200,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "zones": [
         {
          "id": "arrivee",
          "nom": "Arrivée",
          "x": 120,
          "y": 75,
          "r": 15
         }
        ]
       }
      }
     },
     {
      "type": "rover",
      "message": "Le rover ne s'arrête pas à la fin.",
      "arret": true,
      "scenario": {
       "arene": {
        "l": 200,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "zones": [
         {
          "id": "arrivee",
          "nom": "Arrivée",
          "x": 120,
          "y": 75,
          "r": 15
         }
        ]
       }
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "arene": {
      "l": 200,
      "h": 150,
      "depart": {
       "x": 20,
       "y": 75,
       "cap": 0
      },
      "zones": [
       {
        "id": "arrivee",
        "nom": "Arrivée",
        "x": 120,
        "y": 75,
        "r": 15
       }
      ]
     }
    },
    "categories": [
     "base",
     "rover"
    ],
    "medailles": {
     "or": 1700,
     "argent": 2400
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "rover",
      "message": "Le rover ne s'arrête pas près du mur (mur à 1,5 m).",
      "zone": "pres-du-mur",
      "arret": true,
      "scenario": {
       "arene": {
        "l": 220,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 170,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "pres-du-mur",
          "nom": "Stop ici",
          "x": 150,
          "y": 75,
          "r": 13
         }
        ]
       },
       "duree": 12000
      }
     },
     {
      "type": "rover",
      "message": "Le rover touche le mur.",
      "sansCollision": true,
      "scenario": {
       "arene": {
        "l": 220,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 170,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "pres-du-mur",
          "nom": "Stop ici",
          "x": 150,
          "y": 75,
          "r": 13
         }
        ]
       },
       "duree": 12000
      }
     },
     {
      "type": "rover",
      "message": "Avec le mur plus près (1 m), le rover ne s'arrête pas devant lui : utilise le capteur de distance, pas un temps fixe.",
      "zone": "pres-du-mur",
      "arret": true,
      "sansCollision": true,
      "scenario": {
       "arene": {
        "l": 220,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 120,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "pres-du-mur",
          "nom": "Stop ici",
          "x": 100,
          "y": 75,
          "r": 13
         }
        ]
       },
       "duree": 12000
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "arene": {
      "l": 220,
      "h": 150,
      "depart": {
       "x": 20,
       "y": 75,
       "cap": 0
      },
      "murs": [
       {
        "x": 170,
        "y": 20,
        "l": 10,
        "h": 110
       }
      ],
      "zones": [
       {
        "id": "pres-du-mur",
        "nom": "Stop ici",
        "x": 150,
        "y": 75,
        "r": 13
       }
      ]
     },
     "duree": 12000
    },
    "categories": [
     "base",
     "logique",
     "rover"
    ],
    "medailles": {
     "or": 2300,
     "argent": 3600
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il tourne vers la gauche en avançant",
     "Il tourne vers la droite en avançant",
     "Il recule"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 5,
    "tolerance": 0,
    "points": 1,
    "unite": "s"
   }
  ]
 },
 "blo-07-e2": {
  "titre": "Virages, freinage et ligne",
  "module": "blo-07",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "rover",
      "message": "Le rover ne passe pas par le virage puis par l'arrivée.",
      "zones": [
       "virage",
       "arrivee"
      ],
      "scenario": {
       "arene": {
        "l": 200,
        "h": 180,
        "depart": {
         "x": 30,
         "y": 40,
         "cap": 0
        },
        "murs": [
         {
          "x": 0,
          "y": 80,
          "l": 110,
          "h": 100
         }
        ],
        "zones": [
         {
          "id": "virage",
          "nom": "Virage",
          "x": 155,
          "y": 40,
          "r": 18
         },
         {
          "id": "arrivee",
          "nom": "Arrivée",
          "x": 155,
          "y": 145,
          "r": 16
         }
        ]
       },
       "duree": 15000
      }
     },
     {
      "type": "rover",
      "message": "Le rover touche un mur.",
      "sansCollision": true,
      "scenario": {
       "arene": {
        "l": 200,
        "h": 180,
        "depart": {
         "x": 30,
         "y": 40,
         "cap": 0
        },
        "murs": [
         {
          "x": 0,
          "y": 80,
          "l": 110,
          "h": 100
         }
        ],
        "zones": [
         {
          "id": "virage",
          "nom": "Virage",
          "x": 155,
          "y": 40,
          "r": 18
         },
         {
          "id": "arrivee",
          "nom": "Arrivée",
          "x": 155,
          "y": 145,
          "r": 16
         }
        ]
       },
       "duree": 15000
      }
     },
     {
      "type": "rover",
      "message": "Le rover ne s'arrête pas à la fin.",
      "arret": true,
      "scenario": {
       "arene": {
        "l": 200,
        "h": 180,
        "depart": {
         "x": 30,
         "y": 40,
         "cap": 0
        },
        "murs": [
         {
          "x": 0,
          "y": 80,
          "l": 110,
          "h": 100
         }
        ],
        "zones": [
         {
          "id": "virage",
          "nom": "Virage",
          "x": 155,
          "y": 40,
          "r": 18
         },
         {
          "id": "arrivee",
          "nom": "Arrivée",
          "x": 155,
          "y": 145,
          "r": 16
         }
        ]
       },
       "duree": 15000
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "arene": {
      "l": 200,
      "h": 180,
      "depart": {
       "x": 30,
       "y": 40,
       "cap": 0
      },
      "murs": [
       {
        "x": 0,
        "y": 80,
        "l": 110,
        "h": 100
       }
      ],
      "zones": [
       {
        "id": "virage",
        "nom": "Virage",
        "x": 155,
        "y": 40,
        "r": 18
       },
       {
        "id": "arrivee",
        "nom": "Arrivée",
        "x": 155,
        "y": 145,
        "r": 16
       }
      ]
     },
     "duree": 15000
    },
    "categories": [
     "base",
     "rover"
    ],
    "medailles": {
     "or": 4500,
     "argent": 6000
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "rover",
      "message": "Le rover ne s'arrête pas sur le quai.",
      "arretDans": "quai",
      "scenario": {
       "arene": {
        "l": 240,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 200,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "quai",
          "nom": "Quai",
          "x": 165,
          "y": 75,
          "r": 6
         }
        ]
       },
       "duree": 12000
      }
     },
     {
      "type": "rover",
      "message": "Le rover touche le mur.",
      "sansCollision": true,
      "scenario": {
       "arene": {
        "l": 240,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 200,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "quai",
          "nom": "Quai",
          "x": 165,
          "y": 75,
          "r": 6
         }
        ]
       },
       "duree": 12000
      }
     },
     {
      "type": "rover",
      "message": "Avec le mur plus près, le rover ne s'arrête pas sur le quai : utilise le capteur de distance.",
      "arretDans": "quai",
      "sansCollision": true,
      "scenario": {
       "arene": {
        "l": 240,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 150,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "quai",
          "nom": "Quai",
          "x": 115,
          "y": 75,
          "r": 6
         }
        ]
       },
       "duree": 12000
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "arene": {
      "l": 240,
      "h": 150,
      "depart": {
       "x": 20,
       "y": 75,
       "cap": 0
      },
      "murs": [
       {
        "x": 200,
        "y": 20,
        "l": 10,
        "h": 110
       }
      ],
      "zones": [
       {
        "id": "quai",
        "nom": "Quai",
        "x": 165,
        "y": 75,
        "r": 6
       }
      ]
     },
     "duree": 12000
    },
    "categories": [
     "base",
     "logique",
     "rover"
    ],
    "medailles": {
     "or": 2700,
     "argent": 3900
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "rover",
      "message": "Le rover n'arrive pas au bout de la première piste.",
      "zone": "fin",
      "ligneMin": 55,
      "scenario": {
       "arene": {
        "l": 240,
        "h": 160,
        "depart": {
         "x": 20,
         "y": 120,
         "cap": 0
        },
        "piste": [
         [
          20,
          120
         ],
         [
          110,
          120
         ],
         [
          160,
          70
         ],
         [
          220,
          70
         ]
        ],
        "largeurPiste": 3,
        "zones": [
         {
          "id": "fin",
          "nom": "Bout de la piste",
          "x": 215,
          "y": 70,
          "r": 12
         }
        ]
       },
       "duree": 15000
      }
     },
     {
      "type": "rover",
      "message": "Le rover n'arrive pas au bout de la deuxième piste.",
      "zone": "fin",
      "ligneMin": 55,
      "scenario": {
       "arene": {
        "l": 240,
        "h": 160,
        "depart": {
         "x": 20,
         "y": 40,
         "cap": 0
        },
        "piste": [
         [
          20,
          40
         ],
         [
          100,
          40
         ],
         [
          150,
          100
         ],
         [
          220,
          100
         ]
        ],
        "largeurPiste": 3,
        "zones": [
         {
          "id": "fin",
          "nom": "Bout de la piste",
          "x": 215,
          "y": 100,
          "r": 12
         }
        ]
       },
       "duree": 15000
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "arene": {
      "l": 240,
      "h": 160,
      "depart": {
       "x": 20,
       "y": 120,
       "cap": 0
      },
      "piste": [
       [
        20,
        120
       ],
       [
        110,
        120
       ],
       [
        160,
        70
       ],
       [
        220,
        70
       ]
      ],
      "largeurPiste": 3,
      "zones": [
       {
        "id": "fin",
        "nom": "Bout de la piste",
        "x": 215,
        "y": 70,
        "r": 12
       }
      ]
     },
     "duree": 15000
    },
    "categories": [
     "base",
     "logique",
     "variables",
     "rover"
    ],
    "medailles": {
     "or": 8200,
     "argent": 9100
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il prend une photo du mur",
     "Il touche le mur avec une antenne",
     "Il envoie un son très aigu et mesure le temps que met l'écho à revenir"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "blo-08-e1": {
  "titre": "Premier vol",
  "module": "blo-08",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Avancer de 100 cm",
     "Armer les moteurs",
     "Atterrir",
     "Décoller"
    ],
    "ordre": [
     1,
     3,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Gaz",
     "Tangage",
     "Roulis",
     "Lacet"
    ],
    "droite": [
     "Monter ou descendre",
     "Avancer ou reculer",
     "Glisser à gauche ou à droite",
     "Pivoter sur place"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "drone",
      "message": "Le drone ne passe pas par la balise.",
      "balises": [
       "balise"
      ],
      "scenario": {
       "espace": {
        "l": 400,
        "h": 240,
        "depart": {
         "x": 60,
         "y": 120
        },
        "plafond": 220,
        "balises": [
         {
          "id": "balise",
          "nom": "Balise",
          "x": 210,
          "y": 120,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 360,
         "y": 120,
         "r": 30
        }
       },
       "duree": 20000
      }
     },
     {
      "type": "drone",
      "message": "Le drone ne se pose pas sur la piste.",
      "pose": true,
      "surPiste": {
       "x": 360,
       "y": 120,
       "r": 30
      },
      "scenario": {
       "espace": {
        "l": 400,
        "h": 240,
        "depart": {
         "x": 60,
         "y": 120
        },
        "plafond": 220,
        "balises": [
         {
          "id": "balise",
          "nom": "Balise",
          "x": 210,
          "y": 120,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 360,
         "y": 120,
         "r": 30
        }
       },
       "duree": 20000
      }
     },
     {
      "type": "drone",
      "message": "Le drone s'est écrasé.",
      "sansCrash": true,
      "scenario": {
       "espace": {
        "l": 400,
        "h": 240,
        "depart": {
         "x": 60,
         "y": 120
        },
        "plafond": 220,
        "balises": [
         {
          "id": "balise",
          "nom": "Balise",
          "x": 210,
          "y": 120,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 360,
         "y": 120,
         "r": 30
        }
       },
       "duree": 20000
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "espace": {
      "l": 400,
      "h": 240,
      "depart": {
       "x": 60,
       "y": 120
      },
      "plafond": 220,
      "balises": [
       {
        "id": "balise",
        "nom": "Balise",
        "x": 210,
        "y": 120,
        "z": 80,
        "r": 25
       }
      ],
      "piste": {
       "x": 360,
       "y": 120,
       "r": 30
      }
     },
     "duree": 20000
    },
    "categories": [
     "base",
     "drone"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Pour charger la batterie",
     "Pour allumer la caméra",
     "C'est une sécurité : il ne démarre pas par accident"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Bon réflexe",
     "Danger"
    ],
    "elements": [
     "Attacher ses cheveux longs",
     "Rattraper le drone en vol avec la main",
     "Voler dans un espace dégagé",
     "Faire décoller le drone près des visages",
     "Vérifier la batterie avant le vol"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0
    ],
    "points": 3
   }
  ]
 },
 "blo-08-e2": {
  "titre": "Plans de vol",
  "module": "blo-08",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "drone",
      "message": "Le drone ne passe pas par la balise 1 puis par la balise 2.",
      "balises": [
       "b1",
       "b2"
      ],
      "scenario": {
       "espace": {
        "l": 400,
        "h": 240,
        "depart": {
         "x": 50,
         "y": 120
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 150,
          "y": 60,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 250,
          "y": 180,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 350,
         "y": 120,
         "r": 30
        }
       },
       "duree": 30000
      }
     },
     {
      "type": "drone",
      "message": "Le drone ne se pose pas sur la piste.",
      "pose": true,
      "surPiste": {
       "x": 350,
       "y": 120,
       "r": 30
      },
      "scenario": {
       "espace": {
        "l": 400,
        "h": 240,
        "depart": {
         "x": 50,
         "y": 120
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 150,
          "y": 60,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 250,
          "y": 180,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 350,
         "y": 120,
         "r": 30
        }
       },
       "duree": 30000
      }
     },
     {
      "type": "drone",
      "message": "Le drone s'est écrasé.",
      "sansCrash": true,
      "scenario": {
       "espace": {
        "l": 400,
        "h": 240,
        "depart": {
         "x": 50,
         "y": 120
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 150,
          "y": 60,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 250,
          "y": 180,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 350,
         "y": 120,
         "r": 30
        }
       },
       "duree": 30000
      }
     }
    ],
    "points": 3,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "espace": {
      "l": 400,
      "h": 240,
      "depart": {
       "x": 50,
       "y": 120
      },
      "plafond": 220,
      "balises": [
       {
        "id": "b1",
        "nom": "Balise 1",
        "x": 150,
        "y": 60,
        "z": 80,
        "r": 25
       },
       {
        "id": "b2",
        "nom": "Balise 2",
        "x": 250,
        "y": 180,
        "z": 80,
        "r": 25
       }
      ],
      "piste": {
       "x": 350,
       "y": 120,
       "r": 30
      }
     },
     "duree": 30000
    },
    "categories": [
     "base",
     "drone"
    ],
    "medailles": {
     "or": 12500,
     "argent": 14300
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "blocs",
    "verifs": [
     {
      "type": "drone",
      "message": "Le drone ne se pose pas sur la piste.",
      "pose": true,
      "surPiste": {
       "x": 340,
       "y": 120,
       "r": 30
      },
      "scenario": {
       "espace": {
        "l": 400,
        "h": 240,
        "depart": {
         "x": 60,
         "y": 120
        },
        "plafond": 220,
        "obstacles": [
         {
          "x": 190,
          "y": 40,
          "l": 20,
          "h": 160,
          "z": 110
         }
        ],
        "piste": {
         "x": 340,
         "y": 120,
         "r": 30
        }
       },
       "duree": 30000
      }
     },
     {
      "type": "drone",
      "message": "Le drone s'est écrasé.",
      "sansCrash": true,
      "scenario": {
       "espace": {
        "l": 400,
        "h": 240,
        "depart": {
         "x": 60,
         "y": 120
        },
        "plafond": 220,
        "obstacles": [
         {
          "x": 190,
          "y": 40,
          "l": 20,
          "h": 160,
          "z": 110
         }
        ],
        "piste": {
         "x": 340,
         "y": 120,
         "r": 30
        }
       },
       "duree": 30000
      }
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "mb_au_demarrage",
        "x": 20,
        "y": 20
       },
       {
        "type": "mb_toujours",
        "x": 320,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "espace": {
      "l": 400,
      "h": 240,
      "depart": {
       "x": 60,
       "y": 120
      },
      "plafond": 220,
      "obstacles": [
       {
        "x": 190,
        "y": 40,
        "l": 20,
        "h": 160,
        "z": 110
       }
      ],
      "piste": {
       "x": 340,
       "y": 120,
       "r": 30
      }
     },
     "duree": 30000
    },
    "categories": [
     "base",
     "drone"
    ],
    "medailles": {
     "or": 10500,
     "argent": 11500
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il s'écrase : trop haut",
     "Il traverse le plafond",
     "Il redescend tout seul"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 110,
    "tolerance": 0,
    "points": 1,
    "unite": "cm"
   }
  ]
 },
 "blo-09-e1": {
  "titre": "Préparer la mission",
  "module": "blo-09",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "1. Préparation",
     "2. Développement",
     "3. Clôture"
    ],
    "elements": [
     "Fixer l'objectif final",
     "Programmer le rover",
     "Présenter le rover à la classe",
     "Répartir les tâches",
     "Tester sur la piste et corriger",
     "Faire le bilan du projet"
    ],
    "solution": [
     0,
     1,
     2,
     0,
     1,
     2
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Faire le meilleur rover possible",
     "Bien travailler en équipe",
     "À la séance 6, le rover s'arrête seul à moins de 15 cm de l'obstacle"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Objectif final",
     "Objectif opérationnel"
    ],
    "elements": [
     "À la séance 6, livrer un rover qui roule seul jusqu'au quai et s'arrête devant l'obstacle",
     "Le rover est monté et ses capteurs répondent",
     "Le rover s'arrête à moins de 15 cm d'un obstacle",
     "La présentation est prête"
    ],
    "solution": [
     0,
     1,
     1,
     1
    ],
    "points": 2
   },
   {
    "id": "c3",
    "type": "classer",
    "categories": [
     "Ressource humaine",
     "Ressource matérielle",
     "Temps"
    ],
    "elements": [
     "Tom, qui sait monter un robot",
     "Le rover et ses piles",
     "Les 6 séances du projet",
     "Léa, qui programme vite",
     "La piste d'essai"
    ],
    "solution": [
     0,
     1,
     2,
     0,
     1
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "projet",
    "points": 3,
    "membres": [
     {
      "id": "lea",
      "nom": "Léa",
      "icone": "👩‍🚀",
      "atouts": [
       "programmation",
       "logique"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🧑‍🔧",
      "atouts": [
       "mécanique",
       "programmation"
      ]
     },
     {
      "id": "ines",
      "nom": "Inès",
      "icone": "👩‍🎨",
      "atouts": [
       "rédaction",
       "dessin"
      ]
     },
     {
      "id": "noa",
      "nom": "Noa",
      "icone": "🧑‍💼",
      "atouts": [
       "organisation",
       "expression orale"
      ]
     }
    ],
    "taches": [
     {
      "id": "a",
      "nom": "Monter le rover",
      "duree": 1,
      "atout": "mécanique"
     },
     {
      "id": "b",
      "nom": "Dessiner le logigramme",
      "duree": 1,
      "atout": "logique"
     },
     {
      "id": "c",
      "nom": "Programmer la route jusqu'au quai",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "a",
       "b"
      ]
     },
     {
      "id": "d",
      "nom": "Programmer l'arrêt devant l'obstacle",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "a",
       "b"
      ]
     },
     {
      "id": "e",
      "nom": "Tester sur la piste et corriger",
      "duree": 1,
      "apres": [
       "c",
       "d"
      ]
     },
     {
      "id": "f",
      "nom": "Préparer la présentation",
      "duree": 2,
      "atout": "rédaction"
     },
     {
      "id": "g",
      "nom": "Présenter le rover à la classe",
      "duree": 1,
      "atout": "expression orale",
      "apres": [
       "e",
       "f"
      ]
     }
    ],
    "verifs": [
     {
      "type": "attribuees",
      "message": "Il reste des tâches sans responsable."
     },
     {
      "type": "atouts",
      "message": "Un responsable n'a pas l'atout utile à sa tâche : regarde les atouts sous chaque prénom."
     },
     {
      "type": "equilibre",
      "message": "La charge n'est pas équilibrée : regarde les jauges de l'équipe.",
      "ecart": 1
     }
    ],
    "solution": {
     "taches": {
      "a": {
       "phase": null,
       "qui": "tom",
       "seance": null,
       "etat": "afaire"
      },
      "b": {
       "phase": null,
       "qui": "lea",
       "seance": null,
       "etat": "afaire"
      },
      "c": {
       "phase": null,
       "qui": "lea",
       "seance": null,
       "etat": "afaire"
      },
      "d": {
       "phase": null,
       "qui": "tom",
       "seance": null,
       "etat": "afaire"
      },
      "e": {
       "phase": null,
       "qui": "noa",
       "seance": null,
       "etat": "afaire"
      },
      "f": {
       "phase": null,
       "qui": "ines",
       "seance": null,
       "etat": "afaire"
      },
      "g": {
       "phase": null,
       "qui": "noa",
       "seance": null,
       "etat": "afaire"
      }
     },
     "journal": []
    },
    "champs": [
     "qui"
    ],
    "seances": 6,
    "vues": [
     "taches"
    ],
    "nomProjet": "Mission rover",
    "html": "<div class='cahier-charges'><p><strong>La mission de l'équipe Orion</strong></p><p>En 6 séances, livrer un rover qui roule seul jusqu'au quai, s'arrête à moins de 15 cm de l'obstacle sans le toucher, et le présenter à la classe.</p></div>"
   },
   {
    "id": "p2",
    "type": "projet",
    "points": 4,
    "membres": [
     {
      "id": "lea",
      "nom": "Léa",
      "icone": "👩‍🚀",
      "atouts": [
       "programmation",
       "logique"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🧑‍🔧",
      "atouts": [
       "mécanique",
       "programmation"
      ]
     },
     {
      "id": "ines",
      "nom": "Inès",
      "icone": "👩‍🎨",
      "atouts": [
       "rédaction",
       "dessin"
      ]
     },
     {
      "id": "noa",
      "nom": "Noa",
      "icone": "🧑‍💼",
      "atouts": [
       "organisation",
       "expression orale"
      ]
     }
    ],
    "taches": [
     {
      "id": "a",
      "nom": "Monter le rover",
      "duree": 1,
      "atout": "mécanique"
     },
     {
      "id": "b",
      "nom": "Dessiner le logigramme",
      "duree": 1,
      "atout": "logique"
     },
     {
      "id": "c",
      "nom": "Programmer la route jusqu'au quai",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "a",
       "b"
      ]
     },
     {
      "id": "d",
      "nom": "Programmer l'arrêt devant l'obstacle",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "a",
       "b"
      ]
     },
     {
      "id": "e",
      "nom": "Tester sur la piste et corriger",
      "duree": 1,
      "apres": [
       "c",
       "d"
      ]
     },
     {
      "id": "f",
      "nom": "Préparer la présentation",
      "duree": 2,
      "atout": "rédaction"
     },
     {
      "id": "g",
      "nom": "Présenter le rover à la classe",
      "duree": 1,
      "atout": "expression orale",
      "apres": [
       "e",
       "f"
      ]
     }
    ],
    "verifs": [
     {
      "type": "planifie",
      "message": "Il reste des tâches hors du planning."
     },
     {
      "type": "ordre",
      "message": "Une tâche commence avant la fin d'une tâche qu'elle attend (⛓)."
     },
     {
      "type": "sansChevauchement",
      "message": "Un membre a deux tâches à la même séance : regarde le tableau « Qui travaille à chaque séance ? »."
     },
     {
      "type": "delai",
      "message": "Le projet dépasse la séance 6.",
      "max": 6
     }
    ],
    "solution": {
     "taches": {
      "a": {
       "phase": null,
       "qui": "tom",
       "seance": 1,
       "etat": "afaire"
      },
      "b": {
       "phase": null,
       "qui": "lea",
       "seance": 1,
       "etat": "afaire"
      },
      "c": {
       "phase": null,
       "qui": "lea",
       "seance": 2,
       "etat": "afaire"
      },
      "d": {
       "phase": null,
       "qui": "tom",
       "seance": 2,
       "etat": "afaire"
      },
      "e": {
       "phase": null,
       "qui": "noa",
       "seance": 4,
       "etat": "afaire"
      },
      "f": {
       "phase": null,
       "qui": "ines",
       "seance": 1,
       "etat": "afaire"
      },
      "g": {
       "phase": null,
       "qui": "noa",
       "seance": 5,
       "etat": "afaire"
      }
     },
     "journal": []
    },
    "depart": {
     "taches": {
      "a": {
       "qui": "tom"
      },
      "b": {
       "qui": "lea"
      },
      "c": {
       "qui": "lea"
      },
      "d": {
       "qui": "tom"
      },
      "e": {
       "qui": "noa"
      },
      "f": {
       "qui": "ines"
      },
      "g": {
       "qui": "noa"
      }
     },
     "journal": []
    },
    "seances": 6,
    "vues": [
     "planning"
    ],
    "nomProjet": "Mission rover",
    "html": "<div class='cahier-charges'><p><strong>La mission de l'équipe Orion</strong></p><p>En 6 séances, livrer un rover qui roule seul jusqu'au quai, s'arrête à moins de 15 cm de l'obstacle sans le toucher, et le présenter à la classe.</p></div>"
   }
  ]
 },
 "blo-09-e2": {
  "titre": "Mener la mission jusqu'au bout",
  "module": "blo-09",
  "taches": [
   {
    "id": "l1",
    "type": "logigramme",
    "langage": "makecode",
    "banque": [
     {
      "id": "lire",
      "texte": "Lire la distance de l'obstacle",
      "py": "d = rover.distance()",
      "genre": "es"
     },
     {
      "id": "t20",
      "texte": "distance < 20 ?",
      "py": "d < 20",
      "genre": "test"
     },
     {
      "id": "t20b",
      "texte": "distance > 20 ?",
      "py": "d > 20",
      "genre": "test"
     },
     {
      "id": "stop",
      "texte": "Arrêter le rover",
      "py": "rover.arreter()",
      "genre": "action"
     },
     {
      "id": "go",
      "texte": "Avancer à 40 %",
      "py": "rover.avancer(40)",
      "genre": "action"
     },
     {
      "id": "oui",
      "texte": "Afficher l'icône « oui »",
      "py": "basic.show_icon(IconNames.YES)",
      "genre": "es"
     },
     {
      "id": "recule",
      "texte": "Reculer à 40 %",
      "py": "rover.reculer(40)",
      "genre": "action"
     }
    ],
    "verifs": [
     {
      "type": "rover",
      "message": "Le rover ne s'arrête pas près de l'obstacle.",
      "zone": "pres-du-mur",
      "arret": true,
      "scenario": {
       "arene": {
        "l": 220,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 170,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "pres-du-mur",
          "nom": "Stop ici",
          "x": 150,
          "y": 75,
          "r": 13
         }
        ]
       },
       "duree": 12000
      }
     },
     {
      "type": "affichages",
      "message": "Une fois arrêté, le rover doit afficher l'icône « oui ».",
      "attendu": [
       "YES"
      ],
      "scenario": {
       "arene": {
        "l": 220,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 170,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "pres-du-mur",
          "nom": "Stop ici",
          "x": 150,
          "y": 75,
          "r": 13
         }
        ]
       },
       "duree": 12000
      }
     },
     {
      "type": "rover",
      "message": "Avec l'obstacle plus près, le rover ne s'arrête pas devant lui.",
      "zone": "pres-du-mur",
      "arret": true,
      "sansCollision": true,
      "scenario": {
       "arene": {
        "l": 220,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 120,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "pres-du-mur",
          "nom": "Stop ici",
          "x": 100,
          "y": 75,
          "r": 13
         }
        ]
       },
       "duree": 12000
      }
     },
     {
      "type": "symboles",
      "message": "Le rover doit surveiller l'obstacle sans arrêt : il faut la boucle « toujours ».",
      "symbole": "toujours",
      "min": 1,
      "garde": true
     },
     {
      "type": "rover",
      "message": "Le rover touche l'obstacle.",
      "sansCollision": true,
      "garde": true,
      "scenario": {
       "arene": {
        "l": 220,
        "h": 150,
        "depart": {
         "x": 20,
         "y": 75,
         "cap": 0
        },
        "murs": [
         {
          "x": 170,
          "y": 20,
          "l": 10,
          "h": 110
         }
        ],
        "zones": [
         {
          "id": "pres-du-mur",
          "nom": "Stop ici",
          "x": 150,
          "y": 75,
          "r": 13
         }
        ]
       },
       "duree": 12000
      }
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie.",
      "garde": true
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "toujours",
       "v": "",
       "corps": [
        {
         "k": "es",
         "v": "lire"
        },
        {
         "k": "si",
         "v": "t20",
         "oui": [
          {
           "k": "action",
           "v": "stop"
          },
          {
           "k": "es",
           "v": "oui"
          }
         ],
         "non": [
          {
           "k": "action",
           "v": "go"
          }
         ]
        }
       ]
      }
     ]
    },
    "points": 4,
    "symboles": [
     "action",
     "es",
     "si",
     "tantque",
     "toujours"
    ],
    "monde": {
     "arene": {
      "l": 220,
      "h": 150,
      "depart": {
       "x": 20,
       "y": 75,
       "cap": 0
      },
      "murs": [
       {
        "x": 170,
        "y": 20,
        "l": 10,
        "h": 110
       }
      ],
      "zones": [
       {
        "id": "pres-du-mur",
        "nom": "Stop ici",
        "x": 150,
        "y": 75,
        "r": 13
       }
      ]
     },
     "duree": 12000
    }
   },
   {
    "id": "p1",
    "type": "projet",
    "points": 4,
    "membres": [
     {
      "id": "lea",
      "nom": "Léa",
      "icone": "👩‍🚀",
      "atouts": [
       "programmation",
       "logique"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🧑‍🔧",
      "atouts": [
       "mécanique",
       "programmation"
      ]
     },
     {
      "id": "ines",
      "nom": "Inès",
      "icone": "👩‍🎨",
      "atouts": [
       "rédaction",
       "dessin"
      ]
     },
     {
      "id": "noa",
      "nom": "Noa",
      "icone": "🧑‍💼",
      "atouts": [
       "organisation",
       "expression orale"
      ]
     }
    ],
    "taches": [
     {
      "id": "a",
      "nom": "Monter le rover",
      "duree": 1,
      "atout": "mécanique"
     },
     {
      "id": "b",
      "nom": "Dessiner le logigramme",
      "duree": 1,
      "atout": "logique"
     },
     {
      "id": "c",
      "nom": "Programmer la route jusqu'au quai",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "a",
       "b"
      ]
     },
     {
      "id": "d",
      "nom": "Programmer l'arrêt devant l'obstacle",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "a",
       "b"
      ]
     },
     {
      "id": "e",
      "nom": "Tester sur la piste et corriger",
      "duree": 1,
      "apres": [
       "c",
       "d"
      ]
     },
     {
      "id": "f",
      "nom": "Préparer la présentation",
      "duree": 2,
      "atout": "rédaction"
     },
     {
      "id": "g",
      "nom": "Présenter le rover à la classe",
      "duree": 1,
      "atout": "expression orale",
      "apres": [
       "e",
       "f"
      ]
     }
    ],
    "verifs": [
     {
      "type": "etat",
      "message": "Le montage du rover est terminé.",
      "tache": "a",
      "etat": "fini"
     },
     {
      "type": "etat",
      "message": "Le logigramme est terminé.",
      "tache": "b",
      "etat": "fini"
     },
     {
      "type": "etat",
      "message": "La route jusqu'au quai est en cours.",
      "tache": "c",
      "etat": "encours"
     },
     {
      "type": "etat",
      "message": "L'arrêt devant l'obstacle est terminé.",
      "tache": "d",
      "etat": "fini"
     },
     {
      "type": "etat",
      "message": "La présentation est en cours.",
      "tache": "f",
      "etat": "encours"
     },
     {
      "type": "etat",
      "message": "Les tests n'ont pas commencé : la tâche E reste « à faire ».",
      "tache": "e",
      "etat": "afaire"
     },
     {
      "type": "etat",
      "message": "La présentation à la classe n'a pas encore eu lieu.",
      "tache": "g",
      "etat": "afaire"
     },
     {
      "type": "note",
      "message": "Le journal n'a pas de note « Problème rencontré » liée à la tâche C.",
      "genre": "probleme",
      "tache": "c",
      "longueur": 10
     },
     {
      "type": "note",
      "message": "Le journal n'a pas de note « État d'avancement ».",
      "genre": "avancement",
      "longueur": 10
     }
    ],
    "solution": {
     "taches": {
      "a": {
       "phase": null,
       "qui": "tom",
       "seance": 1,
       "etat": "fini"
      },
      "b": {
       "phase": null,
       "qui": "lea",
       "seance": 1,
       "etat": "fini"
      },
      "c": {
       "phase": null,
       "qui": "lea",
       "seance": 2,
       "etat": "encours"
      },
      "d": {
       "phase": null,
       "qui": "tom",
       "seance": 2,
       "etat": "fini"
      },
      "e": {
       "phase": null,
       "qui": "noa",
       "seance": 4,
       "etat": "afaire"
      },
      "f": {
       "phase": null,
       "qui": "ines",
       "seance": 1,
       "etat": "encours"
      },
      "g": {
       "phase": null,
       "qui": "noa",
       "seance": 5,
       "etat": "afaire"
      }
     },
     "journal": [
      {
       "genre": "probleme",
       "tache": "c",
       "texte": "Le rover dévie vers la gauche sur la route du quai."
      },
      {
       "genre": "avancement",
       "tache": "",
       "texte": "Séance 4 : 3 tâches terminées sur 7, 2 en cours."
      }
     ]
    },
    "depart": {
     "taches": {
      "a": {
       "qui": "tom",
       "seance": 1
      },
      "b": {
       "qui": "lea",
       "seance": 1
      },
      "c": {
       "qui": "lea",
       "seance": 2
      },
      "d": {
       "qui": "tom",
       "seance": 2
      },
      "e": {
       "qui": "noa",
       "seance": 4
      },
      "f": {
       "qui": "ines",
       "seance": 1
      },
      "g": {
       "qui": "noa",
       "seance": 5
      }
     },
     "journal": []
    },
    "champs": [
     "etat"
    ],
    "seances": 6,
    "vues": [
     "taches",
     "journal"
    ],
    "nomProjet": "Mission rover",
    "html": "<div class='cahier-charges'><p><strong>Point d'équipe, début de la séance 4</strong></p><ul><li>Tom : « Le rover est monté et testé depuis la séance 1. L'arrêt devant l'obstacle est programmé et testé aussi. »</li><li>Léa : « Le logigramme est fini. La route jusqu'au quai n'est pas terminée : le rover dévie vers la gauche, je cherche encore. »</li><li>Inès : « J'ai commencé la présentation, il me reste les photos. »</li><li>Noa : « Rien de mon côté : j'attends le programme pour tester. »</li></ul></div>"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Elle fait le point, adapte le planning et s'entraide",
     "Elle ne dit rien et espère rattraper le retard",
     "Elle supprime les tests pour gagner du temps"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Faire le bilan : réussites et points à améliorer",
     "Vérifier le rover face à l'objectif final",
     "Ranger le matériel et archiver les fichiers",
     "Présenter le rover à la classe"
    ],
    "ordre": [
     1,
     3,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Bilan du produit",
     "Bilan de la démarche"
    ],
    "elements": [
     "Le rover s'arrête à 12 cm de l'obstacle : objectif atteint",
     "On a testé trop tard : la prochaine fois, on teste dès la séance 2",
     "Le rover dévie encore un peu vers la gauche",
     "Le journal de bord a aidé Tom à reprendre après son absence"
    ],
    "solution": [
     0,
     1,
     0,
     1
    ],
    "points": 2
   }
  ]
 },
 "mpy-01-e1": {
  "titre": "Lire un programme en Python",
  "module": "mpy-01",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "montrer nombre 7",
     "pause (ms) 200",
     "effacer l'écran",
     "allumer x 1 y 4"
    ],
    "droite": [
     "basic.show_number(7)",
     "basic.pause(200)",
     "basic.clear_screen()",
     "led.plot(1, 4)"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Elle affiche le mot forever",
     "Elle arrête le programme",
     "Elle demande à la carte de répéter on_forever sans fin"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "La carte doit afficher content, puis 2026.",
      "attendu": [
       "HAPPY",
       "2026"
      ]
     }
    ],
    "points": 1,
    "depart": "# Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Le bouton B n'affiche pas « B ».",
      "attendu": [
       "B"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "B"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "Le bouton A doit continuer à afficher « A ».",
      "attendu": [
       "A"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        }
       ]
      }
     }
    ],
    "points": 2,
    "depart": "def on_button_pressed_a():\n    basic.show_string(\"A\")\ninput.on_button_pressed(Button.A, on_button_pressed_a)\n"
   }
  ]
 },
 "mpy-01-e2": {
  "titre": "Corriger les erreurs",
  "module": "mpy-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Le cœur ne s'affiche pas.",
      "attendu": [
       "HEART"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut garder basic.forever.",
      "contient": "appel:basic.forever",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "def on_forever()\n    basic.show_icon(IconNames.HEART)\nbasic.forever(on_forever)\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Il faut « Salut » puis 5.",
      "attendu": [
       "SALUT",
       "5"
      ]
     }
    ],
    "points": 1,
    "depart": "basic.show_string(\"Salut)\nBasic.show_number(5)\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Le bouton A doit afficher 1 puis 2.",
      "attendu": [
       "1",
       "2"
      ],
      "exact": true,
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        }
       ]
      }
     }
    ],
    "points": 1,
    "depart": "def on_button_pressed_a():\n    basic.show_number(1)\nbasic.show_number(2)\ninput.on_button_pressed(Button.A, on_button_pressed_a)\n"
   }
  ]
 },
 "mpy-02-e1": {
  "titre": "Variables et conditions",
  "module": "mpy-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "A, A, B doit afficher 1, 2, 1.",
      "attendu": [
       "1",
       "2",
       "1"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        },
        {
         "t": 2000,
         "bouton": "A"
        },
        {
         "t": 3700,
         "bouton": "B"
        }
       ]
      }
     }
    ],
    "points": 1,
    "depart": "score = 0\ndef on_button_pressed_a():\n    score += 1\n    basic.show_number(score)\ninput.on_button_pressed(Button.A, on_button_pressed_a)\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "À 10°, il faut N.",
      "attendu": [
       "N"
      ],
      "scenario": {
       "capteurs": {
        "boussole": 10
       },
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "À 340°, il faut N.",
      "attendu": [
       "N"
      ],
      "scenario": {
       "capteurs": {
        "boussole": 340
       },
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "À 180°, il faut la flèche sud.",
      "attendu": [
       "SOUTH"
      ],
      "scenario": {
       "capteurs": {
        "boussole": 180
       },
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "structure",
      "message": "Il faut « or » pour combiner les deux conditions.",
      "contient": "or",
      "min": 1
     }
    ],
    "points": 4,
    "depart": ""
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "if x == 3:",
     "if x = 3:",
     "if x === 3"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "mpy-02-e2": {
  "titre": "Les boucles",
  "module": "mpy-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Il faut 10, 8, 6, 4, 2.",
      "attendu": [
       "10",
       "8",
       "6",
       "4",
       "2"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Il faut for … in range(…).",
      "contient": "for-range",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Une seule ligne basic.show_number.",
      "contient": "appel:basic.show_number",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "leds",
      "message": "Le tour de l'écran n'est pas allumé (et seulement lui).",
      "allumees": [
       "0,0",
       "0,1",
       "0,2",
       "0,3",
       "0,4",
       "1,0",
       "1,4",
       "2,0",
       "2,4",
       "3,0",
       "3,4",
       "4,0",
       "4,1",
       "4,2",
       "4,3",
       "4,4"
      ],
      "exactes": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle for.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Il faut afficher 128.",
      "attendu": [
       "128"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut une boucle while.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 2,
    "depart": ""
   }
  ]
 },
 "mpy-03-e1": {
  "titre": "Textes et calculs",
  "module": "mpy-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Deux appuis sur A doivent afficher « Score : 1 » puis « Score : 2 ».",
      "attendu": [
       "Score : 1",
       "Score : 2"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        },
        {
         "t": 10000,
         "bouton": "A"
        }
       ],
       "duree": 20000
      }
     },
     {
      "type": "structure",
      "message": "Il faut transformer le nombre en texte avec str(…).",
      "contient": "appel:str",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "score = 0\n\ndef on_button_pressed_a():\n    global score\n    score += 1\n    \ninput.on_button_pressed(Button.A, on_button_pressed_a)\n",
    "capteurs": false
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Trois appuis sur A doivent afficher non (1), oui (2), non (3).",
      "attendu": [
       "NO",
       "YES",
       "NO"
      ],
      "exact": true,
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        },
        {
         "t": 1500,
         "bouton": "A"
        },
        {
         "t": 2700,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise le reste de la division : compteur % 2.",
      "contient": "op:%",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "compteur = 0\n",
    "capteurs": false
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Il faut afficher 2 (minutes), puis 15 (secondes).",
      "attendu": [
       "2",
       "15"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise la division entière : duree // 60.",
      "contient": "op://",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Utilise le reste : duree % 60.",
      "contient": "op:%",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "duree = 135\n",
    "capteurs": false
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 3,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 2,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "\"123\"",
     "15",
     "Une erreur"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Le 5 défile normalement",
     "Une erreur de type : il faut un texte, par exemple str(5)",
     "La carte affiche cinq LED"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "mpy-03-e2": {
  "titre": "Les listes",
  "module": "mpy-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "sons",
      "message": "Il faut jouer 262, 294, 330 puis 349.",
      "notes": [
       262,
       294,
       330,
       349
      ]
     },
     {
      "type": "structure",
      "message": "Il faut une boucle for.",
      "contient": "for",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Un seul music.play_tone : c'est la boucle qui répète.",
      "contient": "appel:music.play_tone",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "notes = [262, 294, 330, 349]\n",
    "capteurs": false
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "globale",
      "message": "Après deux appuis sur A à 21 °C, la liste mesures doit valoir [21, 21].",
      "nom": "mesures",
      "valeur": [
       21,
       21
      ],
      "scenario": {
       "capteurs": {
        "temperature": 21
       },
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        },
        {
         "t": 900,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "A, A, A puis B doit afficher 3.",
      "attendu": [
       "3"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "A"
        },
        {
         "t": 900,
         "bouton": "A"
        },
        {
         "t": 1500,
         "bouton": "A"
        },
        {
         "t": 2100,
         "bouton": "B"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "B tout seul doit afficher 0.",
      "attendu": [
       "0"
      ],
      "exact": true,
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "bouton": "B"
        }
       ]
      }
     }
    ],
    "points": 3,
    "depart": "mesures = []\n",
    "capteurs": [
     "temperature"
    ]
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Trois altitudes dépassent 90 : il faut afficher 3.",
      "attendu": [
       "3"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle for.",
      "contient": "for",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Il faut un if dans la boucle.",
      "contient": "if",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "altitudes = [80, 120, 95, 140, 60]\n",
    "capteurs": false
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 4,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "262",
     "294",
     "330"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "5",
     "1",
     "4"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "mpy-04-e1": {
  "titre": "Mes propres fonctions",
  "module": "mpy-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "A doit faire clignoter le cœur 2 fois.",
      "attendu": [
       "HEART",
       "HEART"
      ],
      "exact": true,
      "scenario": {
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "B doit faire clignoter le cœur 4 fois.",
      "attendu": [
       "HEART",
       "HEART",
       "HEART",
       "HEART"
      ],
      "exact": true,
      "scenario": {
       "evenements": [
        {
         "t": 200,
         "bouton": "B"
        }
       ]
      }
     },
     {
      "type": "structure",
      "message": "Il faut une fonction avec un paramètre.",
      "contient": "def-params",
      "min": 1
     }
    ],
    "points": 3,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "fonction",
      "message": "La fonction ne renvoie pas le bon résultat.",
      "nom": "celsius_vers_fahrenheit",
      "appels": [
       {
        "args": [
         0
        ],
        "retour": 32
       },
       {
        "args": [
         100
        ],
        "retour": 212
       },
       {
        "args": [
         20
        ],
        "retour": 68
       }
      ]
     },
     {
      "type": "affichages",
      "message": "À 25 °C, A doit afficher 77.",
      "attendu": [
       "77"
      ],
      "scenario": {
       "capteurs": {
        "temperature": 25
       },
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        }
       ]
      }
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Une boucle",
     "Un évènement",
     "Un paramètre"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "mpy-04-e2": {
  "titre": "La radio",
  "module": "mpy-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "radio",
      "message": "A puis B doit envoyer 1 puis 2 sur le groupe 12.",
      "envoye": [
       "1",
       "2"
      ],
      "groupe": 12,
      "scenario": {
       "evenements": [
        {
         "t": 200,
         "bouton": "A"
        },
        {
         "t": 600,
         "bouton": "B"
        }
       ]
      }
     }
    ],
    "points": 1,
    "depart": "",
    "radio": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "affichages",
      "message": "Les nombres reçus 1 puis 2 doivent s'afficher.",
      "attendu": [
       "1",
       "2"
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "radio": 1,
         "groupe": 12
        },
        {
         "t": 2000,
         "radio": 2,
         "groupe": 12
        }
       ]
      }
     },
     {
      "type": "sons",
      "message": "À la réception de 2, la note Do doit être jouée.",
      "notes": [
       262
      ],
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "radio": 2,
         "groupe": 12
        }
       ]
      }
     },
     {
      "type": "sansErreur",
      "message": "À la réception de 1, aucun son.",
      "min": 1,
      "garde": false,
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "radio": 1,
         "groupe": 12
        }
       ]
      }
     },
     {
      "type": "affichages",
      "message": "Un message d'un AUTRE groupe ne doit pas être reçu : il faut régler le groupe 12.",
      "attendu": [
       "5"
      ],
      "exact": true,
      "scenario": {
       "evenements": [
        {
         "t": 300,
         "radio": 9,
         "groupe": 3
        },
        {
         "t": 600,
         "radio": 5,
         "groupe": 12
        }
       ]
      }
     }
    ],
    "points": 4,
    "depart": "",
    "radio": true
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Chaque carte reçoit aussi les messages de l'autre équipe",
     "Rien de spécial",
     "Les cartes s'éteignent"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "mpy-05-e1": {
  "titre": "Obstacles et ligne",
  "module": "mpy-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "rover",
      "message": "Le rover touche un mur.",
      "sansCollision": true,
      "scenario": {
       "arene": {
        "l": 220,
        "h": 160,
        "depart": {
         "x": 40,
         "y": 80,
         "cap": 0
        },
        "murs": [
         {
          "x": 160,
          "y": 0,
          "l": 60,
          "h": 160
         }
        ]
       },
       "duree": 20000
      }
     },
     {
      "type": "rover",
      "message": "Le rover ne parcourt pas 3 mètres.",
      "parcouruMin": 300,
      "scenario": {
       "arene": {
        "l": 220,
        "h": 160,
        "depart": {
         "x": 40,
         "y": 80,
         "cap": 0
        },
        "murs": [
         {
          "x": 160,
          "y": 0,
          "l": 60,
          "h": 160
         }
        ]
       },
       "duree": 20000
      }
     }
    ],
    "points": 2,
    "depart": "def on_forever():\n    pass\nbasic.forever(on_forever)\n",
    "monde": {
     "arene": {
      "l": 220,
      "h": 160,
      "depart": {
       "x": 40,
       "y": 80,
       "cap": 0
      },
      "murs": [
       {
        "x": 160,
        "y": 0,
        "l": 60,
        "h": 160
       }
      ]
     },
     "duree": 20000
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "rover",
      "message": "Le rover n'arrive pas au bout de la première piste.",
      "zone": "fin",
      "ligneMin": 55,
      "scenario": {
       "arene": {
        "l": 240,
        "h": 160,
        "depart": {
         "x": 20,
         "y": 120,
         "cap": 0
        },
        "piste": [
         [
          20,
          120
         ],
         [
          110,
          120
         ],
         [
          160,
          70
         ],
         [
          220,
          70
         ]
        ],
        "largeurPiste": 3,
        "zones": [
         {
          "id": "fin",
          "nom": "Bout de la piste",
          "x": 215,
          "y": 70,
          "r": 12
         }
        ]
       },
       "duree": 15000
      }
     },
     {
      "type": "rover",
      "message": "Le rover n'arrive pas au bout de la deuxième piste.",
      "zone": "fin",
      "ligneMin": 55,
      "scenario": {
       "arene": {
        "l": 240,
        "h": 160,
        "depart": {
         "x": 20,
         "y": 40,
         "cap": 0
        },
        "piste": [
         [
          20,
          40
         ],
         [
          100,
          40
         ],
         [
          150,
          100
         ],
         [
          220,
          100
         ]
        ],
        "largeurPiste": 3,
        "zones": [
         {
          "id": "fin",
          "nom": "Bout de la piste",
          "x": 215,
          "y": 100,
          "r": 12
         }
        ]
       },
       "duree": 15000
      }
     }
    ],
    "points": 2,
    "depart": "def on_forever():\n    pass\nbasic.forever(on_forever)\n",
    "monde": {
     "arene": {
      "l": 240,
      "h": 160,
      "depart": {
       "x": 20,
       "y": 120,
       "cap": 0
      },
      "piste": [
       [
        20,
        120
       ],
       [
        110,
        120
       ],
       [
        160,
        70
       ],
       [
        220,
        70
       ]
      ],
      "largeurPiste": 3,
      "zones": [
       {
        "id": "fin",
        "nom": "Bout de la piste",
        "x": 215,
        "y": 70,
        "r": 12
       }
      ]
     },
     "duree": 15000
    },
    "medailles": {
     "or": 8200,
     "argent": 9100
    }
   }
  ]
 },
 "mpy-05-e2": {
  "titre": "Mission drone",
  "module": "mpy-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "drone",
      "message": "Le drone ne passe pas par les balises dans l'ordre.",
      "balises": [
       "b1",
       "b2",
       "b3"
      ],
      "scenario": {
       "espace": {
        "l": 300,
        "h": 300,
        "depart": {
         "x": 50,
         "y": 250
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 200,
          "y": 250,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 200,
          "y": 100,
          "z": 80,
          "r": 25
         },
         {
          "id": "b3",
          "nom": "Balise 3",
          "x": 50,
          "y": 100,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 50,
         "y": 250,
         "r": 30
        }
       },
       "duree": 40000
      }
     },
     {
      "type": "drone",
      "message": "Le drone ne se pose pas sur la piste de départ.",
      "pose": true,
      "surPiste": {
       "x": 50,
       "y": 250,
       "r": 30
      },
      "scenario": {
       "espace": {
        "l": 300,
        "h": 300,
        "depart": {
         "x": 50,
         "y": 250
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 200,
          "y": 250,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 200,
          "y": 100,
          "z": 80,
          "r": 25
         },
         {
          "id": "b3",
          "nom": "Balise 3",
          "x": 50,
          "y": 100,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 50,
         "y": 250,
         "r": 30
        }
       },
       "duree": 40000
      }
     },
     {
      "type": "drone",
      "message": "Le drone s'est écrasé.",
      "sansCrash": true,
      "scenario": {
       "espace": {
        "l": 300,
        "h": 300,
        "depart": {
         "x": 50,
         "y": 250
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 200,
          "y": 250,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 200,
          "y": 100,
          "z": 80,
          "r": 25
         },
         {
          "id": "b3",
          "nom": "Balise 3",
          "x": 50,
          "y": 100,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 50,
         "y": 250,
         "r": 30
        }
       },
       "duree": 40000
      }
     },
     {
      "type": "structure",
      "message": "Il faut une boucle for.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "drone.armer()\ndrone.decoller()\n",
    "monde": {
     "espace": {
      "l": 300,
      "h": 300,
      "depart": {
       "x": 50,
       "y": 250
      },
      "plafond": 220,
      "balises": [
       {
        "id": "b1",
        "nom": "Balise 1",
        "x": 200,
        "y": 250,
        "z": 80,
        "r": 25
       },
       {
        "id": "b2",
        "nom": "Balise 2",
        "x": 200,
        "y": 100,
        "z": 80,
        "r": 25
       },
       {
        "id": "b3",
        "nom": "Balise 3",
        "x": 50,
        "y": 100,
        "z": 80,
        "r": 25
       }
      ],
      "piste": {
       "x": 50,
       "y": 250,
       "r": 30
      }
     },
     "duree": 40000
    },
    "medailles": {
     "or": 18300,
     "argent": 19300
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il atterrit tout de suite",
     "Il monte encore",
     "Il continue la mission"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "mpy-06-e1": {
  "titre": "Coder à plusieurs, garder des traces",
  "module": "mpy-06",
  "taches": [
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Tout le monde voit la même version, à jour, et l'historique garde la trace des changements",
     "Parce qu'on y travaille plus vite sans se parler",
     "Pour que le professeur ne voie pas les erreurs"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Le journal de bord",
     "L'historique des versions",
     "Les commentaires du code"
    ],
    "elements": [
     "Pourquoi a-t-on abandonné la balise 4 ?",
     "Qui a modifié le programme hier, et quoi ?",
     "À quoi sert cette fonction ?",
     "Retrouver le programme d'avant le bug",
     "Quel problème a bloqué la séance 3 ?"
    ],
    "solution": [
     0,
     1,
     2,
     1,
     0
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "drone",
      "message": "Le drone ne passe pas par les trois balises, dans l'ordre.",
      "balises": [
       "b1",
       "b2",
       "b3"
      ],
      "scenario": {
       "espace": {
        "l": 300,
        "h": 300,
        "depart": {
         "x": 50,
         "y": 250
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 200,
          "y": 250,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 200,
          "y": 100,
          "z": 80,
          "r": 25
         },
         {
          "id": "b3",
          "nom": "Balise 3",
          "x": 50,
          "y": 100,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 50,
         "y": 250,
         "r": 30
        }
       },
       "duree": 40000
      }
     },
     {
      "type": "drone",
      "message": "Le drone ne se pose pas sur sa piste : à la fin de ta fonction, il doit être sur la balise 3 et regarder vers la gauche, comme le prévoit rentrer().",
      "pose": true,
      "surPiste": {
       "x": 50,
       "y": 250,
       "r": 30
      },
      "scenario": {
       "espace": {
        "l": 300,
        "h": 300,
        "depart": {
         "x": 50,
         "y": 250
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 200,
          "y": 250,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 200,
          "y": 100,
          "z": 80,
          "r": 25
         },
         {
          "id": "b3",
          "nom": "Balise 3",
          "x": 50,
          "y": 100,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 50,
         "y": 250,
         "r": 30
        }
       },
       "duree": 40000
      }
     },
     {
      "type": "structure",
      "message": "Garde le nom de fonction convenu avec l'équipe : tour_des_balises.",
      "contient": "def:tour_des_balises",
      "min": 1,
      "garde": true
     },
     {
      "type": "drone",
      "message": "Le drone s'est écrasé.",
      "sansCrash": true,
      "garde": true,
      "scenario": {
       "espace": {
        "l": 300,
        "h": 300,
        "depart": {
         "x": 50,
         "y": 250
        },
        "plafond": 220,
        "balises": [
         {
          "id": "b1",
          "nom": "Balise 1",
          "x": 200,
          "y": 250,
          "z": 80,
          "r": 25
         },
         {
          "id": "b2",
          "nom": "Balise 2",
          "x": 200,
          "y": 100,
          "z": 80,
          "r": 25
         },
         {
          "id": "b3",
          "nom": "Balise 3",
          "x": 50,
          "y": 100,
          "z": 80,
          "r": 25
         }
        ],
        "piste": {
         "x": 50,
         "y": 250,
         "r": 30
        }
       },
       "duree": 40000
      }
     }
    ],
    "points": 3,
    "depart": "# Mission drone, équipe Vega : chacun écrit sa fonction.\ndef decoller():            # Jade : terminé et testé\n    drone.armer()\n    drone.decoller()\n\ndef tour_des_balises():    # À TOI : passer par les balises 1, 2 et 3\n    pass\n\ndef rentrer():             # Jade : terminé et testé\n    drone.pivoter(-90)\n    drone.avancer(150)\n    drone.atterrir()\n\ndecoller()\ntour_des_balises()\nrentrer()\n",
    "monde": {
     "espace": {
      "l": 300,
      "h": 300,
      "depart": {
       "x": 50,
       "y": 250
      },
      "plafond": 220,
      "balises": [
       {
        "id": "b1",
        "nom": "Balise 1",
        "x": 200,
        "y": 250,
        "z": 80,
        "r": 25
       },
       {
        "id": "b2",
        "nom": "Balise 2",
        "x": 200,
        "y": 100,
        "z": 80,
        "r": 25
       },
       {
        "id": "b3",
        "nom": "Balise 3",
        "x": 50,
        "y": 100,
        "z": 80,
        "r": 25
       }
      ],
      "piste": {
       "x": 50,
       "y": 250,
       "r": 30
      }
     },
     "duree": 40000
    }
   },
   {
    "id": "p2",
    "type": "projet",
    "points": 4,
    "membres": [
     {
      "id": "jade",
      "nom": "Jade",
      "icone": "👩‍✈️",
      "atouts": [
       "programmation",
       "tests"
      ]
     },
     {
      "id": "hugo",
      "nom": "Hugo",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation",
       "logique"
      ]
     },
     {
      "id": "lina",
      "nom": "Lina",
      "icone": "👩‍🎓",
      "atouts": [
       "rédaction",
       "recherche"
      ]
     },
     {
      "id": "enzo",
      "nom": "Enzo",
      "icone": "🧑‍🎤",
      "atouts": [
       "organisation",
       "expression orale"
      ]
     }
    ],
    "taches": [
     {
      "id": "a",
      "nom": "Écrire le cahier des charges du vol",
      "duree": 1,
      "atout": "organisation"
     },
     {
      "id": "b",
      "nom": "Programmer decoller() et rentrer()",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "a"
      ]
     },
     {
      "id": "c",
      "nom": "Programmer tour_des_balises()",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "a"
      ]
     },
     {
      "id": "d",
      "nom": "Assembler et tester le programme",
      "duree": 1,
      "atout": "tests",
      "apres": [
       "b",
       "c"
      ]
     },
     {
      "id": "e",
      "nom": "Chercher les images et la musique",
      "duree": 1,
      "atout": "recherche"
     },
     {
      "id": "f",
      "nom": "Monter la présentation",
      "duree": 2,
      "atout": "rédaction",
      "apres": [
       "e"
      ]
     },
     {
      "id": "g",
      "nom": "Présenter le vol à la classe",
      "duree": 1,
      "atout": "expression orale",
      "apres": [
       "d",
       "f"
      ]
     }
    ],
    "verifs": [
     {
      "type": "etat",
      "message": "Le cahier des charges est terminé.",
      "tache": "a",
      "etat": "fini"
     },
     {
      "type": "etat",
      "message": "decoller() et rentrer() sont terminées.",
      "tache": "b",
      "etat": "fini"
     },
     {
      "type": "etat",
      "message": "tour_des_balises() est en cours.",
      "tache": "c",
      "etat": "encours"
     },
     {
      "type": "etat",
      "message": "Les images et la musique sont trouvées : terminé.",
      "tache": "e",
      "etat": "fini"
     },
     {
      "type": "etat",
      "message": "Le montage de la présentation est en cours.",
      "tache": "f",
      "etat": "encours"
     },
     {
      "type": "etat",
      "message": "L'assemblage n'a pas commencé.",
      "tache": "d",
      "etat": "afaire"
     },
     {
      "type": "etat",
      "message": "La présentation à la classe n'a pas eu lieu.",
      "tache": "g",
      "etat": "afaire"
     },
     {
      "type": "note",
      "message": "Le journal n'a pas de note « Problème rencontré » liée à la tâche C.",
      "genre": "probleme",
      "tache": "c",
      "longueur": 10
     },
     {
      "type": "note",
      "message": "Le journal n'a pas de note « État d'avancement ».",
      "genre": "avancement",
      "longueur": 10
     }
    ],
    "solution": {
     "taches": {
      "a": {
       "phase": null,
       "qui": "enzo",
       "seance": 1,
       "etat": "fini"
      },
      "b": {
       "phase": null,
       "qui": "jade",
       "seance": 2,
       "etat": "fini"
      },
      "c": {
       "phase": null,
       "qui": "hugo",
       "seance": 2,
       "etat": "encours"
      },
      "d": {
       "phase": null,
       "qui": "jade",
       "seance": 4,
       "etat": "afaire"
      },
      "e": {
       "phase": null,
       "qui": "lina",
       "seance": 1,
       "etat": "fini"
      },
      "f": {
       "phase": null,
       "qui": "lina",
       "seance": 2,
       "etat": "encours"
      },
      "g": {
       "phase": null,
       "qui": "enzo",
       "seance": 5,
       "etat": "afaire"
      }
     },
     "journal": [
      {
       "genre": "probleme",
       "tache": "c",
       "texte": "Séance 4, Hugo : le drone passe les balises 1 et 2 mais rate la 3."
      },
      {
       "genre": "avancement",
       "tache": "",
       "texte": "Séance 4 : 3 tâches terminées sur 7, 2 en cours, 1 séance de retard."
      }
     ]
    },
    "depart": {
     "taches": {
      "a": {
       "qui": "enzo",
       "seance": 1
      },
      "b": {
       "qui": "jade",
       "seance": 2
      },
      "c": {
       "qui": "hugo",
       "seance": 2
      },
      "d": {
       "qui": "jade",
       "seance": 4
      },
      "e": {
       "qui": "lina",
       "seance": 1
      },
      "f": {
       "qui": "lina",
       "seance": 2
      },
      "g": {
       "qui": "enzo",
       "seance": 5
      }
     },
     "journal": []
    },
    "champs": [
     "etat"
    ],
    "seances": 6,
    "vues": [
     "taches",
     "journal",
     "planning"
    ],
    "nomProjet": "Mission drone",
    "html": "<div class='cahier-charges'><p><strong>Point d'équipe, début de la séance 4</strong></p><ul><li>Enzo : « Le cahier des charges est écrit et validé. »</li><li>Jade : « decoller() et rentrer() sont écrites et testées. Je n'ai pas commencé l'assemblage : il me manque la fonction de Hugo. »</li><li>Hugo : « tour_des_balises() n'est pas finie : le drone passe les balises 1 et 2, mais rate la 3. »</li><li>Lina : « Les images et la musique sont trouvées. J'ai commencé à monter la présentation. »</li></ul></div>"
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Elle attend son retour sans rien faire",
     "Elle lit le journal de bord et l'état des tâches dans l'espace partagé",
     "Elle réécrit tout son programme depuis le début"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "mpy-06-e2": {
  "titre": "Droit d'auteur, présentation et bilan",
  "module": "mpy-06",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Oui, en citant l'auteur",
     "Non, pas sans autorisation"
    ],
    "elements": [
     "Une photo sous licence libre : réutilisation permise si l'on cite l'auteur",
     "Une image trouvée en ligne, sans aucune indication",
     "Le dernier tube d'une chanteuse célèbre, en musique de fond",
     "Le plan de vol dessiné par Lina, de l'équipe",
     "Dix lignes de code publiées sous licence libre"
    ],
    "solution": [
     0,
     1,
     1,
     0,
     0
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "La réutiliser sans rien indiquer",
     "Rien du tout : NC veut dire « non copiable »",
     "La réutiliser en citant l'auteur, mais pas pour gagner de l'argent"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Elle indique la source et la licence, en commentaire dans le code et dans le journal",
     "Elle ne dit rien : dix lignes, ce n'est pas grave",
     "Elle change le nom des variables pour que cela ne se voie pas"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Raconter une difficulté et sa solution",
     "Présenter l'équipe et l'objectif du projet",
     "Citer les sources, puis répondre aux questions",
     "Faire la démonstration : le vol du drone",
     "Expliquer l'organisation : qui a fait quoi"
    ],
    "ordre": [
     1,
     3,
     4,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "projet",
    "points": 4,
    "membres": [
     {
      "id": "jade",
      "nom": "Jade",
      "icone": "👩‍✈️",
      "atouts": [
       "programmation",
       "tests"
      ]
     },
     {
      "id": "hugo",
      "nom": "Hugo",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation",
       "logique"
      ]
     },
     {
      "id": "lina",
      "nom": "Lina",
      "icone": "👩‍🎓",
      "atouts": [
       "rédaction",
       "recherche"
      ]
     },
     {
      "id": "enzo",
      "nom": "Enzo",
      "icone": "🧑‍🎤",
      "atouts": [
       "organisation",
       "expression orale"
      ]
     }
    ],
    "taches": [
     {
      "id": "a",
      "nom": "Écrire le cahier des charges du vol",
      "duree": 1,
      "atout": "organisation"
     },
     {
      "id": "b",
      "nom": "Programmer decoller() et rentrer()",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "a"
      ]
     },
     {
      "id": "c",
      "nom": "Programmer tour_des_balises()",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "a"
      ]
     },
     {
      "id": "d",
      "nom": "Assembler et tester le programme",
      "duree": 1,
      "atout": "tests",
      "apres": [
       "b",
       "c"
      ]
     },
     {
      "id": "e",
      "nom": "Chercher les images et la musique",
      "duree": 1,
      "atout": "recherche"
     },
     {
      "id": "f",
      "nom": "Monter la présentation",
      "duree": 2,
      "atout": "rédaction",
      "apres": [
       "e"
      ]
     },
     {
      "id": "g",
      "nom": "Présenter le vol à la classe",
      "duree": 1,
      "atout": "expression orale",
      "apres": [
       "d",
       "f"
      ]
     }
    ],
    "verifs": [
     {
      "type": "etat",
      "message": "Le montage de la présentation est terminé.",
      "tache": "f",
      "etat": "fini"
     },
     {
      "type": "etat",
      "message": "La présentation à la classe a eu lieu : terminé.",
      "tache": "g",
      "etat": "fini"
     },
     {
      "type": "note",
      "message": "Le journal n'a pas de note « Source utilisée » liée à la tâche F (auteur, origine, licence).",
      "genre": "source",
      "tache": "f",
      "longueur": 20
     },
     {
      "type": "note",
      "message": "Le journal n'a pas de note « Bilan du projet » (le produit, puis la démarche).",
      "genre": "bilan",
      "longueur": 20
     }
    ],
    "solution": {
     "taches": {
      "a": {
       "phase": null,
       "qui": "enzo",
       "seance": 1,
       "etat": "fini"
      },
      "b": {
       "phase": null,
       "qui": "jade",
       "seance": 2,
       "etat": "fini"
      },
      "c": {
       "phase": null,
       "qui": "hugo",
       "seance": 2,
       "etat": "fini"
      },
      "d": {
       "phase": null,
       "qui": "jade",
       "seance": 4,
       "etat": "fini"
      },
      "e": {
       "phase": null,
       "qui": "lina",
       "seance": 1,
       "etat": "fini"
      },
      "f": {
       "phase": null,
       "qui": "lina",
       "seance": 2,
       "etat": "fini"
      },
      "g": {
       "phase": null,
       "qui": "enzo",
       "seance": 5,
       "etat": "fini"
      }
     },
     "journal": [
      {
       "genre": "source",
       "tache": "f",
       "texte": "Photo de couverture : K. Lambert, photothèque de l'Agence, licence libre, auteur à citer."
      },
      {
       "genre": "bilan",
       "tache": "",
       "texte": "Produit conforme à l'objectif. Démarche : tests trop tardifs, on testera dès la première fonction."
      }
     ]
    },
    "depart": {
     "taches": {
      "a": {
       "qui": "enzo",
       "seance": 1,
       "etat": "fini"
      },
      "b": {
       "qui": "jade",
       "seance": 2,
       "etat": "fini"
      },
      "c": {
       "qui": "hugo",
       "seance": 2,
       "etat": "fini"
      },
      "d": {
       "qui": "jade",
       "seance": 4,
       "etat": "fini"
      },
      "e": {
       "qui": "lina",
       "seance": 1,
       "etat": "fini"
      },
      "f": {
       "qui": "lina",
       "seance": 2,
       "etat": "encours"
      },
      "g": {
       "qui": "enzo",
       "seance": 5
      }
     },
     "journal": []
    },
    "champs": [
     "etat"
    ],
    "seances": 6,
    "vues": [
     "taches",
     "journal"
    ],
    "nomProjet": "Mission drone",
    "html": "<div class='cahier-charges'><p><strong>Fin de la séance 6</strong></p><ul><li>Lina : « La présentation est montée. Sa photo de couverture vient de la photothèque de l'Agence : auteur K. Lambert, licence libre, auteur à citer. »</li><li>Enzo : « La présentation à la classe a eu lieu : le drone a passé les trois balises et s'est posé sur sa piste. »</li><li>Toute l'équipe : « Le produit est conforme à l'objectif. Côté démarche, nous avons testé trop tard : la prochaine fois, on teste dès la première fonction écrite. »</li></ul></div>"
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Bilan du produit",
     "Bilan de la démarche"
    ],
    "elements": [
     "Le drone passe par les trois balises",
     "Nous avons testé trop tard",
     "L'atterrissage se fait à 20 cm du centre de la piste",
     "Le journal de bord nous a aidés quand Hugo était absent"
    ],
    "solution": [
     0,
     1,
     0,
     1
    ],
    "points": 2
   }
  ]
 },
 "pyt-01-e1": {
  "titre": "print et les variables",
  "module": "pyt-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "La console doit afficher exactement ces deux lignes.",
      "attendu": [
       "Bonjour, équipage !",
       "Décollage dans 3 minutes."
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "La phrase affichée n'est pas la bonne.",
      "attendu": [
       "Mars est à 225 millions de km."
      ]
     },
     {
      "type": "structure",
      "message": "Utilise une f-string : f\"…{planete}…\".",
      "contient": "fstring",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "planete = \"Mars\"\ndistance = 225\n"
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "42",
     "3.14",
     "\"Bonjour\"",
     "True"
    ],
    "droite": [
     "int",
     "float",
     "str",
     "bool"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 3,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 2,
    "tolerance": 0,
    "points": 1
   }
  ]
 },
 "pyt-01-e2": {
  "titre": "input et les calculs",
  "module": "pyt-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec « Lina », il faut « Bienvenue à bord, Lina ! ».",
      "attendu": [
       "Bienvenue à bord, Lina !"
      ],
      "scenario": {
       "entrees": [
        "Lina"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec « Noah », il faut « Bienvenue à bord, Noah ! ».",
      "attendu": [
       "Bienvenue à bord, Noah !"
      ],
      "scenario": {
       "entrees": [
        "Noah"
       ]
      }
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 3 minutes, il faut « 180 secondes ».",
      "attendu": [
       "180 secondes"
      ],
      "scenario": {
       "entrees": [
        "3"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 10 minutes, il faut « 600 secondes ».",
      "attendu": [
       "600 secondes"
      ],
      "scenario": {
       "entrees": [
        "10"
       ]
      }
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 14, il faut « Dans 5 ans : 19 ».",
      "attendu": [
       "Dans 5 ans : 19"
      ],
      "scenario": {
       "entrees": [
        "14"
       ]
      }
     }
    ],
    "points": 1,
    "depart": "age = input(\"Âge ? \")\nprint(\"Dans 5 ans :\", age + 5)\n"
   }
  ]
 },
 "pyt-02-e1": {
  "titre": "if et else",
  "module": "pyt-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "8 est pair.",
      "attendu": [
       "pair"
      ],
      "scenario": {
       "entrees": [
        "8"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "7 est impair.",
      "attendu": [
       "impair"
      ],
      "scenario": {
       "entrees": [
        "7"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "0 est pair.",
      "attendu": [
       "pair"
      ],
      "scenario": {
       "entrees": [
        "0"
       ]
      }
     }
    ],
    "points": 3,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "À 12 ans, l'embarquement est autorisé.",
      "attendu": [
       "Embarquement autorisé"
      ],
      "scenario": {
       "entrees": [
        "12"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 9 ans, c'est trop jeune.",
      "attendu": [
       "Trop jeune pour la navette"
      ],
      "scenario": {
       "entrees": [
        "9"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 30 ans, c'est autorisé.",
      "attendu": [
       "Embarquement autorisé"
      ],
      "scenario": {
       "entrees": [
        "30"
       ]
      }
     }
    ],
    "points": 3,
    "depart": ""
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "True",
     "False"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "pyt-02-e2": {
  "titre": "Plusieurs cas",
  "module": "pyt-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "À −4, il faut « gel ».",
      "attendu": [
       "gel"
      ],
      "scenario": {
       "entrees": [
        "-4"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 0, il faut « normal ».",
      "attendu": [
       "normal"
      ],
      "scenario": {
       "entrees": [
        "0"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 25, il faut « normal ».",
      "attendu": [
       "normal"
      ],
      "scenario": {
       "entrees": [
        "25"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 31, il faut « canicule ».",
      "attendu": [
       "canicule"
      ],
      "scenario": {
       "entrees": [
        "31"
       ]
      }
     }
    ],
    "points": 4,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "« samedi » : week-end.",
      "attendu": [
       "week-end"
      ],
      "scenario": {
       "entrees": [
        "samedi"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "« Dimanche » : week-end (la majuscule ne compte pas).",
      "attendu": [
       "week-end"
      ],
      "scenario": {
       "entrees": [
        "Dimanche"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "« mardi » : école.",
      "attendu": [
       "école"
      ],
      "scenario": {
       "entrees": [
        "mardi"
       ]
      }
     }
    ],
    "points": 3,
    "depart": ""
   }
  ]
 },
 "pyt-03-e1": {
  "titre": "La boucle for",
  "module": "pyt-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "La table de 9 n'est pas correcte.",
      "attendu": [
       "9 x 1 = 9",
       "9 x 2 = 18",
       "9 x 3 = 27",
       "9 x 4 = 36",
       "9 x 5 = 45",
       "9 x 6 = 54",
       "9 x 7 = 63",
       "9 x 8 = 72",
       "9 x 9 = 81",
       "9 x 10 = 90"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut une boucle for.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Pour 100, il faut 5050.",
      "attendu": [
       "5050"
      ],
      "scenario": {
       "entrees": [
        "100"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour 5, il faut 15.",
      "attendu": [
       "15"
      ],
      "scenario": {
       "entrees": [
        "5"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Il faut une boucle for.",
      "contient": "for",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Sans la fonction sum : utilise un accumulateur.",
      "contient": "appel:sum",
      "min": 0,
      "max": 0,
      "garde": true
     }
    ],
    "points": 3,
    "depart": ""
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut 10, 9, … 1 puis « Décollage ! ».",
      "attendu": [
       "10",
       "9",
       "8",
       "7",
       "6",
       "5",
       "4",
       "3",
       "2",
       "1",
       "Décollage !"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise range avec un pas de −1.",
      "contient": "for-range",
      "min": 1
     }
    ],
    "points": 2,
    "depart": ""
   }
  ]
 },
 "pyt-03-e2": {
  "titre": "La boucle while",
  "module": "pyt-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Pour soleil, lune, mars, fin : 3 mots.",
      "attendu": [
       "3"
      ],
      "scenario": {
       "entrees": [
        "soleil",
        "lune",
        "mars",
        "fin"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Si on tape « fin » tout de suite : 0.",
      "attendu": [
       "0"
      ],
      "scenario": {
       "entrees": [
        "fin"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Il faut une boucle while.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 3,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut 10 heures (1024 bactéries).",
      "attendu": [
       "10"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut une boucle while.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il affiche 0, 1, 2",
     "Rien",
     "Il affiche 0 sans fin : i ne change jamais"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "pyt-04-e1": {
  "titre": "Lire et modifier une liste",
  "module": "pyt-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut Mercure, Neptune puis 8.",
      "attendu": [
       "Mercure",
       "Neptune",
       "8"
      ]
     }
    ],
    "points": 1,
    "depart": "planetes = [\"Mercure\", \"Vénus\", \"Terre\", \"Mars\", \"Jupiter\", \"Saturne\", \"Uranus\", \"Neptune\"]\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "La liste finale doit être ['Lina', 'Inès', 'Noah', 'Pluton'].",
      "attendu": [
       "['Lina', 'Inès', 'Noah', 'Pluton']"
      ]
     }
    ],
    "points": 1,
    "depart": "equipage = [\"Lina\", \"Zoé\", \"Noah\"]\n"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 13,
    "tolerance": 0,
    "points": 1
   }
  ]
 },
 "pyt-04-e2": {
  "titre": "Parcourir une liste",
  "module": "pyt-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut −3, −7, −1 puis 3.",
      "attendu": [
       "-3",
       "-7",
       "-1",
       "3"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut une boucle for.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "releves = [12, -3, 8, -7, 21, -1]\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut [2, 8, 18, 32].",
      "attendu": [
       "[2, 8, 18, 32]"
      ]
     }
    ],
    "points": 1,
    "depart": "nombres = [1, 4, 9, 16]\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut 18 puis 13.5.",
      "attendu": [
       "18",
       "13.5"
      ]
     }
    ],
    "points": 1,
    "depart": "notes = [12, 18, 9, 15]\n"
   }
  ]
 },
 "pyt-05-e1": {
  "titre": "Écrire des fonctions",
  "module": "pyt-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "fonction",
      "message": "carre ne renvoie pas le bon résultat.",
      "nom": "carre",
      "appels": [
       {
        "args": [
         3
        ],
        "retour": 9
       },
       {
        "args": [
         0
        ],
        "retour": 0
       },
       {
        "args": [
         -4
        ],
        "retour": 16
       }
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "fonction",
      "message": "est_majeur ne renvoie pas le bon booléen.",
      "nom": "est_majeur",
      "appels": [
       {
        "args": [
         18
        ],
        "retour": true
       },
       {
        "args": [
         17
        ],
        "retour": false
       },
       {
        "args": [
         40
        ],
        "retour": true
       }
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "fonction",
      "message": "moyenne ne renvoie pas le bon résultat.",
      "nom": "moyenne",
      "appels": [
       {
        "args": [
         [
          10,
          20
         ]
        ],
        "retour": 15
       },
       {
        "args": [
         [
          1,
          2,
          3,
          4
         ]
        ],
        "retour": {
         "float": 2.5
        }
       },
       {
        "args": [
         [
          7
         ]
        ],
        "retour": 7
       }
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "print montre à l'écran ; return donne le résultat au programme",
     "Aucune",
     "return affiche en couleur"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "pyt-05-e2": {
  "titre": "Jouer avec les textes",
  "module": "pyt-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "fonction",
      "message": "compter_voyelles ne renvoie pas le bon nombre.",
      "nom": "compter_voyelles",
      "appels": [
       {
        "args": [
         "fusee"
        ],
        "retour": 3
       },
       {
        "args": [
         "ASTRONAUTE"
        ],
        "retour": 5
       },
       {
        "args": [
         "rythme"
        ],
        "retour": 2
       },
       {
        "args": [
         ""
        ],
        "retour": 0
       }
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "fonction",
      "message": "inverser ne renvoie pas le mot à l'envers.",
      "nom": "inverser",
      "appels": [
       {
        "args": [
         "Mars"
        ],
        "retour": "sraM"
       },
       {
        "args": [
         "a"
        ],
        "retour": "a"
       },
       {
        "args": [
         "kayak"
        ],
        "retour": "kayak"
       }
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 67,
    "tolerance": 0,
    "points": 1
   }
  ]
 },
 "pyt-06-e1": {
  "titre": "Mini-projet : le distributeur de la station",
  "module": "pyt-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Pour le choix 1, il faut afficher 1.",
      "attendu": [
       "1"
      ],
      "scenario": {
       "entrees": [
        "1"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour le choix 3, il faut afficher 3.",
      "attendu": [
       "3"
      ],
      "scenario": {
       "entrees": [
        "3"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour le choix 7, il faut « Choix inconnu ».",
      "attendu": [
       "Choix inconnu"
      ],
      "scenario": {
       "entrees": [
        "7"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour le choix 0, il faut « Choix inconnu » (et pas le dernier prix de la liste !).",
      "attendu": [
       "Choix inconnu"
      ],
      "scenario": {
       "entrees": [
        "0"
       ]
      }
     }
    ],
    "points": 4,
    "depart": "prix = [1, 2, 3]   # eau, jus, barre\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Choix 2 avec 5 crédits : « Servi ! » puis « Monnaie : 3 ».",
      "attendu": [
       "Servi !",
       "Monnaie : 3"
      ],
      "scenario": {
       "entrees": [
        "2",
        "5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Choix 3 avec 1 crédit : « Il manque 2 crédit(s) ».",
      "attendu": [
       "Il manque 2 crédit(s)"
      ],
      "scenario": {
       "entrees": [
        "3",
        "1"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Choix 1 avec 1 crédit : « Servi ! » puis « Monnaie : 0 ».",
      "attendu": [
       "Servi !",
       "Monnaie : 0"
      ],
      "scenario": {
       "entrees": [
        "1",
        "1"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Choix 9 : « Choix inconnu », sans demander les crédits.",
      "attendu": [
       "Choix inconnu"
      ],
      "scenario": {
       "entrees": [
        "9"
       ]
      }
     }
    ],
    "points": 4,
    "depart": "prix = [1, 2, 3]   # eau, jus, barre\nchoix = int(input(\"Ton choix (1, 2 ou 3) ? \"))\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Choix 1, 3, 2 puis 0 : « Recette : 6 ».",
      "attendu": [
       "Recette : 6"
      ],
      "scenario": {
       "entrees": [
        "1",
        "3",
        "2",
        "0"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "0 tout de suite : « Recette : 0 ».",
      "attendu": [
       "Recette : 0"
      ],
      "scenario": {
       "entrees": [
        "0"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Choix 2, 8, 2 puis 0 : « Choix inconnu », puis « Recette : 4 ».",
      "attendu": [
       "Choix inconnu",
       "Recette : 4"
      ],
      "scenario": {
       "entrees": [
        "2",
        "8",
        "2",
        "0"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Il faut une boucle while.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "prix = [1, 2, 3]   # eau, jus, barre\nrecette = 0\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Toujours",
     "Seulement si age vaut au moins 12",
     "Jamais"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "pyt-06-e2": {
  "titre": "Mini-projet : le carnet de notes",
  "module": "pyt-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "fonction",
      "message": "moyenne ne renvoie pas le bon résultat.",
      "nom": "moyenne",
      "appels": [
       {
        "args": [
         [
          10,
          20
         ]
        ],
        "retour": 15
       },
       {
        "args": [
         [
          12,
          15,
          9
         ]
        ],
        "retour": 12
       },
       {
        "args": [
         []
        ],
        "retour": 0
       },
       {
        "args": [
         [
          7
         ]
        ],
        "retour": 7
       }
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "fonction",
      "message": "mention ne renvoie pas le bon texte.",
      "nom": "mention",
      "appels": [
       {
        "args": [
         18
        ],
        "retour": "Excellent"
       },
       {
        "args": [
         16
        ],
        "retour": "Excellent"
       },
       {
        "args": [
         15.5
        ],
        "retour": "Bien"
       },
       {
        "args": [
         12
        ],
        "retour": "Bien"
       },
       {
        "args": [
         10
        ],
        "retour": "Réussi"
       },
       {
        "args": [
         9.9
        ],
        "retour": "À retravailler"
       },
       {
        "args": [
         0
        ],
        "retour": "À retravailler"
       }
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 12, 17, 10, -1 : « 3 notes, meilleure : 17, moyenne : 13.0 ».",
      "attendu": [
       "3 notes, meilleure : 17, moyenne : 13.0"
      ],
      "scenario": {
       "entrees": [
        "12",
        "17",
        "10",
        "-1"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 25, 8, -1 : « Note refusée », puis « 1 notes, meilleure : 8, moyenne : 8.0 ».",
      "attendu": [
       "Note refusée",
       "1 notes, meilleure : 8, moyenne : 8.0"
      ],
      "scenario": {
       "entrees": [
        "25",
        "8",
        "-1"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec -1 tout de suite : « Aucune note ».",
      "attendu": [
       "Aucune note"
      ],
      "scenario": {
       "entrees": [
        "-1"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Il faut une boucle while.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "notes = []\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "10, 11 et 12",
     "5 et 15",
     "0, 20, −1 et 21"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "pyt-07-e1": {
  "titre": "Les bibliothèques de fonctions",
  "module": "pyt-07",
  "taches": [
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Donner à la machine une suite d'ordres qu'elle exécute un par un, dans l'ordre",
     "Décrire le résultat voulu et laisser la machine deviner les étapes",
     "Dessiner l'écran du programme avant de l'écrire"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 26,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>carburant = 40\ncarburant = carburant // 3\ncarburant = carburant * 2\nprint(carburant)</code></pre>"
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Intégrée : toujours disponible",
     "Dans une bibliothèque : import d'abord"
    ],
    "elements": [
     "print()",
     "math.sqrt()",
     "len()",
     "random.choice()",
     "input()",
     "math.ceil()"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0,
     1
    ],
    "points": 2
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "random.randint(1, 6)",
     "math.sqrt(81)",
     "math.floor(7.9)",
     "math.ceil(7.1)"
    ],
    "droite": [
     "Un entier au hasard, de 1 à 6",
     "9.0",
     "7",
     "8"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 49, il faut 7.0.",
      "attendu": [
       "7.0"
      ],
      "scenario": {
       "entrees": [
        "49"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 144, il faut 12.0.",
      "attendu": [
       "12.0"
      ],
      "scenario": {
       "entrees": [
        "144"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise math.sqrt(…), après import math.",
      "contient": "appel:math.sqrt",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "import math\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Pour 13 passagers, il faut 3 navettes.",
      "attendu": [
       "3"
      ],
      "scenario": {
       "entrees": [
        "13"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour 12 passagers, 2 navettes suffisent.",
      "attendu": [
       "2"
      ],
      "scenario": {
       "entrees": [
        "12"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour 1 passager, il faut quand même 1 navette.",
      "attendu": [
       "1"
      ],
      "scenario": {
       "entrees": [
        "1"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise math.ceil(…) : l'arrondi vers le haut.",
      "contient": "appel:math.ceil",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "import math\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Quand le dé donne 6, il faut afficher 6 puis « Rejoue ! ».",
      "attendu": [
       "6",
       "Rejoue !"
      ],
      "scenario": {
       "graine": 7
      }
     },
     {
      "type": "sortie",
      "message": "Quand le dé donne 2, il faut afficher 2, et rien d'autre.",
      "attendu": [
       "2"
      ],
      "scenario": {
       "graine": 1
      }
     },
     {
      "type": "sortie",
      "message": "Quand le dé donne 5, il faut afficher 5, et rien d'autre.",
      "attendu": [
       "5"
      ],
      "scenario": {
       "graine": 3
      }
     },
     {
      "type": "structure",
      "message": "Utilise random.randint(1, 6), après import random.",
      "contient": "appel:random.randint",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "import random\n"
   }
  ]
 },
 "pyt-07-e2": {
  "titre": "Du cahier des charges au logigramme",
  "module": "pyt-07",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Entrée",
     "Sortie",
     "Règle"
    ],
    "elements": [
     "Le poids du bagage",
     "Le message « Accepté »",
     "5 crédits par kg au-dessus de 20",
     "Le prix du supplément",
     "Au-dessus de 30 kg, le bagage est refusé"
    ],
    "solution": [
     0,
     1,
     2,
     1,
     2
    ],
    "points": 2,
    "html": "<div class='cahier-charges'><p><strong>Cahier des charges : le contrôle des bagages</strong></p><ul><li>Le programme demande le poids du bagage, en kg (un nombre entier).</li><li>Jusqu'à 20 kg compris, il affiche « Accepté ».</li><li>De 21 à 30 kg compris, il affiche « Supplément » puis, sur la ligne suivante, le prix : 5 crédits par kg au-dessus de 20.</li><li>Au-dessus de 30 kg, il affiche « Refusé ».</li></ul></div>"
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Écrire le programme",
     "Lire le cahier des charges",
     "Corriger, puis refaire tous les essais",
     "Dessiner le logigramme",
     "Tester avec le jeu d'essais",
     "Repérer les entrées, les sorties et les règles"
    ],
    "ordre": [
     1,
     5,
     3,
     0,
     4,
     2
    ],
    "points": 2
   },
   {
    "id": "l1",
    "type": "logigramme",
    "langage": "python",
    "banque": [
     {
      "id": "lire",
      "texte": "Lire l'âge",
      "py": "age = int(input(\"Âge ? \"))",
      "genre": "es"
     },
     {
      "id": "t12",
      "texte": "âge ≥ 12 ?",
      "py": "age >= 12",
      "genre": "test"
     },
     {
      "id": "t12b",
      "texte": "âge > 12 ?",
      "py": "age > 12",
      "genre": "test"
     },
     {
      "id": "oui",
      "texte": "Afficher « Accès autorisé »",
      "py": "print(\"Accès autorisé\")",
      "genre": "es"
     },
     {
      "id": "non",
      "texte": "Afficher « Accès refusé »",
      "py": "print(\"Accès refusé\")",
      "genre": "es"
     },
     {
      "id": "calc",
      "texte": "âge ← âge + 12",
      "py": "age = age + 12",
      "genre": "action"
     }
    ],
    "verifs": [
     {
      "type": "sortie",
      "message": "À 15 ans, l'accès est autorisé.",
      "attendu": [
       "Accès autorisé"
      ],
      "scenario": {
       "entrees": [
        "15"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 9 ans, l'accès est refusé.",
      "attendu": [
       "Accès refusé"
      ],
      "scenario": {
       "entrees": [
        "9"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 12 ans pile, l'accès est autorisé : « à partir de 12 ans ».",
      "attendu": [
       "Accès autorisé"
      ],
      "scenario": {
       "entrees": [
        "12"
       ]
      }
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie.",
      "garde": true
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "es",
       "v": "lire"
      },
      {
       "k": "si",
       "v": "t12",
       "oui": [
        {
         "k": "es",
         "v": "oui"
        }
       ],
       "non": [
        {
         "k": "es",
         "v": "non"
        }
       ]
      }
     ]
    },
    "points": 3,
    "html": "<div class='cahier-charges'><p><strong>Cahier des charges : le badge du simulateur de vol</strong></p><ul><li>Le programme demande l'âge du visiteur (un nombre entier).</li><li>À partir de 12 ans, il affiche « Accès autorisé ».</li><li>Sinon, il affiche « Accès refusé ».</li></ul></div>"
   },
   {
    "id": "l2",
    "type": "logigramme",
    "langage": "python",
    "banque": [
     {
      "id": "lire",
      "texte": "Lire n",
      "py": "n = int(input(\"Départ ? \"))",
      "genre": "es"
     },
     {
      "id": "t0",
      "texte": "n > 0 ?",
      "py": "n > 0",
      "genre": "test"
     },
     {
      "id": "t0b",
      "texte": "n < 0 ?",
      "py": "n < 0",
      "genre": "test"
     },
     {
      "id": "aff",
      "texte": "Afficher n",
      "py": "print(n)",
      "genre": "es"
     },
     {
      "id": "moins",
      "texte": "n ← n − 1",
      "py": "n = n - 1",
      "genre": "action"
     },
     {
      "id": "plus",
      "texte": "n ← n + 1",
      "py": "n = n + 1",
      "genre": "action"
     },
     {
      "id": "fin",
      "texte": "Afficher « Décollage ! »",
      "py": "print(\"Décollage !\")",
      "genre": "es"
     }
    ],
    "verifs": [
     {
      "type": "sortie",
      "message": "En partant de 3, il faut afficher 3, 2, 1 puis « Décollage ! ».",
      "attendu": [
       "3",
       "2",
       "1",
       "Décollage !"
      ],
      "scenario": {
       "entrees": [
        "3"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "En partant de 1, il faut afficher 1 puis « Décollage ! ».",
      "attendu": [
       "1",
       "Décollage !"
      ],
      "scenario": {
       "entrees": [
        "1"
       ]
      }
     },
     {
      "type": "symboles",
      "message": "Il faut une boucle : « tant que… ».",
      "symbole": "tantque",
      "min": 1,
      "garde": true
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie.",
      "garde": true
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "es",
       "v": "lire"
      },
      {
       "k": "tantque",
       "v": "t0",
       "corps": [
        {
         "k": "es",
         "v": "aff"
        },
        {
         "k": "action",
         "v": "moins"
        }
       ]
      },
      {
       "k": "es",
       "v": "fin"
      }
     ]
    },
    "points": 2,
    "html": "<div class='cahier-charges'><p><strong>Cahier des charges : le compte à rebours</strong></p><ul><li>Le programme demande le nombre de départ.</li><li>Il affiche ce nombre, puis le suivant en descendant, jusqu'à 1.</li><li>Ensuite, il affiche « Décollage ! ».</li></ul></div>"
   },
   {
    "id": "l3",
    "type": "logigramme",
    "langage": "python",
    "banque": [
     {
      "id": "lire",
      "texte": "Lire le poids",
      "py": "poids = int(input(\"Poids ? \"))",
      "genre": "es"
     },
     {
      "id": "t20",
      "texte": "poids ≤ 20 ?",
      "py": "poids <= 20",
      "genre": "test"
     },
     {
      "id": "t30",
      "texte": "poids ≤ 30 ?",
      "py": "poids <= 30",
      "genre": "test"
     },
     {
      "id": "t20b",
      "texte": "poids ≥ 20 ?",
      "py": "poids >= 20",
      "genre": "test"
     },
     {
      "id": "ok",
      "texte": "Afficher « Accepté »",
      "py": "print(\"Accepté\")",
      "genre": "es"
     },
     {
      "id": "sup",
      "texte": "Afficher « Supplément »",
      "py": "print(\"Supplément\")",
      "genre": "es"
     },
     {
      "id": "prix",
      "texte": "prix ← (poids − 20) × 5",
      "py": "prix = (poids - 20) * 5",
      "genre": "action"
     },
     {
      "id": "affprix",
      "texte": "Afficher le prix",
      "py": "print(prix)",
      "genre": "es"
     },
     {
      "id": "refus",
      "texte": "Afficher « Refusé »",
      "py": "print(\"Refusé\")",
      "genre": "es"
     }
    ],
    "verifs": [
     {
      "type": "sortie",
      "message": "Un bagage de 12 kg est accepté.",
      "attendu": [
       "Accepté"
      ],
      "scenario": {
       "entrees": [
        "12"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "20 kg pile : accepté (« jusqu'à 20 kg compris »).",
      "attendu": [
       "Accepté"
      ],
      "scenario": {
       "entrees": [
        "20"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour 25 kg : « Supplément » puis 25.",
      "attendu": [
       "Supplément",
       "25"
      ],
      "scenario": {
       "entrees": [
        "25"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "30 kg pile : « Supplément » puis 50.",
      "attendu": [
       "Supplément",
       "50"
      ],
      "scenario": {
       "entrees": [
        "30"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Un bagage de 31 kg est refusé.",
      "attendu": [
       "Refusé"
      ],
      "scenario": {
       "entrees": [
        "31"
       ]
      }
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie.",
      "garde": true
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "es",
       "v": "lire"
      },
      {
       "k": "si",
       "v": "t20",
       "oui": [
        {
         "k": "es",
         "v": "ok"
        }
       ],
       "non": [
        {
         "k": "si",
         "v": "t30",
         "oui": [
          {
           "k": "es",
           "v": "sup"
          },
          {
           "k": "action",
           "v": "prix"
          },
          {
           "k": "es",
           "v": "affprix"
          }
         ],
         "non": [
          {
           "k": "es",
           "v": "refus"
          }
         ]
        }
       ]
      }
     ]
    },
    "points": 5,
    "html": "<div class='cahier-charges'><p><strong>Cahier des charges : le contrôle des bagages</strong></p><ul><li>Le programme demande le poids du bagage, en kg (un nombre entier).</li><li>Jusqu'à 20 kg compris, il affiche « Accepté ».</li><li>De 21 à 30 kg compris, il affiche « Supplément » puis, sur la ligne suivante, le prix : 5 crédits par kg au-dessus de 20.</li><li>Au-dessus de 30 kg, il affiche « Refusé ».</li></ul></div>"
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Un bagage de 12 kg est accepté.",
      "attendu": [
       "Accepté"
      ],
      "scenario": {
       "entrees": [
        "12"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "20 kg pile : accepté.",
      "attendu": [
       "Accepté"
      ],
      "scenario": {
       "entrees": [
        "20"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour 21 kg : « Supplément » puis 5.",
      "attendu": [
       "Supplément",
       "5"
      ],
      "scenario": {
       "entrees": [
        "21"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour 30 kg : « Supplément » puis 50.",
      "attendu": [
       "Supplément",
       "50"
      ],
      "scenario": {
       "entrees": [
        "30"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Un bagage de 31 kg est refusé.",
      "attendu": [
       "Refusé"
      ],
      "scenario": {
       "entrees": [
        "31"
       ]
      }
     }
    ],
    "points": 5,
    "depart": "",
    "html": "<div class='cahier-charges'><p><strong>Cahier des charges : le contrôle des bagages</strong></p><ul><li>Le programme demande le poids du bagage, en kg (un nombre entier).</li><li>Jusqu'à 20 kg compris, il affiche « Accepté ».</li><li>De 21 à 30 kg compris, il affiche « Supplément » puis, sur la ligne suivante, le prix : 5 crédits par kg au-dessus de 20.</li><li>Au-dessus de 30 kg, il affiche « Refusé ».</li></ul></div>"
   }
  ]
 },
 "sec-01-e1": {
  "titre": "Fort ou faible ?",
  "module": "sec-01",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Faible",
     "Solide"
    ],
    "elements": [
     "azerty",
     "Lina2011",
     "Girafe-Volcan-7-Parapluie!",
     "123456789",
     "T9#vq!Lm2$xR8p",
     "soleil",
     "Mon-chat-mange-3-croissants-bleus"
    ],
    "solution": [
     0,
     0,
     1,
     0,
     1,
     0,
     1
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Donner son mot de passe à son meilleur ami",
     "Activer la double authentification",
     "Écrire son mot de passe sur un post-it collé à l'écran",
     "Utiliser un gestionnaire de mots de passe",
     "Un mot de passe différent pour chaque compte"
    ],
    "bonnes": [
     1,
     3,
     4
    ],
    "points": 2
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Ce que je sais",
     "Ce que j'ai",
     "Ce que je suis"
    ],
    "elements": [
     "Un code PIN",
     "Mon empreinte digitale",
     "Un code reçu sur mon téléphone",
     "Mon mot de passe",
     "Mon visage",
     "Une clé de sécurité"
    ],
    "solution": [
     0,
     2,
     1,
     0,
     2,
     1
    ],
    "points": 2
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Parce que c'est interdit par la loi",
     "Si un site se fait voler ses mots de passe, tous mes comptes sont ouverts",
     "Parce que les sites le refusent"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "sec-01-e2": {
  "titre": "Combien de combinaisons ?",
  "module": "sec-01",
  "taches": [
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 10000,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 17576,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "n3",
    "type": "nombre",
    "attendu": 0.00001,
    "tolerance": 0.000001,
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le fait qu'il contienne mon prénom",
     "Une majuscule au début",
     "Sa longueur"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "« azerty » est trop court.",
      "attendu": [
       "trop court"
      ],
      "scenario": {
       "entrees": [
        "azerty"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "« Girafe-Volcan-7 » est solide.",
      "attendu": [
       "solide"
      ],
      "scenario": {
       "entrees": [
        "Girafe-Volcan-7"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "12 caractères tout juste : solide.",
      "attendu": [
       "solide"
      ],
      "scenario": {
       "entrees": [
        "abcdefghijkl"
       ]
      }
     }
    ],
    "points": 3,
    "depart": ""
   }
  ]
 },
 "sec-02-e1": {
  "titre": "Les indices d'un message piège",
  "module": "sec-02",
  "taches": [
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/courriel-piege.svg",
    "zones": [
     {
      "id": "expediteur",
      "x": 40,
      "y": 16
     },
     {
      "id": "objet",
      "x": 30,
      "y": 21.6
     },
     {
      "id": "urgence",
      "x": 50,
      "y": 44
     },
     {
      "id": "lien",
      "x": 66,
      "y": 61.8
     },
     {
      "id": "piece-jointe",
      "x": 28,
      "y": 73.6
     }
    ],
    "etiquettes": [
     "Adresse d'expéditeur suspecte",
     "Objet alarmiste",
     "Pression du délai",
     "Lien qui mène ailleurs",
     "Programme déguisé",
     "Signature officielle"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 3
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Probablement un piège",
     "Normal"
    ],
    "elements": [
     "« Ton colis est bloqué, paie 1,99 € de frais ici : bit.ly/… »",
     "Ton professeur te rappelle l'interro de lundi sur la plateforme de l'école",
     "« Félicitations ! Tu as gagné un téléphone, clique vite ! »",
     "« Je suis bloqué à l'étranger, envoie-moi de l'argent » (de l'adresse d'un ami)",
     "Le club de foot annonce l'horaire du match sur son site habituel",
     "Un « technicien » t'appelle : ton ordinateur serait infecté, il faut vite installer son programme"
    ],
    "solution": [
     0,
     1,
     0,
     0,
     1,
     0
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Je ne réponds pas, je signale et je supprime",
     "Je donne mon mot de passe vite",
     "Je réponds pour demander si c'est vrai"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "sec-02-e2": {
  "titre": "Lire une adresse web",
  "module": "sec-02",
  "taches": [
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/adresse-web.svg",
    "zones": [
     {
      "id": "protocole",
      "x": 20,
      "y": 23
     },
     {
      "id": "domaine",
      "x": 52,
      "y": 23
     },
     {
      "id": "chemin",
      "x": 74,
      "y": 23
     },
     {
      "id": "cadenas",
      "x": 8.5,
      "y": 23
     }
    ],
    "etiquettes": [
     "Protocole (connexion chiffrée)",
     "Nom de domaine",
     "Chemin (la page)",
     "Cadenas",
     "Mot de passe"
    ],
    "solution": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "astro-ecole.be",
     "inscription-gratuite.top",
     "login"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Oui, c'est le vrai site",
     "Non, c'est un autre site"
    ],
    "elements": [
     "https://www.astro-ecole.be/agenda",
     "https://astro-ecole.be.verif-compte.net",
     "https://astro-ec0le.be/login",
     "https://cours.astro-ecole.be/maths",
     "https://astro-ecole-be.com"
    ],
    "solution": [
     0,
     1,
     1,
     0,
     1
    ],
    "points": 3
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "le site est forcément honnête",
     "le site est vérifié par la police",
     "la connexion est chiffrée, mais le site peut quand même être une arnaque"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "sec-03-e1": {
  "titre": "Le bestiaire des maliciels",
  "module": "sec-03",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Rançongiciel",
     "Cheval de Troie",
     "Ver",
     "Logiciel espion",
     "Virus"
    ],
    "droite": [
     "Chiffre tes fichiers et réclame de l'argent",
     "Se cache dans un programme qui a l'air utile",
     "Se propage tout seul par le réseau",
     "Observe en secret ce que tu tapes",
     "S'accroche à un fichier et se recopie quand on l'ouvre"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un cheval de Troie caché dans le programme",
     "Aucun risque",
     "Le jeu sera plus lent"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Mes amis reçoivent des messages que je n'ai pas envoyés",
     "L'écran est plus lumineux le matin",
     "Mes fichiers ont une extension inconnue et ne s'ouvrent plus",
     "Des publicités s'ouvrent toutes seules"
    ],
    "bonnes": [
     0,
     2,
     3
    ],
    "points": 2
   }
  ]
 },
 "sec-03-e2": {
  "titre": "Les bons réflexes",
  "module": "sec-03",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Bon réflexe",
     "Danger"
    ],
    "elements": [
     "Installer les mises à jour dès qu'elles arrivent",
     "Brancher une clé USB trouvée dans la cour",
     "Télécharger une appli seulement depuis le magasin officiel",
     "Désactiver l'antivirus parce qu'il ralentit un jeu",
     "Utiliser un compte standard au quotidien",
     "Accepter qu'une appli lampe de poche lise mes contacts"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0,
     1
    ],
    "points": 3
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Lancer une analyse antivirus",
     "Débrancher l'ordinateur du réseau",
     "Changer ses mots de passe depuis un autre appareil sain",
     "Prévenir un adulte ou le responsable informatique"
    ],
    "ordre": [
     1,
     3,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "processus",
    "points": 3,
    "processus": [
     {
      "id": "noyau",
      "nom": "Noyau du système",
      "systeme": true,
      "cpu": 1.2,
      "memoire": 310
     },
     {
      "id": "reseau",
      "nom": "Service réseau",
      "systeme": true,
      "cpu": 0.3,
      "memoire": 60
     },
     {
      "id": "antivirus",
      "nom": "Antivirus",
      "icone": "🛡️",
      "cpu": 0.7,
      "memoire": 230
     },
     {
      "id": "texte",
      "nom": "Traitement de texte",
      "icone": "📝",
      "cpu": 0.5,
      "memoire": 250
     },
     {
      "id": "turbo",
      "nom": "turbo-jeu-gratuit.exe",
      "icone": "❓",
      "cpu": 91,
      "memoire": 1600,
      "etat": "Éditeur inconnu"
     },
     {
      "id": "navigateur",
      "nom": "Navigateur web",
      "icone": "🌐",
      "cpu": 3.8,
      "memoire": 880
     }
    ],
    "verifs": [
     {
      "type": "ferme",
      "message": "Le programme suspect tourne toujours.",
      "id": "turbo"
     },
     {
      "type": "garde",
      "message": "Tu as arrêté l'antivirus : l'ordinateur n'est plus protégé !",
      "id": "antivirus"
     },
     {
      "type": "garde",
      "message": "Tu as arrêté un processus du système !",
      "id": "noyau"
     },
     {
      "type": "garde",
      "message": "Tu as arrêté un processus du système !",
      "id": "reseau"
     },
     {
      "type": "garde",
      "message": "Le traitement de texte fonctionnait : le travail non enregistré est perdu.",
      "id": "texte"
     },
     {
      "type": "garde",
      "message": "Le navigateur fonctionnait normalement.",
      "id": "navigateur"
     }
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Payer la rançon",
     "Restaurer les fichiers depuis une sauvegarde",
     "Redémarrer dix fois"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "sec-04-e1": {
  "titre": "Extensions et droits",
  "module": "sec-04",
  "taches": [
   {
    "id": "x1",
    "type": "explorateur",
    "depart": {
     "Bureau/": "",
     "Documents/": "",
     "Documents/expose-volcans.odt": "Les volcans",
     "Téléchargements/": "",
     "Téléchargements/photo-classe.jpg.exe": "@programme",
     "Téléchargements/photo-sortie.jpg": "@1,8 Mo",
     "Téléchargements/bulletin.pdf": "@120 Ko",
     "Téléchargements/triche-jeu-gratuit.exe": "@programme",
     "Images/": "",
     "Clé/": ""
    },
    "points": 3,
    "verifs": [
     {
      "type": "corbeille",
      "message": "Le programme déguisé photo-classe.jpg.exe n'est pas à la corbeille.",
      "nom": "photo-classe.jpg.exe"
     },
     {
      "type": "corbeille",
      "message": "Le programme triche-jeu-gratuit.exe n'est pas à la corbeille.",
      "nom": "triche-jeu-gratuit.exe"
     },
     {
      "type": "pasCorbeille",
      "message": "photo-sortie.jpg est une vraie photo : ne la supprime pas.",
      "nom": "photo-sortie.jpg"
     },
     {
      "type": "pasCorbeille",
      "message": "bulletin.pdf est un vrai document : ne le supprime pas.",
      "nom": "bulletin.pdf"
     }
    ]
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Lecture seule",
     "Modification"
    ],
    "elements": [
     "Le compte rendu que toute la classe doit lire",
     "Le diaporama que tu prépares avec ton binôme",
     "Les photos de ton exposé, montrées à ta famille",
     "Le tableau des tâches de ton groupe de projet"
    ],
    "solution": [
     0,
     1,
     0,
     1
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "vacances.jpg",
     "musique.mp3",
     "rapport.pdf.exe"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Je verrouille ma session",
     "Rien, je reviens vite",
     "J'éteins l'écran seulement"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Lecture",
     "Modification",
     "Exécution"
    ],
    "elements": [
     "Regarder une photo",
     "Corriger une faute dans un document",
     "Lancer un jeu",
     "Renommer un fichier",
     "Écouter une musique",
     "Démarrer un programme d'installation"
    ],
    "solution": [
     0,
     1,
     2,
     1,
     0,
     2
    ],
    "points": 3
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Oui, tout a disparu pour toujours",
     "Non : il faut réinitialiser l'appareil en effaçant toutes les données",
     "Oui, si je change aussi le mot de passe"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "sec-04-e2": {
  "titre": "Sauvegarder",
  "module": "sec-04",
  "taches": [
   {
    "id": "x1",
    "type": "explorateur",
    "depart": {
     "Documents/": "",
     "Documents/Projet/": "",
     "Documents/Projet/rapport.odt": "Rapport du projet",
     "Documents/Projet/schema.png": "@schéma",
     "Documents/Projet/notes.txt": "notes",
     "Clé/": "",
     "Nuage/": ""
    },
    "points": 3,
    "verifs": [
     {
      "type": "existe",
      "message": "Le rapport n'est pas sur la Clé.",
      "chemin": "Clé/Projet/rapport.odt"
     },
     {
      "type": "existe",
      "message": "Le rapport n'est pas dans le Nuage.",
      "chemin": "Nuage/Projet/rapport.odt"
     },
     {
      "type": "existe",
      "message": "Le schéma n'est pas sauvegardé sur la Clé.",
      "chemin": "Clé/Projet/schema.png"
     },
     {
      "type": "existe",
      "message": "L'original doit rester dans Documents : il faut COPIER, pas déplacer.",
      "chemin": "Documents/Projet/rapport.odt"
     }
    ]
   },
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/regle-321.svg",
    "zones": [
     {
      "id": "trois",
      "x": 18.75,
      "y": 30
     },
     {
      "id": "deux",
      "x": 50,
      "y": 30
     },
     {
      "id": "un",
      "x": 81.25,
      "y": 30
     }
    ],
    "etiquettes": [
     "3 copies",
     "2 supports différents",
     "1 copie ailleurs",
     "3 mots de passe"
    ],
    "solution": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le nuage garde les bons fichiers à coup sûr",
     "Rien du tout",
     "Les fichiers du nuage sont chiffrés aussi : la synchronisation n'est pas une sauvegarde"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "x2",
    "type": "explorateur",
    "points": 3,
    "depart": {
     "Documents/": "",
     "Documents/Projet/": "",
     "Documents/Projet/schema.png": "@schéma",
     "Documents/Projet/notes.txt": "notes",
     "Téléchargements/": "",
     "Clé/": ""
    },
    "corbeille": [
     {
      "nom": "rapport.odt",
      "origine": "Documents/Projet/",
      "contenu": "Rapport du projet"
     },
     {
      "nom": "cadeau-gratuit.exe",
      "origine": "Téléchargements/",
      "contenu": "@programme"
     }
    ],
    "verifs": [
     {
      "type": "existe",
      "message": "Le rapport n'est pas revenu dans Documents › Projet.",
      "chemin": "Documents/Projet/rapport.odt"
     },
     {
      "type": "pasCorbeille",
      "message": "Le programme piégé est encore dans la corbeille : vide-la.",
      "nom": "cadeau-gratuit.exe"
     },
     {
      "type": "absent",
      "message": "Le programme piégé ne doit pas revenir dans Téléchargements !",
      "chemin": "Téléchargements/cadeau-gratuit.exe"
     }
    ]
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Ouvrir l'historique des versions et restaurer celle d'hier",
     "Tout retaper de mémoire",
     "Vider la corbeille"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "sec-05-e1": {
  "titre": "Chiffrer et déchiffrer",
  "module": "sec-05",
  "taches": [
   {
    "id": "t1",
    "type": "texte",
    "acceptes": [
     "OXQH"
    ],
    "points": 1
   },
   {
    "id": "t2",
    "type": "texte",
    "acceptes": [
     "MARS"
    ],
    "points": 1
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "fonction",
      "message": "dechiffrer ne renvoie pas le bon texte.",
      "nom": "dechiffrer",
      "appels": [
       {
        "args": [
         "PDUV",
         3
        ],
        "retour": "MARS"
       },
       {
        "args": [
         "DEF",
         3
        ],
        "retour": "ABC"
       },
       {
        "args": [
         "B !",
         2
        ],
        "retour": "Z !"
       }
      ]
     }
    ],
    "points": 1,
    "depart": ""
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Les messageries chiffrées de bout en bout",
     "Une affiche dans le couloir",
     "Les sites en https",
     "Le Wi-Fi protégé par un mot de passe"
    ],
    "bonnes": [
     0,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Si les fichiers sont rangés dans un dossier nommé « Privé »",
     "Si la clé est chiffrée",
     "Si les extensions sont masquées"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "sec-05-e2": {
  "titre": "Mes données, mes droits",
  "module": "sec-05",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Donnée personnelle",
     "Pas une donnée personnelle"
    ],
    "elements": [
     "Mon adresse",
     "La couleur préférée de « quelqu'un »",
     "Une photo de mon visage",
     "Ma position GPS",
     "La température à Bruxelles aujourd'hui",
     "Mon numéro de téléphone"
    ],
    "solution": [
     0,
     1,
     0,
     0,
     1,
     0
    ],
    "points": 3
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Savoir quelles données une entreprise a sur moi",
     "Faire corriger une donnée fausse",
     "Faire supprimer mes données"
    ],
    "droite": [
     "Droit d'accès",
     "Droit de rectification",
     "Droit à l'effacement (à l'oubli)"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Oui, si elle est drôle",
     "Oui, si je floute le fond",
     "Non, pas sans son accord (et celui de ses parents)"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Mon avis sur un film",
     "Mon adresse",
     "Ma position en direct",
     "Le nom de mon école"
    ],
    "bonnes": [
     1,
     2,
     3
    ],
    "points": 2
   }
  ]
 },
 "sec-06-e1": {
  "titre": "Les trois piliers et le Wi-Fi",
  "module": "sec-06",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Confidentialité",
     "Intégrité",
     "Disponibilité"
    ],
    "droite": [
     "Seules les personnes autorisées peuvent lire",
     "L'information n'est pas modifiée en cachette",
     "L'information est accessible quand on en a besoin"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "a2",
    "type": "associer",
    "gauche": [
     "Un groupe d'escrocs",
     "Un curieux",
     "Un ancien ami fâché"
    ],
    "droite": [
     "Gagner de l'argent : rançon, revente de comptes",
     "Relever un défi, pour voir si ça marche",
     "Se venger ou se moquer"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "q4",
    "type": "qcm",
    "choix": [
     "C'est faux : mes comptes et mes données se revendent, et servent à piéger mes amis",
     "C'est vrai : les pirates ne visent que les banques",
     "C'est vrai : un élève n'a pas de données"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Confidentialité",
     "Intégrité",
     "Disponibilité"
    ],
    "elements": [
     "Un logiciel espion lit tes messages",
     "Quelqu'un change ta note dans le fichier du professeur",
     "Un rançongiciel bloque tous les fichiers de l'école",
     "Ton mot de passe circule dans la classe",
     "Le site de l'école est saturé et ne répond plus",
     "Un camarade modifie ton exposé sans te le dire"
    ],
    "solution": [
     0,
     1,
     2,
     0,
     2,
     1
    ],
    "points": 3
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Sans souci",
     "À éviter"
    ],
    "elements": [
     "Regarder l'horaire des trains",
     "Payer un achat avec la carte de tes parents",
     "Lire la météo",
     "Taper le mot de passe de ta messagerie sur un site sans https",
     "Laisser la connexion automatique aux réseaux ouverts"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     1
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un réseau forcément plus rapide",
     "Un faux point d'accès créé par un pirate",
     "Rien : un nom de réseau ne peut pas être imité"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Il supprime les virus de l'appareil",
     "Il double la vitesse du Wi-Fi",
     "Il fait passer ta connexion dans un tunnel chiffré"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Choisir un mot de passe Wi-Fi long",
     "Donner le mot de passe à tout le quartier",
     "Créer un réseau invité pour les visiteurs",
     "Changer le mot de passe par défaut du routeur"
    ],
    "bonnes": [
     0,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "https://astro-ecole.be est chiffrée.",
      "attendu": [
       "chiffrée"
      ],
      "scenario": {
       "entrees": [
        "https://astro-ecole.be"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "http://astro-ecole.be n'est pas chiffrée.",
      "attendu": [
       "non chiffrée"
      ],
      "scenario": {
       "entrees": [
        "http://astro-ecole.be"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Une adresse qui contient https plus loin n'est pas chiffrée pour autant.",
      "attendu": [
       "non chiffrée"
      ],
      "scenario": {
       "entrees": [
        "http://piege.top/https://"
       ]
      }
     }
    ],
    "points": 3,
    "depart": ""
   }
  ]
 },
 "sec-06-e2": {
  "titre": "Stop au cyberharcèlement",
  "module": "sec-06",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Bloquer l'auteur et signaler le contenu",
     "Si c'est grave : porter plainte avec les preuves",
     "Ne pas répondre",
     "Montrer les captures à un adulte de confiance",
     "Faire des captures d'écran"
    ],
    "ordre": [
     2,
     4,
     0,
     3,
     1
    ],
    "points": 3
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "J'aide la victime",
     "J'aide le harceleur"
    ],
    "elements": [
     "Aimer la publication moqueuse",
     "Envoyer un message de soutien à la victime",
     "Partager la photo « pour rire »",
     "Signaler la publication à la plateforme",
     "Regarder sans rien dire",
     "Prévenir un professeur ou un éducateur"
    ],
    "solution": [
     1,
     0,
     1,
     0,
     1,
     0
    ],
    "points": 3
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "J'ai besoin de parler, gratuitement et sans donner mon nom",
     "Un inconnu me fait du chantage avec une photo",
     "Quelqu'un est en danger immédiat",
     "J'ai reçu un message d'hameçonnage"
    ],
    "droite": [
     "103",
     "116 000",
     "101 ou 112",
     "suspect@safeonweb.be"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "J'en parle tout de suite à un adulte de confiance",
     "Je paie une seule fois pour que ça s'arrête",
     "Je ne paie pas et je n'envoie rien d'autre",
     "Je garde des preuves et je coupe le contact"
    ],
    "bonnes": [
     0,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Les messages peuvent disparaître, et sans preuve il est plus difficile d'agir",
     "La plateforme les exige pour créer un compte",
     "Pour les montrer à toute la classe"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Non, tant que cela reste en ligne",
     "Oui, même derrière un pseudonyme",
     "Seulement si la victime est adulte"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "sec-07-e1": {
  "titre": "Créer et régler des profils",
  "module": "sec-07",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Identifiant",
     "Authentification",
     "Rôle",
     "Espace personnel"
    ],
    "droite": [
     "Le nom d'utilisateur : il dit qui tu es",
     "Le mot de passe ou l'empreinte digitale : la preuve que c'est toi",
     "Administrateur, standard ou invité : ce que tu as le droit de faire",
     "Tes documents et tes réglages"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Administrateur",
     "Standard",
     "Invité"
    ],
    "elements": [
     "La technicienne qui installe les logiciels de la salle",
     "Un élève qui suit le cours chaque semaine",
     "Un visiteur qui consulte un horaire cinq minutes",
     "Un professeur qui prépare ses cours",
     "La personne qui crée les comptes des autres"
    ],
    "solution": [
     0,
     1,
     2,
     1,
     0
    ],
    "points": 3
   },
   {
    "id": "s1",
    "type": "systeme",
    "points": 3,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "compte",
      "message": "Le compte Mila n'existe pas encore.",
      "nom": "Mila"
     },
     {
      "type": "compte",
      "message": "Mila doit avoir un compte standard.",
      "nom": "Mila",
      "role": "standard"
     },
     {
      "type": "compte",
      "message": "Le mot de passe de Mila n'est pas assez solide : au moins 12 caractères, de trois sortes.",
      "nom": "Mila",
      "mdp": 2
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Mila",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {},
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "comptes"
    ],
    "fonctions": false
   },
   {
    "id": "s2",
    "type": "systeme",
    "points": 3,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Zed",
       "role": "standard",
       "mdp": 1
      },
      {
       "nom": "Stagiaire",
       "role": "admin",
       "mdp": 0
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "pasCompte",
      "message": "Le compte de Zed existe toujours.",
      "nom": "Zed"
     },
     {
      "type": "compte",
      "message": "Stagiaire est toujours administrateur.",
      "nom": "Stagiaire",
      "role": "standard"
     },
     {
      "type": "compte",
      "message": "Stagiaire n'a pas encore de mot de passe solide.",
      "nom": "Stagiaire",
      "mdp": 2
     },
     {
      "type": "compte",
      "message": "Le compte de Mme Vega doit rester en place.",
      "nom": "Vega"
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Stagiaire",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {},
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "comptes"
    ],
    "fonctions": false
   },
   {
    "id": "s3",
    "type": "systeme",
    "points": 3,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Visiteur",
       "role": "invite",
       "mdp": 0
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "limite",
      "message": "L'invite de commandes est encore autorisée au Visiteur.",
      "qui": "Visiteur",
      "fonction": "terminal"
     },
     {
      "type": "limite",
      "message": "Les paramètres du système sont encore autorisés au Visiteur.",
      "qui": "Visiteur",
      "fonction": "parametres"
     },
     {
      "type": "limite",
      "message": "Les clés USB sont encore autorisées au Visiteur.",
      "qui": "Visiteur",
      "fonction": "usb"
     },
     {
      "type": "limite",
      "message": "La caméra du Visiteur doit rester autorisée.",
      "qui": "Visiteur",
      "fonction": "camera",
      "bloque": false
     },
     {
      "type": "limite",
      "message": "Ne bloque rien à Mme Vega.",
      "qui": "Vega",
      "fonction": "terminal",
      "bloque": false
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Visiteur",
       "role": "invite",
       "mdp": 0
      }
     ],
     "droits": {},
     "limites": {
      "Visiteur": [
       "terminal",
       "parametres",
       "usb"
      ]
     },
     "certificats": {},
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "comptes"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le compte standard est plus rapide",
     "Le compte administrateur coûte plus cher",
     "Si un programme piégé se lance, il n'aura pas tous les droits"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Le mot de passe finit par être connu de toute l'école",
     "On ne sait plus qui a fait quoi",
     "Chacun peut lire ou effacer le travail des autres",
     "L'ordinateur démarre moins vite"
    ],
    "bonnes": [
     0,
     1,
     2
    ],
    "points": 2
   }
  ]
 },
 "sec-07-e2": {
  "titre": "Qui peut lire, qui peut modifier ?",
  "module": "sec-07",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Lecture",
     "Écriture",
     "Exécution"
    ],
    "elements": [
     "Ouvrir un PDF pour le lire",
     "Corriger une faute dans un texte",
     "Lancer un jeu",
     "Supprimer une photo",
     "Copier un fichier sur sa clé",
     "Démarrer un programme d'installation"
    ],
    "solution": [
     0,
     1,
     2,
     1,
     0,
     2
    ],
    "points": 3
   },
   {
    "id": "s1",
    "type": "systeme",
    "points": 4,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Léa",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Tom",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "droit",
      "message": "Léa ne peut pas encore lire le dossier Cours.",
      "qui": "Léa",
      "chemin": "Partage/Cours/",
      "peut": "L",
      "attendu": true
     },
     {
      "type": "droit",
      "message": "Tom ne peut pas encore lire le dossier Cours.",
      "qui": "Tom",
      "chemin": "Partage/Cours/",
      "peut": "L",
      "attendu": true
     },
     {
      "type": "droit",
      "message": "Mme Vega doit pouvoir lire et modifier le dossier Cours.",
      "qui": "Vega",
      "chemin": "Partage/Cours/",
      "peut": "LE",
      "attendu": true
     },
     {
      "type": "droit",
      "message": "Léa ne doit pas pouvoir modifier les cours.",
      "qui": "Léa",
      "chemin": "Partage/Cours/",
      "peut": "E",
      "attendu": false
     },
     {
      "type": "droit",
      "message": "Tom ne doit pas pouvoir modifier les cours.",
      "qui": "Tom",
      "chemin": "Partage/Cours/",
      "peut": "E",
      "attendu": false
     },
     {
      "type": "droit",
      "message": "Les élèves ne doivent rien voir du dossier Notes.",
      "qui": "Léa",
      "chemin": "Partage/Notes/",
      "peut": "L",
      "attendu": false
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Léa",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Tom",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {
      "Partage/Cours/": {
       "Léa": "L",
       "Tom": "L",
       "Vega": "LE"
      }
     },
     "limites": {},
     "certificats": {},
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "fichiers"
    ],
    "fichiers": {
     "Partage/": {},
     "Partage/Cours/": {},
     "Partage/Cours/lecon-securite.pdf": {
      "taille": "1,2 Mo"
     },
     "Partage/Cours/exercices.odt": {
      "taille": "84 Ko"
     },
     "Partage/Travaux/": {},
     "Partage/Travaux/expose-lea.odp": {
      "taille": "3,1 Mo"
     },
     "Partage/Travaux/expose-tom.odp": {
      "taille": "2,7 Mo"
     },
     "Partage/Notes/": {},
     "Partage/Notes/bulletins.ods": {
      "taille": "56 Ko"
     }
    }
   },
   {
    "id": "s2",
    "type": "systeme",
    "points": 3,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Léa",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Tom",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {
      "Partage/": {
       "Tous": "L"
      },
      "Partage/Notes/": {
       "Vega": "LE"
      }
     },
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "droit",
      "message": "Léa peut encore lire les bulletins.",
      "qui": "Léa",
      "chemin": "Partage/Notes/bulletins.ods",
      "peut": "L",
      "attendu": false
     },
     {
      "type": "droit",
      "message": "Tom peut encore lire les bulletins.",
      "qui": "Tom",
      "chemin": "Partage/Notes/bulletins.ods",
      "peut": "L",
      "attendu": false
     },
     {
      "type": "droit",
      "message": "Mme Vega ne peut plus lire et modifier les bulletins !",
      "qui": "Vega",
      "chemin": "Partage/Notes/bulletins.ods",
      "peut": "LE",
      "attendu": true
     },
     {
      "type": "droit",
      "message": "Les élèves doivent toujours pouvoir lire le dossier Cours.",
      "qui": "Léa",
      "chemin": "Partage/Cours/",
      "peut": "L",
      "attendu": true
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Léa",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Tom",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {
      "Partage/": {
       "Tous": "L"
      },
      "Partage/Notes/": {
       "Vega": "LE",
       "Léa": "/L",
       "Tom": "/L"
      }
     },
     "limites": {},
     "certificats": {},
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "fichiers"
    ],
    "fichiers": {
     "Partage/": {},
     "Partage/Cours/": {},
     "Partage/Cours/lecon-securite.pdf": {
      "taille": "1,2 Mo"
     },
     "Partage/Cours/exercices.odt": {
      "taille": "84 Ko"
     },
     "Partage/Travaux/": {},
     "Partage/Travaux/expose-lea.odp": {
      "taille": "3,1 Mo"
     },
     "Partage/Travaux/expose-tom.odp": {
      "taille": "2,7 Mo"
     },
     "Partage/Notes/": {},
     "Partage/Notes/bulletins.ods": {
      "taille": "56 Ko"
     }
    }
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "R",
     "W",
     "RX",
     "F"
    ],
    "droite": [
     "Lecture",
     "Écriture",
     "Lecture et exécution",
     "Contrôle total"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "s3",
    "type": "systeme",
    "points": 2,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Léa",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Tom",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Noa",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {
      "Partage/Cours/": {
       "Vega": "LE",
       "Léa": "L",
       "Tom": "L"
      }
     },
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "droit",
      "message": "Noa ne peut pas encore lire le dossier Cours.",
      "qui": "Noa",
      "chemin": "Partage/Cours/",
      "peut": "L",
      "attendu": true
     },
     {
      "type": "droit",
      "message": "Noa ne doit pas pouvoir modifier les cours.",
      "qui": "Noa",
      "chemin": "Partage/Cours/",
      "peut": "E",
      "attendu": false
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Léa",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Tom",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Noa",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {
      "Partage/Cours/": {
       "Vega": "LE",
       "Léa": "L",
       "Tom": "L",
       "Noa": "L"
      }
     },
     "limites": {},
     "certificats": {},
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "terminal"
    ],
    "fichiers": {
     "Partage/": {},
     "Partage/Cours/": {},
     "Partage/Cours/lecon-securite.pdf": {
      "taille": "1,2 Mo"
     },
     "Partage/Cours/exercices.odt": {
      "taille": "84 Ko"
     },
     "Partage/Travaux/": {},
     "Partage/Travaux/expose-lea.odp": {
      "taille": "3,1 Mo"
     },
     "Partage/Travaux/expose-tom.odp": {
      "taille": "2,7 Mo"
     },
     "Partage/Notes/": {},
     "Partage/Notes/bulletins.ods": {
      "taille": "56 Ko"
     }
    }
   },
   {
    "id": "s4",
    "type": "systeme",
    "points": 3,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Léa",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Tom",
       "role": "standard",
       "mdp": 2
      }
     ],
     "droits": {
      "Partage/Travaux/": {
       "Tous": "LE"
      }
     },
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "compte",
      "message": "Le compte Sam n'existe pas : net user Sam MotDePasse /add",
      "nom": "Sam"
     },
     {
      "type": "compte",
      "message": "Sam doit avoir un mot de passe : net user Sam MotDePasse /add",
      "nom": "Sam",
      "mdp": 1
     },
     {
      "type": "droit",
      "message": "Sam peut encore écrire dans Travaux.",
      "qui": "Sam",
      "chemin": "Partage/Travaux/",
      "peut": "E",
      "attendu": false
     },
     {
      "type": "droit",
      "message": "Sam doit pouvoir lire les exposés.",
      "qui": "Sam",
      "chemin": "Partage/Travaux/",
      "peut": "L",
      "attendu": true
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      },
      {
       "nom": "Vega",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Léa",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Tom",
       "role": "standard",
       "mdp": 2
      },
      {
       "nom": "Sam",
       "role": "standard",
       "mdp": 1
      }
     ],
     "droits": {
      "Partage/Travaux/": {
       "Tous": "LE",
       "Sam": "/E"
      }
     },
     "limites": {},
     "certificats": {},
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "terminal"
    ],
    "fichiers": {
     "Partage/": {},
     "Partage/Cours/": {},
     "Partage/Cours/lecon-securite.pdf": {
      "taille": "1,2 Mo"
     },
     "Partage/Cours/exercices.odt": {
      "taille": "84 Ko"
     },
     "Partage/Travaux/": {},
     "Partage/Travaux/expose-lea.odp": {
      "taille": "3,1 Mo"
     },
     "Partage/Travaux/expose-tom.odp": {
      "taille": "2,7 Mo"
     },
     "Partage/Notes/": {},
     "Partage/Notes/bulletins.ods": {
      "taille": "56 Ko"
     }
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Léa a la lecture, héritée du dossier parent",
     "Léa a l'écriture, puis on la lui a retirée",
     "Léa est administratrice"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Oui : l'autorisation était là en premier",
     "Non : le refus l'emporte",
     "Oui, mais une seule fois"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "sec-08-e1": {
  "titre": "La carte d'identité du site",
  "module": "sec-08",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Délivré à",
     "Délivré par",
     "Valide du… au…",
     "Empreinte"
    ],
    "droite": [
     "Le site ou l'organisme que le certificat identifie",
     "L'autorité de certification qui s'en porte garante",
     "La période pendant laquelle on peut s'y fier",
     "Le numéro de contrôle qui permet de reconnaître ce certificat"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Prouver que le site est bien celui qu'il prétend être",
     "Permettre de chiffrer la connexion",
     "Garantir que le site ne contient aucune arnaque",
     "Accélérer l'affichage des pages"
    ],
    "bonnes": [
     0,
     1
    ],
    "points": 2
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Je peux continuer",
     "Je m'arrête"
    ],
    "elements": [
     "Cadenas fermé et nom de domaine exact",
     "« Certificat expiré »",
     "« Autorité de certification inconnue »",
     "« Le certificat est émis pour un autre site »",
     "Cadenas fermé sur le site de ma banque, dont j'ai tapé l'adresse moi-même"
    ],
    "solution": [
     0,
     1,
     1,
     1,
     0
    ],
    "points": 3
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Choisir le magasin des autorités racines de confiance",
     "Recevoir le fichier du certificat d'une personne de confiance",
     "Confirmer l'installation",
     "Comparer son empreinte avec celle donnée par le responsable",
     "Ouvrir le certificat : « délivré à », « délivré par », dates"
    ],
    "ordre": [
     1,
     4,
     3,
     0,
     2
    ],
    "points": 3
   },
   {
    "id": "s1",
    "type": "systeme",
    "points": 3,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {
      "asc": "racine"
     }
    },
    "verifs": [
     {
      "type": "certificat",
      "message": "Le certificat de l'école n'est pas installé dans les autorités racines de confiance.",
      "id": "ecole",
      "magasin": "racine"
     },
     {
      "type": "pasCertificat",
      "message": "Tu as installé le certificat dont l'empreinte ne correspond pas !",
      "id": "faux"
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {
      "asc": "racine",
      "ecole": "racine"
     },
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "certificats"
    ],
    "certificats": [
     {
      "id": "asc",
      "nom": "Autorité Stellaire de Confiance",
      "emetteur": "Autorité Stellaire de Confiance",
      "debut": "01/01/2020",
      "fin": "31/12/2039",
      "empreinte": "3f5d028f8d36843f899a99ac2258d02a8ffc845f08e15954a991991c30bac135",
      "systeme": true
     },
     {
      "id": "ecole",
      "nom": "École Orion, autorité interne",
      "emetteur": "École Orion, autorité interne",
      "debut": "01/09/2026",
      "fin": "31/08/2031",
      "empreinte": "c6030c682b5756aa8d737ddd9f0d4d731175f4d084761653a70f4b585755a9f2",
      "fichier": "ecole-orion-autorite.cer"
     },
     {
      "id": "faux",
      "nom": "Ecole Orion, autorite interne",
      "emetteur": "Ecole Orion, autorite interne",
      "debut": "20/12/2026",
      "fin": "20/12/2027",
      "empreinte": "5d8bf648db63eb8ade325297a593abd2894d8a22ac00e7613edb84de1faacd8b",
      "fichier": "ecole-orion-autorite-NOUVEAU.cer"
     }
    ],
    "sites": [
     {
      "adresse": "https://intranet.ecole-orion.example",
      "autorite": "ecole"
     },
     {
      "adresse": "https://www.astro-banque.example",
      "autorite": "asc"
     }
    ],
    "date": "15 janvier 2027",
    "html": "<p>Empreinte affichée par M. Kepler : <code class='empreinte-consigne'>c6030c682b5756aa8d737ddd9f0d4d731175f4d084761653a70f4b585755a9f2</code></p>"
   },
   {
    "id": "s2",
    "type": "systeme",
    "points": 2,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {
      "asc": "racine",
      "ecole": "racine",
      "pirate": "racine"
     }
    },
    "verifs": [
     {
      "type": "pasCertificat",
      "message": "L'autorité inconnue est toujours installée.",
      "id": "pirate"
     },
     {
      "type": "certificat",
      "message": "Le certificat de l'école doit rester installé.",
      "id": "ecole"
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {
      "asc": "racine",
      "ecole": "racine"
     },
     "supprimes": [],
     "empreintes": []
    },
    "vues": [
     "certificats"
    ],
    "certificats": [
     {
      "id": "asc",
      "nom": "Autorité Stellaire de Confiance",
      "emetteur": "Autorité Stellaire de Confiance",
      "debut": "01/01/2020",
      "fin": "31/12/2039",
      "empreinte": "3f5d028f8d36843f899a99ac2258d02a8ffc845f08e15954a991991c30bac135",
      "systeme": true
     },
     {
      "id": "ecole",
      "nom": "École Orion, autorité interne",
      "emetteur": "École Orion, autorité interne",
      "debut": "01/09/2026",
      "fin": "31/08/2031",
      "empreinte": "c6030c682b5756aa8d737ddd9f0d4d731175f4d084761653a70f4b585755a9f2",
      "fichier": "ecole-orion-autorite.cer"
     },
     {
      "id": "pirate",
      "nom": "Super Sécurité Gratuite",
      "emetteur": "Super Sécurité Gratuite",
      "debut": "02/01/2027",
      "fin": "02/01/2047",
      "empreinte": "a003c2518ba775aa854903f9099ac6f13e98ed41d411a5eeba07d6bd79c1b305"
     }
    ],
    "sites": [
     {
      "adresse": "https://intranet.ecole-orion.example",
      "autorite": "ecole"
     },
     {
      "adresse": "https://www.astro-banque.example",
      "autorite": "asc"
     }
    ],
    "date": "15 janvier 2027"
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "L'ordinateur deviendrait beaucoup plus lent",
     "Il pourrait se faire passer pour n'importe quel site sans que le navigateur alerte",
     "Le certificat prendrait toute la place du disque"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Que c'est le vrai site d'Astro-Banque",
     "Que le site est honnête",
     "Seulement que la connexion avec gagner-vite.top est chiffrée"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "sec-08-e2": {
  "titre": "L'empreinte ne ment pas",
  "module": "sec-08",
  "taches": [
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Leur contenu est identique",
     "Ils portent le même nom",
     "Ils ont été créés le même jour"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "change d'un seul caractère",
     "devient complètement différente",
     "ne change pas"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 64,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "s1",
    "type": "systeme",
    "points": 3,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "empreinte",
      "message": "Tu n'as pas calculé l'empreinte de astrodraw-setup.exe.",
      "chemin": "Téléchargements/astrodraw-setup.exe"
     },
     {
      "type": "empreinte",
      "message": "Tu n'as pas calculé l'empreinte de astrodraw-setup (1).exe.",
      "chemin": "Téléchargements/astrodraw-setup (1).exe"
     },
     {
      "type": "supprime",
      "message": "La copie modifiée est toujours là.",
      "chemin": "Téléchargements/astrodraw-setup (1).exe"
     },
     {
      "type": "present",
      "message": "Tu as supprimé le bon fichier !",
      "chemin": "Téléchargements/astrodraw-setup.exe"
     },
     {
      "type": "present",
      "message": "La notice n'avait rien à se reprocher.",
      "chemin": "Téléchargements/notice.pdf"
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {},
     "supprimes": [
      "Téléchargements/astrodraw-setup (1).exe"
     ],
     "empreintes": [
      "Téléchargements/astrodraw-setup.exe",
      "Téléchargements/astrodraw-setup (1).exe"
     ]
    },
    "vues": [
     "fichiers"
    ],
    "fichiers": {
     "Téléchargements/": {},
     "Téléchargements/astrodraw-setup.exe": {
      "taille": "48,2 Mo",
      "empreinte": "0885d0b47a84e8d19020688c4981accab4cf186492839a08b7a46873b45a1a60"
     },
     "Téléchargements/astrodraw-setup (1).exe": {
      "taille": "48,2 Mo",
      "empreinte": "a99bae9af0b93594dba9a631073cc0e85291689e099238bbee84c6577932d3dc"
     },
     "Téléchargements/notice.pdf": {
      "taille": "640 Ko"
     }
    },
    "annonce": {
     "titre": "Site officiel d'AstroDraw, page « Télécharger »",
     "lignes": [
      {
       "nom": "astrodraw-setup.exe (version 4.2)",
       "empreinte": "0885d0b47a84e8d19020688c4981accab4cf186492839a08b7a46873b45a1a60"
      }
     ]
    },
    "suppression": true
   },
   {
    "id": "s2",
    "type": "systeme",
    "points": 4,
    "depart": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {}
    },
    "verifs": [
     {
      "type": "empreinte",
      "message": "Tu n'as pas calculé l'empreinte de pilote-radio.zip.",
      "chemin": "Mises-a-jour/pilote-radio.zip"
     },
     {
      "type": "empreinte",
      "message": "Tu n'as pas calculé l'empreinte de navigation-v2.zip.",
      "chemin": "Mises-a-jour/navigation-v2.zip"
     },
     {
      "type": "empreinte",
      "message": "Tu n'as pas calculé l'empreinte de cartes-stellaires.zip.",
      "chemin": "Mises-a-jour/cartes-stellaires.zip"
     },
     {
      "type": "supprime",
      "message": "Le fichier modifié est toujours là.",
      "chemin": "Mises-a-jour/navigation-v2.zip"
     },
     {
      "type": "present",
      "message": "pilote-radio.zip était intact.",
      "chemin": "Mises-a-jour/pilote-radio.zip"
     },
     {
      "type": "present",
      "message": "cartes-stellaires.zip était intact.",
      "chemin": "Mises-a-jour/cartes-stellaires.zip"
     }
    ],
    "solution": {
     "comptes": [
      {
       "nom": "Capitaine",
       "role": "admin",
       "mdp": 2
      }
     ],
     "droits": {},
     "limites": {},
     "certificats": {},
     "supprimes": [
      "Mises-a-jour/navigation-v2.zip"
     ],
     "empreintes": [
      "Mises-a-jour/pilote-radio.zip",
      "Mises-a-jour/navigation-v2.zip",
      "Mises-a-jour/cartes-stellaires.zip"
     ]
    },
    "vues": [
     "terminal"
    ],
    "fichiers": {
     "Mises-a-jour/": {},
     "Mises-a-jour/pilote-radio.zip": {
      "taille": "3,4 Mo",
      "empreinte": "2808a021645a4130380482dc0d4b78ef34934460ce7582ed36ac2252f1873a66"
     },
     "Mises-a-jour/navigation-v2.zip": {
      "taille": "12,6 Mo",
      "empreinte": "3032f2ea7d756c6a7eb0394063838a39be0ba53681f5252f8a1dafe3ecf6aeec"
     },
     "Mises-a-jour/cartes-stellaires.zip": {
      "taille": "27,9 Mo",
      "empreinte": "a60b90f798d601889d086100aba6a3d8826a242782be36a76b017cfa702403a9"
     }
    },
    "suppression": true,
    "html": "<table><tr><th>Fichier</th><th>Empreinte SHA-256 officielle</th></tr><tr><td>pilote-radio.zip</td><td><code class='empreinte-consigne'>2808a021645a4130380482dc0d4b78ef34934460ce7582ed36ac2252f1873a66</code></td></tr><tr><td>navigation-v2.zip</td><td><code class='empreinte-consigne'>991e8d76acc6f8ebc0b79d6b85dc8bdb3bdafc1c86cabf0e4a2a5df3dd97143a</code></td></tr><tr><td>cartes-stellaires.zip</td><td><code class='empreinte-consigne'>a60b90f798d601889d086100aba6a3d8826a242782be36a76b017cfa702403a9</code></td></tr></table>"
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Empreinte (intégrité)",
     "Chiffrement (confidentialité)"
    ],
    "elements": [
     "Vérifier qu'un téléchargement n'a pas été modifié",
     "Rendre un message illisible sans la clé",
     "Repérer un fichier abîmé pendant une copie",
     "Protéger le contenu d'une clé USB perdue",
     "Impossible de revenir au fichier de départ",
     "On retrouve le texte avec la bonne clé"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0,
     1
    ],
    "points": 3
   }
  ]
 },
 "res-01-e1": {
  "titre": "Le vocabulaire du réseau",
  "module": "res-01",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Switch",
     "Routeur",
     "Point d'accès",
     "Carte réseau",
     "Pare-feu"
    ],
    "droite": [
     "Relie les appareils d'un réseau local, envoie au bon destinataire",
     "Relie des réseaux différents et choisit le chemin",
     "Relie les appareils sans fil au réseau câblé",
     "La prise de l'appareil, avec son adresse MAC",
     "Filtre ce qui entre et sort selon des règles"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 3
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "PAN",
     "LAN",
     "MAN",
     "WAN"
    ],
    "elements": [
     "Une montre connectée à un téléphone",
     "Les PC de la salle informatique",
     "Les écoles d'une ville reliées en fibre",
     "Les agences d'une banque dans tout le pays",
     "Le réseau de la maison",
     "Des écouteurs sans fil"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     1,
     0
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "le client",
     "le serveur",
     "un pair"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "C'est un réseau de réseaux",
     "C'est un seul énorme serveur",
     "C'est un logiciel",
     "C'est un LAN"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 16,
    "tolerance": 0,
    "points": 2,
    "unite": "secondes"
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "Un câble en cuivre",
     "Une fibre optique",
     "Les ondes radio",
     "Un câble d'alimentation électrique seul"
    ],
    "bonnes": [
     0,
     1,
     2
    ],
    "points": 1
   }
  ]
 },
 "res-01-e2": {
  "titre": "Mon premier réseau local",
  "module": "res-01",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 16,
       "y": 28,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.1",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 84,
       "y": 28,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.2",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": []
    },
    "verifs": [
     {
      "type": "appareils",
      "message": "Ajoute un switch (bouton « Switch »).",
      "typeAppareil": "switch",
      "min": 1
     },
     {
      "type": "relie",
      "message": "PC1 n'est pas relié au switch.",
      "a": "PC1",
      "typeB": "switch"
     },
     {
      "type": "relie",
      "message": "PC2 n'est pas relié au switch.",
      "a": "PC2",
      "typeB": "switch"
     },
     {
      "type": "ping",
      "message": "PC1 n'arrive pas à joindre PC2 (vérifie le type de câble : un lien rouge est éteint).",
      "de": "PC1",
      "vers": "192.168.1.2"
     }
    ],
    "points": 4,
    "palette": [
     "switch",
     "hub"
    ]
   },
   {
    "id": "r2",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 15,
       "y": 25,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.1",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 50,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.2",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 85,
       "y": 25,
       "cfg": {
        "mode": "statique",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 50,
       "y": 62,
       "cfg": {},
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC3",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "ipDans",
      "message": "PC3 doit avoir une adresse du réseau 192.168.1.0 avec le masque 255.255.255.0.",
      "appareil": "PC3",
      "reseau": "192.168.1.0/24"
     },
     {
      "type": "ipUniques",
      "message": "Deux appareils ont la même adresse IP : conflit !"
     },
     {
      "type": "joignables",
      "message": "Tous les PC doivent pouvoir se joindre (teste avec ping)."
     }
    ],
    "points": 3
   }
  ]
 },
 "res-02-e1": {
  "titre": "Reconnaître les topologies",
  "module": "res-02",
  "taches": [
   {
    "id": "t1",
    "type": "etiqueter",
    "schema": "medias/topologies.svg",
    "zones": [
     {
      "id": "bus",
      "x": 17,
      "y": 25
     },
     {
      "id": "anneau",
      "x": 50,
      "y": 24
     },
     {
      "id": "etoile",
      "x": 83,
      "y": 24
     },
     {
      "id": "arbre",
      "x": 17,
      "y": 75
     },
     {
      "id": "maille",
      "x": 50,
      "y": 74
     }
    ],
    "etiquettes": [
     "Bus",
     "Anneau",
     "Étoile",
     "Arbre (étoile étendue)",
     "Maillée",
     "Pair-à-pair"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 3
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Tout le réseau tombe",
     "Seul ce poste est coupé",
     "Les données passent ailleurs"
    ],
    "elements": [
     "Bus",
     "Étoile",
     "Maillée",
     "Anneau simple"
    ],
    "solution": [
     0,
     1,
     2,
     0
    ],
    "points": 2
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 15,
    "tolerance": 0,
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "L'étoile (ou l'arbre)",
     "Le bus",
     "L'anneau"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Le switch central : s'il tombe, tout s'arrête",
     "Chaque câble coupé arrête tout",
     "On ne peut pas ajouter de poste"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-02-e2": {
  "titre": "Construire une étoile",
  "module": "res-02",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 15,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.1",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 85,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.2",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 15,
       "y": 78,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.3",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC4",
       "type": "pc",
       "nom": "PC4",
       "x": 85,
       "y": 78,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.4",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": []
    },
    "verifs": [
     {
      "type": "etoile",
      "message": "Ce n'est pas encore une étoile : chaque PC doit avoir UN câble, vers le même switch central.",
      "min": 4
     },
     {
      "type": "cablesCorrects",
      "message": "Un câble est rouge : mauvais type."
     },
     {
      "type": "joignables",
      "message": "Tous les PC ne se joignent pas."
     }
    ],
    "points": 3,
    "palette": [
     "switch",
     "hub"
    ]
   }
  ]
 },
 "res-02-e3": {
  "titre": "L'étoile étendue",
  "module": "res-02",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 10,
       "y": 22,
       "cfg": {
        "mode": "statique",
        "ip": "10.1.0.1",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 10,
       "y": 78,
       "cfg": {
        "mode": "statique",
        "ip": "10.1.0.2",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 30,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "SW2",
       "type": "switch",
       "nom": "SW2",
       "x": 70,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 90,
       "y": 22,
       "cfg": {
        "mode": "statique",
        "ip": "10.1.0.3",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC4",
       "type": "pc",
       "nom": "PC4",
       "x": 90,
       "y": 78,
       "cfg": {
        "mode": "statique",
        "ip": "10.1.0.4",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC3",
       "b": "SW2",
       "type": "droit"
      },
      {
       "a": "PC4",
       "b": "SW2",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "relie",
      "message": "SW1 et SW2 ne sont pas reliés.",
      "a": "SW1",
      "b": "SW2"
     },
     {
      "type": "cablesCorrects",
      "message": "Le câble entre les switchs est éteint : quel type faut-il entre deux switchs ?"
     },
     {
      "type": "joignables",
      "message": "PC1 doit pouvoir joindre PC4."
     }
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Arbre (étoile étendue)",
     "Bus",
     "Anneau"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-03-e1": {
  "titre": "Convertir en binaire",
  "module": "res-03",
  "taches": [
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 10,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 255,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "n3",
    "type": "nombre",
    "attendu": 168,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "t1",
    "type": "texte",
    "acceptes": [
     "10101100"
    ],
    "points": 1
   },
   {
    "id": "t2",
    "type": "texte",
    "acceptes": [
     "00001111"
    ],
    "points": 1
   },
   {
    "id": "n4",
    "type": "nombre",
    "attendu": 1024,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "32",
     "8",
     "48",
     "128"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-03-e2": {
  "titre": "Masques et réseaux",
  "module": "res-03",
  "taches": [
   {
    "id": "t1",
    "type": "texte",
    "acceptes": [
     "192.168.5.0"
    ],
    "points": 1
   },
   {
    "id": "t2",
    "type": "texte",
    "acceptes": [
     "10.4.2.255"
    ],
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 254,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 62,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "t3",
    "type": "texte",
    "acceptes": [
     "255.255.0.0"
    ],
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "192.168.1.200",
     "192.168.2.10",
     "192.168.1.1",
     "192.169.1.10"
    ],
    "bonnes": [
     0,
     2
    ],
    "points": 1
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Privée",
     "Publique"
    ],
    "elements": [
     "192.168.0.12",
     "10.8.3.1",
     "8.8.8.8",
     "172.20.1.5",
     "193.190.10.5"
    ],
    "solution": [
     0,
     0,
     1,
     0,
     1
    ],
    "points": 2
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Il n'a pas trouvé de serveur DHCP",
     "Tout va bien",
     "Il est sur Internet"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-03-e3": {
  "titre": "Adresser un réseau",
  "module": "res-03",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 50,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 15,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 85,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 15,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC4",
       "type": "pc",
       "nom": "PC4",
       "x": 85,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC3",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC4",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "ipDans",
      "message": "PC1 : adresse ou masque incorrect.",
      "appareil": "PC1",
      "reseau": "172.16.5.0/24"
     },
     {
      "type": "ipDans",
      "message": "PC2 : adresse ou masque incorrect.",
      "appareil": "PC2",
      "reseau": "172.16.5.0/24"
     },
     {
      "type": "ipDans",
      "message": "PC3 : adresse ou masque incorrect.",
      "appareil": "PC3",
      "reseau": "172.16.5.0/24"
     },
     {
      "type": "ipDans",
      "message": "PC4 : adresse ou masque incorrect.",
      "appareil": "PC4",
      "reseau": "172.16.5.0/24"
     },
     {
      "type": "ipUniques",
      "message": "Deux PC ont la même adresse."
     },
     {
      "type": "joignables",
      "message": "Les PC ne se joignent pas tous."
     }
    ],
    "points": 6
   },
   {
    "id": "r2",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 50,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 15,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.1",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 85,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.2",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 15,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.255",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC4",
       "type": "pc",
       "nom": "PC4",
       "x": 85,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.2.4",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC3",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC4",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "ipDans",
      "message": "PC3 a une adresse interdite : laquelle est réservée ?",
      "appareil": "PC3",
      "reseau": "192.168.1.0/24"
     },
     {
      "type": "ipDans",
      "message": "PC4 n'est pas dans le bon réseau.",
      "appareil": "PC4",
      "reseau": "192.168.1.0/24"
     },
     {
      "type": "ipUniques",
      "message": "Conflit d'adresses."
     },
     {
      "type": "joignables",
      "message": "Tous les PC doivent se joindre."
     },
     {
      "type": "config",
      "message": "Ne change pas l'adresse de PC1.",
      "appareil": "PC1",
      "champ": "ip",
      "valeur": "192.168.1.1",
      "garde": true
     },
     {
      "type": "config",
      "message": "Ne change pas l'adresse de PC2.",
      "appareil": "PC2",
      "champ": "ip",
      "valeur": "192.168.1.2",
      "garde": true
     }
    ],
    "points": 4
   }
  ]
 },
 "res-04-e1": {
  "titre": "Les couches dans l'ordre",
  "module": "res-04",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Transport",
     "Application",
     "Physique",
     "Présentation",
     "Liaison",
     "Session",
     "Réseau"
    ],
    "ordre": [
     2,
     4,
     6,
     0,
     5,
     3,
     1
    ],
    "points": 3
   },
   {
    "id": "o2",
    "type": "ordonner",
    "elements": [
     "Paquet",
     "Bits",
     "Données",
     "Trame",
     "Segment"
    ],
    "ordre": [
     2,
     4,
     0,
     3,
     1
    ],
    "points": 2
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Hub",
     "Switch",
     "Routeur"
    ],
    "droite": [
     "1 — Physique",
     "2 — Liaison",
     "3 — Réseau"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "a2",
    "type": "associer",
    "gauche": [
     "Application",
     "Transport",
     "Internet",
     "Accès réseau"
    ],
    "droite": [
     "Couches 5, 6 et 7",
     "Couche 4",
     "Couche 3",
     "Couches 1 et 2"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   }
  ]
 },
 "res-04-e2": {
  "titre": "Protocoles et ports",
  "module": "res-04",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "HTTP",
     "HTTPS",
     "DNS",
     "SSH",
     "FTP"
    ],
    "droite": [
     "80",
     "443",
     "53",
     "22",
     "21"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 3
   },
   {
    "id": "a2",
    "type": "associer",
    "gauche": [
     "DHCP",
     "DNS",
     "SMTP",
     "IMAP"
    ],
    "droite": [
     "Donner une adresse IP automatiquement",
     "Traduire un nom en adresse IP",
     "Envoyer un courriel",
     "Lire ses courriels sur le serveur"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Plutôt TCP (fiable)",
     "Plutôt UDP (rapide)"
    ],
    "elements": [
     "Télécharger un fichier",
     "Appel vidéo en direct",
     "Envoyer un courriel",
     "Jeu en ligne rapide",
     "Afficher une page web"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0
    ],
    "points": 2
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Application",
     "Transport",
     "Internet",
     "Accès réseau"
    ],
    "elements": [
     "HTTP",
     "TCP",
     "IP",
     "Ethernet",
     "DNS",
     "UDP"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     0,
     1
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "désigner le programme destinataire sur l'appareil",
     "désigner l'appareil sur le réseau",
     "brancher le câble"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-05-e1": {
  "titre": "Le bon câble",
  "module": "res-05",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "bleu",
     "blanc-orange",
     "marron",
     "blanc-vert",
     "vert",
     "orange",
     "blanc-marron",
     "blanc-bleu"
    ],
    "ordre": [
     1,
     5,
     3,
     0,
     7,
     4,
     6,
     2
    ],
    "points": 3
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Câble droit",
     "Câble croisé"
    ],
    "elements": [
     "PC ↔ switch",
     "Switch ↔ switch",
     "PC ↔ PC",
     "Routeur ↔ switch",
     "PC ↔ routeur",
     "Serveur ↔ switch"
    ],
    "solution": [
     0,
     1,
     1,
     0,
     1,
     0
    ],
    "points": 3
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 100,
    "tolerance": 0,
    "points": 1,
    "unite": "mètres"
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Paire torsadée",
     "Fibre optique",
     "Wi-Fi"
    ],
    "elements": [
     "Relier deux bâtiments à 800 m",
     "Brancher un PC fixe dans la classe",
     "Connecter des tablettes qui se déplacent",
     "Câble près de grosses machines électriques"
    ],
    "solution": [
     1,
     0,
     2,
     1
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il envoie chaque trame seulement vers le bon port grâce aux adresses MAC",
     "Il amplifie le signal",
     "Il donne des adresses IP"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "WPA3 (ou WPA2) avec un mot de passe solide",
     "Réseau ouvert sans mot de passe",
     "Cacher le point d'accès dans un placard"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-05-e2": {
  "titre": "Câbler la salle",
  "module": "res-05",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 10,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.10",
        "masque": "255.255.255.0",
        "passerelle": "192.168.1.1",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 10,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.11",
        "masque": "255.255.255.0",
        "passerelle": "192.168.1.1",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 30,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "SW2",
       "type": "switch",
       "nom": "SW2",
       "x": 55,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "R1",
       "type": "routeur",
       "nom": "R1",
       "x": 75,
       "y": 50,
       "cfg": {
        "interfaces": {
         "g0": {
          "ip": "192.168.1.1",
          "masque": "255.255.255.0"
         },
         "g1": {
          "ip": "192.168.2.1",
          "masque": "255.255.255.0"
         }
        },
        "routes": []
       },
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 92,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.2.10",
        "masque": "255.255.255.0",
        "passerelle": "192.168.2.1",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": []
    },
    "verifs": [
     {
      "type": "relie",
      "message": "PC1 doit être branché sur SW1.",
      "a": "PC1",
      "b": "SW1"
     },
     {
      "type": "relie",
      "message": "PC2 doit être branché sur SW1.",
      "a": "PC2",
      "b": "SW1"
     },
     {
      "type": "relie",
      "message": "SW1 doit être relié à SW2.",
      "a": "SW1",
      "b": "SW2"
     },
     {
      "type": "relie",
      "message": "SW2 doit être relié au routeur.",
      "a": "SW2",
      "b": "R1"
     },
     {
      "type": "relie",
      "message": "PC3 doit être branché directement sur le routeur.",
      "a": "PC3",
      "b": "R1"
     },
     {
      "type": "cablesCorrects",
      "message": "Au moins un lien est rouge : mauvais type de câble."
     },
     {
      "type": "joignables",
      "message": "PC1 doit pouvoir joindre PC3 à travers le routeur.",
      "appareils": [
       "PC1",
       "PC2",
       "PC3"
      ]
     }
    ],
    "points": 7
   }
  ]
 },
 "res-05-e3": {
  "titre": "Ajouter du Wi-Fi",
  "module": "res-05",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 30,
       "y": 45,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 10,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.10",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "LAP1",
       "type": "portable",
       "nom": "LAP1",
       "x": 75,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.21",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "LAP2",
       "type": "portable",
       "nom": "LAP2",
       "x": 88,
       "y": 62,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.22",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "appareils",
      "message": "Ajoute un point d'accès.",
      "typeAppareil": "ap",
      "min": 1
     },
     {
      "type": "relie",
      "message": "Le point d'accès doit être relié au switch.",
      "a": "SW1",
      "typeB": "ap"
     },
     {
      "type": "relie",
      "message": "LAP1 n'est pas connecté au point d'accès.",
      "a": "LAP1",
      "typeB": "ap"
     },
     {
      "type": "relie",
      "message": "LAP2 n'est pas connecté au point d'accès.",
      "a": "LAP2",
      "typeB": "ap"
     },
     {
      "type": "joignables",
      "message": "PC1 et les portables ne se joignent pas."
     }
    ],
    "points": 5,
    "palette": [
     "ap",
     "switch"
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "2,4 GHz",
     "5 GHz",
     "6 GHz"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-06-e1": {
  "titre": "Le routeur et la passerelle",
  "module": "res-06",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 8,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.10",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 8,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.11",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 27,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "R1",
       "type": "routeur",
       "nom": "R1",
       "x": 50,
       "y": 50,
       "cfg": {
        "interfaces": {},
        "routes": []
       },
       "fixe": true
      },
      {
       "id": "SW2",
       "type": "switch",
       "nom": "SW2",
       "x": 73,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 92,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.2.10",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC4",
       "type": "pc",
       "nom": "PC4",
       "x": 92,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.2.11",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "SW1",
       "b": "R1",
       "type": "droit"
      },
      {
       "a": "R1",
       "b": "SW2",
       "type": "droit"
      },
      {
       "a": "PC3",
       "b": "SW2",
       "type": "droit"
      },
      {
       "a": "PC4",
       "b": "SW2",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "ping",
      "message": "PC1 ne joint pas le routeur : l'interface g0 doit avoir une adresse du réseau de gauche (192.168.1.1).",
      "de": "PC1",
      "vers": "192.168.1.1"
     },
     {
      "type": "ping",
      "message": "PC3 ne joint pas le routeur : l'interface g1 doit avoir une adresse du réseau de droite (192.168.2.1).",
      "de": "PC3",
      "vers": "192.168.2.1"
     },
     {
      "type": "config",
      "message": "La passerelle de PC1 doit être l'adresse du routeur dans son réseau.",
      "appareil": "PC1",
      "champ": "passerelle",
      "valeur": "192.168.1.1"
     },
     {
      "type": "config",
      "message": "La passerelle de PC4 doit être l'adresse du routeur dans son réseau.",
      "appareil": "PC4",
      "champ": "passerelle",
      "valeur": "192.168.2.1"
     },
     {
      "type": "joignables",
      "message": "Les 4 PC ne se joignent pas encore."
     }
    ],
    "points": 5
   },
   {
    "id": "r2",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 8,
       "y": 25,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.10.10",
        "masque": "255.255.255.0",
        "passerelle": "192.168.10.1",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "R1",
       "type": "routeur",
       "nom": "R1",
       "x": 33,
       "y": 50,
       "cfg": {
        "interfaces": {
         "g0": {
          "ip": "192.168.10.1",
          "masque": "255.255.255.0"
         },
         "g1": {
          "ip": "10.0.0.1",
          "masque": "255.255.255.252"
         }
        },
        "routes": []
       },
       "fixe": true
      },
      {
       "id": "R2",
       "type": "routeur",
       "nom": "R2",
       "x": 67,
       "y": 50,
       "cfg": {
        "interfaces": {
         "g0": {
          "ip": "10.0.0.2",
          "masque": "255.255.255.252"
         },
         "g1": {
          "ip": "192.168.20.1",
          "masque": "255.255.255.0"
         }
        },
        "routes": []
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 92,
       "y": 25,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.20.10",
        "masque": "255.255.255.0",
        "passerelle": "192.168.20.1",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "R1",
       "type": "croise"
      },
      {
       "a": "R1",
       "b": "R2",
       "type": "croise"
      },
      {
       "a": "R2",
       "b": "PC2",
       "type": "croise"
      }
     ]
    },
    "verifs": [
     {
      "type": "ping",
      "message": "PC1 ne joint pas PC2 : R1 sait-il où est le réseau 192.168.20.0 ?",
      "de": "PC1",
      "vers": "192.168.20.10"
     },
     {
      "type": "ping",
      "message": "PC2 ne joint pas PC1 : R2 a aussi besoin d'une route (le retour !).",
      "de": "PC2",
      "vers": "192.168.10.10"
     }
    ],
    "points": 2
   }
  ]
 },
 "res-06-e2": {
  "titre": "DHCP et DNS",
  "module": "res-06",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "SRV",
       "type": "serveur",
       "nom": "SRV",
       "x": 50,
       "y": 15,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.2",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 50,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 15,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 50,
       "y": 82,
       "cfg": {
        "mode": "statique",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 85,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "SRV",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC3",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "dhcp",
      "message": "PC1 n'a pas reçu d'adresse du serveur DHCP.",
      "appareil": "PC1"
     },
     {
      "type": "dhcp",
      "message": "PC2 n'a pas reçu d'adresse du serveur DHCP.",
      "appareil": "PC2"
     },
     {
      "type": "dhcp",
      "message": "PC3 n'a pas reçu d'adresse du serveur DHCP.",
      "appareil": "PC3"
     },
     {
      "type": "joignables",
      "message": "Les PC et le serveur doivent se joindre.",
      "appareils": [
       "PC1",
       "PC2",
       "PC3",
       "SRV"
      ]
     }
    ],
    "points": 4
   },
   {
    "id": "r2",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 12,
       "y": 30,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.10",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": "192.168.1.2"
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 45,
       "y": 55,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "DNS",
       "type": "serveur",
       "nom": "DNS",
       "x": 80,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.2",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "WEB",
       "type": "serveur",
       "nom": "WEB",
       "x": 80,
       "y": 82,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.80",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": "",
        "web": true
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "DNS",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "WEB",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "nomResolu",
      "message": "PC1 n'obtient pas l'adresse de www.station.astro.",
      "de": "PC1",
      "nom": "www.station.astro"
     },
     {
      "type": "ping",
      "message": "Le ping par le nom ne marche pas encore.",
      "de": "PC1",
      "vers": "www.station.astro"
     }
    ],
    "points": 2
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Request",
     "Discover",
     "Ack",
     "Offer"
    ],
    "ordre": [
     1,
     3,
     0,
     2
    ],
    "points": 2
   }
  ]
 },
 "res-06-e3": {
  "titre": "La station en panne",
  "module": "res-06",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 8,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.10.11",
        "masque": "255.255.255.0",
        "passerelle": "192.168.10.1",
        "dns": "192.168.20.10"
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 8,
       "y": 52,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.10.12",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": "192.168.20.10"
       },
       "fixe": true
      },
      {
       "id": "PC3",
       "type": "pc",
       "nom": "PC3",
       "x": 8,
       "y": 86,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.10.12",
        "masque": "255.255.255.0",
        "passerelle": "192.168.10.1",
        "dns": "192.168.20.10"
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 32,
       "y": 52,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "R1",
       "type": "routeur",
       "nom": "R1",
       "x": 55,
       "y": 52,
       "cfg": {
        "interfaces": {
         "g0": {
          "ip": "192.168.10.1",
          "masque": "255.255.255.0"
         },
         "g1": {
          "ip": "192.168.20.1",
          "masque": "255.255.255.0"
         }
        },
        "routes": []
       },
       "fixe": true
      },
      {
       "id": "SW2",
       "type": "switch",
       "nom": "SW2",
       "x": 76,
       "y": 52,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "SRV",
       "type": "serveur",
       "nom": "SRV",
       "x": 92,
       "y": 30,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.20.10",
        "masque": "255.255.255.0",
        "passerelle": "192.168.20.254",
        "dns": "",
        "annuaire": [
         {
          "nom": "intranet.station.astro",
          "ip": "192.168.20.10"
         }
        ],
        "web": true
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "PC1",
       "b": "SW1",
       "type": "croise"
      },
      {
       "a": "PC2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "PC3",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "SW1",
       "b": "R1",
       "type": "droit"
      },
      {
       "a": "R1",
       "b": "SW2",
       "type": "droit"
      },
      {
       "a": "SW2",
       "b": "SRV",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "cablesCorrects",
      "message": "Panne 1 : un câble est éteint (rouge)."
     },
     {
      "type": "ipUniques",
      "message": "Panne 2 : deux PC ont la même adresse IP."
     },
     {
      "type": "config",
      "message": "Panne 3 : un PC n'a pas de passerelle.",
      "appareil": "PC2",
      "champ": "passerelle",
      "valeur": "192.168.10.1"
     },
     {
      "type": "config",
      "message": "Panne 4 : la passerelle du serveur n'est pas l'adresse du routeur.",
      "appareil": "SRV",
      "champ": "passerelle",
      "valeur": "192.168.20.1"
     },
     {
      "type": "joignables",
      "message": "Tous les appareils ne se joignent pas encore.",
      "appareils": [
       "PC1",
       "PC2",
       "PC3",
       "SRV"
      ]
     },
     {
      "type": "nomResolu",
      "message": "PC1 ne trouve pas intranet.station.astro.",
      "de": "PC1",
      "nom": "intranet.station.astro"
     }
    ],
    "points": 6
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "ping de la passerelle",
     "Vérifier le câble et le voyant",
     "ping d'un nom",
     "ipconfig",
     "ping d'une adresse extérieure",
     "ping 127.0.0.1"
    ],
    "ordre": [
     1,
     3,
     5,
     0,
     4,
     2
    ],
    "points": 2
   }
  ]
 }
};
