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
 "mat-06-e1": {
  "titre": "Où brancher quoi ?",
  "module": "mat-06",
  "taches": [
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/emplacements.svg",
    "zones": [
     {
      "id": "cpu",
      "x": 26.2,
      "y": 25.5
     },
     {
      "id": "ram",
      "x": 45.6,
      "y": 26.7
     },
     {
      "id": "m2",
      "x": 35.6,
      "y": 49.1
     },
     {
      "id": "x16",
      "x": 36.9,
      "y": 62.9
     },
     {
      "id": "x1",
      "x": 20,
      "y": 76.2
     },
     {
      "id": "sata",
      "x": 81.9,
      "y": 69.3
     }
    ],
    "etiquettes": [
     "Support du processeur",
     "Fentes de mémoire vive",
     "Port M.2",
     "Port PCI Express x16",
     "Port PCI Express x1",
     "Prises SATA",
     "Prise HDMI"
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
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Jouer à des jeux en 3D",
     "Connecter une tour au Wi-Fi",
     "Enregistrer l'image d'une console",
     "Brancher une guitare et un micro de studio",
     "Ajouter une deuxième prise RJ45"
    ],
    "droite": [
     "Carte graphique",
     "Carte Wi-Fi",
     "Carte d'acquisition vidéo",
     "Carte son",
     "Carte réseau"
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
     "PCI Express x16",
     "PCI Express x1",
     "M.2"
    ],
    "elements": [
     "Carte graphique",
     "Carte son",
     "Carte réseau",
     "SSD NVMe"
    ],
    "solution": [
     0,
     1,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Non, il faut la même longueur",
     "Oui, une carte courte va dans un port plus long",
     "Oui, mais seulement sans pilote"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "mat-06-e2": {
  "titre": "Le bon composant",
  "module": "mat-06",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Connectique",
     "Technologie",
     "Encombrement"
    ],
    "elements": [
     "Se branche en SATA",
     "Port M.2 nécessaire",
     "Plateaux magnétiques qui tournent",
     "Puces de mémoire",
     "Longueur : 31 cm",
     "Format 2,5 pouces"
    ],
    "solution": [
     0,
     0,
     1,
     1,
     2,
     2
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Oui, elle sera juste plus rapide",
     "Non, l'encoche et la génération sont différentes",
     "Oui, avec un pilote"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 40,
    "tolerance": 0,
    "unite": "secondes",
    "points": 1
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 5,
    "tolerance": 0,
    "unite": "secondes",
    "points": 1
   },
   {
    "id": "k1",
    "type": "configurateur",
    "colonnes": [
     {
      "attr": "prise",
      "libelle": "Connectique"
     },
     {
      "attr": "vitesse",
      "libelle": "Vitesse",
      "unite": "Mo/s"
     },
     {
      "attr": "go",
      "libelle": "Capacité",
      "unite": "Go"
     }
    ],
    "categories": [
     {
      "id": "stockage",
      "nom": "Stockage",
      "options": [
       {
        "id": "hdd",
        "nom": "Disque dur",
        "prise": "SATA",
        "vitesse": 150,
        "go": 2000,
        "prix": 55
       },
       {
        "id": "sata",
        "nom": "SSD 2,5 pouces",
        "prise": "SATA",
        "vitesse": 550,
        "go": 500,
        "prix": 45
       },
       {
        "id": "nvme",
        "nom": "SSD NVMe",
        "prise": "M.2",
        "vitesse": 3500,
        "go": 500,
        "prix": 55
       }
      ]
     },
     {
      "id": "ram",
      "nom": "Mémoire vive",
      "options": [
       {
        "id": "d48",
        "nom": "DIMM DDR4",
        "prise": "DDR4",
        "go": 8,
        "prix": 25
       },
       {
        "id": "d416",
        "nom": "DIMM DDR4",
        "prise": "DDR4",
        "go": 16,
        "prix": 45
       },
       {
        "id": "d516",
        "nom": "DIMM DDR5",
        "prise": "DDR5",
        "go": 16,
        "prix": 40
       },
       {
        "id": "so16",
        "nom": "SO-DIMM DDR4 (portable)",
        "prise": "DDR4 courte",
        "go": 16,
        "prix": 40
       }
      ]
     },
     {
      "id": "carte",
      "nom": "Carte d'extension",
      "options": [
       {
        "id": "son",
        "nom": "Carte son",
        "prise": "PCI Express x1",
        "prix": 30
       },
       {
        "id": "wifi",
        "nom": "Carte Wi-Fi",
        "prise": "PCI Express x1",
        "prix": 30
       },
       {
        "id": "gpu",
        "nom": "Carte graphique",
        "prise": "PCI Express x16",
        "prix": 220
       }
      ]
     }
    ],
    "verifs": [
     {
      "type": "parmi",
      "message": "Ce n'est pas le stockage le plus rapide.",
      "categorie": "stockage",
      "options": [
       "nvme"
      ]
     },
     {
      "type": "parmi",
      "message": "Cette mémoire ne convient pas : regarde la génération, le format et la capacité.",
      "categorie": "ram",
      "options": [
       "d416"
      ]
     },
     {
      "type": "parmi",
      "message": "Cette carte n'apporte pas le Wi-Fi.",
      "categorie": "carte",
      "options": [
       "wifi"
      ]
     },
     {
      "type": "max",
      "message": "Le budget de 150 € est dépassé.",
      "attr": "prix",
      "valeur": 150
     }
    ],
    "points": 3
   }
  ]
 },
 "mat-07-e1": {
  "titre": "Les gestes dans l'ordre",
  "module": "mat-07",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Retirer le panneau de côté",
     "Enregistrer son travail et éteindre par le menu",
     "Toucher le métal du boîtier, puis prendre la carte",
     "Appuyer quelques secondes sur le bouton de démarrage",
     "Mettre l'interrupteur sur 0 et débrancher le secteur"
    ],
    "ordre": [
     1,
     4,
     3,
     0,
     2
    ],
    "partiel": true,
    "points": 2
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Bon geste",
     "À ne pas faire"
    ],
    "elements": [
     "Tenir la carte par les bords",
     "Porter un bracelet antistatique",
     "Photographier les câbles avant de les débrancher",
     "Travailler sur le tapis du salon",
     "Forcer pour faire entrer une barrette",
     "Ouvrir le bloc d'alimentation",
     "Toucher les contacts dorés"
    ],
    "solution": [
     0,
     0,
     0,
     1,
     1,
     1,
     1
    ],
    "points": 3
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Toucher le métal du boîtier",
     "Débrancher le câble secteur",
     "Attendre quelques minutes",
     "Appuyer sur le bouton de démarrage, PC débranché"
    ],
    "droite": [
     "Évacuer l'électricité statique du corps",
     "Éviter l'électrocution",
     "Laisser refroidir le radiateur",
     "Vider le courant resté dans les composants"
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
     "Oui",
     "Non, il faut une étincelle visible"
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
     "Dans l'ordre inverse du montage",
     "Au hasard",
     "En commençant par la carte mère"
    ],
    "bonnes": [
     0
    ],
    "points": 1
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
 "log-06-e1": {
  "titre": "Les outils du navigateur",
  "module": "log-06",
  "taches": [
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/navigateur.svg",
    "zones": [
     {
      "id": "onglets",
      "x": 17,
      "y": 11.8
     },
     {
      "id": "adresse",
      "x": 65,
      "y": 21
     },
     {
      "id": "favori",
      "x": 72.9,
      "y": 21
     },
     {
      "id": "extensions",
      "x": 80.6,
      "y": 21
     },
     {
      "id": "barre",
      "x": 85,
      "y": 30.4
     }
    ],
    "etiquettes": [
     "Onglets",
     "Barre d'adresse",
     "Ajouter aux favoris",
     "Extensions",
     "Barre de favoris",
     "Moteur de recherche"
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
     "Il faut être en ligne",
     "Possible hors ligne"
    ],
    "elements": [
     "Envoyer un e-mail",
     "Faire une recherche sur le web",
     "Regarder une vidéo en direct",
     "Relire un document enregistré sur le PC",
     "Écouter un morceau déjà téléchargé"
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
    "id": "r1",
    "type": "reglages",
    "cadre": "AstroNav — Effacer les données de navigation",
    "groupes": [
     {
      "titre": "Période",
      "options": [
       {
        "id": "periode",
        "nom": "Effacer les données de",
        "depart": "la dernière heure",
        "choix": [
         "la dernière heure",
         "toute la journée",
         "les 7 derniers jours"
        ]
       }
      ]
     },
     {
      "titre": "Que faut-il effacer ?",
      "options": [
       {
        "id": "historique",
        "nom": "Historique",
        "depart": false,
        "aide": "les pages visitées"
       },
       {
        "id": "cookies",
        "nom": "Cookies",
        "depart": false,
        "aide": "ils te gardent connecté aux sites"
       },
       {
        "id": "motsdepasse",
        "nom": "Mots de passe enregistrés",
        "depart": false
       },
       {
        "id": "favoris",
        "nom": "Favoris",
        "depart": false,
        "aide": "les adresses retenues par la bibliothèque"
       }
      ]
     }
    ],
    "verifs": [
     {
      "type": "egal",
      "message": "La période ne couvre pas toute la journée.",
      "id": "periode",
      "valeur": "toute la journée"
     },
     {
      "type": "egal",
      "message": "L'historique n'est pas effacé.",
      "id": "historique",
      "valeur": true
     },
     {
      "type": "egal",
      "message": "Les cookies te laissent connecté : il faut les effacer.",
      "id": "cookies",
      "valeur": true
     },
     {
      "type": "egal",
      "message": "Tes mots de passe resteraient sur l'ordinateur.",
      "id": "motsdepasse",
      "valeur": true
     },
     {
      "type": "egal",
      "message": "Les favoris de la bibliothèque doivent rester.",
      "id": "favoris",
      "valeur": false
     }
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Ta visite, aux yeux des sites et de l'école",
     "L'historique et les cookies, sur cet ordinateur, une fois la fenêtre fermée",
     "Les fichiers que tu as téléchargés"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "log-06-e2": {
  "titre": "Mission recherche",
  "module": "log-06",
  "taches": [
   {
    "id": "r1",
    "type": "recherche",
    "pages": [
     {
      "titre": "Mercure, la planète la plus proche du Soleil",
      "adresse": "https://astronomie.exemple/mercure",
      "texte": "Mercure est la plus petite planète du système solaire. Une année y dure 88 jours.",
      "annee": 2025
     },
     {
      "titre": "Mercure (métal) : danger",
      "adresse": "https://chimie.exemple/mercure",
      "texte": "Le mercure est un métal liquide et toxique, utilisé autrefois dans le thermomètre.",
      "annee": 2022
     },
     {
      "titre": "Mercure, dieu romain du commerce",
      "adresse": "https://mythologie.exemple/mercure",
      "texte": "Mercure est le messager des dieux romains, avec ses sandales ailées.",
      "annee": 2019
     },
     {
      "titre": "Mission vers la planète Mercure",
      "adresse": "https://astronomie.exemple/missions/mercure",
      "texte": "Une sonde étudie la planète Mercure. Le document présente la mission et son calendrier.",
      "annee": 2026,
      "format": "pdf"
     },
     {
      "titre": "Ancien thermomètre au mercure à vendre",
      "adresse": "https://brocante.exemple/thermometre",
      "texte": "Thermomètre de collection, très bon état.",
      "annee": 2024
     },
     {
      "titre": "Mars, la planète rouge",
      "adresse": "https://astronomie.exemple/mars",
      "texte": "Mars est une planète rocheuse. La sonde a trouvé des traces d'eau.",
      "annee": 2024
     },
     {
      "titre": "Les planètes du système solaire",
      "adresse": "https://ecole.exemple/planetes",
      "texte": "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune : huit planètes tournent autour du Soleil.",
      "annee": 2018
     }
    ],
    "avancee": false,
    "verifs": [
     {
      "type": "operateur",
      "message": "Utilise le signe moins, collé au mot à exclure.",
      "op": "moins"
     },
     {
      "type": "trouve",
      "message": "La page sur la planète Mercure a disparu des résultats.",
      "page": 0
     },
     {
      "type": "exclut",
      "message": "Il reste la page sur le métal.",
      "page": 1
     },
     {
      "type": "exclut",
      "message": "Il reste la page qui vend un thermomètre.",
      "page": 4
     }
    ],
    "points": 2
   },
   {
    "id": "r2",
    "type": "recherche",
    "pages": [
     {
      "titre": "Mercure, la planète la plus proche du Soleil",
      "adresse": "https://astronomie.exemple/mercure",
      "texte": "Mercure est la plus petite planète du système solaire. Une année y dure 88 jours.",
      "annee": 2025
     },
     {
      "titre": "Mercure (métal) : danger",
      "adresse": "https://chimie.exemple/mercure",
      "texte": "Le mercure est un métal liquide et toxique, utilisé autrefois dans le thermomètre.",
      "annee": 2022
     },
     {
      "titre": "Mercure, dieu romain du commerce",
      "adresse": "https://mythologie.exemple/mercure",
      "texte": "Mercure est le messager des dieux romains, avec ses sandales ailées.",
      "annee": 2019
     },
     {
      "titre": "Mission vers la planète Mercure",
      "adresse": "https://astronomie.exemple/missions/mercure",
      "texte": "Une sonde étudie la planète Mercure. Le document présente la mission et son calendrier.",
      "annee": 2026,
      "format": "pdf"
     },
     {
      "titre": "Ancien thermomètre au mercure à vendre",
      "adresse": "https://brocante.exemple/thermometre",
      "texte": "Thermomètre de collection, très bon état.",
      "annee": 2024
     },
     {
      "titre": "Mars, la planète rouge",
      "adresse": "https://astronomie.exemple/mars",
      "texte": "Mars est une planète rocheuse. La sonde a trouvé des traces d'eau.",
      "annee": 2024
     },
     {
      "titre": "Les planètes du système solaire",
      "adresse": "https://ecole.exemple/planetes",
      "texte": "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune : huit planètes tournent autour du Soleil.",
      "annee": 2018
     }
    ],
    "avancee": false,
    "verifs": [
     {
      "type": "expression",
      "message": "Mets l'expression « système solaire » entre guillemets.",
      "valeur": "système solaire"
     },
     {
      "type": "trouve",
      "message": "La bonne page n'est pas dans les résultats.",
      "page": 0
     },
     {
      "type": "max",
      "message": "Il reste trop de résultats : ajoute le mot demandé.",
      "valeur": 1
     }
    ],
    "points": 2
   },
   {
    "id": "r3",
    "type": "recherche",
    "pages": [
     {
      "titre": "Mercure, la planète la plus proche du Soleil",
      "adresse": "https://astronomie.exemple/mercure",
      "texte": "Mercure est la plus petite planète du système solaire. Une année y dure 88 jours.",
      "annee": 2025
     },
     {
      "titre": "Mercure (métal) : danger",
      "adresse": "https://chimie.exemple/mercure",
      "texte": "Le mercure est un métal liquide et toxique, utilisé autrefois dans le thermomètre.",
      "annee": 2022
     },
     {
      "titre": "Mercure, dieu romain du commerce",
      "adresse": "https://mythologie.exemple/mercure",
      "texte": "Mercure est le messager des dieux romains, avec ses sandales ailées.",
      "annee": 2019
     },
     {
      "titre": "Mission vers la planète Mercure",
      "adresse": "https://astronomie.exemple/missions/mercure",
      "texte": "Une sonde étudie la planète Mercure. Le document présente la mission et son calendrier.",
      "annee": 2026,
      "format": "pdf"
     },
     {
      "titre": "Ancien thermomètre au mercure à vendre",
      "adresse": "https://brocante.exemple/thermometre",
      "texte": "Thermomètre de collection, très bon état.",
      "annee": 2024
     },
     {
      "titre": "Mars, la planète rouge",
      "adresse": "https://astronomie.exemple/mars",
      "texte": "Mars est une planète rocheuse. La sonde a trouvé des traces d'eau.",
      "annee": 2024
     },
     {
      "titre": "Les planètes du système solaire",
      "adresse": "https://ecole.exemple/planetes",
      "texte": "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune : huit planètes tournent autour du Soleil.",
      "annee": 2018
     }
    ],
    "avancee": false,
    "verifs": [
     {
      "type": "operateur",
      "message": "Relie les deux mots avec OU, en majuscules.",
      "op": "ou"
     },
     {
      "type": "trouve",
      "message": "La page sur Mars manque.",
      "page": 5
     },
     {
      "type": "trouve",
      "message": "La page sur le dieu romain manque.",
      "page": 2
     },
     {
      "type": "exclut",
      "message": "La page sur le métal ne devrait pas apparaître.",
      "page": 1
     }
    ],
    "points": 2
   },
   {
    "id": "r4",
    "type": "recherche",
    "pages": [
     {
      "titre": "Mercure, la planète la plus proche du Soleil",
      "adresse": "https://astronomie.exemple/mercure",
      "texte": "Mercure est la plus petite planète du système solaire. Une année y dure 88 jours.",
      "annee": 2025
     },
     {
      "titre": "Mercure (métal) : danger",
      "adresse": "https://chimie.exemple/mercure",
      "texte": "Le mercure est un métal liquide et toxique, utilisé autrefois dans le thermomètre.",
      "annee": 2022
     },
     {
      "titre": "Mercure, dieu romain du commerce",
      "adresse": "https://mythologie.exemple/mercure",
      "texte": "Mercure est le messager des dieux romains, avec ses sandales ailées.",
      "annee": 2019
     },
     {
      "titre": "Mission vers la planète Mercure",
      "adresse": "https://astronomie.exemple/missions/mercure",
      "texte": "Une sonde étudie la planète Mercure. Le document présente la mission et son calendrier.",
      "annee": 2026,
      "format": "pdf"
     },
     {
      "titre": "Ancien thermomètre au mercure à vendre",
      "adresse": "https://brocante.exemple/thermometre",
      "texte": "Thermomètre de collection, très bon état.",
      "annee": 2024
     },
     {
      "titre": "Mars, la planète rouge",
      "adresse": "https://astronomie.exemple/mars",
      "texte": "Mars est une planète rocheuse. La sonde a trouvé des traces d'eau.",
      "annee": 2024
     },
     {
      "titre": "Les planètes du système solaire",
      "adresse": "https://ecole.exemple/planetes",
      "texte": "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune : huit planètes tournent autour du Soleil.",
      "annee": 2018
     }
    ],
    "avancee": true,
    "verifs": [
     {
      "type": "option",
      "message": "Choisis le format PDF.",
      "option": "format",
      "valeur": "pdf"
     },
     {
      "type": "option",
      "message": "Choisis une date : depuis 2025.",
      "option": "depuis",
      "valeur": 2025
     },
     {
      "type": "trouve",
      "message": "Le document sur la mission n'est pas dans les résultats.",
      "page": 3
     }
    ],
    "points": 2
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Une citation, mot pour mot",
     "Écarter les pages sur un jeu vidéo du même nom",
     "Accepter deux orthographes",
     "Remplacer un mot oublié dans une phrase"
    ],
    "droite": [
     "\" \"",
     "-",
     "OU",
     "*"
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
 "log-06-e3": {
  "titre": "Fiable ou pas fiable ?",
  "module": "log-06",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Bon signe",
     "Mauvais signe"
    ],
    "elements": [
     "L'auteur est nommé et professeur de biologie",
     "La page a été mise à jour ce mois-ci",
     "Les sources sont citées en bas de page",
     "Aucun auteur, aucun contact",
     "Le titre est en majuscules : « ILS VOUS MENTENT !!! »",
     "La page vend le produit dont elle vante les effets"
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
     "L'article sur les téléphones date de 2009",
     "Le texte est signé « Anonyme »",
     "L'article sur le chocolat est payé par un fabricant de chocolat",
     "L'adresse est journal-info-officiel.gratuit.exemple au lieu de journal.exemple"
    ],
    "droite": [
     "Quand ?",
     "Qui ?",
     "Pourquoi ?",
     "Où ?"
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
     "Les informations sont vraies",
     "La connexion entre toi et le site est chiffrée",
     "Le site appartient à l'État"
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
     "Trois sites qui recopient mot pour mot le même article",
     "Une encyclopédie et le site d'un musée, écrits par des personnes différentes",
     "Le nombre de « j'aime » sous la vidéo",
     "La place de la page dans les résultats"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Ouvrir plusieurs pages et les comparer",
     "Choisir 2 ou 3 mots-clés",
     "Noter les sources utilisées",
     "Définir ce que je cherche",
     "Lire la liste des résultats et l'ajuster"
    ],
    "ordre": [
     3,
     1,
     4,
     0,
     2
    ],
    "partiel": true,
    "points": 2
   }
  ]
 },
 "log-07-e1": {
  "titre": "Quel droit est en jeu ?",
  "module": "log-07",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Théo publie une photo de Lina sans lui demander",
     "Un camarade diffuse l'adresse et le numéro de téléphone de Sam",
     "Un site revend le dessin d'une artiste sans son accord",
     "Un club refuse d'enlever une photo alors que Noa ne veut plus y figurer",
     "Un moteur affiche toujours un article dépassé, au nom d'une personne qui a demandé son effacement"
    ],
    "droite": [
     "Droit à l'image",
     "Droit à la vie privée",
     "Droit à la propriété",
     "Droit de retrait",
     "Droit à l'oubli"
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
     "Liberté d'expression",
     "Modération",
     "Puni par la loi"
    ],
    "elements": [
     "Écrire une critique négative d'un film",
     "Publier un dessin qui se moque d'un ministre",
     "Un forum supprime les messages hors sujet",
     "Une plateforme ferme un compte qui envoie des arnaques",
     "Menacer quelqu'un dans les commentaires",
     "Appeler à la haine contre un groupe de personnes"
    ],
    "solution": [
     0,
     0,
     1,
     1,
     2,
     2
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Rien : elle est sur Internet",
     "Citer son auteur",
     "Payer l'auteur",
     "Attendre 70 ans"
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
     "de la modération",
     "de la censure",
     "du droit à l'oubli",
     "un droit d'usage"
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
     "Voir, modifier et partager le code du programme",
     "Seulement essayer le programme 30 jours",
     "Dire qu'on a écrit le programme soi-même"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "log-07-e2": {
  "titre": "Régler un compte",
  "module": "log-07",
  "taches": [
   {
    "id": "r1",
    "type": "reglages",
    "cadre": "Compte de Lina — Confidentialité",
    "groupes": [
     {
      "titre": "Qui peut me voir ?",
      "options": [
       {
        "id": "profil",
        "nom": "Visibilité du profil",
        "depart": "tout le monde",
        "choix": [
         "tout le monde",
         "mes amis",
         "moi seulement"
        ]
       },
       {
        "id": "messages",
        "nom": "Qui peut m'envoyer un message ?",
        "depart": "tout le monde",
        "choix": [
         "tout le monde",
         "mes amis",
         "personne"
        ]
       },
       {
        "id": "moteurs",
        "nom": "Apparaître dans les moteurs de recherche",
        "depart": true
       }
      ]
     },
     {
      "titre": "Mes données",
      "options": [
       {
        "id": "position",
        "nom": "Partager ma position",
        "depart": true,
        "aide": "les autres voient où tu te trouves"
       },
       {
        "id": "pub",
        "nom": "Publicité personnalisée",
        "depart": true,
        "aide": "d'après ce que tu regardes"
       }
      ]
     },
     {
      "titre": "Sécurité",
      "options": [
       {
        "id": "double",
        "nom": "Double authentification",
        "depart": false,
        "aide": "un code en plus du mot de passe"
       },
       {
        "id": "alerte",
        "nom": "M'avertir d'une connexion inconnue",
        "depart": true
       }
      ]
     }
    ],
    "verifs": [
     {
      "type": "egal",
      "message": "Son profil doit être visible par ses amis.",
      "id": "profil",
      "valeur": "mes amis"
     },
     {
      "type": "egal",
      "message": "Seuls ses amis peuvent lui écrire.",
      "id": "messages",
      "valeur": "mes amis"
     },
     {
      "type": "egal",
      "message": "Son profil apparaît encore dans les moteurs de recherche.",
      "id": "moteurs",
      "valeur": false
     },
     {
      "type": "egal",
      "message": "Sa position est encore partagée.",
      "id": "position",
      "valeur": false
     },
     {
      "type": "egal",
      "message": "La publicité utilise encore ses habitudes.",
      "id": "pub",
      "valeur": false
     },
     {
      "type": "egal",
      "message": "La double authentification n'est pas activée.",
      "id": "double",
      "valeur": true
     },
     {
      "type": "egal",
      "message": "Garde l'alerte de connexion inconnue : elle la protège.",
      "id": "alerte",
      "valeur": true
     }
    ],
    "points": 3
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Tu vas chercher une feuille à l'imprimante, deux minutes",
     "Le cours est fini, tu pars",
     "Tu quittes ta messagerie sur l'ordinateur d'un ami",
     "La session d'un camarade est restée ouverte"
    ],
    "droite": [
     "Verrouiller la session",
     "Fermer la session",
     "Cliquer sur « Se déconnecter »",
     "La fermer sans rien lire"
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
     "Tout utilisateur",
     "Administrateur seulement"
    ],
    "elements": [
     "Changer son propre mot de passe",
     "Créer un document",
     "Installer un logiciel pour tous",
     "Créer un compte pour un nouvel élève",
     "Supprimer le compte d'un autre"
    ],
    "solution": [
     0,
     0,
     1,
     1,
     1
    ],
    "points": 2
   },
   {
    "id": "a2",
    "type": "associer",
    "gauche": [
     "Ton binôme, qui rédige avec toi",
     "Ta grand-mère, pour qu'elle voie le résultat",
     "Une personne que tu ne connais pas"
    ],
    "droite": [
     "Modification",
     "Lecture seule",
     "Aucun accès"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 1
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
 "dia-06-e1": {
  "titre": "Du tableur au document",
  "module": "dia-06",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Traitement de texte",
     "Tableur",
     "Présentation"
    ],
    "elements": [
     "Écrire la lettre aux parents",
     "Rédiger le rapport de la fête",
     "Additionner les recettes de chaque stand",
     "Trier les participants par classe",
     "Montrer les résultats à toute l'école sur grand écran"
    ],
    "solution": [
     0,
     0,
     1,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Rapport de la fête</p><p>Voici ce que chaque stand a vendu :</p>",
    "verifs": [
     {
      "type": "tableau",
      "message": "Il faut un tableau de 4 lignes et 2 colonnes.",
      "lignes": 4,
      "colonnes": 2
     },
     {
      "type": "cellule",
      "message": "Ligne 1, colonne 1 : on attend « Stand ».",
      "ligne": 0,
      "colonne": 0,
      "texte": "Stand"
     },
     {
      "type": "cellule",
      "message": "Ligne 2, colonne 2 : on attend « 120 ».",
      "ligne": 1,
      "colonne": 1,
      "texte": "120"
     },
     {
      "type": "cellule",
      "message": "Ligne 4, colonne 1 : on attend « Boissons ».",
      "ligne": 3,
      "colonne": 0,
      "texte": "Boissons"
     },
     {
      "type": "ligneTableau",
      "message": "La première ligne n'est pas en gras.",
      "ligne": 0,
      "prop": "g",
      "valeur": true
     },
     {
      "type": "contient",
      "message": "La phrase d'introduction a disparu.",
      "texte": "Voici ce que chaque stand a vendu",
      "garde": true
     }
    ],
    "points": 4,
    "html": "<p>Voici le tableau préparé dans le tableur. Sélectionne-le à la souris, copie-le avec <kbd>Ctrl</kbd>+<kbd>C</kbd>, clique dans le document, puis colle avec <kbd>Ctrl</kbd>+<kbd>V</kbd>.</p><table><tr><th>Stand</th><th>Ventes</th></tr><tr><td>Crêpes</td><td>120</td></tr><tr><td>Tombola</td><td>85</td></tr><tr><td>Boissons</td><td>210</td></tr></table>"
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Passer au document avec Alt+Tab",
     "Coller avec Ctrl+V",
     "Sélectionner les cellules dans le tableur",
     "Cliquer à l'endroit voulu",
     "Copier avec Ctrl+C"
    ],
    "ordre": [
     2,
     4,
     0,
     3,
     1
    ],
    "partiel": true,
    "points": 2
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Les chiffres vont encore changer chaque semaine",
     "Les chiffres sont définitifs, on veut pouvoir corriger la mise en forme",
     "Le tableau doit garder exactement son apparence, sans être modifié"
    ],
    "droite": [
     "Avec liaison",
     "Collage simple",
     "En image"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   }
  ]
 },
 "dia-06-e2": {
  "titre": "De l'enquête à l'exposé",
  "module": "dia-06",
  "taches": [
   {
    "id": "t1",
    "type": "texte",
    "acceptes": [
     "=SOMME(B2:B5)",
     "=somme(b2 : b5)",
     "=B2+B3+B4+B5",
     "=SOMME(B2;B3;B4;B5)"
    ],
    "points": 1,
    "html": "<table><tr><th></th><th>A</th><th>B</th></tr><tr><td><strong>1</strong></td><td>Moyen</td><td>Élèves</td></tr><tr><td><strong>2</strong></td><td>Bus</td><td>42</td></tr><tr><td><strong>3</strong></td><td>Voiture</td><td>30</td></tr><tr><td><strong>4</strong></td><td>Vélo</td><td>18</td></tr><tr><td><strong>5</strong></td><td>À pied</td><td>30</td></tr><tr><td><strong>6</strong></td><td>Total</td><td></td></tr></table>"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 35,
    "tolerance": 0,
    "unite": "%",
    "points": 1
   },
   {
    "id": "d1",
    "type": "document",
    "depart": "<p>Comment venons-nous à l'école ?</p><p>Nous avons interrogé 120 élèves :</p>",
    "verifs": [
     {
      "type": "tableau",
      "message": "Il faut un tableau de 5 lignes et 2 colonnes.",
      "lignes": 5,
      "colonnes": 2
     },
     {
      "type": "cellule",
      "message": "Ligne 1, colonne 1 : on attend « Moyen ».",
      "ligne": 0,
      "colonne": 0,
      "texte": "Moyen"
     },
     {
      "type": "cellule",
      "message": "Ligne 2, colonne 2 : on attend « 42 ».",
      "ligne": 1,
      "colonne": 1,
      "texte": "42"
     },
     {
      "type": "cellule",
      "message": "Ligne 5, colonne 1 : on attend « À pied ».",
      "ligne": 4,
      "colonne": 0,
      "texte": "À pied"
     },
     {
      "type": "ligneTableau",
      "message": "La première ligne n'est pas en gras.",
      "ligne": 0,
      "prop": "g",
      "valeur": true
     },
     {
      "type": "contient",
      "message": "La source n'est pas écrite.",
      "texte": "Source : enquête de la classe"
     },
     {
      "type": "contient",
      "message": "La phrase d'introduction a disparu.",
      "texte": "Nous avons interrogé 120 élèves",
      "garde": true
     }
    ],
    "points": 4,
    "html": "<p>Sélectionne ce tableau, copie-le, puis colle-le dans le document.</p><table><tr><th>Moyen</th><th>Élèves</th></tr><tr><td>Bus</td><td>42</td></tr><tr><td>Voiture</td><td>30</td></tr><tr><td>Vélo</td><td>18</td></tr><tr><td>À pied</td><td>30</td></tr></table>"
   },
   {
    "id": "p1",
    "type": "diaporama",
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "Comment venons-nous à l'école ?"
      },
      {
       "disp": "titre-contenu",
       "titre": "Résultats",
       "contenu": [
        "Parmi les 120 élèves interrogés, 42 viennent en bus, 30 en voiture, 18 à vélo et 30 à pied, ce qui fait 120 élèves au total."
       ]
      }
     ]
    },
    "verifs": [
     {
      "type": "titreDiapo",
      "message": "Le titre de la diapositive 2 n'est pas « Le bus en tête ».",
      "diapo": 1,
      "texte": "Le bus en tête"
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Bus : 35 % ».",
      "diapo": 1,
      "texte": "Bus : 35 %",
      "niv": 0
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Voiture : 25 % ».",
      "diapo": 1,
      "texte": "Voiture : 25 %",
      "niv": 0
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Vélo : 15 % ».",
      "diapo": 1,
      "texte": "Vélo : 15 %",
      "niv": 0
     },
     {
      "type": "absent",
      "message": "La longue phrase est encore là.",
      "texte": "Parmi les 120"
     },
     {
      "type": "tailleMin",
      "message": "Un texte de la diapositive 2 fait moins de 28 points.",
      "diapo": 1,
      "valeur": 28
     },
     {
      "type": "notes",
      "message": "La source n'est pas dans les notes.",
      "diapo": 1,
      "texte": "Source : enquête de la classe"
     },
     {
      "type": "nbDiapos",
      "message": "Garde les deux diapositives.",
      "n": 2,
      "garde": true
     }
    ],
    "points": 4
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Choisir trois chiffres pour la diapositive",
     "Calculer les totaux dans le tableur",
     "Présenter devant la classe",
     "Récolter les réponses de l'enquête",
     "Coller le tableau dans le rapport"
    ],
    "ordre": [
     3,
     1,
     4,
     0,
     2
    ],
    "partiel": true,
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
      "min": 1,
      "garde": true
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
      "exactes": true,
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
      "min": 1,
      "garde": true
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
      "min": 1,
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
      "garde": true,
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
      "garde": true,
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
      "garde": true,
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
      "garde": true,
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
      "garde": true,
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
      "garde": true,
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
      "garde": true,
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
      },
      "garde": true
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
      "garde": true,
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
 "mpy-06-e3": {
  "titre": "Le contrôle final",
  "module": "mpy-06",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Lancer le produit et observer, sans rien corriger",
     "Corriger les écarts, puis tout recontrôler",
     "Relire le cahier des charges, exigence par exigence",
     "Noter le verdict de chaque exigence",
     "Prévoir un essai pour chaque exigence"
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
    "id": "c1",
    "type": "classer",
    "categories": [
     "En lançant le produit",
     "En mesurant",
     "En lisant le programme"
    ],
    "elements": [
     "Le drone passe par les trois balises",
     "Le drone se pose à moins de 30 cm du centre de la piste",
     "Chaque fonction porte le nom de son auteur",
     "La carte affiche un cœur à la fin du vol",
     "Le vol dure moins de 20 secondes",
     "Le programme est découpé en fonctions"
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
    "id": "p1",
    "type": "projet",
    "points": 5,
    "membres": [
     {
      "id": "noe",
      "nom": "Noé",
      "icone": "🧑‍✈️",
      "atouts": [
       "programmation",
       "tests"
      ]
     },
     {
      "id": "ines",
      "nom": "Inès",
      "icone": "👩‍💻",
      "atouts": [
       "programmation",
       "logique"
      ]
     },
     {
      "id": "sacha",
      "nom": "Sacha",
      "icone": "🧑‍🎓",
      "atouts": [
       "rédaction",
       "expression orale"
      ]
     }
    ],
    "taches": [
     {
      "id": "a",
      "nom": "Programmer decoller() et rentrer()",
      "duree": 1,
      "atout": "programmation"
     },
     {
      "id": "b",
      "nom": "Programmer tour_des_balises()",
      "duree": 2,
      "atout": "programmation"
     },
     {
      "id": "c",
      "nom": "Assembler le programme",
      "duree": 1,
      "atout": "tests",
      "apres": [
       "a",
       "b"
      ]
     },
     {
      "id": "d",
      "nom": "Préparer la présentation",
      "duree": 2,
      "atout": "rédaction"
     },
     {
      "id": "e",
      "nom": "Contrôler le produit et faire le bilan",
      "duree": 1,
      "atout": "tests",
      "apres": [
       "c"
      ]
     }
    ],
    "verifs": [
     {
      "type": "controle",
      "message": "Exigence 1 : regarde le début du vol.",
      "exigence": "l1",
      "verdict": "ok"
     },
     {
      "type": "controle",
      "message": "Exigence 2 : suis le drone d'une balise à l'autre.",
      "exigence": "l2",
      "verdict": "ok"
     },
     {
      "type": "controle",
      "message": "Exigence 3 : où est le drone à la fin du programme ?",
      "exigence": "l3",
      "verdict": "ko"
     },
     {
      "type": "controle",
      "message": "Exigence 4 : où est le drone quand le cœur s'affiche ?",
      "exigence": "l4",
      "verdict": "ko"
     },
     {
      "type": "controle",
      "message": "Exigence 5 : relis le programme, fonction par fonction.",
      "exigence": "l5",
      "verdict": "ok"
     },
     {
      "type": "note",
      "message": "Le journal n'a pas de note « Bilan du projet » liée à la tâche E.",
      "genre": "bilan",
      "tache": "e",
      "longueur": 20
     }
    ],
    "solution": {
     "taches": {
      "a": {
       "phase": null,
       "qui": "noe",
       "seance": 1,
       "etat": "fini"
      },
      "b": {
       "phase": null,
       "qui": "ines",
       "seance": 1,
       "etat": "fini"
      },
      "c": {
       "phase": null,
       "qui": "noe",
       "seance": 3,
       "etat": "fini"
      },
      "d": {
       "phase": null,
       "qui": "sacha",
       "seance": 2,
       "etat": "fini"
      },
      "e": {
       "phase": null,
       "qui": "ines",
       "seance": 4,
       "etat": "encours"
      }
     },
     "journal": [
      {
       "genre": "bilan",
       "tache": "e",
       "texte": "Contrôle final : 3 exigences sur 5. Le drone ne revient pas se poser : rentrer() n'est jamais appelée."
      }
     ],
     "controle": {
      "l1": "ok",
      "l2": "ok",
      "l3": "ko",
      "l4": "ko",
      "l5": "ok"
     }
    },
    "controle": {
     "titre": "le programme de l'équipe Lyra",
     "cahier": [
      {
       "id": "l1",
       "texte": "Le drone décolle de sa piste."
      },
      {
       "id": "l2",
       "texte": "Il passe par les balises 1, 2 et 3, dans cet ordre."
      },
      {
       "id": "l3",
       "texte": "Il revient se poser sur sa piste de départ."
      },
      {
       "id": "l4",
       "texte": "La carte affiche un cœur, mais seulement quand le drone est posé."
      },
      {
       "id": "l5",
       "texte": "Le programme est découpé en trois fonctions, qui portent chacune le nom de leur auteur."
      }
     ],
     "produit": {
      "langage": "makecode",
      "code": "# Mission drone, équipe Lyra : version livrée à la séance 4\ndef decoller():            # Noé\n    drone.armer()\n    drone.decoller()\n\ndef tour_des_balises():    # Inès\n    drone.avancer(150)\n    drone.pivoter(-90)\n    drone.avancer(150)\n    drone.pivoter(-90)\n    drone.avancer(150)\n\ndef rentrer():             # Noé\n    drone.pivoter(-90)\n    drone.avancer(150)\n    drone.atterrir()\n\ndecoller()\ntour_des_balises()\nbasic.show_icon(IconNames.HEART)\n",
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
     }
    },
    "depart": {
     "taches": {
      "a": {
       "qui": "noe",
       "seance": 1,
       "etat": "fini"
      },
      "b": {
       "qui": "ines",
       "seance": 1,
       "etat": "fini"
      },
      "c": {
       "qui": "noe",
       "seance": 3,
       "etat": "fini"
      },
      "d": {
       "qui": "sacha",
       "seance": 2,
       "etat": "fini"
      },
      "e": {
       "qui": "ines",
       "seance": 4,
       "etat": "encours"
      }
     },
     "journal": []
    },
    "champs": [
     "etat"
    ],
    "seances": 4,
    "vues": [
     "controle",
     "journal"
    ],
    "nomProjet": "Mission drone"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "makecode",
    "verifs": [
     {
      "type": "drone",
      "message": "Le drone ne revient pas se poser sur sa piste de départ.",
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
      "message": "Le programme principal doit appeler rentrer().",
      "contient": "appel:rentrer",
      "min": 1
     },
     {
      "type": "drone",
      "message": "Le drone ne passe plus par les trois balises, dans l'ordre.",
      "balises": [
       "b1",
       "b2",
       "b3"
      ],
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
     },
     {
      "type": "affichages",
      "message": "La carte doit toujours afficher un cœur à la fin.",
      "attendu": [
       "HEART"
      ],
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
    "depart": "# Mission drone, équipe Lyra : version livrée à la séance 4\ndef decoller():            # Noé\n    drone.armer()\n    drone.decoller()\n\ndef tour_des_balises():    # Inès\n    drone.avancer(150)\n    drone.pivoter(-90)\n    drone.avancer(150)\n    drone.pivoter(-90)\n    drone.avancer(150)\n\ndef rentrer():             # Noé\n    drone.pivoter(-90)\n    drone.avancer(150)\n    drone.atterrir()\n\ndecoller()\ntour_des_balises()\nbasic.show_icon(IconNames.HEART)\n",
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
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Seulement l'exigence corrigée",
     "Toutes les exigences : une correction peut casser ce qui marchait",
     "Rien : puisqu'on a corrigé, c'est bon"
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
     "Elle coche « respectée » : personne ne le verra",
     "Elle retire l'exigence du cahier des charges",
     "Elle le signale dans son bilan et pendant la présentation"
    ],
    "bonnes": [
     2
    ],
    "points": 1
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
 "pyt-07-e3": {
  "titre": "Corriger, commenter, améliorer",
  "module": "pyt-07",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Erreur de syntaxe",
     "Erreur d'exécution",
     "Erreur de logique"
    ],
    "elements": [
     "Il manque les deux-points à la fin d'un if",
     "Le programme s'arrête : division par zéro",
     "Le programme affiche 15.0 alors que la moyenne vaut 25.0, sans aucun message",
     "Une parenthèse n'est pas refermée",
     "Le programme s'arrête : int() a reçu le texte « douze »",
     "La boucle fait un tour de trop, sans aucun message"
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
    "id": "a1",
    "type": "associer",
    "gauche": [
     "SyntaxError",
     "ZeroDivisionError",
     "ValueError",
     "IndexError",
     "NameError"
    ],
    "droite": [
     "Une ligne mal écrite : deux-points, parenthèse, guillemet",
     "Une division par zéro",
     "int() a reçu un texte qui n'est pas un nombre",
     "Une position qui n'existe pas dans la liste",
     "Un nom jamais créé, ou mal tapé"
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
    "id": "p1",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec une pression de 2, il faut « Sas fermé ».",
      "attendu": [
       "Sas fermé"
      ],
      "scenario": {
       "entrees": [
        "2"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec une pression de 5, il faut « Sas ouvert ».",
      "attendu": [
       "Sas ouvert"
      ],
      "scenario": {
       "entrees": [
        "5"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "pression = int(input(\"Pression ? \"))\nif pression < 3\n    print(\"Sas fermé\")\nelse:\n    print(\"Sas ouvert\"\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 12 rations et un équipage de 0, il faut « Personne à bord ».",
      "attendu": [
       "Personne à bord"
      ],
      "scenario": {
       "entrees": [
        "12",
        "0"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 12 rations pour 3 personnes, il faut toujours afficher 4.",
      "attendu": [
       "4"
      ],
      "scenario": {
       "entrees": [
        "12",
        "3"
       ]
      },
      "garde": true
     },
     {
      "type": "sortie",
      "message": "Avec 5 rations pour 2 personnes, il faut toujours afficher 2.",
      "attendu": [
       "2"
      ],
      "scenario": {
       "entrees": [
        "5",
        "2"
       ]
      },
      "garde": true
     }
    ],
    "points": 2,
    "depart": "rations = int(input(\"Rations ? \"))\nequipage = int(input(\"Équipage ? \"))\nprint(rations // equipage)\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec les relevés 18, 35, 30 et 42, il faut afficher 2.",
      "attendu": [
       "2"
      ],
      "scenario": {
       "entrees": [
        "4",
        "18",
        "35",
        "30",
        "42"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec les relevés 30 et 12, il faut afficher 0 : 30 pile n'est pas au-dessus de 30.",
      "attendu": [
       "0"
      ],
      "scenario": {
       "entrees": [
        "2",
        "30",
        "12"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec les relevés 31, 40 et 50, il faut afficher 3.",
      "attendu": [
       "3"
      ],
      "scenario": {
       "entrees": [
        "3",
        "31",
        "40",
        "50"
       ]
      }
     }
    ],
    "points": 3,
    "depart": "n = int(input(\"Combien de relevés ? \"))\nalertes = 0\nfor i in range(n):\n    releve = int(input(\"Relevé ? \"))\n    if releve >= 30:\n        alertes = 1\nprint(alertes)\n",
    "html": "<div class='cahier-charges'><p><strong>Cahier des charges : le compteur d'alertes</strong></p><ul><li>Le programme demande le nombre de relevés, puis chaque relevé de température (des nombres entiers).</li><li>Il compte les alertes : les relevés strictement au-dessus de 30 °C.</li><li>À la fin, il affiche le nombre d'alertes.</li></ul></div>"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "# on retire 25 à reserve",
     "# une journée consomme 25 litres d'eau",
     "# calcul"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "structure",
      "message": "Il faut au moins trois commentaires utiles : une courte phrase après #.",
      "contient": "commentaire",
      "min": 3
     },
     {
      "type": "sortie",
      "message": "Le programme ne doit pas changer : avec 100 litres, il affiche 4 puis 0.",
      "attendu": [
       "4",
       "0"
      ],
      "scenario": {
       "entrees": [
        "100"
       ]
      },
      "garde": true
     },
     {
      "type": "sortie",
      "message": "Le programme ne doit pas changer : avec 60 litres, il affiche 2 puis 10.",
      "attendu": [
       "2",
       "10"
      ],
      "scenario": {
       "entrees": [
        "60"
       ]
      },
      "garde": true
     }
    ],
    "points": 2,
    "depart": "reserve = int(input(\"Réserve ? \"))\njours = 0\nwhile reserve >= 25:\n    reserve = reserve - 25\n    jours = jours + 1\nprint(jours)\nprint(reserve)\n"
   },
   {
    "id": "p5",
    "type": "programme",
    "langage": "python",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec −5 puis 100 : « Valeur refusée », puis 4 et 0.",
      "attendu": [
       "Valeur refusée",
       "4",
       "0"
      ],
      "scenario": {
       "entrees": [
        "-5",
        "100"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 900 puis 60 : « Valeur refusée », puis 2 et 10.",
      "attendu": [
       "Valeur refusée",
       "2",
       "10"
      ],
      "scenario": {
       "entrees": [
        "900",
        "60"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec −1, 501 puis 25 : deux refus, puis 1 et 0. Il faut redemander tant que la valeur est impossible.",
      "attendu": [
       "Valeur refusée",
       "Valeur refusée",
       "1",
       "0"
      ],
      "scenario": {
       "entrees": [
        "-1",
        "501",
        "25"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "500 litres pile sont acceptés : 20 puis 0.",
      "attendu": [
       "20",
       "0"
      ],
      "scenario": {
       "entrees": [
        "500"
       ]
      },
      "garde": true
     },
     {
      "type": "sortie",
      "message": "0 litre est accepté : 0 puis 0.",
      "attendu": [
       "0",
       "0"
      ],
      "scenario": {
       "entrees": [
        "0"
       ]
      },
      "garde": true
     }
    ],
    "points": 3,
    "depart": "# Combien de jours la réserve d'eau de la serre tient-elle ?\nreserve = int(input(\"Réserve ? \"))\njours = 0\n# Chaque journée consomme 25 litres : on compte les journées complètes\nwhile reserve >= 25:\n    reserve = reserve - 25\n    jours = jours + 1\nprint(jours)      # le nombre de journées complètes\nprint(reserve)    # les litres qui restent à la fin\n"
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
   },
   {
    "id": "c3",
    "type": "classer",
    "categories": [
     "Empreinte digitale + code de secours",
     "Mot de passe solide + deuxième preuve",
     "Badge + code secret",
     "Session invitée, sans mot de passe"
    ],
    "elements": [
     "Déverrouiller ton téléphone, cent fois par jour",
     "Ouvrir ta messagerie, qui sert à réinitialiser tous tes autres comptes",
     "Entrer dans la salle des serveurs de l'école",
     "Consulter l'horaire des bus sur la borne de la bibliothèque",
     "Payer en ligne avec la carte de la famille"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     1
    ],
    "points": 3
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
 "sec-04-e3": {
  "titre": "Ton plan de sauvegarde",
  "module": "sec-04",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Oui, en priorité",
     "Non : ça se retrouve"
    ],
    "elements": [
     "Les photos du voyage scolaire",
     "Un jeu acheté en ligne",
     "Ton travail de fin d'année, presque terminé",
     "Le programme de traitement de texte",
     "Les dessins que tu as faits toi-même",
     "Un film disponible sur ta plateforme de vidéo"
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
     "L'exposé que tu rédiges tous les soirs",
     "Le carnet de recettes complété chaque dimanche",
     "Les photos de l'an dernier, déjà triées"
    ],
    "droite": [
     "Chaque jour, automatiquement",
     "Chaque semaine",
     "Une fois par mois, c'est bien assez"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "v1",
    "type": "sauvegarde",
    "points": 3,
    "donnees": [
     {
      "id": "expose",
      "nom": "Exposé de sciences, en cours",
      "icone": "📝",
      "taille": 0.5,
      "change": 1
     },
     {
      "id": "photos",
      "nom": "Photos de famille",
      "icone": "📷",
      "taille": 40
     }
    ],
    "supports": [
     {
      "id": "disque",
      "nom": "Disque externe toujours branché",
      "icone": "💽",
      "lieu": "sur place",
      "capacite": 500,
      "prix": 60,
      "rythmes": [
       1,
       7,
       30
      ],
      "branche": true
     },
     {
      "id": "tiroir",
      "nom": "Disque externe rangé dans un tiroir",
      "icone": "🗄️",
      "lieu": "sur place",
      "capacite": 250,
      "prix": 50,
      "rythmes": [
       7,
       30
      ],
      "manuel": true
     }
    ],
    "verifs": [
     {
      "type": "survit",
      "message": "L'exposé change chaque jour : après un sinistre, Léa ne doit pas perdre plus d'une journée de travail.",
      "donnee": "expose"
     },
     {
      "type": "survit",
      "message": "Les photos ne se récupèrent pas dans tous les cas.",
      "donnee": "photos"
     },
     {
      "type": "capacite",
      "message": "Un support est trop plein : ce qu'on y copie dépasse sa capacité."
     }
    ],
    "solution": {
     "copies": {
      "expose": {
       "disque": 1
      },
      "photos": {
       "disque": 30
      }
     }
    },
    "sinistres": [
     "erreur",
     "panne"
    ],
    "nomPlan": "Le poste de Léa"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Elle est effacée aussi, presque aussitôt",
     "Elle reste intacte pendant un an",
     "Elle est mise de côté sur une clé USB"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "v2",
    "type": "sauvegarde",
    "points": 4,
    "donnees": [
     {
      "id": "expose",
      "nom": "Exposé de sciences, en cours",
      "icone": "📝",
      "taille": 0.5,
      "change": 1
     },
     {
      "id": "photos",
      "nom": "Photos de famille",
      "icone": "📷",
      "taille": 40
     },
     {
      "id": "jeux",
      "nom": "Jeux installés",
      "icone": "🎮",
      "taille": 120,
      "precieux": false
     }
    ],
    "supports": [
     {
      "id": "disque",
      "nom": "Disque externe toujours branché",
      "icone": "💽",
      "lieu": "sur place",
      "capacite": 500,
      "prix": 60,
      "rythmes": [
       1,
       7,
       30
      ],
      "branche": true
     },
     {
      "id": "tiroir",
      "nom": "Disque externe rangé dans un tiroir",
      "icone": "🗄️",
      "lieu": "sur place",
      "capacite": 250,
      "prix": 50,
      "rythmes": [
       7,
       30
      ],
      "manuel": true
     },
     {
      "id": "mamie",
      "nom": "Disque externe gardé chez mamie",
      "icone": "🏡",
      "lieu": "ailleurs",
      "capacite": 250,
      "prix": 50,
      "rythmes": [
       30
      ],
      "manuel": true,
      "note": "On n'y passe qu'une fois par mois."
     },
     {
      "id": "nuage",
      "nom": "Espace de sauvegarde en ligne",
      "icone": "☁️",
      "lieu": "en ligne",
      "capacite": 20,
      "prix": 40,
      "rythmes": [
       1,
       7,
       30
      ],
      "branche": true,
      "versions": true
     },
     {
      "id": "sync",
      "nom": "Dossier synchronisé en ligne",
      "icone": "🔁",
      "lieu": "en ligne",
      "capacite": 15,
      "prix": 0,
      "rythmes": [
       0
      ],
      "miroir": true
     }
    ],
    "verifs": [
     {
      "type": "survit",
      "message": "L'exposé ne se récupère pas à temps dans tous les cas : il change chaque jour.",
      "donnee": "expose"
     },
     {
      "type": "survit",
      "message": "Les photos ne se récupèrent pas dans tous les cas.",
      "donnee": "photos"
     },
     {
      "type": "regle321",
      "message": "Règle 3-2-1 : chaque donnée irremplaçable doit avoir deux vraies sauvegardes au moins, dont une hors du lieu de l'ordinateur. Un simple miroir ne compte pas."
     },
     {
      "type": "capacite",
      "message": "Un support est trop plein : ce qu'on y copie dépasse sa capacité."
     }
    ],
    "solution": {
     "copies": {
      "expose": {
       "tiroir": 7,
       "nuage": 1
      },
      "photos": {
       "tiroir": 30,
       "mamie": 30
      }
     }
    },
    "regle321": true,
    "medailles": {
     "or": 140,
     "argent": 150
    },
    "nomPlan": "La maison de Léa"
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Un cambriolage",
     "La panne du disque de l'ordinateur",
     "Un fichier effacé par erreur",
     "Un rançongiciel"
    ],
    "bonnes": [
     0,
     3
    ],
    "points": 2
   },
   {
    "id": "v3",
    "type": "sauvegarde",
    "points": 4,
    "donnees": [
     {
      "id": "journal",
      "nom": "Journal de bord",
      "icone": "📓",
      "taille": 1,
      "change": 1
     },
     {
      "id": "mesures",
      "nom": "Mesures scientifiques",
      "icone": "🔬",
      "taille": 30,
      "change": 7
     },
     {
      "id": "plans",
      "nom": "Plans de la station",
      "icone": "📐",
      "taille": 8
     },
     {
      "id": "films",
      "nom": "Films de la soirée cinéma",
      "icone": "🎬",
      "taille": 200,
      "precieux": false
     }
    ],
    "supports": [
     {
      "id": "baie",
      "nom": "Baie de disques du module, toujours reliée",
      "icone": "🗄️",
      "lieu": "sur place",
      "capacite": 300,
      "prix": 80,
      "rythmes": [
       1,
       7,
       30
      ],
      "branche": true
     },
     {
      "id": "coffre",
      "nom": "Cartouche rangée au coffre de la station",
      "icone": "📼",
      "lieu": "sur place",
      "capacite": 100,
      "prix": 30,
      "rythmes": [
       7,
       30
      ],
      "manuel": true
     },
     {
      "id": "lune",
      "nom": "Cartouche confiée à la navette de la base lunaire",
      "icone": "🚀",
      "lieu": "ailleurs",
      "capacite": 100,
      "prix": 30,
      "rythmes": [
       30
      ],
      "manuel": true,
      "note": "La navette ne passe qu'une fois par mois."
     },
     {
      "id": "terre",
      "nom": "Centre de données de la Terre",
      "icone": "🌍",
      "lieu": "en ligne",
      "capacite": 35,
      "prix": 60,
      "rythmes": [
       1,
       7,
       30
      ],
      "branche": true,
      "versions": true
     },
     {
      "id": "miroir",
      "nom": "Miroir sur l'ordinateur voisin",
      "icone": "🔁",
      "lieu": "sur place",
      "capacite": 10,
      "prix": 0,
      "rythmes": [
       0
      ],
      "miroir": true
     }
    ],
    "verifs": [
     {
      "type": "survit",
      "message": "Le journal de bord change chaque jour : il ne se récupère pas à temps dans tous les cas.",
      "donnee": "journal"
     },
     {
      "type": "survit",
      "message": "Les mesures changent chaque semaine : elles ne se récupèrent pas à temps dans tous les cas.",
      "donnee": "mesures"
     },
     {
      "type": "survit",
      "message": "Les plans de la station ne se récupèrent pas dans tous les cas.",
      "donnee": "plans"
     },
     {
      "type": "regle321",
      "message": "Règle 3-2-1 : chaque donnée irremplaçable doit avoir deux vraies sauvegardes au moins, dont une hors du lieu de l'ordinateur. Un simple miroir ne compte pas."
     },
     {
      "type": "capacite",
      "message": "Un support est trop plein : ce qu'on y copie dépasse sa capacité."
     }
    ],
    "solution": {
     "copies": {
      "journal": {
       "coffre": 7,
       "terre": 1
      },
      "mesures": {
       "coffre": 7,
       "terre": 7
      },
      "plans": {
       "coffre": 30,
       "lune": 30
      }
     }
    },
    "regle321": true,
    "medailles": {
     "or": 120,
     "argent": 170
    },
    "nomPlan": "La station Orion"
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "En regardant si le disque clignote",
     "En restaurant un fichier depuis chaque support, pour vérifier qu'il s'ouvre et qu'il est récent",
     "On ne peut le savoir que le jour de la panne"
    ],
    "bonnes": [
     1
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
 "csh-01-e1": {
  "titre": "Afficher dans la console",
  "module": "csh-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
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
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut « 3... 2... 1... » sur une ligne, puis « Zéro ! ».",
      "attendu": [
       "3... 2... 1...",
       "Zéro !"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise trois fois Console.Write.",
      "contient": "appel:Console.Write",
      "min": 3,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut deux lignes : « Alerte », puis « Tout va bien ».",
      "attendu": [
       "Alerte",
       "Tout va bien"
      ]
     },
     {
      "type": "structure",
      "message": "Change la couleur deux fois : rouge, puis vert.",
      "contient": "couleur",
      "min": 2
     },
     {
      "type": "structure",
      "message": "Termine par Console.ResetColor();",
      "contient": "appel:Console.ResetColor",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "1",
     "2",
     "3"
    ],
    "bonnes": [
     1
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>Console.Write(\"A\");\nConsole.Write(\"B\");\nConsole.WriteLine(\"C\");\nConsole.WriteLine(\"D\");</code></pre>"
   }
  ]
 },
 "csh-01-e2": {
  "titre": "Chasse aux erreurs",
  "module": "csh-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut « Sas fermé » puis « Pression normale ».",
      "attendu": [
       "Sas fermé",
       "Pression normale"
      ]
     }
    ],
    "points": 1,
    "depart": "Console.WriteLine(\"Sas fermé\")\nconsole.WriteLine(\"Pression normale\");\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut les trois lignes demandées.",
      "attendu": [
       "Cap sur Mars",
       "Vitesse : 28000 km/h",
       "Fin"
      ]
     }
    ],
    "points": 1,
    "depart": "Console.WriteLine(\"Cap sur Mars);\nConsole.Writeline(\"Vitesse : 28000 km/h\");\nConsole.WriteLine(\"Fin\";\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Le programme doit afficher « Main a démarré ».",
      "attendu": [
       "Main a démarré"
      ]
     }
    ],
    "points": 1,
    "depart": "using System;\n\nclass Program\n{\n    static void Main()\n    {\n        // Affiche ici : Main a démarré\n    }\n"
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "CS1002",
     "CS0103",
     "CS1010",
     "CS1513"
    ],
    "droite": [
     "Point-virgule manquant",
     "Nom inconnu",
     "Guillemet non fermé",
     "Accolade } manquante"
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
     "La dernière",
     "La première",
     "Celle qui a le message le plus long"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "csh-01-e3": {
  "titre": "Compilé ou interprété ?",
  "module": "csh-01",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Compilateur",
     "Interpréteur"
    ],
    "elements": [
     "Traduit tout le programme avant de le lancer",
     "Exécute les instructions au fur et à mesure",
     "Refuse de démarrer s'il reste une erreur de type",
     "Peut afficher le début avant de tomber sur une faute"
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
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Le moteur d'exécution le traduit pour le processeur",
     "Le code source est écrit",
     "Le programme s'exécute",
     "Le compilateur vérifie tout",
     "Le code intermédiaire est produit"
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
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Une, puis une erreur",
     "Aucune : il ne compile pas",
     "Deux",
     "Trois"
    ],
    "bonnes": [
     1
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>Console.WriteLine(\"Un\");\nConsole.WriteLine(\"Deux\");\nConsole.WriteLine(troi);</code></pre>"
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut Un, Deux, Trois, un par ligne.",
      "attendu": [
       "Un",
       "Deux",
       "Trois"
      ]
     }
    ],
    "points": 1,
    "depart": "Console.WriteLine(\"Un\");\nConsole.WriteLine(\"Deux\");\nConsole.WriteLine(Trois);\n"
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "source code",
     "compiler",
     "debugging",
     "runtime",
     "IDE"
    ],
    "droite": [
     "code source",
     "compilateur",
     "recherche des erreurs",
     "moteur d'exécution",
     "environnement de développement"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 2
   }
  ]
 },
 "csh-02-e1": {
  "titre": "Déclarer et afficher",
  "module": "csh-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "Il faut un int nommé vies qui vaut 3.",
      "nom": "vies",
      "valeur": 3,
      "typ": "int"
     },
     {
      "type": "variable",
      "message": "Il faut un string nommé pilote qui vaut « Lina ».",
      "nom": "pilote",
      "valeur": "Lina",
      "typ": "string"
     },
     {
      "type": "variable",
      "message": "Il faut un double nommé vitesse qui vaut 7.8.",
      "nom": "vitesse",
      "valeur": 7.8,
      "typ": "double"
     }
    ],
    "points": 3,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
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
      "message": "Utilise un texte interpolé : $\"…{planete}…\".",
      "contient": "interp",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "string planete = \"Mars\";\nint distance = 225;\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "À la fin, score doit valoir 300 : (100 + 50) × 2.",
      "nom": "score",
      "valeur": 300
     },
     {
      "type": "variable",
      "message": "À la fin, vies doit valoir 2.",
      "nom": "vies",
      "valeur": 2
     },
     {
      "type": "sortie",
      "message": "Il faut afficher « Score : 300, vies : 2 ».",
      "attendu": [
       "Score : 300, vies : 2"
      ]
     },
     {
      "type": "structure",
      "message": "Affiche les variables, pas des nombres recopiés.",
      "contient": "interp",
      "min": 1,
      "garde": true
     }
    ],
    "points": 3,
    "depart": "int score = 100;\nint vies = 3;\n// + 50 points, une vie en moins, puis score doublé\n"
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "int",
     "double",
     "string",
     "bool",
     "char"
    ],
    "elements": [
     "42",
     "\"42\"",
     "4.2",
     "false",
     "'4'",
     "\"vrai\""
    ],
    "solution": [
     0,
     2,
     1,
     3,
     4,
     2
    ],
    "points": 2
   }
  ]
 },
 "csh-02-e2": {
  "titre": "Calculer sans se tromper",
  "module": "csh-02",
  "taches": [
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 3,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>int a = 17 / 5;</code></pre>"
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 2,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>int b = 17 % 5;</code></pre>"
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "heures doit valoir 3.",
      "nom": "heures",
      "valeur": 3,
      "typ": "int"
     },
     {
      "type": "variable",
      "message": "reste doit valoir 20.",
      "nom": "reste",
      "valeur": 20,
      "typ": "int"
     },
     {
      "type": "sortie",
      "message": "Il faut afficher « 3 h 20 min ».",
      "attendu": [
       "3 h 20 min"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise % pour trouver les minutes restantes.",
      "contient": "op:%",
      "min": 1,
      "garde": true
     }
    ],
    "points": 3,
    "depart": "int duree = 200;\nint heures = 0;\nint reste = 0;\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut afficher « Moyenne : 14,5 ».",
      "attendu": [
       "Moyenne : 14,5"
      ]
     }
    ],
    "points": 1,
    "depart": "int a = 14;\nint b = 15;\ndouble moyenne = (a + b) / 2;\nConsole.WriteLine($\"Moyenne : {moyenne}\");\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut afficher « Total : 145,20 € ».",
      "attendu": [
       "Total : 145,20 €"
      ]
     },
     {
      "type": "structure",
      "message": "Déclare le taux de TVA avec const.",
      "contient": "const",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Choisis 2 décimales avec :F2.",
      "contient": "format",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "double prix = 120;\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "10",
     "9,99",
     "Une erreur",
     "9"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   }
  ]
 },
 "csh-03-e1": {
  "titre": "Lire et répondre",
  "module": "csh-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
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
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 3, il faut « 180 secondes ».",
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
      "message": "Avec 10, il faut « 600 secondes ».",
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
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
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
     },
     {
      "type": "sortie",
      "message": "Avec 16, il faut « Dans 5 ans : 21 ».",
      "attendu": [
       "Dans 5 ans : 21"
      ],
      "scenario": {
       "entrees": [
        "16"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "Console.Write(\"Âge ? \");\nint age = Console.ReadLine();\nConsole.WriteLine($\"Dans 5 ans : {age + 5}\");\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "9",
     "45",
     "4 + 5",
     "Une exception"
    ],
    "bonnes": [
     1
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>string a = Console.ReadLine();\nstring b = Console.ReadLine();\nConsole.WriteLine(a + b);</code></pre>"
   }
  ]
 },
 "csh-03-e2": {
  "titre": "Petits calculateurs",
  "module": "csh-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 3,5 et 2,5, il faut « Surface : 8,75 m² ».",
      "attendu": [
       "Surface : 8,75 m²"
      ],
      "scenario": {
       "entrees": [
        "3,5",
        "2,5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 4 et 3, il faut « Surface : 12,00 m² ».",
      "attendu": [
       "Surface : 12,00 m²"
      ],
      "scenario": {
       "entrees": [
        "4",
        "3"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 20, il faut « 20 °C = 68 °F ».",
      "attendu": [
       "20 °C = 68 °F"
      ],
      "scenario": {
       "entrees": [
        "20"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec -5, il faut « -5 °C = 23 °F ».",
      "attendu": [
       "-5 °C = 23 °F"
      ],
      "scenario": {
       "entrees": [
        "-5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 36,5, il faut « 36,5 °C = 97,7 °F ».",
      "attendu": [
       "36,5 °C = 97,7 °F"
      ],
      "scenario": {
       "entrees": [
        "36,5"
       ]
      }
     }
    ],
    "points": 3,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 7530, il faut « 2 h 5 min 30 s ».",
      "attendu": [
       "2 h 5 min 30 s"
      ],
      "scenario": {
       "entrees": [
        "7530"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 61, il faut « 0 h 1 min 1 s ».",
      "attendu": [
       "0 h 1 min 1 s"
      ],
      "scenario": {
       "entrees": [
        "61"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "À la compilation",
     "Pendant l'exécution"
    ],
    "elements": [
     "Point-virgule oublié",
     "On tape « abc » pour int.Parse",
     "int x = \"5\";",
     "Nom de variable mal écrit",
     "Division par une variable qui vaut 0"
    ],
    "solution": [
     0,
     1,
     0,
     0,
     1
    ],
    "points": 2
   }
  ]
 },
 "csh-04-e1": {
  "titre": "if et else",
  "module": "csh-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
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
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "À 90, il faut « Danger ».",
      "attendu": [
       "Danger"
      ],
      "scenario": {
       "entrees": [
        "90"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 89, il faut « Chaud ».",
      "attendu": [
       "Chaud"
      ],
      "scenario": {
       "entrees": [
        "89"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 60, il faut « Chaud ».",
      "attendu": [
       "Chaud"
      ],
      "scenario": {
       "entrees": [
        "60"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 59, il faut « Normal ».",
      "attendu": [
       "Normal"
      ],
      "scenario": {
       "entrees": [
        "59"
       ]
      }
     }
    ],
    "points": 4,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "À 12 ans, on embarque.",
      "attendu": [
       "Embarquement"
      ],
      "scenario": {
       "entrees": [
        "12"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 65 ans, on embarque.",
      "attendu": [
       "Embarquement"
      ],
      "scenario": {
       "entrees": [
        "65"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 11 ans, c'est refusé.",
      "attendu": [
       "Refusé"
      ],
      "scenario": {
       "entrees": [
        "11"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 70 ans, c'est refusé.",
      "attendu": [
       "Refusé"
      ],
      "scenario": {
       "entrees": [
        "70"
       ]
      }
     }
    ],
    "points": 4,
    "depart": "int age = int.Parse(Console.ReadLine());\nif (12 <= age <= 65);\n{\n    Console.WriteLine(\"Embarquement\");\n}\nelse\n{\n    Console.WriteLine(\"Refusé\");\n}\n"
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Vrai",
     "Faux"
    ],
    "elements": [
     "x < y && y < 10",
     "x > y || y == 8",
     "!(x == 5)",
     "x != 5 || y < 0",
     "x >= 5 && x <= 5"
    ],
    "solution": [
     0,
     0,
     1,
     1,
     0
    ],
    "points": 2
   }
  ]
 },
 "csh-04-e2": {
  "titre": "Plusieurs cas et switch",
  "module": "csh-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "« nord » : Tu avances.",
      "attendu": [
       "Tu avances"
      ],
      "scenario": {
       "entrees": [
        "nord"
       ]
      },
      "garde": true
     },
     {
      "type": "sortie",
      "message": "« sud » : Tu recules.",
      "attendu": [
       "Tu recules"
      ],
      "scenario": {
       "entrees": [
        "sud"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "« est » : Tu tournes.",
      "attendu": [
       "Tu tournes"
      ],
      "scenario": {
       "entrees": [
        "est"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "« ouest » : Tu tournes.",
      "attendu": [
       "Tu tournes"
      ],
      "scenario": {
       "entrees": [
        "ouest"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Autre chose : Hein ?",
      "attendu": [
       "Hein ?"
      ],
      "scenario": {
       "entrees": [
        "haut"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise un switch.",
      "contient": "switch",
      "min": 1,
      "garde": true
     }
    ],
    "points": 4,
    "depart": "string direction = Console.ReadLine();\nswitch (direction)\n{\n    case \"nord\":\n        Console.WriteLine(\"Tu avances\");\n        break;\n    // complète ici\n}\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "À 5 ans : 0 €.",
      "attendu": [
       "Prix : 0 €"
      ],
      "scenario": {
       "entrees": [
        "5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 6 ans : 5 €.",
      "attendu": [
       "Prix : 5 €"
      ],
      "scenario": {
       "entrees": [
        "6"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 17 ans : 5 €.",
      "attendu": [
       "Prix : 5 €"
      ],
      "scenario": {
       "entrees": [
        "17"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 18 ans : 9 €.",
      "attendu": [
       "Prix : 9 €"
      ],
      "scenario": {
       "entrees": [
        "18"
       ]
      }
     }
    ],
    "points": 4,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "7 + 5 = 12",
      "attendu": [
       "12"
      ],
      "scenario": {
       "entrees": [
        "7",
        "+",
        "5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "7 - 5 = 2",
      "attendu": [
       "2"
      ],
      "scenario": {
       "entrees": [
        "7",
        "-",
        "5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "7 * 5 = 35",
      "attendu": [
       "35"
      ],
      "scenario": {
       "entrees": [
        "7",
        "*",
        "5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "7 / 2 = 3,5",
      "attendu": [
       "3,5"
      ],
      "scenario": {
       "entrees": [
        "7",
        "/",
        "2"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "7 / 0 : Impossible",
      "attendu": [
       "Impossible"
      ],
      "scenario": {
       "entrees": [
        "7",
        "/",
        "0"
       ]
      }
     }
    ],
    "points": 5,
    "depart": "double a = double.Parse(Console.ReadLine());\nstring op = Console.ReadLine();\ndouble b = double.Parse(Console.ReadLine());\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "string e = vies > 0 : \"en jeu\" ? \"éliminé\";",
     "string e = vies > 0 ? \"en jeu\" : \"éliminé\";",
     "string e = if vies > 0 \"en jeu\" else \"éliminé\";"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "csh-05-e1": {
  "titre": "Tant que…",
  "module": "csh-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 3, il faut 3, 2, 1, Décollage !",
      "attendu": [
       "3",
       "2",
       "1",
       "Décollage !"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "3"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 0, il faut seulement « Décollage ! ».",
      "attendu": [
       "Décollage !"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "0"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 1111, 2222 puis 1234, la porte doit s'ouvrir.",
      "attendu": [
       "Porte ouverte"
      ],
      "scenario": {
       "entrees": [
        "1111",
        "2222",
        "1234"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 1234 du premier coup, la porte doit s'ouvrir.",
      "attendu": [
       "Porte ouverte"
      ],
      "scenario": {
       "entrees": [
        "1234"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 10, 20, 30, 0 : 3 caisses et 60 kg.",
      "attendu": [
       "Caisses : 3",
       "Total : 60 kg"
      ],
      "scenario": {
       "entrees": [
        "10",
        "20",
        "30",
        "0"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 0 tout de suite : 0 caisse et 0 kg.",
      "attendu": [
       "Caisses : 0",
       "Total : 0 kg"
      ],
      "scenario": {
       "entrees": [
        "0"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il affiche 0 à 4",
     "Il ne s'arrête jamais",
     "Il affiche 0 à 5",
     "Il n'affiche rien"
    ],
    "bonnes": [
     1
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>int i = 0;\nwhile (i &lt; 5)\n{\n    Console.WriteLine(i);\n}</code></pre>"
   }
  ]
 },
 "csh-05-e2": {
  "titre": "Compter avec for",
  "module": "csh-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "La table de 7 n'est pas correcte.",
      "attendu": [
       "7 x 1 = 7",
       "7 x 2 = 14",
       "7 x 3 = 21",
       "7 x 4 = 28",
       "7 x 5 = 35",
       "7 x 6 = 42",
       "7 x 7 = 49",
       "7 x 8 = 56",
       "7 x 9 = 63",
       "7 x 10 = 70"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "7"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "La table de 12 n'est pas correcte.",
      "attendu": [
       "12 x 1 = 12",
       "12 x 2 = 24",
       "12 x 3 = 36",
       "12 x 4 = 48",
       "12 x 5 = 60",
       "12 x 6 = 72",
       "12 x 7 = 84",
       "12 x 8 = 96",
       "12 x 9 = 108",
       "12 x 10 = 120"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "12"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise une boucle for.",
      "contient": "for",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 100, la somme est 5050.",
      "attendu": [
       "Somme : 5050"
      ],
      "scenario": {
       "entrees": [
        "100"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 3, la somme est 6.",
      "attendu": [
       "Somme : 6"
      ],
      "scenario": {
       "entrees": [
        "3"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise une boucle for.",
      "contient": "for",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut 0, 5, 10, 15, 20.",
      "attendu": [
       "0",
       "5",
       "10",
       "15",
       "20"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Garde la boucle for.",
      "contient": "for",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "for (int i = 0, i < 20, i += 5)\n{\n    Console.WriteLine(i);\n}\n"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 8,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>for (int i = 2; i &lt; 10; i++)</code></pre>"
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 6,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>for (int i = 10; i &gt;= 0; i -= 2)</code></pre>"
   }
  ]
 },
 "csh-05-e3": {
  "titre": "Boucles imbriquées et motifs",
  "module": "csh-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 4 et 3 : trois lignes de quatre #.",
      "attendu": [
       "####",
       "####",
       "####"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "4",
        "3"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 2 et 1 : une ligne de deux #.",
      "attendu": [
       "##"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "2",
        "1"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Place une boucle dans une autre.",
      "contient": "boucle-imbriquee",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 4 : 1, 2, 3 puis 4 étoiles.",
      "attendu": [
       "*",
       "**",
       "***",
       "****"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "4"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 2 : 1 puis 2 étoiles.",
      "attendu": [
       "*",
       "**"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "2"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "7 est premier.",
      "attendu": [
       "premier"
      ],
      "scenario": {
       "entrees": [
        "7"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "2 est premier.",
      "attendu": [
       "premier"
      ],
      "scenario": {
       "entrees": [
        "2"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "9 n'est pas premier.",
      "attendu": [
       "pas premier"
      ],
      "scenario": {
       "entrees": [
        "9"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "91 n'est pas premier (7 × 13).",
      "attendu": [
       "pas premier"
      ],
      "scenario": {
       "entrees": [
        "91"
       ]
      }
     }
    ],
    "points": 4,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 24,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>for (int i = 0; i &lt; 4; i++)\n    for (int j = 0; j &lt; 6; j++)\n        Console.Write(\"*\");</code></pre>"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "hasard.Next(1, 6)",
     "hasard.Next(6)",
     "hasard.Next(1, 7)",
     "hasard.Next(0, 6)"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "csh-05-e4": {
  "titre": "De l'algorithme au code",
  "module": "csh-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 30, 50, 80 puis 0 : Trop bas, Correct, Correct, Fin du contrôle.",
      "attendu": [
       "Trop bas",
       "Correct",
       "Correct",
       "Fin du contrôle"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "30",
        "50",
        "80",
        "0"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 0 tout de suite : seulement « Fin du contrôle ».",
      "attendu": [
       "Fin du contrôle"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "0"
       ]
      }
     },
     {
      "type": "structure",
      "message": "TANT QUE se traduit par une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n",
    "html": "<pre class=\"code-lecon\"><code>DÉBUT\n    LIRE n\n    TANT QUE n ≠ 0\n        SI n &lt; 50 ALORS\n            AFFICHER \"Trop bas\"\n        SINON\n            AFFICHER \"Correct\"\n        FIN SI\n        LIRE n\n    FIN TANT QUE\n    AFFICHER \"Fin du contrôle\"\nFIN</code></pre>"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 3, il faut 1, puis 1 2, puis 1 2 3.",
      "attendu": [
       "1 ",
       "1 2 ",
       "1 2 3 "
      ],
      "scenario": {
       "entrees": [
        "3"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 1, il faut seulement 1.",
      "attendu": [
       "1 "
      ],
      "scenario": {
       "entrees": [
        "1"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Un POUR dans un POUR : une boucle dans une autre.",
      "contient": "boucle-imbriquee",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n",
    "html": "<pre class=\"code-lecon\"><code>LIRE n\nPOUR i DE 1 À n\n    POUR j DE 1 À i\n        AFFICHER j suivi d'un espace, sans aller à la ligne\n    FIN POUR\n    ALLER À LA LIGNE\nFIN POUR</code></pre>"
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "LIRE la note suivante",
     "nb ← 0 puis LIRE note",
     "AFFICHER nb",
     "SI note ≥ 10 ALORS nb ← nb + 1",
     "FIN TANT QUE",
     "TANT QUE note ≠ -1"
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
    "id": "n1",
    "type": "nombre",
    "attendu": 10,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>s ← 0\nPOUR i DE 1 À 6\n    SI i &gt; 3 ET i ≠ 5 ALORS\n        s ← s + i\n    FIN SI\nFIN POUR</code></pre>"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "do { … } while (n == 7);",
     "while (n == 7) { … }",
     "do { … } while (n != 7);",
     "for (n = 7) { … }"
    ],
    "bonnes": [
     2
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>RÉPÉTER\n    …\nJUSQU'À n = 7</code></pre>"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 3, -1, 0, -8, 5 : deux fois « Gel », puis « Jours de gel : 2 ».",
      "attendu": [
       "Gel",
       "Gel",
       "Jours de gel : 2"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "3",
        "-1",
        "0",
        "-8",
        "5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec cinq températures positives : « Jours de gel : 0 ».",
      "attendu": [
       "Jours de gel : 0"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Lis les 5 températures avec une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Mon algorithme :\n// \n// \n\n// Ma traduction :\n"
   }
  ]
 },
 "csh-06-e1": {
  "titre": "Créer, lire, écrire",
  "module": "csh-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "bouees doit être un int[] avec 4, 8, 15, 16, 23.",
      "nom": "bouees",
      "valeur": [
       4,
       8,
       15,
       16,
       23
      ],
      "typ": "int[]"
     },
     {
      "type": "sortie",
      "message": "Il faut afficher 4 puis 23.",
      "attendu": [
       "4",
       "23"
      ]
     },
     {
      "type": "structure",
      "message": "Lis les cases avec des crochets.",
      "contient": "index1",
      "min": 2,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "À la fin, equipage doit contenir Lina, Sam, Inès.",
      "nom": "equipage",
      "valeur": [
       "Lina",
       "Sam",
       "Inès"
      ],
      "typ": "string[]"
     },
     {
      "type": "structure",
      "message": "Crée le tableau avec new string[3].",
      "contient": "new-tableau",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut les quatre planètes, une par ligne.",
      "attendu": [
       "Mercure",
       "Vénus",
       "Terre",
       "Mars"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Garde .Length dans la condition.",
      "contient": "Length",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "string[] planetes = { \"Mercure\", \"Vénus\", \"Terre\", \"Mars\" };\nfor (int i = 1; i <= planetes.Length; i++)\n{\n    Console.WriteLine(planetes[i]);\n}\n"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 30,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>int[] t = { 10, 20, 30, 40 };</code></pre>"
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 11,
    "tolerance": 0,
    "points": 1
   }
  ]
 },
 "csh-06-e2": {
  "titre": "Parcourir un tableau",
  "module": "csh-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "total n'a pas la bonne valeur.",
      "nom": "total",
      "valeur": 100
     },
     {
      "type": "sortie",
      "message": "Il faut afficher « Total : 100 ».",
      "attendu": [
       "Total : 100"
      ]
     },
     {
      "type": "structure",
      "message": "Parcours le tableau avec une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "int[] caisses = { 12, 30, 7, 51 };\nint total = 0;\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 12, 15, 9, 18, 14, la moyenne est 13,6.",
      "attendu": [
       "Moyenne : 13,6"
      ],
      "scenario": {
       "entrees": [
        "12",
        "15",
        "9",
        "18",
        "14"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec cinq fois 10, la moyenne est 10,0.",
      "attendu": [
       "Moyenne : 10,0"
      ],
      "scenario": {
       "entrees": [
        "10",
        "10",
        "10",
        "10",
        "10"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Range les notes dans un tableau.",
      "contient": "tableau",
      "min": 1,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Utilise une boucle pour lire les notes.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut afficher « Minimum : -12 ».",
      "attendu": [
       "Minimum : -12"
      ]
     },
     {
      "type": "structure",
      "message": "Parcours le tableau avec une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Compare les cases avec un if.",
      "contient": "if",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[] temperatures = { -3, -12, -7, -1 };\n"
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "        max = t[i];",
     "int max = t[0];",
     "Console.WriteLine(max);",
     "    if (t[i] > max)",
     "for (int i = 1; i < t.Length; i++)"
    ],
    "ordre": [
     1,
     4,
     3,
     0,
     2
    ],
    "points": 2
   }
  ]
 },
 "csh-06-e3": {
  "titre": "Chercher, compter, transformer",
  "module": "csh-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut afficher « À recharger : 3 ».",
      "attendu": [
       "À recharger : 3"
      ]
     },
     {
      "type": "structure",
      "message": "Parcours le tableau avec une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[] batteries = { 80, 15, 42, 9, 100, 20, 3 };\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Inès est à l'indice 2.",
      "attendu": [
       "Cabine 2"
      ],
      "scenario": {
       "entrees": [
        "Inès"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Lina est à l'indice 0.",
      "attendu": [
       "Cabine 0"
      ],
      "scenario": {
       "entrees": [
        "Lina"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Zoé n'est pas dans le tableau.",
      "attendu": [
       "Inconnu"
      ],
      "scenario": {
       "entrees": [
        "Zoé"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Cherche avec une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 3,
    "depart": "string[] noms = { \"Lina\", \"Noah\", \"Inès\", \"Sam\" };\nint position = -1;   // -1 : pas encore trouvé\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "À la fin, prix doit contenir 15, 22, 40.",
      "nom": "prix",
      "valeur": [
       15,
       22,
       40
      ],
      "typ": "int[]"
     },
     {
      "type": "sortie",
      "message": "Il faut afficher « 15 - 22 - 40 ».",
      "attendu": [
       "15 - 22 - 40"
      ]
     },
     {
      "type": "structure",
      "message": "Modifie les cases avec une boucle for.",
      "contient": "for",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "int[] prix = { 5, 12, 30 };\n"
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "inverse doit contenir 9, 5, 1, 7.",
      "nom": "inverse",
      "valeur": [
       9,
       5,
       1,
       7
      ],
      "typ": "int[]"
     },
     {
      "type": "structure",
      "message": "Utilise une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Sans Array.Reverse, cette fois !",
      "contient": "appel:Array.Reverse",
      "min": 0,
      "max": 0,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[] codes = { 7, 1, 5, 9 };\nint[] inverse = new int[codes.Length];\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "foreach",
     "Les deux conviennent",
     "for"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "csh-06-e4": {
  "titre": "Insérer et supprimer",
  "module": "csh-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "À la fin, file doit contenir 4, 7, 8, 9, 12, 0.",
      "nom": "file",
      "valeur": [
       4,
       7,
       8,
       9,
       12,
       0
      ],
      "typ": "int[]"
     },
     {
      "type": "variable",
      "message": "nb doit valoir 5.",
      "nom": "nb",
      "valeur": 5
     },
     {
      "type": "structure",
      "message": "Décale les cases avec une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "int[] file = { 4, 7, 9, 12, 0, 0 };\nint nb = 4;\nint pos = 2;\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "À la fin, file doit contenir 4, 9, 12, 0, 0.",
      "nom": "file",
      "valeur": [
       4,
       9,
       12,
       0,
       0
      ],
      "typ": "int[]"
     },
     {
      "type": "variable",
      "message": "nb doit valoir 3.",
      "nom": "nb",
      "valeur": 3
     },
     {
      "type": "structure",
      "message": "Décale les cases avec une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "int[] file = { 4, 7, 9, 12, 0 };\nint nb = 4;\nint pos = 1;\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "À la fin, t doit contenir 1, 4, 7, 9.",
      "nom": "t",
      "valeur": [
       1,
       4,
       7,
       9
      ],
      "typ": "int[]"
     },
     {
      "type": "structure",
      "message": "Garde une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[] t = { 4, 7, 9, 0 };\nfor (int i = 1; i < 4; i++)\n{\n    t[i] = t[i - 1];\n}\nt[0] = 1;\n"
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 25, il faut 10 20 25 30.",
      "attendu": [
       "10 20 25 30"
      ],
      "scenario": {
       "entrees": [
        "25"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 5, il faut 5 10 20 30.",
      "attendu": [
       "5 10 20 30"
      ],
      "scenario": {
       "entrees": [
        "5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 99, il faut 10 20 30 99.",
      "attendu": [
       "10 20 30 99"
      ],
      "scenario": {
       "entrees": [
        "99"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Sans Array.Sort : trouve la place, puis décale.",
      "contient": "appel:Array.Sort",
      "min": 0,
      "max": 0,
      "garde": true
     }
    ],
    "points": 3,
    "depart": "int[] scores = { 10, 20, 30, 0, 0 };\nint nb = 3;\n"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 50,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "De la fin vers le début",
     "Du début vers la fin"
    ],
    "elements": [
     "Insérer une valeur au milieu",
     "Supprimer une valeur au milieu",
     "Insérer au tout début",
     "Supprimer la première case"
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
 "csh-07-e1": {
  "titre": "Créer et afficher une grille",
  "module": "csh-07",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "La grille doit faire 3 × 4, avec 7 en haut à gauche et 9 en bas à droite.",
      "nom": "grille",
      "valeur": [
       [
        7,
        0,
        0,
        0
       ],
       [
        0,
        0,
        0,
        0
       ],
       [
        0,
        0,
        0,
        9
       ]
      ],
      "typ": "int[,]"
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut trois lignes : #..#, #..# et ####.",
      "attendu": [
       "#..#",
       "#..#",
       "####"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Utilise deux boucles, l'une dans l'autre.",
      "contient": "boucle-imbriquee",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "char[,] plan = { { '#', '.', '.', '#' },\n                 { '#', '.', '.', '#' },\n                 { '#', '#', '#', '#' } };\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "variable",
      "message": "Au moins une case n'a pas la bonne valeur.",
      "nom": "table",
      "valeur": [
       [
        1,
        2,
        3,
        4,
        5,
        6
       ],
       [
        2,
        4,
        6,
        8,
        10,
        12
       ],
       [
        3,
        6,
        9,
        12,
        15,
        18
       ],
       [
        4,
        8,
        12,
        16,
        20,
        24
       ]
      ],
      "typ": "int[,]"
     },
     {
      "type": "structure",
      "message": "Utilise deux boucles, l'une dans l'autre.",
      "contient": "boucle-imbriquee",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[,] table = new int[4, 6];\n"
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "t.GetLength(0)",
     "t.GetLength(1)",
     "t.Length",
     "dernière case"
    ],
    "droite": [
     "3",
     "5",
     "15",
     "t[2, 4]"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2,
    "html": "<pre class=\"code-lecon\"><code>int[,] t = new int[3, 5];</code></pre>"
   }
  ]
 },
 "csh-07-e2": {
  "titre": "Lignes, colonnes, recherches",
  "module": "csh-07",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Les totaux sont 24, 15 et 30.",
      "attendu": [
       "Équipe 1 : 24",
       "Équipe 2 : 15",
       "Équipe 3 : 30"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Utilise deux boucles, l'une dans l'autre.",
      "contient": "boucle-imbriquee",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[,] points = { { 8, 6, 10 }, { 5, 5, 5 }, { 9, 12, 9 } };\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il y a 5 places libres.",
      "attendu": [
       "Places libres : 5"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise deux boucles, l'une dans l'autre.",
      "contient": "boucle-imbriquee",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[,] places = { { 1, 0, 1, 1 }, { 0, 0, 1, 1 }, { 1, 1, 0, 0 } };\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut afficher « Trésor : ligne 1, colonne 3 ».",
      "attendu": [
       "Trésor : ligne 1, colonne 3"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise deux boucles, l'une dans l'autre.",
      "contient": "boucle-imbriquee",
      "min": 1,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Teste chaque case avec un if.",
      "contient": "if",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "char[,] carte = { { '.', '.', '~', '.' },\n                  { '.', '~', '.', 'T' },\n                  { '~', '.', '.', '.' } };\n"
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "La diagonale donne 2 + 5 + 8 = 15.",
      "attendu": [
       "Diagonale : 15"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Une seule boucle suffit.",
      "contient": "boucle-imbriquee",
      "min": 0,
      "max": 0,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[,] carre = { { 2, 7, 6 }, { 9, 5, 1 }, { 4, 3, 8 } };\n"
   }
  ]
 },
 "csh-08-e1": {
  "titre": "Écrire des procédures",
  "module": "csh-08",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Decollage() doit afficher 3, 2, 1, Partez !",
      "nom": "Decollage",
      "params": [],
      "retour": "void",
      "appels": [
       {
        "args": [],
        "sortie": [
         "3",
         "2",
         "1",
         "Partez !"
        ]
       }
      ]
     },
     {
      "type": "structure",
      "message": "Appelle Decollage deux fois.",
      "contient": "appel:Decollage",
      "min": 2
     }
    ],
    "points": 2,
    "depart": "static void Decollage()\n{\n    // affiche 3, 2, 1, Partez !\n}\n\n// appelle la procédure deux fois\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Saluer(\"Inès\") doit afficher « Bonjour, Inès ! ».",
      "nom": "Saluer",
      "params": [
       "string"
      ],
      "retour": "void",
      "appels": [
       {
        "args": [
         "Inès"
        ],
        "sortie": [
         "Bonjour, Inès !"
        ]
       },
       {
        "args": [
         "Sam"
        ],
        "sortie": [
         "Bonjour, Sam !"
        ]
       }
      ]
     },
     {
      "type": "sortie",
      "message": "Le programme doit saluer Lina, puis Noah.",
      "attendu": [
       "Bonjour, Lina !",
       "Bonjour, Noah !"
      ]
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Ligne('=', 5) doit afficher =====",
      "nom": "Ligne",
      "params": [
       "char",
       "int"
      ],
      "retour": "void",
      "appels": [
       {
        "args": [
         "=",
         5
        ],
        "sortie": [
         "====="
        ]
       },
       {
        "args": [
         "-",
         3
        ],
        "sortie": [
         "---"
        ]
       },
       {
        "args": [
         "*",
         1
        ],
        "sortie": [
         "*"
        ]
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "void",
     "Saluer",
     "string",
     "nom"
    ],
    "droite": [
     "Ne renvoie rien",
     "Le nom de la méthode",
     "Le type du paramètre",
     "Le nom du paramètre"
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
     "5",
     "6",
     "0",
     "Une erreur"
    ],
    "bonnes": [
     0
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>static void PlusUn(int n)\n{\n    n = n + 1;\n}\n\nint x = 5;\nPlusUn(x);\nConsole.WriteLine(x);</code></pre>"
   }
  ]
 },
 "csh-08-e2": {
  "titre": "Écrire des fonctions",
  "module": "csh-08",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Double(4) doit renvoyer 8.",
      "nom": "Double",
      "params": [
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         4
        ],
        "retour": 8
       },
       {
        "args": [
         0
        ],
        "retour": 0
       },
       {
        "args": [
         -3
        ],
        "retour": -6
       }
      ]
     },
     {
      "type": "structure",
      "message": "La fonction renvoie avec return, sans rien afficher.",
      "contient": "appel:Console.WriteLine",
      "min": 0,
      "max": 0,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "static int Double(int n)\n{\n    // renvoie le double de n\n    return 0;\n}\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Moyenne(12, 15) doit renvoyer 13,5.",
      "nom": "Moyenne",
      "params": [
       "double",
       "double"
      ],
      "retour": "double",
      "appels": [
       {
        "args": [
         12,
         15
        ],
        "retour": 13.5
       },
       {
        "args": [
         -2,
         2
        ],
        "retour": 0
       },
       {
        "args": [
         10,
         10
        ],
        "retour": 10
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "EstMajeur doit renvoyer true à partir de 18 ans.",
      "nom": "EstMajeur",
      "params": [
       "int"
      ],
      "retour": "bool",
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
         42
        ],
        "retour": true
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Max3 doit renvoyer le plus grand des trois, même avec des nombres négatifs.",
      "nom": "Max3",
      "params": [
       "int",
       "int",
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         1,
         5,
         2
        ],
        "retour": 5
       },
       {
        "args": [
         9,
         5,
         2
        ],
        "retour": 9
       },
       {
        "args": [
         1,
         5,
         7
        ],
        "retour": 7
       },
       {
        "args": [
         -4,
         -9,
         -2
        ],
        "retour": -2
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p5",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Etat doit renvoyer Critique, Moyen ou Bon selon le niveau.",
      "nom": "Etat",
      "params": [
       "int"
      ],
      "retour": "string",
      "appels": [
       {
        "args": [
         19
        ],
        "retour": "Critique"
       },
       {
        "args": [
         20
        ],
        "retour": "Moyen"
       },
       {
        "args": [
         59
        ],
        "retour": "Moyen"
       },
       {
        "args": [
         60
        ],
        "retour": "Bon"
       }
      ]
     }
    ],
    "points": 1,
    "depart": "static string Etat(int niveau)\n{\n    if (niveau < 20) return \"Critique\";\n    if (niveau < 60) return \"Moyen\";\n}\n"
   }
  ]
 },
 "csh-08-e3": {
  "titre": "Assembler ses méthodes",
  "module": "csh-08",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Factorielle(5) doit renvoyer 120, Factorielle(0) doit renvoyer 1.",
      "nom": "Factorielle",
      "params": [
       "int"
      ],
      "retour": "long",
      "appels": [
       {
        "args": [
         5
        ],
        "retour": 120
       },
       {
        "args": [
         0
        ],
        "retour": 1
       },
       {
        "args": [
         1
        ],
        "retour": 1
       },
       {
        "args": [
         15
        ],
        "retour": 1307674368000
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "EstPremier se trompe sur un des nombres 1, 2, 9 ou 97.",
      "nom": "EstPremier",
      "params": [
       "int"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         2
        ],
        "retour": true
       },
       {
        "args": [
         1
        ],
        "retour": false
       },
       {
        "args": [
         9
        ],
        "retour": false
       },
       {
        "args": [
         97
        ],
        "retour": true
       }
      ]
     },
     {
      "type": "fonction",
      "message": "De 1 à 10, il y a 4 nombres premiers ; de 1 à 100, il y en a 25.",
      "nom": "CompterPremiers",
      "params": [
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         10
        ],
        "retour": 4
       },
       {
        "args": [
         100
        ],
        "retour": 25
       },
       {
        "args": [
         1
        ],
        "retour": 0
       }
      ]
     },
     {
      "type": "structure",
      "message": "CompterPremiers doit utiliser EstPremier.",
      "contient": "appel:EstPremier",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec « abc », « 1,5 » puis 15, il faut « Âge : 15 ».",
      "attendu": [
       "Âge : 15"
      ],
      "scenario": {
       "entrees": [
        "abc",
        "1,5",
        "15"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 40, il faut « Âge : 40 ».",
      "attendu": [
       "Âge : 40"
      ],
      "scenario": {
       "entrees": [
        "40"
       ]
      }
     },
     {
      "type": "structure",
      "message": "La fonction doit s'appeler DemanderEntier.",
      "contient": "methode:DemanderEntier",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Après Echanger(ref x, ref y), les deux valeurs doivent être échangées.",
      "nom": "Echanger",
      "params": [
       "int",
       "int"
      ],
      "retour": "void",
      "appels": [
       {
        "args": [
         1,
         2
        ],
        "apres": {
         "0": 2,
         "1": 1
        }
       },
       {
        "args": [
         7,
         -7
        ],
        "apres": {
         "0": -7,
         "1": 7
        }
       }
      ]
     }
    ],
    "points": 1,
    "depart": "static void Echanger(ref int a, ref int b)\n{\n    a = b;\n    b = a;\n}\n\nint x = 1, y = 2;\nEchanger(ref x, ref y);\nConsole.WriteLine($\"{x} {y}\");\n"
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Procédure (void)",
     "Fonction"
    ],
    "elements": [
     "AfficherMenu",
     "CalculerTVA",
     "EstVide",
     "DessinerCadre",
     "Maximum"
    ],
    "solution": [
     0,
     1,
     1,
     0,
     1
    ],
    "points": 2
   }
  ]
 },
 "csh-08-e4": {
  "titre": "La portée des variables",
  "module": "csh-08",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Existe ici",
     "N'existe pas ici"
    ],
    "elements": [
     "energie",
     "i",
     "niveau",
     "bilan"
    ],
    "solution": [
     0,
     1,
     1,
     0
    ],
    "points": 2,
    "html": "<pre class=\"code-lecon\"><code>int energie = 80;\nstring bilan = \"\";\nfor (int i = 0; i &lt; 3; i++)\n{\n    int niveau = energie - i * 10;\n    bilan += niveau + \" \";\n}\n// ICI</code></pre>"
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 12, il faut « Alerte rouge ».",
      "attendu": [
       "Alerte rouge"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "12"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 20, il faut « Tout va bien ».",
      "attendu": [
       "Tout va bien"
      ],
      "exact": true,
      "scenario": {
       "entrees": [
        "20"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Garde un seul Console.WriteLine, après le if … else.",
      "contient": "appel:Console.WriteLine",
      "min": 1,
      "max": 1
     }
    ],
    "points": 3,
    "depart": "int niveau = int.Parse(Console.ReadLine());\nif (niveau < 20)\n{\n    string message = \"Alerte rouge\";\n}\nelse\n{\n    string message = \"Tout va bien\";\n}\nConsole.WriteLine(message);\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut une seule ligne : « Total : 30 ».",
      "attendu": [
       "Total : 30"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Garde la boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Garde le tableau.",
      "contient": "tableau",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int[] caisses = { 12, 8, 5, 5 };\nfor (int i = 0; i < caisses.Length; i++)\n{\n    int total = 0;\n    total += caisses[i];\n    if (i == caisses.Length - 1) Console.WriteLine($\"Total : {total}\");\n}\n"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 7,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>static void Changer(int x)\n{\n    x = x + 100;\n    int y = x;\n}\n\nint x = 7;\nChanger(x);\nConsole.WriteLine(x);</code></pre>"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Restant(5, 40) doit renvoyer 35.",
      "nom": "Restant",
      "params": [
       "int",
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         5,
         40
        ],
        "retour": 35
       },
       {
        "args": [
         0,
         12
        ],
        "retour": 12
       },
       {
        "args": [
         3,
         3
        ],
        "retour": 0
       }
      ]
     },
     {
      "type": "sortie",
      "message": "Le programme doit afficher « Reste : 35 ».",
      "attendu": [
       "Reste : 35"
      ],
      "exact": true
     }
    ],
    "points": 2,
    "depart": "int stock = 40;\n\nstatic int Restant(int prises)\n{\n    return stock - prises;\n}\n\nConsole.WriteLine($\"Reste : {Restant(5)}\");\n"
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Soigner(50) doit renvoyer 80, et le résultat ne dépasse jamais 100.",
      "nom": "Soigner",
      "params": [
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         50
        ],
        "retour": 80
       },
       {
        "args": [
         70
        ],
        "retour": 100
       },
       {
        "args": [
         95
        ],
        "retour": 100
       },
       {
        "args": [
         0
        ],
        "retour": 30
       }
      ]
     },
     {
      "type": "sortie",
      "message": "Le programme doit afficher « Vie : 80 ».",
      "attendu": [
       "Vie : 80"
      ],
      "exact": true
     }
    ],
    "points": 2,
    "depart": "static void Soigner(int vie)\n{\n    vie += 30;\n}\n\nint vie = 50;\nSoigner(vie);\nConsole.WriteLine($\"Vie : {vie}\");\n"
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "CS0103",
     "CS0128",
     "CS0165",
     "CS8421"
    ],
    "droite": [
     "Le nom n'existe pas à cet endroit",
     "Déclarée deux fois dans le même bloc",
     "Lue avant d'avoir reçu une valeur",
     "Variable du programme lue dans une méthode static"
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
 "csh-09-e1": {
  "titre": "Fonctions sur un tableau",
  "module": "csh-09",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Somme doit marcher pour toutes les tailles, même un tableau vide.",
      "nom": "Somme",
      "params": [
       "int[]"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         [
          1,
          2,
          3
         ]
        ],
        "retour": 6
       },
       {
        "args": [
         [
          10
         ]
        ],
        "retour": 10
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
          -5,
          5,
          7
         ]
        ],
        "retour": 7
       }
      ]
     }
    ],
    "points": 1,
    "depart": "static int Somme(int[] t)\n{\n    int s = 0;\n    // parcours le tableau\n    return s;\n}\n\nint[] essai = { 1, 2, 3 };\nConsole.WriteLine(Somme(essai));\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Maximum doit aussi marcher avec des nombres tous négatifs.",
      "nom": "Maximum",
      "params": [
       "int[]"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         [
          4,
          9,
          2
         ]
        ],
        "retour": 9
       },
       {
        "args": [
         [
          -8,
          -3,
          -5
         ]
        ],
        "retour": -3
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
     },
     {
      "type": "structure",
      "message": "Sans trier le tableau.",
      "contient": "appel:Array.Sort",
      "min": 0,
      "max": 0,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Chercher doit renvoyer le bon indice, ou -1.",
      "nom": "Chercher",
      "params": [
       "string[]",
       "string"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         [
          "Lina",
          "Noah",
          "Sam"
         ],
         "Sam"
        ],
        "retour": 2
       },
       {
        "args": [
         [
          "Lina",
          "Noah",
          "Sam"
         ],
         "Lina"
        ],
        "retour": 0
       },
       {
        "args": [
         [
          "Lina",
          "Noah"
         ],
         "Zoé"
        ],
        "retour": -1
       }
      ]
     }
    ],
    "points": 1,
    "depart": "static int Chercher(string[] noms, string nom)\n{\n    for (int i = 0; i < noms.Length; i++)\n    {\n        if (noms[i] == nom) return i;\n        else return -1;\n    }\n    return -1;\n}\n"
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Après Doubler(t), chaque case doit être doublée.",
      "nom": "Doubler",
      "params": [
       "int[]"
      ],
      "retour": "void",
      "appels": [
       {
        "args": [
         [
          1,
          2,
          3
         ]
        ],
        "apres": {
         "0": [
          2,
          4,
          6
         ]
        }
       },
       {
        "args": [
         [
          0,
          -4
         ]
        ],
        "apres": {
         "0": [
          0,
          -8
         ]
        }
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "1",
     "0",
     "Une erreur",
     "99"
    ],
    "bonnes": [
     3
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>int[] a = { 1, 2, 3 };\nint[] b = a;\nb[0] = 99;\nConsole.WriteLine(a[0]);</code></pre>"
   }
  ]
 },
 "csh-09-e2": {
  "titre": "Trier et explorer des grilles",
  "module": "csh-09",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "EstTrie se trompe sur un des tableaux testés.",
      "nom": "EstTrie",
      "params": [
       "int[]"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         [
          1,
          2,
          2,
          9
         ]
        ],
        "retour": true
       },
       {
        "args": [
         [
          1,
          3,
          2
         ]
        ],
        "retour": false
       },
       {
        "args": [
         [
          5
         ]
        ],
        "retour": true
       },
       {
        "args": [
         [
          9,
          1
         ]
        ],
        "retour": false
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Après Trier(t), le tableau doit être dans l'ordre croissant.",
      "nom": "Trier",
      "params": [
       "int[]"
      ],
      "retour": "void",
      "appels": [
       {
        "args": [
         [
          8,
          3,
          5,
          1
         ]
        ],
        "apres": {
         "0": [
          1,
          3,
          5,
          8
         ]
        }
       },
       {
        "args": [
         [
          2,
          2,
          1
         ]
        ],
        "apres": {
         "0": [
          1,
          2,
          2
         ]
        }
       },
       {
        "args": [
         [
          -1,
          7,
          -9,
          0,
          4
         ]
        ],
        "apres": {
         "0": [
          -9,
          -1,
          0,
          4,
          7
         ]
        }
       }
      ]
     },
     {
      "type": "structure",
      "message": "Sans Array.Sort : écris l'échange toi-même.",
      "contient": "appel:Array.Sort",
      "min": 0,
      "max": 0,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "static void Trier(int[] t)\n{\n    for (int i = 0; i < t.Length - 1; i++)\n    {\n        int min = i;\n        for (int j = i + 1; j < t.Length; j++)\n        {\n            if (t[j] < t[min]) min = j;\n        }\n        // échange t[i] et t[min] ici\n    }\n}\n\nint[] essai = { 8, 3, 5, 1 };\nTrier(essai);\nConsole.WriteLine(string.Join(\" \", essai));\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Compter ne trouve pas le bon nombre.",
      "nom": "Compter",
      "params": [
       "char[,]",
       "char"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         [
          [
           "#",
           ".",
           "#"
          ],
          [
           ".",
           "#",
           "."
          ]
         ],
         "#"
        ],
        "retour": 3
       },
       {
        "args": [
         [
          [
           "a",
           "b"
          ],
          [
           "c",
           "d"
          ],
          [
           "a",
           "a"
          ]
         ],
         "a"
        ],
        "retour": 3
       },
       {
        "args": [
         [
          [
           ".",
           "."
          ]
         ],
         "#"
        ],
        "retour": 0
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "SommeLigne doit additionner uniquement la ligne demandée.",
      "nom": "SommeLigne",
      "params": [
       "int[,]",
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         [
          [
           1,
           2,
           3
          ],
          [
           4,
           5,
           6
          ]
         ],
         0
        ],
        "retour": 6
       },
       {
        "args": [
         [
          [
           1,
           2,
           3
          ],
          [
           4,
           5,
           6
          ]
         ],
         1
        ],
        "retour": 15
       },
       {
        "args": [
         [
          [
           7
          ],
          [
           8
          ],
          [
           9
          ]
         ],
         2
        ],
        "retour": 9
       }
      ]
     },
     {
      "type": "structure",
      "message": "Une seule boucle suffit.",
      "contient": "boucle-imbriquee",
      "min": 0,
      "max": 0,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   }
  ]
 },
 "csh-09-e3": {
  "titre": "Une boîte à outils pour tableaux",
  "module": "csh-09",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Ajouter([1, 2], 9) doit renvoyer 1, 2, 9. Pense au tableau vide.",
      "nom": "Ajouter",
      "params": [
       "int[]",
       "int"
      ],
      "retour": "int[]",
      "appels": [
       {
        "args": [
         [
          1,
          2
         ],
         9
        ],
        "retour": [
         1,
         2,
         9
        ]
       },
       {
        "args": [
         [],
         5
        ],
        "retour": [
         5
        ]
       },
       {
        "args": [
         [
          7
         ],
         7
        ],
        "retour": [
         7,
         7
        ]
       }
      ]
     }
    ],
    "points": 1,
    "depart": "static int[] Ajouter(int[] t, int valeur)\n{\n    int[] r = new int[t.Length + 1];\n    // recopie t, puis place la valeur\n    return r;\n}\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Inserer doit marcher au milieu, au début et à la fin.",
      "nom": "Inserer",
      "params": [
       "int[]",
       "int",
       "int"
      ],
      "retour": "int[]",
      "appels": [
       {
        "args": [
         [
          4,
          7,
          9
         ],
         1,
         5
        ],
        "retour": [
         4,
         5,
         7,
         9
        ]
       },
       {
        "args": [
         [
          4,
          7
         ],
         0,
         1
        ],
        "retour": [
         1,
         4,
         7
        ]
       },
       {
        "args": [
         [
          4,
          7
         ],
         2,
         8
        ],
        "retour": [
         4,
         7,
         8
        ]
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Supprimer doit marcher au milieu, au début et à la fin.",
      "nom": "Supprimer",
      "params": [
       "int[]",
       "int"
      ],
      "retour": "int[]",
      "appels": [
       {
        "args": [
         [
          4,
          7,
          9
         ],
         1
        ],
        "retour": [
         4,
         9
        ]
       },
       {
        "args": [
         [
          4,
          7,
          9
         ],
         0
        ],
        "retour": [
         7,
         9
        ]
       },
       {
        "args": [
         [
          4,
          7,
          9
         ],
         2
        ],
        "retour": [
         4,
         7
        ]
       }
      ]
     },
     {
      "type": "fonction",
      "message": "Si pos n'existe pas, le tableau est renvoyé sans changement.",
      "nom": "Supprimer",
      "params": [
       "int[]",
       "int"
      ],
      "retour": "int[]",
      "appels": [
       {
        "args": [
         [
          4,
          7
         ],
         2
        ],
        "retour": [
         4,
         7
        ]
       },
       {
        "args": [
         [
          4,
          7
         ],
         -1
        ],
        "retour": [
         4,
         7
        ]
       }
      ]
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "4",
     "0",
     "Une erreur",
     "3"
    ],
    "bonnes": [
     3
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>static int[] Ajouter(int[] t, int v)\n{\n    int[] r = new int[t.Length + 1];\n    for (int i = 0; i &lt; t.Length; i++) r[i] = t[i];\n    r[t.Length] = v;\n    return r;\n}\n\nint[] t = { 1, 2, 3 };\nAjouter(t, 4);</code></pre>"
   }
  ]
 },
 "csh-10-e1": {
  "titre": "Mini-projet : le morpion",
  "module": "csh-10",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Jouer doit poser le signe sur une case libre, et refuser une case déjà prise.",
      "nom": "Jouer",
      "params": [
       "char[,]",
       "int",
       "int",
       "char"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         [
          [
           " ",
           " "
          ],
          [
           " ",
           " "
          ]
         ],
         1,
         0,
         "X"
        ],
        "retour": true,
        "apres": {
         "0": [
          [
           " ",
           " "
          ],
          [
           "X",
           " "
          ]
         ]
        }
       },
       {
        "args": [
         [
          [
           "O",
           " "
          ],
          [
           " ",
           " "
          ]
         ],
         0,
         0,
         "X"
        ],
        "retour": false,
        "apres": {
         "0": [
          [
           "O",
           " "
          ],
          [
           " ",
           " "
          ]
         ]
        }
       }
      ]
     },
     {
      "type": "fonction",
      "message": "Jouer doit renvoyer false si la case est hors de la grille.",
      "nom": "Jouer",
      "params": [
       "char[,]",
       "int",
       "int",
       "char"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         [
          [
           " ",
           " "
          ],
          [
           " ",
           " "
          ]
         ],
         2,
         0,
         "X"
        ],
        "retour": false
       },
       {
        "args": [
         [
          [
           " ",
           " "
          ],
          [
           " ",
           " "
          ]
         ],
         0,
         -1,
         "X"
        ],
        "retour": false
       }
      ]
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "AGagne doit reconnaître les lignes et les colonnes.",
      "nom": "AGagne",
      "params": [
       "char[,]",
       "char"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         [
          [
           "X",
           "X",
           "X"
          ],
          [
           " ",
           "O",
           " "
          ],
          [
           "O",
           " ",
           " "
          ]
         ],
         "X"
        ],
        "retour": true
       },
       {
        "args": [
         [
          [
           "X",
           "O",
           " "
          ],
          [
           "X",
           "O",
           " "
          ],
          [
           " ",
           "O",
           " "
          ]
         ],
         "O"
        ],
        "retour": true
       }
      ]
     },
     {
      "type": "fonction",
      "message": "AGagne doit reconnaître les deux diagonales.",
      "nom": "AGagne",
      "params": [
       "char[,]",
       "char"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         [
          [
           "X",
           " ",
           "O"
          ],
          [
           " ",
           "X",
           "O"
          ],
          [
           " ",
           " ",
           "X"
          ]
         ],
         "X"
        ],
        "retour": true
       },
       {
        "args": [
         [
          [
           "X",
           " ",
           "O"
          ],
          [
           " ",
           "O",
           "X"
          ],
          [
           "O",
           " ",
           "X"
          ]
         ],
         "O"
        ],
        "retour": true
       }
      ]
     },
     {
      "type": "fonction",
      "message": "AGagne ne doit pas annoncer une victoire qui n'existe pas.",
      "nom": "AGagne",
      "params": [
       "char[,]",
       "char"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         [
          [
           "X",
           "X",
           "O"
          ],
          [
           "O",
           "O",
           "X"
          ],
          [
           "X",
           "O",
           "X"
          ]
         ],
         "X"
        ],
        "retour": false
       },
       {
        "args": [
         [
          [
           "X",
           "X",
           "X"
          ],
          [
           " ",
           " ",
           " "
          ],
          [
           " ",
           " ",
           " "
          ]
         ],
         "O"
        ],
        "retour": false
       },
       {
        "args": [
         [
          [
           " ",
           " ",
           " "
          ],
          [
           " ",
           " ",
           " "
          ],
          [
           " ",
           " ",
           " "
          ]
         ],
         "X"
        ],
        "retour": false
       }
      ]
     }
    ],
    "points": 3,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Il faut par exemple X|O|X, sans barre au bout de la ligne.",
      "nom": "Afficher",
      "params": [
       "char[,]"
      ],
      "retour": "void",
      "appels": [
       {
        "args": [
         [
          [
           "X",
           "O",
           "X"
          ],
          [
           "O",
           "X",
           "O"
          ],
          [
           "X",
           "X",
           "O"
          ]
         ]
        ],
        "sortie": [
         "X|O|X",
         "O|X|O",
         "X|X|O"
        ]
       },
       {
        "args": [
         [
          [
           "O",
           "X"
          ]
         ]
        ],
        "sortie": [
         "O|X"
        ]
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   }
  ]
 },
 "csh-10-e2": {
  "titre": "Mini-projet : le champ de mines",
  "module": "csh-10",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Mine doit renvoyer 1 ou 0, sans exception hors de la grille.",
      "nom": "Mine",
      "params": [
       "char[,]",
       "int",
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         [
          [
           "*",
           "."
          ],
          [
           ".",
           "."
          ]
         ],
         0,
         0
        ],
        "retour": 1
       },
       {
        "args": [
         [
          [
           "*",
           "."
          ],
          [
           ".",
           "."
          ]
         ],
         1,
         1
        ],
        "retour": 0
       },
       {
        "args": [
         [
          [
           "*",
           "."
          ],
          [
           ".",
           "."
          ]
         ],
         -1,
         0
        ],
        "retour": 0
       },
       {
        "args": [
         [
          [
           "*",
           "."
          ],
          [
           ".",
           "."
          ]
         ],
         0,
         2
        ],
        "retour": 0
       }
      ]
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Voisines ne trouve pas le bon nombre de mines autour d'une des cases testées.",
      "nom": "Voisines",
      "params": [
       "char[,]",
       "int",
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         [
          [
           "*",
           ".",
           "*"
          ],
          [
           ".",
           ".",
           "."
          ],
          [
           "*",
           ".",
           "."
          ]
         ],
         1,
         1
        ],
        "retour": 3
       },
       {
        "args": [
         [
          [
           "*",
           ".",
           "*"
          ],
          [
           ".",
           ".",
           "."
          ],
          [
           "*",
           ".",
           "."
          ]
         ],
         0,
         1
        ],
        "retour": 2
       },
       {
        "args": [
         [
          [
           "*",
           ".",
           "*"
          ],
          [
           ".",
           ".",
           "."
          ],
          [
           "*",
           ".",
           "."
          ]
         ],
         0,
         0
        ],
        "retour": 0
       },
       {
        "args": [
         [
          [
           "*",
           ".",
           "*"
          ],
          [
           ".",
           ".",
           "."
          ],
          [
           "*",
           ".",
           "."
          ]
         ],
         2,
         2
        ],
        "retour": 0
       }
      ]
     },
     {
      "type": "structure",
      "message": "Utilise la fonction Mine.",
      "contient": "appel:Mine",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "static int Mine(char[,] g, int l, int c)\n{\n    if (l < 0 || c < 0 || l >= g.GetLength(0) || c >= g.GetLength(1)) return 0;\n    return g[l, c] == '*' ? 1 : 0;\n}\n\n// écris Voisines ici\n"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec les tirs (0,0), (2,2) puis (1,2), il faut deux ratés, puis « Touché ! Coups : 3 ».",
      "attendu": [
       "Dans l'eau",
       "Dans l'eau",
       "Touché ! Coups : 3"
      ],
      "scenario": {
       "entrees": [
        "0",
        "0",
        "2",
        "2",
        "1",
        "2"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec le tir (1,2), il faut « Touché ! Coups : 1 ».",
      "attendu": [
       "Touché ! Coups : 1"
      ],
      "scenario": {
       "entrees": [
        "1",
        "2"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "char[,] mer = { { '.', '.', '.' },\n                { '.', '.', 'N' },\n                { '.', '.', '.' } };\nint coups = 0;\n"
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Écrire et tester chaque méthode",
     "Faire tester par quelqu'un d'autre",
     "Décrire ce que le joueur voit et tape",
     "Assembler dans la boucle de jeu",
     "Choisir les données (grille, scores)"
    ],
    "ordre": [
     2,
     4,
     0,
     3,
     1
    ],
    "points": 2
   }
  ]
 },
 "csh-10-e3": {
  "titre": "Projet : le réfectoire de la station",
  "module": "csh-10",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Donnée",
     "Action (méthode)",
     "Règle à vérifier",
     "Hors du code"
    ],
    "elements": [
     "3 tables de 4 places",
     "Afficher le plan",
     "Refuser une place déjà prise",
     "Livraison vendredi",
     "Compter les places libres",
     "Refuser une place inexistante"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     1,
     2
    ],
    "points": 2,
    "html": "<div class='note-lecon'><p><strong>Cahier des charges : le réfectoire de la station</strong></p><p>La station compte 3 tables de 4 places. Le responsable veut un programme qui affiche le plan des places, qui installe une personne à une place choisie et qui indique combien de places restent libres. Une place déjà prise doit être refusée, une place inexistante aussi. Le plan utilise « . » pour une place libre et « X » pour une place occupée. Livraison : vendredi.</p></div>"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "bool[,] places = new bool[3, 4];",
     "int places = 12;",
     "string places = \"3 x 4\";",
     "bool places = false;"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Libres ne renvoie pas le bon nombre.",
      "nom": "Libres",
      "params": [
       "bool[,]"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         [
          [
           false,
           true
          ],
          [
           false,
           false
          ]
         ]
        ],
        "retour": 3
       },
       {
        "args": [
         [
          [
           true,
           true,
           true
          ]
         ]
        ],
        "retour": 0
       }
      ]
     },
     {
      "type": "fonction",
      "message": "Le plan affiché n'est pas correct.",
      "nom": "Afficher",
      "params": [
       "bool[,]"
      ],
      "retour": "void",
      "appels": [
       {
        "args": [
         [
          [
           false,
           true,
           false
          ],
          [
           true,
           true,
           false
          ]
         ]
        ],
        "sortie": [
         ".X.",
         "XX."
        ]
       },
       {
        "args": [
         [
          [
           false
          ]
         ]
        ],
        "sortie": [
         "."
        ]
       }
      ]
     }
    ],
    "points": 2,
    "depart": "// Écris ton programme ici\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "fonction",
      "message": "Installer doit accepter une place libre et refuser une place prise.",
      "nom": "Installer",
      "params": [
       "bool[,]",
       "int",
       "int"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         [
          [
           false,
           true
          ],
          [
           false,
           false
          ]
         ],
         1,
         0
        ],
        "retour": true,
        "apres": {
         "0": [
          [
           false,
           true
          ],
          [
           true,
           false
          ]
         ]
        }
       },
       {
        "args": [
         [
          [
           false,
           true
          ],
          [
           false,
           false
          ]
         ],
         0,
         1
        ],
        "retour": false,
        "apres": {
         "0": [
          [
           false,
           true
          ],
          [
           false,
           false
          ]
         ]
        }
       }
      ]
     },
     {
      "type": "fonction",
      "message": "Installer doit renvoyer false pour une place inexistante, sans exception.",
      "nom": "Installer",
      "params": [
       "bool[,]",
       "int",
       "int"
      ],
      "retour": "bool",
      "appels": [
       {
        "args": [
         [
          [
           false,
           false
          ]
         ],
         1,
         0
        ],
        "retour": false
       },
       {
        "args": [
         [
          [
           false,
           false
          ]
         ],
         0,
         2
        ],
        "retour": false
       },
       {
        "args": [
         [
          [
           false,
           false
          ]
         ],
         -1,
         0
        ],
        "retour": false
       }
      ]
     },
     {
      "type": "structure",
      "message": "Il manque une phrase de commentaire juste au-dessus de Installer.",
      "contient": "commentaire:Installer",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "static bool Installer(bool[,] places, int t, int p)\n{\n    places[t, p] = true;\n    return true;\n}\n"
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Cas normal",
     "Cas limite",
     "Cas d'erreur"
    ],
    "elements": [
     "Installer à la table 1, place 2, libre",
     "Installer à la dernière place de la dernière table",
     "Installer à la table 12",
     "Compter les places quand tout est occupé"
    ],
    "solution": [
     0,
     1,
     2,
     1
    ],
    "points": 2
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "L'affichage doit rester Midi : 75 %, Soir : 50 %, Nuit : 25 %.",
      "attendu": [
       "Midi : 75 %",
       "Soir : 50 %",
       "Nuit : 25 %"
      ],
      "exact": true,
      "garde": true
     },
     {
      "type": "fonction",
      "message": "Pourcentage(9, 12) doit renvoyer 75.",
      "nom": "Pourcentage",
      "params": [
       "int",
       "int"
      ],
      "retour": "int",
      "appels": [
       {
        "args": [
         9,
         12
        ],
        "retour": 75
       },
       {
        "args": [
         1,
         3
        ],
        "retour": 33
       },
       {
        "args": [
         0,
         12
        ],
        "retour": 0
       }
      ]
     },
     {
      "type": "structure",
      "message": "Utilise ta fonction pour les trois lignes.",
      "contient": "appel:Pourcentage",
      "min": 3,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "int midi = 9 * 100 / 12;\nConsole.WriteLine($\"Midi : {midi} %\");\nint soir = 6 * 100 / 12;\nConsole.WriteLine($\"Soir : {soir} %\");\nint nuit = 3 * 100 / 12;\nConsole.WriteLine($\"Nuit : {nuit} %\");\n"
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
 "res-01-e3": {
  "titre": "💰 Mission budget : la salle de classe",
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
       "x": 12,
       "y": 20,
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
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 12,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.12",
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
       "x": 62,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.13",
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
       "x": 62,
       "y": 82,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.14",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "IMP",
       "type": "serveur",
       "nom": "IMP",
       "x": 90,
       "y": 50,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.50",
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
      "message": "Chaque appareil doit avoir son câble vers le même switch.",
      "min": 5
     },
     {
      "type": "cablesCorrects",
      "message": "Un câble est rouge : mauvais type."
     },
     {
      "type": "joignables",
      "message": "Tous les appareils ne se joignent pas."
     }
    ],
    "points": 3,
    "palette": [
     "switch"
    ],
    "medailles": {
     "or": 148,
     "argent": 188
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Les câbles sont plus courts",
     "Le switch consomme moins",
     "Les PC vont plus vite"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-01-e4": {
  "titre": "📟 Brancher la station sur Internet",
  "module": "res-01",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Routeur",
     "Internet",
     "PC1",
     "Modem",
     "Switch",
     "Ligne du fournisseur"
    ],
    "ordre": [
     2,
     4,
     0,
     3,
     5,
     1
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "À convertir le signal du réseau local pour la ligne du fournisseur, et inversement",
     "À donner des adresses IP",
     "À relier les PC de la salle entre eux"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 6,
       "y": 22,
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
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 6,
       "y": 78,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.12",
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
       "x": 22,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "R1",
       "type": "routeur",
       "nom": "R1",
       "x": 40,
       "y": 50,
       "cfg": {
        "interfaces": {
         "g0": {
          "ip": "192.168.1.1",
          "masque": "255.255.255.0"
         }
        },
        "routes": []
       },
       "fixe": true
      },
      {
       "id": "MO2",
       "type": "modem",
       "nom": "Modem du fournisseur",
       "x": 72,
       "y": 22,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "FAI",
       "type": "routeur",
       "nom": "Fournisseur",
       "x": 72,
       "y": 72,
       "cfg": {
        "interfaces": {
         "g0": {
          "ip": "81.247.10.1",
          "masque": "255.255.255.0"
         },
         "g1": {
          "ip": "193.190.1.1",
          "masque": "255.255.255.0"
         }
        },
        "routes": [],
        "internet": true
       },
       "fixe": true
      },
      {
       "id": "WEB",
       "type": "serveur",
       "nom": "WEB",
       "x": 94,
       "y": 50,
       "cfg": {
        "mode": "statique",
        "ip": "193.190.1.80",
        "masque": "255.255.255.0",
        "passerelle": "193.190.1.1",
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
       "a": "MO2",
       "b": "FAI",
       "type": "droit"
      },
      {
       "a": "FAI",
       "b": "WEB",
       "type": "croise"
      }
     ]
    },
    "verifs": [
     {
      "type": "relie",
      "message": "R1 n'est pas relié à un modem.",
      "a": "R1",
      "typeB": "modem"
     },
     {
      "type": "cablesCorrects",
      "message": "Un lien est rouge : vérifie le type de câble."
     },
     {
      "type": "ping",
      "message": "PC1 ne joint pas le serveur WEB.",
      "de": "PC1",
      "vers": "193.190.1.80"
     },
     {
      "type": "ping",
      "message": "PC2 ne joint pas le serveur WEB.",
      "de": "PC2",
      "vers": "193.190.1.80"
     }
    ],
    "points": 4,
    "palette": [
     "modem"
    ]
   }
  ]
 },
 "res-01-e5": {
  "titre": "Client-serveur ou pair-à-pair ?",
  "module": "res-01",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Client-serveur",
     "Pair-à-pair"
    ],
    "elements": [
     "Les élèves enregistrent leurs travaux sur le serveur de l'école",
     "Deux amis s'envoient une photo directement, téléphone à téléphone",
     "Ton navigateur affiche un site web",
     "Un logiciel de partage où chacun envoie des morceaux du fichier aux autres",
     "Le serveur DHCP donne une adresse à ton PC",
     "Deux PC reliés par un câble croisé partagent un dossier"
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
    "id": "t1",
    "type": "tableau",
    "colonnes": [
     "Question",
     "Client-serveur",
     "Pair-à-pair"
    ],
    "lignes": [
     [
      "Qui rend les services ?",
      {
       "choix": [
        "un serveur central",
        "chaque ordinateur"
       ]
      },
      {
       "choix": [
        "un serveur central",
        "chaque ordinateur"
       ]
      }
     ],
     [
      "Si un ordinateur central tombe…",
      {
       "choix": [
        "plus personne n'a le service",
        "les autres continuent"
       ]
      },
      {
       "choix": [
        "plus personne n'a le service",
        "les autres continuent"
       ]
      }
     ],
     [
      "Sauvegardes et droits d'accès",
      {
       "choix": [
        "gérés au même endroit",
        "gérés par chacun"
       ]
      },
      {
       "choix": [
        "gérés au même endroit",
        "gérés par chacun"
       ]
      }
     ]
    ],
    "solution": [
     [
      null,
      "un serveur central",
      "chaque ordinateur"
     ],
     [
      null,
      "plus personne n'a le service",
      "les autres continuent"
     ],
     [
      null,
      "gérés au même endroit",
      "gérés par chacun"
     ]
    ],
    "points": 3
   },
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "Alix",
       "x": 20,
       "y": 50,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.5.1",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "PC2",
       "type": "pc",
       "nom": "Bilal",
       "x": 80,
       "y": 50,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.5.2",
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
      "type": "cablesCorrects",
      "message": "Le lien est rouge : entre deux PC, quel câble ?"
     },
     {
      "type": "ping",
      "message": "Alix ne joint pas Bilal.",
      "de": "PC1",
      "vers": "192.168.5.2"
     }
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Client-serveur",
     "Pair-à-pair"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-01-e6": {
  "titre": "🔭 De la montre au continent",
  "module": "res-01",
  "taches": [
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "MAN",
     "PAN",
     "WAN",
     "LAN"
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
     "PAN",
     "LAN",
     "MAN",
     "WAN"
    ],
    "elements": [
     "Ton téléphone, ta montre et tes écouteurs sans fil",
     "La salle informatique de l'école",
     "Les écoles d'une ville reliées en fibre",
     "Les agences d'une banque dans tout le pays",
     "Le clavier et la souris sans fil d'un PC",
     "Le réseau de ta maison",
     "Internet"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     0,
     1,
     3
    ],
    "points": 3
   },
   {
    "id": "t1",
    "type": "tableau",
    "colonnes": [
     "Sigle",
     "Nom",
     "Taille"
    ],
    "lignes": [
     [
      "PAN",
      null,
      {
       "choix": [
        "quelques mètres",
        "un bâtiment",
        "une ville",
        "des pays"
       ]
      }
     ],
     [
      "LAN",
      "réseau local",
      {
       "choix": [
        "quelques mètres",
        "un bâtiment",
        "une ville",
        "des pays"
       ]
      }
     ],
     [
      "MAN",
      null,
      {
       "choix": [
        "quelques mètres",
        "un bâtiment",
        "une ville",
        "des pays"
       ]
      }
     ],
     [
      "WAN",
      "réseau étendu",
      {
       "choix": [
        "quelques mètres",
        "un bâtiment",
        "une ville",
        "des pays"
       ]
      }
     ]
    ],
    "solution": [
     [
      null,
      [
       "réseau personnel",
       "personnel"
      ],
      "quelques mètres"
     ],
     [
      null,
      null,
      "un bâtiment"
     ],
     [
      null,
      [
       "réseau métropolitain",
       "métropolitain"
      ],
      "une ville"
     ],
     [
      null,
      null,
      "des pays"
     ]
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le plus grand des WAN : un réseau de réseaux",
     "Un très grand LAN",
     "Un MAN mondial"
    ],
    "bonnes": [
     0
    ],
    "points": 1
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
 "res-02-e4": {
  "titre": "☄️ La pluie de météores",
  "module": "res-02",
  "taches": [
   {
    "id": "c1",
    "type": "chemin",
    "noeuds": [
     {
      "id": "TER",
      "nom": "Terre",
      "x": 6,
      "y": 50
     },
     {
      "id": "LUN",
      "nom": "Lune",
      "x": 26,
      "y": 18
     },
     {
      "id": "ORB",
      "nom": "Orbitale",
      "x": 26,
      "y": 82
     },
     {
      "id": "MAR",
      "nom": "Mars",
      "x": 50,
      "y": 50
     },
     {
      "id": "CER",
      "nom": "Cérès",
      "x": 72,
      "y": 16
     },
     {
      "id": "EUR",
      "nom": "Europe",
      "x": 72,
      "y": 84
     },
     {
      "id": "TIT",
      "nom": "Titan",
      "x": 94,
      "y": 50
     }
    ],
    "liens": [
     [
      "TER",
      "LUN",
      2
     ],
     [
      "TER",
      "ORB",
      3
     ],
     [
      "LUN",
      "MAR",
      4
     ],
     [
      "ORB",
      "MAR",
      2
     ],
     [
      "LUN",
      "CER",
      7
     ],
     [
      "MAR",
      "CER",
      3
     ],
     [
      "MAR",
      "EUR",
      4
     ],
     [
      "ORB",
      "EUR",
      6
     ],
     [
      "CER",
      "TIT",
      2
     ],
     [
      "EUR",
      "TIT",
      3
     ]
    ],
    "de": "TER",
    "vers": "TIT",
    "points": 2
   },
   {
    "id": "c2",
    "type": "chemin",
    "noeuds": [
     {
      "id": "TER",
      "nom": "Terre",
      "x": 6,
      "y": 50
     },
     {
      "id": "LUN",
      "nom": "Lune",
      "x": 26,
      "y": 18
     },
     {
      "id": "ORB",
      "nom": "Orbitale",
      "x": 26,
      "y": 82
     },
     {
      "id": "MAR",
      "nom": "Mars",
      "x": 50,
      "y": 50
     },
     {
      "id": "CER",
      "nom": "Cérès",
      "x": 72,
      "y": 16
     },
     {
      "id": "EUR",
      "nom": "Europe",
      "x": 72,
      "y": 84
     },
     {
      "id": "TIT",
      "nom": "Titan",
      "x": 94,
      "y": 50
     }
    ],
    "liens": [
     [
      "TER",
      "LUN",
      2
     ],
     [
      "TER",
      "ORB",
      3
     ],
     [
      "LUN",
      "MAR",
      4
     ],
     [
      "ORB",
      "MAR",
      2
     ],
     [
      "LUN",
      "CER",
      7
     ],
     [
      "MAR",
      "CER",
      3
     ],
     [
      "MAR",
      "EUR",
      4
     ],
     [
      "ORB",
      "EUR",
      6
     ],
     [
      "CER",
      "TIT",
      2
     ],
     [
      "EUR",
      "TIT",
      3
     ]
    ],
    "de": "TER",
    "vers": "TIT",
    "points": 2,
    "pannes": [
     [
      "MAR",
      "CER"
     ],
     [
      "ORB",
      "MAR"
     ]
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Parce que le réseau est maillé : il existe d'autres chemins",
     "Parce que les relais sont en étoile",
     "Parce que le message est en UDP"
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
     "Le réseau est coupé en deux",
     "Les données prennent un autre chemin",
     "Rien du tout"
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
 "res-03-e4": {
  "titre": "🔒 Le cadenas binaire",
  "module": "res-03",
  "taches": [
   {
    "id": "b1",
    "type": "bits",
    "cibles": [
     5,
     64,
     129,
     255,
     172
    ],
    "n": 8,
    "points": 3
   },
   {
    "id": "b2",
    "type": "bits",
    "cibles": [
     200,
     99,
     30
    ],
    "n": 8,
    "points": 3,
    "somme": false
   },
   {
    "id": "b3",
    "type": "bits",
    "cibles": [
     "/26"
    ],
    "n": 32,
    "points": 2
   }
  ]
 },
 "res-03-e5": {
  "titre": "Le ET logique et l'étendue des adresses",
  "module": "res-03",
  "taches": [
   {
    "id": "t1",
    "type": "tableau",
    "colonnes": [
     "a",
     "b",
     "a ET b"
    ],
    "lignes": [
     [
      "0",
      "0",
      {
       "choix": [
        "0",
        "1"
       ]
      }
     ],
     [
      "0",
      "1",
      {
       "choix": [
        "0",
        "1"
       ]
      }
     ],
     [
      "1",
      "0",
      {
       "choix": [
        "0",
        "1"
       ]
      }
     ],
     [
      "1",
      "1",
      {
       "choix": [
        "0",
        "1"
       ]
      }
     ]
    ],
    "solution": [
     [
      null,
      null,
      "0"
     ],
     [
      null,
      null,
      "0"
     ],
     [
      null,
      null,
      "0"
     ],
     [
      null,
      null,
      "1"
     ]
    ],
    "points": 2
   },
   {
    "id": "b1",
    "type": "bits",
    "cibles": [
     "?",
     "?",
     "?"
    ],
    "n": 8,
    "points": 3,
    "somme": false,
    "et": [
     [
      200,
      240
     ],
     [
      77,
      192
     ],
     [
      173,
      224
     ]
    ]
   },
   {
    "id": "t2",
    "type": "tableau",
    "colonnes": [
     "Adresse et masque",
     "Adresse du réseau",
     "Première utilisable",
     "Dernière utilisable",
     "Diffusion",
     "Nb d'hôtes"
    ],
    "lignes": [
     [
      "192.168.5.77 /26",
      null,
      null,
      null,
      null,
      null
     ],
     [
      "10.4.200.9 /24",
      null,
      null,
      null,
      null,
      null
     ],
     [
      "172.16.45.130 /25",
      null,
      null,
      null,
      null,
      null
     ]
    ],
    "solution": [
     [
      null,
      "192.168.5.64",
      "192.168.5.65",
      "192.168.5.126",
      "192.168.5.127",
      "62"
     ],
     [
      null,
      "10.4.200.0",
      "10.4.200.1",
      "10.4.200.254",
      "10.4.200.255",
      "254"
     ],
     [
      null,
      "172.16.45.128",
      "172.16.45.129",
      "172.16.45.254",
      "172.16.45.255",
      "126"
     ]
    ],
    "points": 6
   }
  ]
 },
 "res-03-e6": {
  "titre": "🌍 Public ou privé ? Le NAT",
  "module": "res-03",
  "taches": [
   {
    "id": "t1",
    "type": "tableau",
    "colonnes": [
     "Adresse",
     "Sorte"
    ],
    "lignes": [
     [
      "192.168.1.20",
      {
       "choix": [
        "privée",
        "publique",
        "spéciale"
       ]
      }
     ],
     [
      "8.8.8.8",
      {
       "choix": [
        "privée",
        "publique",
        "spéciale"
       ]
      }
     ],
     [
      "10.4.200.7",
      {
       "choix": [
        "privée",
        "publique",
        "spéciale"
       ]
      }
     ],
     [
      "172.20.3.1",
      {
       "choix": [
        "privée",
        "publique",
        "spéciale"
       ]
      }
     ],
     [
      "172.40.3.1",
      {
       "choix": [
        "privée",
        "publique",
        "spéciale"
       ]
      }
     ],
     [
      "127.0.0.1",
      {
       "choix": [
        "privée",
        "publique",
        "spéciale"
       ]
      }
     ],
     [
      "169.254.8.12",
      {
       "choix": [
        "privée",
        "publique",
        "spéciale"
       ]
      }
     ],
     [
      "193.190.1.80",
      {
       "choix": [
        "privée",
        "publique",
        "spéciale"
       ]
      }
     ]
    ],
    "solution": [
     [
      null,
      "privée"
     ],
     [
      null,
      "publique"
     ],
     [
      null,
      "privée"
     ],
     [
      null,
      "privée"
     ],
     [
      null,
      "publique"
     ],
     [
      null,
      "spéciale"
     ],
     [
      null,
      "spéciale"
     ],
     [
      null,
      "publique"
     ]
    ],
    "points": 4
   },
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "PC1",
       "type": "pc",
       "nom": "PC1",
       "x": 6,
       "y": 22,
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
       "id": "PC2",
       "type": "pc",
       "nom": "PC2",
       "x": 6,
       "y": 78,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.12",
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
       "x": 22,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "R1",
       "type": "routeur",
       "nom": "R1",
       "x": 40,
       "y": 50,
       "cfg": {
        "interfaces": {
         "g0": {
          "ip": "192.168.1.1",
          "masque": "255.255.255.0"
         },
         "g1": {
          "ip": "81.247.10.2",
          "masque": "255.255.255.0"
         }
        },
        "routes": [
         {
          "reseau": "0.0.0.0",
          "masque": "0.0.0.0",
          "via": "81.247.10.1"
         }
        ]
       },
       "fixe": true
      },
      {
       "id": "MO2",
       "type": "modem",
       "nom": "Modem du fournisseur",
       "x": 72,
       "y": 22,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "FAI",
       "type": "routeur",
       "nom": "Fournisseur",
       "x": 72,
       "y": 72,
       "cfg": {
        "interfaces": {
         "g0": {
          "ip": "81.247.10.1",
          "masque": "255.255.255.0"
         },
         "g1": {
          "ip": "193.190.1.1",
          "masque": "255.255.255.0"
         }
        },
        "routes": [],
        "internet": true
       },
       "fixe": true
      },
      {
       "id": "WEB",
       "type": "serveur",
       "nom": "WEB",
       "x": 94,
       "y": 50,
       "cfg": {
        "mode": "statique",
        "ip": "193.190.1.80",
        "masque": "255.255.255.0",
        "passerelle": "193.190.1.1",
        "dns": "",
        "web": true
       },
       "fixe": true
      },
      {
       "id": "MO1",
       "type": "modem",
       "nom": "MO1",
       "x": 56,
       "y": 22,
       "cfg": {}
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
       "a": "MO2",
       "b": "FAI",
       "type": "droit"
      },
      {
       "a": "FAI",
       "b": "WEB",
       "type": "croise"
      },
      {
       "a": "R1",
       "b": "MO1",
       "type": "droit"
      },
      {
       "a": "MO1",
       "b": "MO2",
       "type": "ligne"
      }
     ]
    },
    "verifs": [
     {
      "type": "ping",
      "message": "PC1 ne joint toujours pas le serveur WEB.",
      "de": "PC1",
      "vers": "193.190.1.80"
     },
     {
      "type": "ping",
      "message": "PC2 ne joint pas le serveur WEB.",
      "de": "PC2",
      "vers": "193.190.1.80"
     },
     {
      "type": "config",
      "message": "Garde l'adresse privée de PC1.",
      "appareil": "PC1",
      "champ": "ip",
      "valeur": "192.168.1.11",
      "garde": true
     }
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Une seule",
     "Six",
     "Aucune"
    ],
    "bonnes": [
     0
    ],
    "points": 1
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
 "res-03-e7": {
  "titre": "🚪 Les portes logiques OU et NON",
  "module": "res-03",
  "taches": [
   {
    "id": "t1",
    "type": "tableau",
    "colonnes": [
     "A",
     "B",
     "A ET B",
     "A OU B",
     "NON A"
    ],
    "lignes": [
     [
      "0",
      "0",
      null,
      null,
      null
     ],
     [
      "0",
      "1",
      null,
      null,
      null
     ],
     [
      "1",
      "0",
      null,
      null,
      null
     ],
     [
      "1",
      "1",
      null,
      null,
      null
     ]
    ],
    "solution": [
     [
      null,
      null,
      "0",
      "0",
      "1"
     ],
     [
      null,
      null,
      "0",
      "1",
      "1"
     ],
     [
      null,
      null,
      "0",
      "1",
      "0"
     ],
     [
      null,
      null,
      "1",
      "1",
      "0"
     ]
    ],
    "points": 3
   },
   {
    "id": "b1",
    "type": "bits",
    "cibles": [
     "?",
     "?",
     "?"
    ],
    "n": 8,
    "points": 3,
    "somme": false,
    "ops": [
     [
      "OU",
      12,
      10
     ],
     [
      "OU",
      160,
      5
     ],
     [
      "OU",
      192,
      48
     ]
    ]
   },
   {
    "id": "b2",
    "type": "bits",
    "cibles": [
     "?",
     "?"
    ],
    "n": 8,
    "points": 2,
    "somme": false,
    "ops": [
     [
      "NON",
      240
     ],
     [
      "NON",
      192
     ]
    ]
   },
   {
    "id": "b3",
    "type": "bits",
    "cibles": [
     "?",
     "?"
    ],
    "n": 8,
    "points": 2,
    "somme": false,
    "ops": [
     [
      "NON",
      192
     ],
     [
      "OU",
      64,
      63
     ]
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "s'allume",
     "reste éteinte"
    ],
    "bonnes": [
     0
    ],
    "points": 1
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
 "res-04-e3": {
  "titre": "Le passeport des protocoles",
  "module": "res-04",
  "taches": [
   {
    "id": "t1",
    "type": "tableau",
    "colonnes": [
     "Protocole",
     "Couche TCP/IP",
     "Port",
     "TCP ou UDP"
    ],
    "lignes": [
     [
      "HTTPS",
      {
       "choix": [
        "Application",
        "Transport",
        "Internet",
        "Accès réseau"
       ]
      },
      null,
      {
       "choix": [
        "TCP",
        "UDP"
       ]
      }
     ],
     [
      "DNS",
      {
       "choix": [
        "Application",
        "Transport",
        "Internet",
        "Accès réseau"
       ]
      },
      null,
      {
       "choix": [
        "TCP",
        "UDP"
       ]
      }
     ],
     [
      "SSH",
      {
       "choix": [
        "Application",
        "Transport",
        "Internet",
        "Accès réseau"
       ]
      },
      null,
      {
       "choix": [
        "TCP",
        "UDP"
       ]
      }
     ],
     [
      "HTTP",
      {
       "choix": [
        "Application",
        "Transport",
        "Internet",
        "Accès réseau"
       ]
      },
      null,
      {
       "choix": [
        "TCP",
        "UDP"
       ]
      }
     ],
     [
      "SMTP",
      {
       "choix": [
        "Application",
        "Transport",
        "Internet",
        "Accès réseau"
       ]
      },
      null,
      {
       "choix": [
        "TCP",
        "UDP"
       ]
      }
     ]
    ],
    "solution": [
     [
      null,
      "Application",
      "443",
      "TCP"
     ],
     [
      null,
      "Application",
      "53",
      "UDP"
     ],
     [
      null,
      "Application",
      "22",
      "TCP"
     ],
     [
      null,
      "Application",
      "80",
      "TCP"
     ],
     [
      null,
      "Application",
      [
       "25",
       "587"
      ],
      "TCP"
     ]
    ],
    "points": 7
   },
   {
    "id": "t2",
    "type": "tableau",
    "colonnes": [
     "Équipement",
     "Couche OSI"
    ],
    "lignes": [
     [
      "Hub",
      {
       "choix": [
        "1 Physique",
        "2 Liaison",
        "3 Réseau"
       ]
      }
     ],
     [
      "Switch",
      {
       "choix": [
        "1 Physique",
        "2 Liaison",
        "3 Réseau"
       ]
      }
     ],
     [
      "Routeur",
      {
       "choix": [
        "1 Physique",
        "2 Liaison",
        "3 Réseau"
       ]
      }
     ],
     [
      "Carte réseau",
      {
       "choix": [
        "1 Physique",
        "2 Liaison",
        "3 Réseau"
       ]
      }
     ],
     [
      "Câble",
      {
       "choix": [
        "1 Physique",
        "2 Liaison",
        "3 Réseau"
       ]
      }
     ]
    ],
    "solution": [
     [
      null,
      "1 Physique"
     ],
     [
      null,
      "2 Liaison"
     ],
     [
      null,
      "3 Réseau"
     ],
     [
      null,
      "2 Liaison"
     ],
     [
      null,
      "1 Physique"
     ]
    ],
    "points": 3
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
 "res-05-e4": {
  "titre": "🔧 L'atelier de sertissage",
  "module": "res-05",
  "taches": [
   {
    "id": "r1",
    "type": "rj45",
    "extremites": [
     "T568B"
    ],
    "points": 2
   },
   {
    "id": "r2",
    "type": "rj45",
    "extremites": [
     "T568B",
     "T568A"
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un câble droit",
     "Un câble croisé",
     "Une fibre"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-05-e5": {
  "titre": "📒 Le switch apprend",
  "module": "res-05",
  "taches": [
   {
    "id": "t1",
    "type": "tableau",
    "colonnes": [
     "Trame",
     "Destination déjà connue ?",
     "Envoyée vers",
     "Ce que le switch apprend"
    ],
    "lignes": [
     [
      "1. A → B",
      {
       "choix": [
        "Oui",
        "Non"
       ]
      },
      {
       "choix": [
        "p1",
        "p2",
        "p3",
        "tous les ports sauf celui d'arrivée"
       ]
      },
      {
       "choix": [
        "A → p1",
        "B → p2",
        "C → p3",
        "rien de nouveau"
       ]
      }
     ],
     [
      "2. B → A",
      {
       "choix": [
        "Oui",
        "Non"
       ]
      },
      {
       "choix": [
        "p1",
        "p2",
        "p3",
        "tous les ports sauf celui d'arrivée"
       ]
      },
      {
       "choix": [
        "A → p1",
        "B → p2",
        "C → p3",
        "rien de nouveau"
       ]
      }
     ],
     [
      "3. A → B",
      {
       "choix": [
        "Oui",
        "Non"
       ]
      },
      {
       "choix": [
        "p1",
        "p2",
        "p3",
        "tous les ports sauf celui d'arrivée"
       ]
      },
      {
       "choix": [
        "A → p1",
        "B → p2",
        "C → p3",
        "rien de nouveau"
       ]
      }
     ],
     [
      "4. C → A",
      {
       "choix": [
        "Oui",
        "Non"
       ]
      },
      {
       "choix": [
        "p1",
        "p2",
        "p3",
        "tous les ports sauf celui d'arrivée"
       ]
      },
      {
       "choix": [
        "A → p1",
        "B → p2",
        "C → p3",
        "rien de nouveau"
       ]
      }
     ],
     [
      "5. A → C",
      {
       "choix": [
        "Oui",
        "Non"
       ]
      },
      {
       "choix": [
        "p1",
        "p2",
        "p3",
        "tous les ports sauf celui d'arrivée"
       ]
      },
      {
       "choix": [
        "A → p1",
        "B → p2",
        "C → p3",
        "rien de nouveau"
       ]
      }
     ]
    ],
    "solution": [
     [
      null,
      "Non",
      "tous les ports sauf celui d'arrivée",
      "A → p1"
     ],
     [
      null,
      "Oui",
      "p1",
      "B → p2"
     ],
     [
      null,
      "Oui",
      "p2",
      "rien de nouveau"
     ],
     [
      null,
      "Oui",
      "p1",
      "C → p3"
     ],
     [
      null,
      "Oui",
      "p3",
      "rien de nouveau"
     ]
    ],
    "points": 7
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "À envoyer chaque trame seulement sur le port du destinataire",
     "À donner des adresses IP",
     "À traduire les noms en adresses"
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
     "Non : il répète tout sur tous ses ports",
     "Oui, comme le switch"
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
 },
 "res-06-e4": {
  "titre": "🏁 La course du paquet",
  "module": "res-06",
  "taches": [
   {
    "id": "c1",
    "type": "chemin",
    "noeuds": [
     {
      "id": "PC",
      "nom": "Ton PC",
      "x": 5,
      "y": 50
     },
     {
      "id": "R1",
      "nom": "R1",
      "x": 22,
      "y": 20
     },
     {
      "id": "R2",
      "nom": "R2",
      "x": 22,
      "y": 80
     },
     {
      "id": "R3",
      "nom": "R3",
      "x": 42,
      "y": 50
     },
     {
      "id": "R4",
      "nom": "R4",
      "x": 60,
      "y": 15
     },
     {
      "id": "R5",
      "nom": "R5",
      "x": 60,
      "y": 85
     },
     {
      "id": "R6",
      "nom": "R6",
      "x": 78,
      "y": 45
     },
     {
      "id": "WEB",
      "nom": "Serveur",
      "x": 95,
      "y": 50
     }
    ],
    "liens": [
     [
      "PC",
      "R1",
      1
     ],
     [
      "PC",
      "R2",
      1
     ],
     [
      "R1",
      "R3",
      5
     ],
     [
      "R2",
      "R3",
      2
     ],
     [
      "R1",
      "R4",
      3
     ],
     [
      "R3",
      "R4",
      2
     ],
     [
      "R3",
      "R5",
      6
     ],
     [
      "R2",
      "R5",
      9
     ],
     [
      "R4",
      "R6",
      4
     ],
     [
      "R5",
      "R6",
      1
     ],
     [
      "R6",
      "WEB",
      1
     ],
     [
      "R4",
      "WEB",
      8
     ]
    ],
    "de": "PC",
    "vers": "WEB",
    "points": 2
   },
   {
    "id": "c2",
    "type": "chemin",
    "noeuds": [
     {
      "id": "PC",
      "nom": "Ton PC",
      "x": 5,
      "y": 50
     },
     {
      "id": "R1",
      "nom": "R1",
      "x": 22,
      "y": 20
     },
     {
      "id": "R2",
      "nom": "R2",
      "x": 22,
      "y": 80
     },
     {
      "id": "R3",
      "nom": "R3",
      "x": 42,
      "y": 50
     },
     {
      "id": "R4",
      "nom": "R4",
      "x": 60,
      "y": 15
     },
     {
      "id": "R5",
      "nom": "R5",
      "x": 60,
      "y": 85
     },
     {
      "id": "R6",
      "nom": "R6",
      "x": 78,
      "y": 45
     },
     {
      "id": "WEB",
      "nom": "Serveur",
      "x": 95,
      "y": 50
     }
    ],
    "liens": [
     [
      "PC",
      "R1",
      1
     ],
     [
      "PC",
      "R2",
      1
     ],
     [
      "R1",
      "R3",
      5
     ],
     [
      "R2",
      "R3",
      2
     ],
     [
      "R1",
      "R4",
      3
     ],
     [
      "R3",
      "R4",
      2
     ],
     [
      "R3",
      "R5",
      6
     ],
     [
      "R2",
      "R5",
      9
     ],
     [
      "R4",
      "R6",
      4
     ],
     [
      "R5",
      "R6",
      1
     ],
     [
      "R6",
      "WEB",
      1
     ],
     [
      "R4",
      "WEB",
      8
     ]
    ],
    "de": "PC",
    "vers": "WEB",
    "points": 2,
    "pannes": [
     [
      "R4",
      "R6"
     ]
    ]
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "son coût : le routeur préfère la plus petite",
     "le nombre de PC du réseau",
     "l'adresse MAC du routeur"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-06-e5": {
  "titre": "Le nouveau venu (DHCP, exclusions, carte réseau)",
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
       "x": 10,
       "y": 18,
       "cfg": {
        "mode": "dhcp",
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
       "x": 10,
       "y": 50,
       "cfg": {
        "mode": "dhcp",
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
       "x": 10,
       "y": 84,
       "cfg": {
        "mode": "dhcp",
        "ip": "",
        "masque": "",
        "passerelle": "",
        "dns": "",
        "carte": "off"
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 42,
       "y": 50,
       "cfg": {},
       "fixe": true
      },
      {
       "id": "SRV",
       "type": "serveur",
       "nom": "SRV",
       "x": 76,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.2",
        "masque": "255.255.255.0",
        "passerelle": "192.168.1.1",
        "dns": "192.168.1.2",
        "dhcp": {
         "debut": "192.168.1.100",
         "fin": "192.168.1.150",
         "masque": "255.255.255.0",
         "passerelle": "192.168.1.1",
         "dns": "192.168.1.2"
        }
       },
       "fixe": true
      },
      {
       "id": "IMP",
       "type": "serveur",
       "nom": "IMP",
       "x": 76,
       "y": 50,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.1.100",
        "masque": "255.255.255.0",
        "passerelle": "192.168.1.1",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "NOUV",
       "type": "pc",
       "nom": "NOUV",
       "x": 76,
       "y": 84,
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
       "a": "SRV",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "IMP",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "exclue",
      "message": "Le serveur DHCP peut encore distribuer 192.168.1.100.",
      "appareil": "SRV",
      "ip": "192.168.1.100"
     },
     {
      "type": "ipUniques",
      "message": "Il reste un conflit d'adresses."
     },
     {
      "type": "ping",
      "message": "PC3 ne joint toujours pas le serveur.",
      "de": "PC3",
      "vers": "192.168.1.2"
     },
     {
      "type": "ipDans",
      "message": "NOUV n'a pas d'adresse du réseau 192.168.1.0/24.",
      "appareil": "NOUV",
      "reseau": "192.168.1.0/24"
     },
     {
      "type": "ping",
      "message": "NOUV ne joint pas l'imprimante.",
      "de": "NOUV",
      "vers": "192.168.1.100"
     },
     {
      "type": "config",
      "message": "Ne change pas l'adresse de l'imprimante.",
      "appareil": "IMP",
      "champ": "ip",
      "valeur": "192.168.1.100",
      "garde": true
     }
    ],
    "points": 5
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Pour que le serveur ne la donne pas à un autre appareil (conflit)",
     "Pour que l'imprimante aille plus vite",
     "Pour cacher l'imprimante"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-07-e1": {
  "titre": "Le vocabulaire des VLAN",
  "module": "res-07",
  "taches": [
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Non",
     "Oui",
     "Seulement en Wi-Fi"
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
     "Port d'accès",
     "Port trunk"
    ],
    "elements": [
     "Le port où est branché un PC",
     "Le lien entre deux switchs qui transportent plusieurs VLAN",
     "Le port d'une imprimante",
     "Un port qui ajoute une étiquette 802.1Q aux trames"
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
    "id": "a1",
    "type": "associer",
    "gauche": [
     "VLAN par port",
     "Ports inutilisés désactivés",
     "Mot de passe changé",
     "Port trunk"
    ],
    "droite": [
     "Séparer les services sans recâbler",
     "Empêcher un branchement sauvage",
     "Empêcher quelqu'un de modifier la configuration",
     "Transporter tous les VLAN vers l'autre switch"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 3
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Il change le VLAN du port dans le switch",
     "Il tire un nouveau câble jusqu'à la salle des professeurs",
     "Il change l'adresse MAC du PC"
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
     "Plus de sécurité entre services",
     "Moins de messages de diffusion",
     "Changer de réseau sans recâbler",
     "Des câbles plus courts"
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
 "res-07-e2": {
  "titre": "Élèves d'un côté, professeurs de l'autre",
  "module": "res-07",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "E1",
       "type": "pc",
       "nom": "Élève1",
       "x": 10,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.11",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "E2",
       "type": "pc",
       "nom": "Élève2",
       "x": 10,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.12",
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
       "id": "P1",
       "type": "pc",
       "nom": "Prof1",
       "x": 90,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.21",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "P2",
       "type": "pc",
       "nom": "Prof2",
       "x": 90,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.22",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "E1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "E2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "P1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "P2",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "vlanPort",
      "message": "Le port d'Élève1 n'est pas dans le VLAN 10.",
      "appareil": "SW1",
      "port": "p1",
      "vlan": 10
     },
     {
      "type": "vlanPort",
      "message": "Le port d'Élève2 n'est pas dans le VLAN 10.",
      "appareil": "SW1",
      "port": "p2",
      "vlan": 10
     },
     {
      "type": "vlanPort",
      "message": "Le port de Prof1 n'est pas dans le VLAN 20.",
      "appareil": "SW1",
      "port": "p3",
      "vlan": 20
     },
     {
      "type": "vlanPort",
      "message": "Le port de Prof2 n'est pas dans le VLAN 20.",
      "appareil": "SW1",
      "port": "p4",
      "vlan": 20
     },
     {
      "type": "ping",
      "message": "Élève1 joint encore Prof1 : les VLAN ne sont pas séparés.",
      "de": "E1",
      "vers": "10.0.0.21",
      "ok": false
     },
     {
      "type": "ping",
      "message": "Élève1 doit toujours joindre Élève2.",
      "de": "E1",
      "vers": "10.0.0.12",
      "garde": true
     },
     {
      "type": "ping",
      "message": "Prof1 doit toujours joindre Prof2.",
      "de": "P1",
      "vers": "10.0.0.22",
      "garde": true
     }
    ],
    "points": 5
   }
  ]
 },
 "res-07-e3": {
  "titre": "Deux étages, un trunk",
  "module": "res-07",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "E1",
       "type": "pc",
       "nom": "Élève1",
       "x": 8,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.10.11",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "P1",
       "type": "pc",
       "nom": "Prof1",
       "x": 8,
       "y": 82,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.20.11",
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
       "x": 32,
       "y": 50,
       "cfg": {
        "vlan": {
         "p1": 10,
         "p2": 20
        }
       },
       "fixe": true
      },
      {
       "id": "SW2",
       "type": "switch",
       "nom": "SW2",
       "x": 68,
       "y": 50,
       "cfg": {
        "vlan": {
         "p1": 10,
         "p2": 20
        }
       },
       "fixe": true
      },
      {
       "id": "E2",
       "type": "pc",
       "nom": "Élève2",
       "x": 92,
       "y": 18,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.10.12",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "P2",
       "type": "pc",
       "nom": "Prof2",
       "x": 92,
       "y": 82,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.20.12",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "E1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "P1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "E2",
       "b": "SW2",
       "type": "droit"
      },
      {
       "a": "P2",
       "b": "SW2",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "ping",
      "message": "Élève1 ne joint pas Élève2 (VLAN 10 d'un étage à l'autre).",
      "de": "E1",
      "vers": "192.168.10.12"
     },
     {
      "type": "ping",
      "message": "Prof1 ne joint pas Prof2 (VLAN 20 d'un étage à l'autre).",
      "de": "P1",
      "vers": "192.168.20.12"
     },
     {
      "type": "cablesCorrects",
      "message": "Un lien est rouge : mauvais type de câble."
     }
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Pour transporter les trames des VLAN 10 ET 20",
     "Pour aller plus vite",
     "Parce que c'est un câble croisé"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-07-e4": {
  "titre": "🛡️ Verrouiller le switch",
  "module": "res-07",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "E1",
       "type": "pc",
       "nom": "Élève1",
       "x": 10,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.11",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "E2",
       "type": "pc",
       "nom": "Élève2",
       "x": 10,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.12",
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
       "cfg": {
        "vlan": {
         "p1": 10,
         "p2": 10,
         "p3": 20,
         "p4": 20
        }
       },
       "fixe": true
      },
      {
       "id": "P1",
       "type": "pc",
       "nom": "Prof1",
       "x": 90,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.21",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "P2",
       "type": "pc",
       "nom": "Prof2",
       "x": 90,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "10.0.0.22",
        "masque": "255.255.255.0",
        "passerelle": "",
        "dns": ""
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "E1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "E2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "P1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "P2",
       "b": "SW1",
       "type": "droit"
      }
     ]
    },
    "verifs": [
     {
      "type": "portsCoupes",
      "message": "Il reste des ports libres activés.",
      "appareil": "SW1"
     },
     {
      "type": "mdpAdmin",
      "message": "Le mot de passe d'administration est absent ou trop faible.",
      "appareil": "SW1",
      "min": 8
     },
     {
      "type": "ping",
      "message": "Ne coupe pas les ports utilisés : Élève1 doit joindre Élève2.",
      "de": "E1",
      "vers": "10.0.0.12",
      "garde": true
     },
     {
      "type": "ping",
      "message": "Prof1 doit joindre Prof2.",
      "de": "P1",
      "vers": "10.0.0.22",
      "garde": true
     }
    ],
    "points": 2
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Bonne pratique",
     "Mauvaise pratique"
    ],
    "elements": [
     "Garder le mot de passe « admin » d'usine",
     "Désactiver les ports inutilisés",
     "Installer les mises à jour du switch",
     "Noter le mot de passe sur le switch",
     "Séparer les invités dans leur propre VLAN"
    ],
    "solution": [
     1,
     0,
     0,
     1,
     0
    ],
    "points": 3
   }
  ]
 },
 "res-07-e5": {
  "titre": "Le plan des VLAN",
  "module": "res-07",
  "taches": [
   {
    "id": "t1",
    "type": "tableau",
    "colonnes": [
     "Service",
     "VLAN",
     "Adresse du réseau",
     "Passerelle",
     "Étendue DHCP (première)"
    ],
    "lignes": [
     [
      "Élèves",
      "10",
      null,
      null,
      "192.168.10.100"
     ],
     [
      "Professeurs",
      "20",
      null,
      null,
      "192.168.20.100"
     ],
     [
      "Administration",
      "30",
      null,
      null,
      null
     ],
     [
      "Invités",
      null,
      "192.168.99.0",
      null,
      "192.168.99.100"
     ]
    ],
    "solution": [
     [
      null,
      null,
      "192.168.10.0",
      "192.168.10.1",
      null
     ],
     [
      null,
      null,
      "192.168.20.0",
      "192.168.20.1",
      null
     ],
     [
      null,
      null,
      "192.168.30.0",
      "192.168.30.1",
      "192.168.30.100"
     ],
     [
      null,
      "99",
      null,
      "192.168.99.1",
      null
     ]
    ],
    "points": 5
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il ne joint personne : son adresse n'est pas celle du réseau du VLAN 30",
     "Il joint les élèves",
     "Tout fonctionne"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "res-07-e6": {
  "titre": "⭐ Défi : relier les VLAN",
  "module": "res-07",
  "taches": [
   {
    "id": "r1",
    "type": "reseau",
    "depart": {
     "appareils": [
      {
       "id": "E1",
       "type": "pc",
       "nom": "Élève1",
       "x": 8,
       "y": 20,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.10.11",
        "masque": "255.255.255.0",
        "passerelle": "192.168.10.1",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "E2",
       "type": "pc",
       "nom": "Élève2",
       "x": 8,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.10.12",
        "masque": "255.255.255.0",
        "passerelle": "192.168.10.1",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "SW1",
       "type": "switch",
       "nom": "SW1",
       "x": 40,
       "y": 50,
       "cfg": {
        "vlan": {
         "p1": 10,
         "p2": 10,
         "p3": 20
        }
       },
       "fixe": true
      },
      {
       "id": "P1",
       "type": "pc",
       "nom": "Prof1",
       "x": 92,
       "y": 80,
       "cfg": {
        "mode": "statique",
        "ip": "192.168.20.11",
        "masque": "255.255.255.0",
        "passerelle": "192.168.20.1",
        "dns": ""
       },
       "fixe": true
      },
      {
       "id": "R1",
       "type": "routeur",
       "nom": "R1",
       "x": 70,
       "y": 18,
       "cfg": {
        "interfaces": {},
        "routes": []
       },
       "fixe": true
      }
     ],
     "cables": [
      {
       "a": "E1",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "E2",
       "b": "SW1",
       "type": "droit"
      },
      {
       "a": "P1",
       "b": "SW1",
       "pb": "p3"
      }
     ]
    },
    "verifs": [
     {
      "type": "ping",
      "message": "Prof1 ne joint pas encore Élève1.",
      "de": "P1",
      "vers": "192.168.10.11"
     },
     {
      "type": "ping",
      "message": "Élève2 ne joint pas Prof1.",
      "de": "E2",
      "vers": "192.168.20.11"
     },
     {
      "type": "config",
      "message": "La passerelle des élèves doit rester 192.168.10.1.",
      "appareil": "E1",
      "champ": "passerelle",
      "valeur": "192.168.10.1",
      "garde": true
     }
    ],
    "points": 3
   }
  ]
 },
 "poo-01-e1": {
  "titre": "L'usine à robots",
  "module": "poo-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "La classe Robot doit avoir Nom (string) et Energie (int), publics.",
      "nom": "Robot",
      "membres": [
       {
        "g": "attribut",
        "nom": "Nom",
        "t": "string",
        "acces": "public"
       },
       {
        "g": "attribut",
        "nom": "Energie",
        "t": "int",
        "acces": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "Un robot neuf doit avoir 100 d'énergie.",
      "code": "Robot r = new Robot(); Console.WriteLine(r.Energie);",
      "attendu": [
       "100"
      ]
     }
    ],
    "points": 2,
    "depart": "class Robot\n{\n    // les attributs ici\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut « R2 : 80 % » puis « Bip : 35 % ».",
      "attendu": [
       "R2 : 80 %",
       "Bip : 35 %"
      ]
     },
     {
      "type": "structure",
      "message": "Fabrique deux robots avec new.",
      "contient": "new:Robot",
      "min": 2,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Ton programme doit garder la classe Robot et ses attributs.",
      "contient": "attribut",
      "min": 2,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "// fabrique a et b ici\n\n\nclass Robot\n{\n    public string Nom;\n    public int Energie = 100;\n}\n",
    "objets": true
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Classe",
     "Objet (instance)",
     "Instancier",
     "Attribut"
    ],
    "droite": [
     "Le moule : le plan de fabrication",
     "Une gaufre sortie du moule",
     "Fabriquer avec new",
     "Une information que chaque gaufre possède"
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
    "attendu": 2,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>Robot a = new Robot();\nRobot b = new Robot();\nRobot c = a;\nRobot d = b;\nRobot e = null;</code></pre>"
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Impératif",
     "Orienté objet"
    ],
    "elements": [
     "string nom1, nom2, nom3;",
     "robot.Avancer();",
     "« Quelles étapes, dans quel ordre ? »",
     "« Quels objets participent ? »",
     "new Vaisseau()",
     "Une suite de fonctions et de variables séparées"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     1,
     0
    ],
    "points": 3
   }
  ]
 },
 "poo-01-e2": {
  "titre": "L'arène : premiers pilotages",
  "module": "poo-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "structure",
      "message": "Garde un seul robot : celui de la mission.",
      "contient": "new:Robot",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "Robot r = new Robot();\nr.Nom = \"R2\";\n// change X et Y\n\n\nclass Robot\n{\n    public string Nom = \"?\";\n    public int X;\n    public int Y;\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 4,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": [
      {
       "x": 5,
       "y": 2,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "structure",
      "message": "Garde un seul robot : celui de la mission.",
      "contient": "new:Robot",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "Robot r = new Robot();\nr.X = 3;      // il glisse jusqu'à la colonne 3\n// à toi : descends, puis va à droite…\n\n\nclass Robot\n{\n    public string Nom = \"R2\";\n    public int X;\n    public int Y;\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 5,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": [
      {
       "x": 2,
       "y": 0,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 3,
       "y": 2,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 5,
       "y": 3,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 4,
       "y": 0,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 5,
       "y": 1,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 1,
       "y": 2,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 6,
       "y": 0,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "structure",
      "message": "Il faut trois objets, donc trois new.",
      "contient": "new:Robot",
      "min": 3,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "Robot a = new Robot();\na.X = 1;\na.Y = 1;\n// il manque deux robots\n\n\nclass Robot\n{\n    public string Nom = \"robot\";\n    public int X;\n    public int Y;\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 4,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": [
      {
       "x": 1,
       "y": 1,
       "i": "🏁",
       "r": "but"
      },
      {
       "x": 4,
       "y": 3,
       "i": "🏁",
       "r": "but"
      },
      {
       "x": 6,
       "y": 0,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un programme ne peut avoir qu'un robot",
     "b = a ne fabrique rien : a et b visent le même robot",
     "Il faut écrire X avant Y",
     "b n'a pas de nom"
    ],
    "bonnes": [
     1
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>Robot a = new Robot();\nRobot b = a;\na.X = 2;\nb.X = 5;</code></pre>"
   },
   {
    "id": "t1",
    "type": "texte",
    "acceptes": [
     "instance"
    ],
    "points": 1
   }
  ]
 },
 "poo-02-e1": {
  "titre": "Le tamagotchi de la station",
  "module": "poo-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Il manque la méthode publique Manger(), sans paramètre.",
      "nom": "Alien",
      "membres": [
       {
        "g": "methode",
        "nom": "Manger",
        "params": [],
        "t": "void",
        "acces": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "Après deux repas, l'énergie doit passer de 50 à 70.",
      "code": "Alien a = new Alien(); a.Manger(); a.Manger(); Console.WriteLine(a.Energie);",
      "attendu": [
       "70"
      ]
     }
    ],
    "points": 2,
    "depart": "Alien z = new Alien();\nz.Nom = \"Zog\";\nz.Manger();\nConsole.WriteLine(z.Energie);\n\nclass Alien\n{\n    public string Nom;\n    public int Energie = 50;\n\n    // la méthode Manger ici\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Avec 50 d'énergie, 20 minutes de jeu doivent laisser 10.",
      "code": "Alien a = new Alien(); a.Jouer(20); Console.WriteLine(a.Energie);",
      "attendu": [
       "10"
      ]
     },
     {
      "type": "test",
      "message": "30 minutes coûtent 60 : l'alien doit refuser et garder 50.",
      "code": "Alien a = new Alien(); a.Jouer(30); Console.WriteLine(a.Energie);",
      "attendu": [
       "Trop fatigué !",
       "50"
      ]
     },
     {
      "type": "test",
      "message": "25 minutes coûtent exactement 50 : c'est encore possible.",
      "code": "Alien a = new Alien(); a.Jouer(25); Console.WriteLine(a.Energie);",
      "attendu": [
       "0"
      ]
     }
    ],
    "points": 3,
    "depart": "Alien z = new Alien();\nz.Jouer(10);\nConsole.WriteLine(z.Energie);\n\nclass Alien\n{\n    public int Energie = 50;\n\n    // la méthode Jouer ici\n}\n",
    "objets": true
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Humeur() doit renvoyer un string.",
      "nom": "Alien",
      "membres": [
       {
        "g": "methode",
        "nom": "Humeur",
        "params": [],
        "t": "string",
        "acces": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "Avec 60 d'énergie, il faut « heureux ».",
      "code": "Alien a = new Alien(); a.Energie = 60; Console.WriteLine(a.Humeur());",
      "attendu": [
       "heureux"
      ]
     },
     {
      "type": "test",
      "message": "Avec 59 d'énergie, il faut « grognon ».",
      "code": "Alien a = new Alien(); a.Energie = 59; Console.WriteLine(a.Humeur());",
      "attendu": [
       "grognon"
      ]
     },
     {
      "type": "test",
      "message": "Avec 20 d'énergie, il faut « grognon ».",
      "code": "Alien a = new Alien(); a.Energie = 20; Console.WriteLine(a.Humeur());",
      "attendu": [
       "grognon"
      ]
     },
     {
      "type": "test",
      "message": "Avec 5 d'énergie, il faut « endormi ».",
      "code": "Alien a = new Alien(); a.Energie = 5; Console.WriteLine(a.Humeur());",
      "attendu": [
       "endormi"
      ]
     }
    ],
    "points": 5,
    "depart": "Alien z = new Alien();\nConsole.WriteLine(z.Humeur());\n\nclass Alien\n{\n    public int Energie = 50;\n\n    // la méthode Humeur ici\n}\n",
    "objets": true
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Après Renommer(\"Zog\"), le nom doit être Zog.",
      "code": "Alien a = new Alien(); a.Renommer(\"Zog\"); Console.WriteLine(a.Nom);",
      "attendu": [
       "Zog"
      ]
     },
     {
      "type": "structure",
      "message": "Garde le paramètre Nom et utilise this.",
      "contient": "this",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "Alien z = new Alien();\nz.Renommer(\"Zog\");\nConsole.WriteLine(z.Nom);\n\nclass Alien\n{\n    public string Nom = \"sans nom\";\n\n    public void Renommer(string Nom)\n    {\n        Nom = Nom;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "z.Energie",
     "z.Manger();",
     "string h = z.Humeur();",
     "this.Energie"
    ],
    "droite": [
     "Lit un attribut",
     "Demande une action",
     "Pose une question et garde la réponse",
     "L'énergie de l'objet lui-même"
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
 "poo-02-e2": {
  "titre": "L'arène : la course aux cristaux",
  "module": "poo-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "test",
      "message": "Un des quatre mouvements va dans le mauvais sens.",
      "code": "Robot r = new Robot(); r.X = 5; r.Y = 5; r.Droite(2); r.Haut(3); r.Gauche(1); r.Bas(1); Console.WriteLine($\"{r.X} {r.Y}\");",
      "attendu": [
       "6 3"
      ]
     },
     {
      "type": "structure",
      "message": "Garde un seul robot.",
      "contient": "new:Robot",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "Robot r = new Robot();\nr.Droite(3);\n// la suite du trajet ici\n\n\nclass Robot\n{\n    public string Nom = \"R2\";\n    public int X;\n    public int Y;\n\n    public void Droite(int n) { X += n; }\n    public void Gauche(int n) { }\n    public void Bas(int n) { }\n    public void Haut(int n) { }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 4,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": [
      {
       "x": 2,
       "y": 0,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 3,
       "y": 1,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 5,
       "y": 2,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 4,
       "y": 0,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 5,
       "y": 1,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 6,
       "y": 1,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "test",
      "message": "Patrouille(3) doit écrire trois fois « bip » et avancer de 3.",
      "code": "Robot r = new Robot(); r.Patrouille(3); Console.WriteLine(r.X);",
      "attendu": [
       "bip",
       "bip",
       "bip",
       "3"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise une boucle dans Patrouille.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "Robot r = new Robot();\nr.Patrouille(6);\n\nclass Robot\n{\n    public string Nom = \"R2\";\n    public int X;\n    public int Y = 1;\n\n    public void Patrouille(int n)\n    {\n        // une case à la fois\n    }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 3,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": [
      {
       "x": 1,
       "y": 1,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 2,
       "y": 1,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 3,
       "y": 1,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 4,
       "y": 1,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 5,
       "y": 1,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 6,
       "y": 1,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie.",
      "garde": true
     },
     {
      "type": "test",
      "message": "L'énergie n'est pas gérée comme demandé.",
      "code": "Robot r = new Robot(); r.Droite(4); r.Bas(3); Console.WriteLine($\"{r.X} {r.Y} {r.Energie}\"); r.Bas(4); Console.WriteLine($\"{r.Y} {r.Energie}\"); r.Recharger(); Console.WriteLine(r.Energie);",
      "attendu": [
       "4 3 30",
       "3 30",
       "100"
      ]
     }
    ],
    "points": 2,
    "depart": "Robot r = new Robot();\nr.Droite(7);\nr.Bas(4);\n\nclass Robot\n{\n    public string Nom = \"R2\";\n    public int X;\n    public int Y;\n    public int Energie = 100;\n\n    public void Droite(int n)\n    {\n        X += n;\n    }\n\n    public void Bas(int n)\n    {\n        Y += n;\n    }\n\n    public void Recharger() { }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 5,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": [
      {
       "x": 7,
       "y": 4,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "2 puis 5",
     "5 puis 5",
     "7 puis 7",
     "2 puis 7"
    ],
    "bonnes": [
     0
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>Robot a = new Robot();\nRobot b = new Robot();\na.Droite(2);\nb.Droite(5);\nConsole.WriteLine(a.X);\nConsole.WriteLine(b.X);</code></pre>"
   }
  ]
 },
 "poo-03-e1": {
  "titre": "Le chantier naval",
  "module": "poo-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Il faut un constructeur public Vaisseau(string, int).",
      "nom": "Vaisseau",
      "membres": [
       {
        "g": "constructeur",
        "nom": "",
        "params": [
         "string",
         "int"
        ],
        "acces": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "new Vaisseau(\"Titan\", 900) doit donner le nom Titan et la coque 900.",
      "code": "Vaisseau v = new Vaisseau(\"Titan\", 900); Console.WriteLine($\"{v.Nom} {v.Coque}\");",
      "attendu": [
       "Titan 900"
      ]
     }
    ],
    "points": 2,
    "depart": "Vaisseau v = new Vaisseau(\"Aurora\", 500);\nConsole.WriteLine($\"{v.Nom} : coque {v.Coque}\");\n\nclass Vaisseau\n{\n    public string Nom;\n    public int Coque;\n\n    // le constructeur ici\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Il faut un constructeur public Bouclier(int).",
      "nom": "Bouclier",
      "membres": [
       {
        "g": "constructeur",
        "nom": "",
        "params": [
         "int"
        ],
        "acces": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "new Bouclier(40) doit donner une force de 40.",
      "code": "Bouclier b = new Bouclier(40); Console.WriteLine(b.Force);",
      "attendu": [
       "40"
      ]
     }
    ],
    "points": 2,
    "depart": "Bouclier b = new Bouclier(40);\nConsole.WriteLine(b.Force);\n\nclass Bouclier\n{\n    public int Force;\n\n    public void bouclier(int force)\n    {\n        force = Force;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Les deux constructeurs doivent marcher.",
      "code": "Drone a = new Drone(\"Zip\"); Drone b = new Drone(\"Zap\", 30); Console.WriteLine($\"{a.Nom} {a.Batterie} {b.Nom} {b.Batterie}\");",
      "attendu": [
       "Zip 100 Zap 30"
      ]
     },
     {
      "type": "structure",
      "message": "Le second constructeur doit appeler le premier avec : this(…).",
      "contient": "constructeur-this",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "class Drone\n{\n    public string Nom;\n    public int Batterie;\n\n    public Drone(string nom, int batterie)\n    {\n        Nom = nom;\n        Batterie = batterie;\n    }\n\n}\n",
    "objets": true
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Valable",
     "Refusé ou inutile"
    ],
    "elements": [
     "public Robot() { }",
     "public void Robot() { }",
     "public Robot(string nom) { Nom = nom; }",
     "public robot(int x) { X = x; }",
     "public Robot(int x, int y) { X = x; Y = y; }"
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
    "id": "q1",
    "type": "qcm",
    "choix": [
     "new Capsule(3)",
     "new Capsule(0)",
     "Aucune",
     "new Capsule()"
    ],
    "bonnes": [
     3
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>class Capsule\n{\n    public int Places;\n    public Capsule(int places)\n    {\n        Places = places;\n    }\n}</code></pre>"
   }
  ]
 },
 "poo-03-e2": {
  "titre": "L'arène : la formation",
  "module": "poo-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "classe",
      "message": "Il faut un constructeur Vaisseau(string, int, int).",
      "nom": "Vaisseau",
      "membres": [
       {
        "g": "constructeur",
        "nom": "",
        "params": [
         "string",
         "int",
         "int"
        ],
        "acces": "public"
       }
      ]
     },
     {
      "type": "structure",
      "message": "Il faut trois vaisseaux.",
      "contient": "new:Vaisseau",
      "min": 3,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "Vaisseau a = new Vaisseau(\"Alpha\", 1, 2);\n// Bravo et Charlie\n\n\nclass Vaisseau\n{\n    public string Nom;\n    public int X;\n    public int Y;\n\n    // le constructeur ici\n}\n",
    "objets": true,
    "arene": {
     "largeur": 7,
     "hauteur": 4,
     "roles": {
      "Vaisseau": {
       "icone": "🚀",
       "nom": "Nom"
      }
     },
     "decor": [
      {
       "x": 1,
       "y": 2,
       "i": "🏁",
       "r": "but"
      },
      {
       "x": 3,
       "y": 1,
       "i": "🏁",
       "r": "but"
      },
      {
       "x": 5,
       "y": 2,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "structure",
      "message": "Écris new Mine une seule fois, dans une boucle.",
      "contient": "new:Mine",
      "min": 1,
      "max": 1,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Utilise une boucle.",
      "contient": "boucle",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "// ta boucle ici\n\n\nclass Mine\n{\n    public int X;\n    public int Y;\n    public Mine(int x, int y)\n    {\n        X = x;\n        Y = y;\n    }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 6,
     "roles": {
      "Mine": {
       "icone": "💣"
      }
     },
     "decor": [
      {
       "x": 0,
       "y": 0,
       "i": "⭕",
       "r": "but"
      },
      {
       "x": 1,
       "y": 1,
       "i": "⭕",
       "r": "but"
      },
      {
       "x": 2,
       "y": 2,
       "i": "⭕",
       "r": "but"
      },
      {
       "x": 3,
       "y": 3,
       "i": "⭕",
       "r": "but"
      },
      {
       "x": 4,
       "y": 4,
       "i": "⭕",
       "r": "but"
      },
      {
       "x": 5,
       "y": 5,
       "i": "⭕",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "Il faut une sonde en x = 0, une en x = 4 et une en x = 6."
     },
     {
      "type": "test",
      "message": "new Sonde(8) doit donner X = 8, Y = 4 et Code = S-8.",
      "code": "Sonde s = new Sonde(8); Console.WriteLine($\"{s.X} {s.Y} {s.Code}\");",
      "attendu": [
       "8 4 S-8"
      ]
     }
    ],
    "points": 2,
    "depart": "Sonde a = new Sonde(0);\nSonde b = new Sonde(4);\nSonde c = new Sonde(6);\n\nclass Sonde\n{\n    public int X;\n    public int Y;\n    public string Code;\n\n    public Sonde(int x)\n    {\n        // calcule les trois attributs\n    }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 5,
     "roles": {
      "Sonde": {
       "icone": "🛰️",
       "nom": "Code"
      }
     },
     "decor": [
      {
       "x": 0,
       "y": 0,
       "i": "🏁",
       "r": "but"
      },
      {
       "x": 4,
       "y": 2,
       "i": "🏁",
       "r": "but"
      },
      {
       "x": 6,
       "y": 3,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Les attributs sont remplis",
     "Un objet vide est créé en mémoire",
     "La variable reçoit la référence",
     "Le constructeur reçoit les valeurs"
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
 "poo-04-e1": {
  "titre": "Braquage au coffre-fort",
  "module": "poo-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "refus",
      "message": "Cambriolage réussi : credits est encore accessible de l'extérieur !",
      "code": "Coffre c = new Coffre(); c.credits = 999999;",
      "erreurs": [
       "CS0122"
      ]
     },
     {
      "type": "classe",
      "message": "Il faut credits (privé), Deposer(int) et GetCredits().",
      "nom": "Coffre",
      "membres": [
       {
        "g": "champ",
        "nom": "credits",
        "t": "int",
        "acces": "private"
       },
       {
        "g": "methode",
        "nom": "Deposer",
        "params": [
         "int"
        ],
        "t": "void",
        "acces": "public"
       },
       {
        "g": "methode",
        "nom": "GetCredits",
        "params": [],
        "t": "int",
        "acces": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "Après Deposer(50) et Deposer(-900), il doit rester 550.",
      "code": "Coffre c = new Coffre(); c.Deposer(50); c.Deposer(-900); Console.WriteLine(c.GetCredits());",
      "attendu": [
       "550"
      ]
     }
    ],
    "points": 3,
    "depart": "Coffre c = new Coffre();\nc.Deposer(50);\nConsole.WriteLine(c.GetCredits());\n\nclass Coffre\n{\n    public int credits = 500;\n\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "refus",
      "message": "Le code secret ne doit pas être lisible de l'extérieur : l'attribut code doit exister et être privé.",
      "code": "Coffre c = new Coffre(\"1234\"); Console.WriteLine(c.code);",
      "erreurs": [
       "CS0122"
      ]
     },
     {
      "type": "test",
      "message": "Un mauvais essai puis le bon code : il faut False, puis True.",
      "code": "Coffre c = new Coffre(\"1234\"); Console.WriteLine(c.Ouvrir(\"0000\")); Console.WriteLine(c.Ouvrir(\"1234\"));",
      "attendu": [
       "False",
       "True"
      ]
     },
     {
      "type": "test",
      "message": "Après 3 essais ratés, le coffre doit rester bloqué.",
      "code": "Coffre c = new Coffre(\"77\"); c.Ouvrir(\"1\"); c.Ouvrir(\"2\"); c.Ouvrir(\"3\"); Console.WriteLine(c.Ouvrir(\"77\"));",
      "attendu": [
       "False"
      ]
     }
    ],
    "points": 3,
    "depart": "Coffre c = new Coffre(\"1234\");\nConsole.WriteLine(c.Ouvrir(\"0000\"));\nConsole.WriteLine(c.Ouvrir(\"1234\"));\n\nclass Coffre\n{\n    private string code;\n    private int rates = 0;\n\n}\n",
    "objets": true
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "public",
     "private"
    ],
    "elements": [
     "ChoisirBoisson()",
     "l'argent dans la caisse",
     "InsererPiece()",
     "OuvrirLaTrappe() : méthode d'aide",
     "le nombre de canettes restantes",
     "AnnulerAchat()"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     1,
     0
    ],
    "points": 3
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "public",
     "private",
     "protected",
     "(rien d'écrit)"
    ],
    "droite": [
     "Tout le monde",
     "Seulement la classe elle-même",
     "La classe et celles qui en dérivent",
     "Privé, par défaut, pour un membre de classe"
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
     "c.Monter();",
     "new Cabine();",
     "c.niveau = 3;",
     "Aucune"
    ],
    "bonnes": [
     2
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>class Cabine\n{\n    int niveau = 0;\n    public void Monter() { niveau++; }\n}\n\nCabine c = new Cabine();</code></pre>"
   }
  ]
 },
 "poo-04-e2": {
  "titre": "Boucliers et propriétés",
  "module": "poo-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Les trois propriétés n'ont pas la bonne forme.",
      "nom": "Joueur",
      "membres": [
       {
        "g": "propriete",
        "nom": "Pseudo",
        "t": "string",
        "ecriture": "public"
       },
       {
        "g": "propriete",
        "nom": "Score",
        "t": "int",
        "ecriture": "private"
       },
       {
        "g": "propriete",
        "nom": "Id",
        "t": "int",
        "ecriture": "aucune"
       }
      ]
     },
     {
      "type": "refus",
      "message": "Un tricheur a pu écrire dans Score !",
      "code": "Joueur j = new Joueur(1); j.Score = 9999;",
      "erreurs": [
       "CS0272",
       "CS0200",
       "CS0122"
      ]
     },
     {
      "type": "test",
      "message": "Le joueur n'a pas les bonnes valeurs après deux Marquer.",
      "code": "Joueur j = new Joueur(7); j.Pseudo = \"Nova\"; j.Marquer(30); j.Marquer(12); Console.WriteLine($\"{j.Id} {j.Pseudo} {j.Score}\");",
      "attendu": [
       "7 Nova 42"
      ],
      "garde": true
     }
    ],
    "points": 3,
    "depart": "Joueur j = new Joueur(7);\nj.Pseudo = \"Nova\";\nj.Marquer(30);\nConsole.WriteLine($\"{j.Id} {j.Pseudo} {j.Score}\");\n\nclass Joueur\n{\n    public int Id;\n    public string Pseudo;\n    public int Score;\n\n    public Joueur(int id)\n    {\n        Id = id;\n    }\n\n    public void Marquer(int points)\n    {\n        Score += points;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Il faut l'attribut privé energie et la propriété Energie.",
      "nom": "Bouclier",
      "membres": [
       {
        "g": "champ",
        "nom": "energie",
        "t": "int",
        "acces": "private"
       },
       {
        "g": "propriete",
        "nom": "Energie",
        "t": "int",
        "ecriture": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "Energie = 60 doit donner 60.",
      "code": "Bouclier b = new Bouclier(); b.Energie = 60; Console.WriteLine(b.Energie);",
      "attendu": [
       "60"
      ]
     },
     {
      "type": "test",
      "message": "Energie = 250 doit donner 100.",
      "code": "Bouclier b = new Bouclier(); b.Energie = 250; Console.WriteLine(b.Energie);",
      "attendu": [
       "100"
      ]
     },
     {
      "type": "test",
      "message": "Energie = -5 doit donner 0.",
      "code": "Bouclier b = new Bouclier(); b.Energie = -5; Console.WriteLine(b.Energie);",
      "attendu": [
       "0"
      ]
     }
    ],
    "points": 4,
    "depart": "Bouclier b = new Bouclier();\nb.Energie = 250;\nConsole.WriteLine(b.Energie);\n\nclass Bouclier\n{\n    private int energie = 50;\n\n    // la propriété Energie ici (tape propfull)\n}\n",
    "objets": true
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Surface et EstCarre doivent être des propriétés sans set.",
      "nom": "Rectangle",
      "membres": [
       {
        "g": "propriete",
        "nom": "Surface",
        "t": "double",
        "ecriture": "aucune"
       },
       {
        "g": "propriete",
        "nom": "EstCarre",
        "t": "bool",
        "ecriture": "aucune"
       }
      ]
     },
     {
      "type": "test",
      "message": "Surface et EstCarre doivent suivre les changements de taille.",
      "code": "Rectangle r = new Rectangle(); r.Largeur = 3; r.Hauteur = 2.5; Console.WriteLine($\"{r.Surface} {r.EstCarre}\"); r.Largeur = 2.5; Console.WriteLine($\"{r.Surface} {r.EstCarre}\");",
      "attendu": [
       "7,5 False",
       "6,25 True"
      ]
     }
    ],
    "points": 2,
    "depart": "class Rectangle\n{\n    public double Largeur { get; set; }\n    public double Hauteur { get; set; }\n\n}\n",
    "objets": true
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Le tir de trop doit lancer InvalidOperationException, sans changer le nombre de torpilles.",
      "code": "Canon c = new Canon(1); c.Tirer(); try { c.Tirer(); } catch (InvalidOperationException e) { Console.WriteLine(e.Message); } Console.WriteLine(c.Torpilles);",
      "attendu": [
       "Plus de torpilles",
       "0"
      ]
     },
     {
      "type": "sortie",
      "message": "Le programme principal doit afficher le message de l'exception.",
      "attendu": [
       "Plus de torpilles"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise try et catch.",
      "contient": "try",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "Canon c = new Canon(2);\nfor (int i = 0; i < 3; i++) c.Tirer();\n\nclass Canon\n{\n    public int Torpilles { get; private set; }\n\n    public Canon(int torpilles)\n    {\n        Torpilles = torpilles;\n    }\n\n    public void Tirer()\n    {\n        Torpilles--;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "{ get; set; }",
     "{ get; private set; }",
     "{ get; }",
     "=> Largeur * Hauteur"
    ],
    "droite": [
     "Libre : lire et écrire",
     "Le score : lu partout, changé par la classe",
     "Le numéro de série, fixé à la naissance",
     "Une valeur calculée"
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
 "poo-04-e3": {
  "titre": "L'arène : le champ de force",
  "module": "poo-04",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "test",
      "message": "X doit rester entre 0 et 7, Y entre 0 et 4.",
      "code": "Robot r = new Robot(); r.X = 50; r.Y = 50; Console.WriteLine($\"{r.X} {r.Y}\"); r.X = -3; r.Y = -3; Console.WriteLine($\"{r.X} {r.Y}\"); r.X = 5; r.Y = 2; Console.WriteLine($\"{r.X} {r.Y}\");",
      "attendu": [
       "7 4",
       "0 0",
       "5 2"
      ]
     }
    ],
    "points": 2,
    "depart": "Robot r = new Robot();\nr.X += 20;\nr.Y += 20;\nr.X -= 50;\n\nclass Robot\n{\n    public string Nom = \"R2\";\n    private int x;\n    private int y;\n\n    public int X\n    {\n        get { return x; }\n        set { x = value; }\n    }\n\n    public int Y\n    {\n        get { return y; }\n        set { y = value; }\n    }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 5,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": [
      {
       "x": 7,
       "y": 2,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 3,
       "y": 4,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 0,
       "y": 4,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Un robot commence à 75 : Subir(30) puis Subir(90) doit donner 45, puis 0.",
      "code": "Robot r = new Robot(\"A\", 0); r.Subir(30); Console.WriteLine(r.Energie); r.Subir(90); Console.WriteLine(r.Energie);",
      "attendu": [
       "45",
       "0"
      ]
     },
     {
      "type": "classe",
      "message": "Energie doit être une propriété avec private set.",
      "nom": "Robot",
      "membres": [
       {
        "g": "propriete",
        "nom": "Energie",
        "t": "int",
        "ecriture": "private"
       }
      ]
     },
     {
      "type": "sortie",
      "message": "Le duel n'a pas la bonne fin.",
      "attendu": [
       "Bip gagne avec 25 %"
      ],
      "contient": true
     }
    ],
    "points": 3,
    "depart": "Robot a = new Robot(\"Zed\", 2);\nRobot b = new Robot(\"Bip\", 5);\nfor (int tour = 1; tour <= 10 && a.Energie > 0 && b.Energie > 0; tour++)\n{\n    a.Subir(35);\n    if (a.Energie > 0) b.Subir(25);\n    Console.WriteLine($\"Zed {a.Energie} % - Bip {b.Energie} %\");\n}\nConsole.WriteLine($\"Bip gagne avec {b.Energie} %\");\n\nclass Robot\n{\n    public string Nom { get; }\n    public int X { get; }\n    public int Y { get; } = 1;\n    public int Energie { get; set; } = 75;\n\n    public Robot(string nom, int x)\n    {\n        Nom = nom;\n        X = x;\n    }\n\n    public void Subir(int degats)\n    {\n        // à toi\n    }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 3,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": []
    }
   }
  ]
 },
 "poo-05-e1": {
  "titre": "L'agence des architectes",
  "module": "poo-05",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Attribut",
     "Méthode",
     "Contrôle"
    ],
    "elements": [
     "stock",
     "insérer une pièce",
     "jamais sous zéro",
     "recette",
     "choisir une boisson"
    ],
    "solution": [
     0,
     1,
     2,
     0,
     1
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Titre, Auteur, Nom",
     "Bibliotheque, Livre, Membre",
     "Emprunter, Prêter, Rendre",
     "Livre1, Livre2, Livre3"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "La classe ne correspond pas au diagramme.",
      "nom": "Ascenseur",
      "membres": [
       {
        "g": "champ",
        "nom": "etageMax",
        "t": "int",
        "acces": "private"
       },
       {
        "g": "attribut",
        "nom": "Etage",
        "t": "int",
        "acces": "public",
        "ecriture": "private"
       },
       {
        "g": "constructeur",
        "nom": "",
        "params": [
         "int"
        ],
        "acces": "public"
       },
       {
        "g": "methode",
        "nom": "Monter",
        "params": [],
        "t": "void",
        "acces": "public"
       },
       {
        "g": "methode",
        "nom": "Descendre",
        "params": [],
        "t": "void",
        "acces": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "L'ascenseur doit rester entre 0 et l'étage maximum.",
      "code": "Ascenseur a = new Ascenseur(2); a.Descendre(); Console.WriteLine(a.Etage); a.Monter(); a.Monter(); a.Monter(); Console.WriteLine(a.Etage); a.Descendre(); Console.WriteLine(a.Etage);",
      "attendu": [
       "0",
       "2",
       "1"
      ]
     }
    ],
    "points": 2,
    "depart": "class Ascenseur\n{\n    \n}\n",
    "objets": true,
    "html": "<div class='uml-lecon'><div class='uml'><div class='uml-nom'><b>Ascenseur</b></div><ul class='uml-etage'><li class='private'><i>−</i> etageMax : int</li><li class='public'><i>+</i> Etage : int { get; private set; }</li></ul><ul class='uml-etage'><li class='public'><i>+</i> Ascenseur(etageMax : int)</li><li class='public'><i>+</i> Monter() : void</li><li class='public'><i>+</i> Descendre() : void</li></ul></div></div>"
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "−pv : int",
     "+Soigner(n : int) : void",
     "+EstKo() : bool",
     "+Heros(nom : string)"
    ],
    "droite": [
     "Un attribut privé",
     "Une méthode publique qui ne renvoie rien",
     "Une méthode qui répond par vrai ou faux",
     "Le constructeur"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 2,
    "html": "<div class='uml-lecon'><div class='uml'><div class='uml-nom'><b>Heros</b></div><ul class='uml-etage'><li class='private'><i>−</i> pv : int</li></ul><ul class='uml-etage'><li class='public'><i>+</i> Heros(nom : string)</li><li class='public'><i>+</i> Soigner(n : int) : void</li><li class='public'><i>+</i> EstKo() : bool</li></ul></div></div>"
   },
   {
    "id": "c2",
    "type": "classer",
    "categories": [
     "Conseillé",
     "À éviter"
    ],
    "elements": [
     "class Voiture",
     "class lesVoitures",
     "public void Demarrer()",
     "public void truc2()",
     "private int vitesse;",
     "private int x1b;"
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
 "poo-05-e2": {
  "titre": "Cahier des charges : le portique",
  "module": "poo-05",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "La classe Portique ne suit pas le cahier des charges.",
      "nom": "Portique",
      "membres": [
       {
        "g": "constructeur",
        "nom": "",
        "params": [
         "string",
         "int"
        ],
        "acces": "public"
       },
       {
        "g": "methode",
        "nom": "Passer",
        "params": [],
        "t": "bool",
        "acces": "public"
       },
       {
        "g": "methode",
        "nom": "Reinitialiser",
        "params": [],
        "t": "void",
        "acces": "public"
       },
       {
        "g": "attribut",
        "nom": "Passages",
        "t": "int",
        "acces": "public"
       }
      ]
     },
     {
      "type": "refus",
      "message": "Passages ne doit pas être modifiable de l'extérieur.",
      "code": "Portique p = new Portique(\"A\", 2); p.Passages = 50;",
      "erreurs": [
       "CS0200",
       "CS0272"
      ]
     },
     {
      "type": "test",
      "message": "Avec une limite de 2, le comptage n'est pas correct.",
      "code": "Portique p = new Portique(\"Hall\", 2); Console.WriteLine(p.Passer()); Console.WriteLine(p.Passer()); Console.WriteLine(p.Passer()); Console.WriteLine(p.Passages); p.Reinitialiser(); Console.WriteLine(p.Passages); Console.WriteLine(p.Passer());",
      "attendu": [
       "True",
       "True",
       "False",
       "2",
       "0",
       "True"
      ]
     }
    ],
    "points": 3,
    "depart": "// D'abord, imagine le diagramme. Puis écris la classe.\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Sans abonnement : 4 h coûtent 20 €, 10 h coûtent 40 €.",
      "code": "Parking p = new Parking(); Console.WriteLine(p.Facture(4)); Console.WriteLine(p.Facture(10));",
      "attendu": [
       "20",
       "40"
      ]
     },
     {
      "type": "test",
      "message": "Avec un abonnement : 4 h coûtent 17 €, 0 h coûte 0 €.",
      "code": "Parking p = new Parking(); p.EstAbonne = true; Console.WriteLine(p.Facture(4)); Console.WriteLine(p.Facture(0));",
      "attendu": [
       "17",
       "0"
      ]
     }
    ],
    "points": 2,
    "depart": "class Parking\n{\n    public bool EstAbonne { get; set; }\n\n    public double Facture(int heures)\n    {\n        return 0;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Écrire la classe",
     "Lire le cahier des charges",
     "Tester chaque méthode",
     "Dessiner le diagramme",
     "Repérer les classes, attributs et méthodes"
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
    "id": "q1",
    "type": "qcm",
    "choix": [
     "// on ajoute 1 à i",
     "// ceci est une méthode",
     "// Coûte 2 % par km : limite donnée par le constructeur du drone",
     "// variable"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "poo-06-e1": {
  "titre": "Le recensement des robots",
  "module": "poo-06",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Une par objet",
     "static : une pour la classe"
    ],
    "elements": [
     "Le nom du robot",
     "Le nombre total de robots fabriqués",
     "La vie maximale autorisée pour tous",
     "L'énergie restante",
     "Le record du jeu",
     "La position"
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
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Nombre doit être static et public ; Numero ne doit pas être static.",
      "nom": "Robot",
      "membres": [
       {
        "g": "attribut",
        "nom": "Nombre",
        "t": "int",
        "stat": true,
        "acces": "public"
       },
       {
        "g": "attribut",
        "nom": "Numero",
        "t": "int",
        "stat": false,
        "acces": "public",
        "ecriture": "aucune"
       }
      ]
     },
     {
      "type": "test",
      "message": "Trois robots doivent avoir les numéros 1, 2 et 3.",
      "code": "Robot a = new Robot(); Robot b = new Robot(); Robot c = new Robot(); Console.WriteLine($\"{a.Numero} {b.Numero} {c.Numero} {Robot.Nombre}\");",
      "attendu": [
       "1 2 3 3"
      ]
     }
    ],
    "points": 2,
    "depart": "Robot a = new Robot();\nRobot b = new Robot();\nConsole.WriteLine($\"{a.Numero} {b.Numero} {Robot.Nombre}\");\n\nclass Robot\n{\n    \n    public Robot()\n    {\n        \n    }\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Borner doit être une méthode static publique.",
      "nom": "Outils",
      "membres": [
       {
        "g": "methode",
        "nom": "Borner",
        "params": [
         "int",
         "int",
         "int"
        ],
        "t": "int",
        "acces": "public",
        "stat": true
       }
      ]
     },
     {
      "type": "test",
      "message": "Borner(150, 0, 100) doit donner 100, Borner(-8, 0, 100) doit donner 0.",
      "code": "Console.WriteLine(Outils.Borner(150, 0, 100)); Console.WriteLine(Outils.Borner(-8, 0, 100)); Console.WriteLine(Outils.Borner(42, 0, 100));",
      "attendu": [
       "100",
       "0",
       "42"
      ]
     }
    ],
    "points": 2,
    "depart": "Console.WriteLine(Outils.Borner(150, 0, 100));\n\nstatic class Outils\n{\n\n}\n",
    "objets": true
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il manque un point-virgule",
     "static est interdit dans une classe",
     "Une méthode static n'a pas d'objet : quelle énergie ?",
     "Energie doit être un double"
    ],
    "bonnes": [
     2
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>class Robot\n{\n    public int Energie = 100;\n    public static void Afficher()\n    {\n        Console.WriteLine(Energie);\n    }\n}</code></pre>"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 30,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>Jeu a = new Jeu();\nJeu b = new Jeu();\na.Marquer(10);\nb.Marquer(20);\nConsole.WriteLine(Jeu.Total);\n\nclass Jeu\n{\n    public static int Total = 0;\n    public void Marquer(int n) { Total += n; }\n}</code></pre>"
   }
  ]
 },
 "poo-06-e2": {
  "titre": "Le feu du spatioport",
  "module": "poo-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Il faut une enum Couleur avec Vert, Orange et Rouge.",
      "nom": "Couleur",
      "genre": "enum",
      "valeurs": [
       "Vert",
       "Orange",
       "Rouge"
      ]
     },
     {
      "type": "test",
      "message": "Le feu doit passer par Rouge, Vert, Orange, puis recommencer.",
      "code": "Feu f = new Feu(); for (int i = 0; i < 5; i++) { Console.Write(f.Couleur + \" \"); f.Suivant(); }",
      "attendu": [
       "Rouge Vert Orange Rouge Vert"
      ]
     }
    ],
    "points": 2,
    "depart": "Feu f = new Feu();\nfor (int i = 0; i < 4; i++)\n{\n    Console.WriteLine(f.Couleur);\n    f.Suivant();\n}\n\n// l'énumération et la classe ici\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "test",
      "message": "Une des quatre directions n'est pas bonne.",
      "code": "Robot r = new Robot(); r.X = 3; r.Y = 3; r.Cap = Direction.Nord; r.Avancer(); Console.WriteLine($\"{r.X} {r.Y}\"); r.Cap = Direction.Ouest; r.Avancer(); Console.WriteLine($\"{r.X} {r.Y}\"); r.Cap = Direction.Sud; r.Avancer(); Console.WriteLine($\"{r.X} {r.Y}\"); r.Cap = Direction.Est; r.Avancer(); Console.WriteLine($\"{r.X} {r.Y}\");",
      "attendu": [
       "3 2",
       "2 2",
       "2 3",
       "3 3"
      ]
     }
    ],
    "points": 2,
    "depart": "Robot r = new Robot();\nr.Avancer();\n// la suite du pilotage\n\n\nenum Direction { Nord, Est, Sud, Ouest }\n\nclass Robot\n{\n    public string Nom = \"R2\";\n    public int X;\n    public int Y;\n    public Direction Cap = Direction.Est;\n\n    public void Avancer()\n    {\n        // un switch sur Cap\n    }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 5,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Energie"
      }
     },
     "decor": [
      {
       "x": 3,
       "y": 0,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 3,
       "y": 2,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 5,
       "y": 0,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 2,
       "y": 2,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 5,
       "y": 2,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 5,
       "y": 3,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 6,
       "y": 3,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "2",
     "Niveau.Haut",
     "\"Haut\"",
     "Haut"
    ],
    "bonnes": [
     3
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>Niveau n = Niveau.Haut;\nConsole.WriteLine(n);\n\nenum Niveau { Bas, Moyen, Haut }</code></pre>"
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Une faute de frappe est repérée par le compilateur",
     "Elle s'affiche en couleur",
     "Un texte ne peut pas être comparé",
     "Elle accepte n'importe quelle valeur"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "poo-07-e1": {
  "titre": "Le hangar sans fin",
  "module": "poo-07",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut « 2 objets : corde, carte ».",
      "attendu": [
       "2 objets : corde, carte"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise Add.",
      "contient": "appel:List.Add",
      "min": 3,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Le nombre d'objets doit venir de Count.",
      "contient": "Count",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "// Écris ton programme ici\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Une soute vide pèse 0 ; avec 12 et 30, il faut 42.",
      "code": "List<Caisse> s = new List<Caisse>(); Console.WriteLine(Soute.Masse(s)); s.Add(new Caisse(12)); s.Add(new Caisse(30)); Console.WriteLine(Soute.Masse(s));",
      "attendu": [
       "0",
       "42"
      ]
     }
    ],
    "points": 1,
    "depart": "List<Caisse> soute = new List<Caisse> { new Caisse(12), new Caisse(30) };\nConsole.WriteLine(Soute.Masse(soute));\n\nclass Caisse\n{\n    public int Kilos { get; }\n    public Caisse(int kilos) { Kilos = kilos; }\n}\n\nstatic class Soute\n{\n    public static int Masse(List<Caisse> soute)\n    {\n        return 0;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Avec A (10), B (90) et C (40) : le plus rapide est B, C va à 40, Z n'existe pas.",
      "code": "Flotte f = new Flotte(); f.Ajouter(new Vaisseau(\"A\", 10)); f.Ajouter(new Vaisseau(\"B\", 90)); f.Ajouter(new Vaisseau(\"C\", 40)); Console.WriteLine(f.PlusRapide().Nom); Console.WriteLine(f.Trouver(\"C\").Vitesse); Console.WriteLine(f.Trouver(\"Z\") == null);",
      "attendu": [
       "B",
       "40",
       "True"
      ]
     },
     {
      "type": "test",
      "message": "Avec un seul vaisseau à l'arrêt, c'est lui le plus rapide.",
      "code": "Flotte f = new Flotte(); f.Ajouter(new Vaisseau(\"Seul\", 0)); Console.WriteLine(f.PlusRapide().Nom);",
      "attendu": [
       "Seul"
      ]
     }
    ],
    "points": 2,
    "depart": "Flotte f = new Flotte();\nf.Ajouter(new Vaisseau(\"Aurora\", 40));\nf.Ajouter(new Vaisseau(\"Puce\", 90));\nConsole.WriteLine(f.PlusRapide().Nom);\n\nclass Vaisseau\n{\n    public string Nom { get; }\n    public int Vitesse { get; }\n    public Vaisseau(string nom, int vitesse) { Nom = nom; Vitesse = vitesse; }\n}\n\nclass Flotte\n{\n    private List<Vaisseau> vaisseaux = new List<Vaisseau>();\n\n    // Ajouter, Trouver et PlusRapide ici\n}\n",
    "objets": true
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "l.Add(x)",
     "l.RemoveAt(0)",
     "l.Count",
     "l[l.Count - 1]",
     "l.Clear()"
    ],
    "droite": [
     "Ajoute à la fin",
     "Retire le premier",
     "Le nombre d'éléments",
     "Le dernier élément",
     "Vide la liste"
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
    "id": "n1",
    "type": "nombre",
    "attendu": 5,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>List&lt;Jeton&gt; l = new List&lt;Jeton&gt;();\nJeton j = new Jeton();\nl.Add(j);\nl.Add(j);\nl[0].Valeur = 5;\nConsole.WriteLine(l[1].Valeur);\n\nclass Jeton { public int Valeur; }</code></pre>"
   }
  ]
 },
 "poo-07-e2": {
  "titre": "L'arène : l'invasion",
  "module": "poo-07",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "structure",
      "message": "Utilise foreach pour les faire descendre.",
      "contient": "foreach",
      "min": 1,
      "garde": true
     },
     {
      "type": "structure",
      "message": "Écris new Alien une seule fois, dans une boucle.",
      "contient": "new:Alien",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "List<Alien> armada = new List<Alien>();\n\n\nclass Alien\n{\n    public int X { get; private set; }\n    public int Y { get; private set; }\n    public Alien(int x, int y) { X = x; Y = y; }\n    public void Descendre(int n) { Y += n; }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 9,
     "hauteur": 5,
     "roles": {
      "Alien": {
       "icone": "👾"
      }
     },
     "decor": [
      {
       "x": 0,
       "y": 3,
       "i": "🎯",
       "r": "but"
      },
      {
       "x": 2,
       "y": 3,
       "i": "🎯",
       "r": "but"
      },
      {
       "x": 4,
       "y": 3,
       "i": "🎯",
       "r": "but"
      },
      {
       "x": 6,
       "y": 3,
       "i": "🎯",
       "r": "but"
      },
      {
       "x": 8,
       "y": 3,
       "i": "🎯",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Après le tir, il doit rester 2 aliens.",
      "attendu": [
       "Restants : 2"
      ]
     },
     {
      "type": "test",
      "message": "Deux épaves côte à côte : l'une des deux a échappé au nettoyage.",
      "code": "List<Alien> l = new List<Alien> { new Alien(0, 0), new Alien(1, 0), new Alien(2, 9), new Alien(3, 0) }; Regles.NettoyerEpaves(l); Console.WriteLine($\"{l.Count} {l[0].X}\");",
      "attendu": [
       "1 2"
      ]
     }
    ],
    "points": 2,
    "depart": "List<Alien> l = new List<Alien> { new Alien(1, 100), new Alien(3, 40), new Alien(4, 20), new Alien(6, 70) };\nforeach (Alien a in l) a.Toucher(40);\nRegles.NettoyerEpaves(l);\n// affiche le nombre de survivants\n\n\nclass Alien\n{\n    public int X { get; }\n    public int Y { get; } = 1;\n    public int Vie { get; private set; }\n    public Alien(int x, int vie) { X = x; Vie = vie; }\n    public void Toucher(int d) { Vie = Math.Max(0, Vie - d); }\n}\n\nstatic class Regles\n{\n    public static void NettoyerEpaves(List<Alien> l)\n    {\n        // de la fin vers le début\n    }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 3,
     "roles": {
      "Alien": {
       "icone": "👾",
       "vie": "Vie"
      }
     },
     "decor": []
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Remove n'existe pas",
     "Il faut écrire l.Count()",
     "Rien : ce code est correct",
     "On modifie la liste pendant qu'un foreach la parcourt"
    ],
    "bonnes": [
     3
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>foreach (Alien a in l)\n{\n    if (a.Vie == 0) l.Remove(a);\n}</code></pre>"
   }
  ]
 },
 "poo-08-e1": {
  "titre": "L'équipage",
  "module": "poo-08",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Avec 50 litres : un voyage de 300 km est possible (il reste 20), le deuxième non.",
      "code": "Reservoir r = new Reservoir(50); Vaisseau v = new Vaisseau(r); Console.WriteLine(v.Voyager(300)); Console.WriteLine(r.Litres); Console.WriteLine(v.Voyager(300)); Console.WriteLine(r.Litres);",
      "attendu": [
       "True",
       "20",
       "False",
       "20"
      ]
     },
     {
      "type": "structure",
      "message": "Le réservoir du vaisseau doit être privé.",
      "contient": "attribut-private",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "Vaisseau v = new Vaisseau(new Reservoir(50));\nConsole.WriteLine(v.Voyager(300));\n\nclass Reservoir\n{\n    public int Litres { get; private set; }\n    public Reservoir(int litres) { Litres = litres; }\n    public bool Consommer(int n)\n    {\n        if (n > Litres) return false;\n        Litres -= n;\n        return true;\n    }\n}\n\nclass Vaisseau\n{\n\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Un robot détruit ne doit plus attaquer ; chacun utilise sa propre Force.",
      "code": "Robot a = new Robot(\"A\", 60); Robot b = new Robot(\"B\", 25); a.Attaquer(b); b.Attaquer(a); Console.WriteLine($\"{a.Vie} {b.Vie}\"); a.Attaquer(b); b.Attaquer(a); Console.WriteLine($\"{a.Vie} {b.Vie}\");",
      "attendu": [
       "75 40",
       "75 0"
      ]
     }
    ],
    "points": 1,
    "depart": "Robot a = new Robot(\"Zed\", 60);\nRobot b = new Robot(\"Bip\", 25);\na.Attaquer(b);\nb.Attaquer(a);\na.Attaquer(b);\nConsole.WriteLine($\"{a.Nom} {a.Vie}, {b.Nom} {b.Vie}\");\n\nclass Robot\n{\n    public string Nom { get; }\n    public int Force { get; }\n    public int Vie { get; private set; } = 100;\n    public int X { get; }\n    public int Y { get; } = 1;\n    public Robot(string nom, int force) { Nom = nom; Force = force; X = force / 10; }\n    public void Subir(int d) { Vie = Math.Max(0, Vie - d); }\n\n    // Attaquer ici\n}\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 3,
     "roles": {
      "Robot": {
       "icone": "🤖",
       "nom": "Nom",
       "vie": "Vie"
      }
     },
     "decor": []
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Sans pilote, puis avec Zoé, les deux messages doivent être corrects.",
      "code": "Vaisseau v = new Vaisseau(); v.Saluer(); v.Pilote = new Pilote(\"Zoé\"); v.Saluer();",
      "attendu": [
       "Vaisseau sans pilote",
       "Commandant de bord : Zoé"
      ]
     }
    ],
    "points": 1,
    "depart": "Vaisseau v = new Vaisseau();\nv.Saluer();\n\nclass Pilote\n{\n    public string Nom { get; }\n    public Pilote(string nom) { Nom = nom; }\n}\n\nclass Vaisseau\n{\n    public Pilote Pilote { get; set; }\n\n    public void Saluer()\n    {\n        Console.WriteLine($\"Commandant de bord : {Pilote.Nom}\");\n    }\n}\n",
    "objets": true
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Oui, « a un » ou « a des »",
     "Non"
    ],
    "elements": [
     "Vaisseau et Moteur",
     "Classe d'école et Élève",
     "Chat et Animal",
     "Commande et Article",
     "Pizza et Nourriture"
    ],
    "solution": [
     0,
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
     "Le nombre 0",
     "Un texte vide",
     "Aucun objet au bout de la référence",
     "Une erreur de compilation"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "poo-08-e2": {
  "titre": "Le marché galactique",
  "module": "poo-08",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Il faut 12 fer, 1 or et 0 bois.",
      "code": "Inventaire i = new Inventaire(); i.Ajouter(\"fer\", 5); i.Ajouter(\"or\", 1); i.Ajouter(\"fer\", 7); Console.WriteLine($\"{i.Quantite(\"fer\")} {i.Quantite(\"or\")} {i.Quantite(\"bois\")}\");",
      "attendu": [
       "12 1 0"
      ]
     }
    ],
    "points": 1,
    "depart": "Inventaire i = new Inventaire();\ni.Ajouter(\"fer\", 5);\ni.Ajouter(\"fer\", 7);\nConsole.WriteLine(i.Quantite(\"fer\"));\n\nclass Inventaire\n{\n    private Dictionary<string, int> stock = new Dictionary<string, int>();\n\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Avec 100 crédits : casque (70) oui, cape (50) non, gourde (30) oui.",
      "code": "Marche m = new Marche(); Joueur j = new Joueur(100); Console.WriteLine(m.Vendre(j, new Article(\"casque\", 70))); Console.WriteLine(m.Vendre(j, new Article(\"cape\", 50))); Console.WriteLine(m.Vendre(j, new Article(\"gourde\", 30))); Console.WriteLine($\"{j.Credits} {j.Sac.Count} {j.Sac[1].Nom}\");",
      "attendu": [
       "True",
       "False",
       "True",
       "0 2 gourde"
      ]
     }
    ],
    "points": 1,
    "depart": "Marche m = new Marche();\nJoueur j = new Joueur(100);\nConsole.WriteLine(m.Vendre(j, new Article(\"casque\", 70)));\n\nclass Article\n{\n    public string Nom { get; }\n    public int Prix { get; }\n    public Article(string nom, int prix) { Nom = nom; Prix = prix; }\n}\n\nclass Joueur\n{\n    public int Credits { get; private set; }\n    public List<Article> Sac { get; } = new List<Article>();\n    public Joueur(int credits) { Credits = credits; }\n    public bool Payer(int prix)\n    {\n        if (prix > Credits) return false;\n        Credits -= prix;\n        return true;\n    }\n}\n\nclass Marche\n{\n\n}\n",
    "objets": true
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "List",
     "Dictionary"
    ],
    "elements": [
     "Les étapes d'un voyage, dans l'ordre",
     "Retrouver un élève par son matricule",
     "La file d'attente du manège",
     "Le prix de chaque boisson, par son nom"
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
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "a appelle Subir sur b",
     "On revient dans Attaquer, puis dans le programme principal",
     "Le programme principal appelle Attaquer sur a",
     "La vie de b baisse"
    ],
    "ordre": [
     2,
     0,
     3,
     1
    ],
    "points": 2
   }
  ]
 },
 "poo-09-e1": {
  "titre": "Brigade anti-bogues",
  "module": "poo-09",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Deux bonus doivent donner 20 points.",
      "code": "Score s = new Score(); s.Bonus(); s.Bonus(); Console.WriteLine(s.Points);",
      "attendu": [
       "20"
      ]
     }
    ],
    "points": 1,
    "depart": "Score s = new Score();\ns.Bonus();\ns.Bonus();\nConsole.WriteLine(s.Points);\n\nclass Score\n{\n    public int Points { get; private set; }\n\n    public void Bonus()\n    {\n        int Points = 0;\n        Points += 10;\n        this.Points = Points;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut « Salon 10, cuisine 50 ».",
      "attendu": [
       "Salon 10, cuisine 50"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut deux objets.",
      "contient": "new:Enceinte",
      "min": 2,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "Enceinte salon = new Enceinte();\nEnceinte cuisine = salon;\nsalon.Volume = 10;\nConsole.WriteLine($\"Salon {salon.Volume}, cuisine {cuisine.Volume}\");\n\nclass Enceinte\n{\n    public int Volume { get; set; } = 50;\n}\n",
    "objets": true
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Avec 20 et 31 ans, la moyenne est 25,5.",
      "code": "Equipage e = new Equipage(); e.Ajouter(20); e.Ajouter(31); Console.WriteLine(e.Moyenne());",
      "attendu": [
       "25,5"
      ]
     },
     {
      "type": "test",
      "message": "Sans membre, la moyenne doit être 0.",
      "code": "Equipage e = new Equipage(); Console.WriteLine(e.Moyenne());",
      "attendu": [
       "0"
      ]
     }
    ],
    "points": 2,
    "depart": "Equipage e = new Equipage();\ne.Ajouter(20);\ne.Ajouter(31);\nConsole.WriteLine(e.Moyenne());\n\nclass Equipage\n{\n    private List<int> ages;\n\n    public void Ajouter(int age)\n    {\n        ages.Add(age);\n    }\n\n    public double Moyenne()\n    {\n        int total = 0;\n        foreach (int a in ages) total += a;\n        return total / ages.Count;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Compilation",
     "Exécution",
     "Logique"
    ],
    "elements": [
     "Il manque un point-virgule",
     "NullReferenceException",
     "La moyenne affichée est fausse",
     "c.code est privé (CS0122)",
     "Le dernier élève est toujours oublié"
    ],
    "solution": [
     0,
     1,
     2,
     0,
     2
    ],
    "points": 3
   }
  ]
 },
 "poo-09-e2": {
  "titre": "Le banc d'essai",
  "module": "poo-09",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "5",
     "6",
     "18",
     "-3"
    ],
    "droite": [
     "0 €",
     "5 €",
     "9 €",
     "refusé"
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
     "7, 8, 9 et 10",
     "5, 6, 17 et 18",
     "30, 40, 50 et 60",
     "Un seul : 12"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "structure",
      "message": "Écris au moins quatre appels à Verifier.",
      "contient": "appel:Verifier",
      "min": 4
     },
     {
      "type": "test",
      "message": "Un retrait négatif augmente encore le solde, ou le retrait complet est refusé.",
      "code": "Compte c = new Compte(50); Console.WriteLine(c.Retirer(-10)); Console.WriteLine(c.Solde); Console.WriteLine(c.Retirer(50)); Console.WriteLine(c.Solde);",
      "attendu": [
       "False",
       "50",
       "True",
       "0"
      ]
     }
    ],
    "points": 2,
    "depart": "static void Verifier(string nom, bool ok)\n{\n    Console.WriteLine((ok ? \"✅ \" : \"❌ \") + nom);\n}\n\nCompte c = new Compte(50);\nVerifier(\"retrait normal\", c.Retirer(20) && c.Solde == 30);\n// tes tests ici\n\n\nclass Compte\n{\n    public int Solde { get; private set; }\n    public Compte(int solde) { Solde = solde; }\n\n    public bool Retirer(int montant)\n    {\n        if (montant > Solde) return false;\n        Solde -= montant;\n        return true;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Le comportement a changé : compare avec la version de départ.",
      "code": "Jauge j = new Jauge(); j.Soigner(30); Console.WriteLine(j.Niveau); j.Soigner(500); Console.WriteLine(j.Niveau); j.Blesser(40); Console.WriteLine(j.Niveau); j.Blesser(999); Console.WriteLine(j.Niveau); j.Fixer(-4); Console.WriteLine(j.Niveau); j.Fixer(70); Console.WriteLine(j.Niveau);",
      "attendu": [
       "80",
       "100",
       "60",
       "0",
       "0",
       "70"
      ],
      "garde": true
     },
     {
      "type": "structure",
      "message": "Math.Min ne doit être écrit qu'une seule fois.",
      "contient": "appel:Math.Min",
      "min": 1,
      "max": 1
     }
    ],
    "points": 2,
    "depart": "class Jauge\n{\n    private int niveau = 50;\n    public int Niveau { get { return niveau; } }\n\n    public void Soigner(int n)\n    {\n        niveau += n;\n        niveau = Math.Max(0, Math.Min(100, niveau));\n    }\n\n    public void Blesser(int n)\n    {\n        niveau -= n;\n        niveau = Math.Max(0, Math.Min(100, niveau));\n    }\n\n    public void Fixer(int n)\n    {\n        niveau = n;\n        niveau = Math.Max(0, Math.Min(100, niveau));\n    }\n}\n",
    "objets": true
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Avancer pas à pas et comparer avec l'attendu",
     "Relancer TOUS les tests",
     "Reproduire le problème avec le plus petit cas",
     "Corriger",
     "Trouver la première valeur fausse"
    ],
    "ordre": [
     2,
     0,
     4,
     3,
     1
    ],
    "points": 2
   }
  ]
 },
 "poo-10-e1": {
  "titre": "L'arcade : pierre, feuille, laser",
  "module": "poo-10",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "Égalité, ou victoire du premier joueur : un cas est faux.",
      "code": "Console.WriteLine(Arbitre.Gagnant(Coup.Pierre, Coup.Pierre)); Console.WriteLine(Arbitre.Gagnant(Coup.Pierre, Coup.Laser)); Console.WriteLine(Arbitre.Gagnant(Coup.Laser, Coup.Feuille)); Console.WriteLine(Arbitre.Gagnant(Coup.Feuille, Coup.Pierre));",
      "attendu": [
       "0",
       "1",
       "1",
       "1"
      ]
     },
     {
      "type": "test",
      "message": "Victoire du second joueur : un cas est faux.",
      "code": "Console.WriteLine(Arbitre.Gagnant(Coup.Laser, Coup.Pierre)); Console.WriteLine(Arbitre.Gagnant(Coup.Feuille, Coup.Laser)); Console.WriteLine(Arbitre.Gagnant(Coup.Pierre, Coup.Feuille));",
      "attendu": [
       "2",
       "2",
       "2"
      ]
     }
    ],
    "points": 2,
    "depart": "enum Coup { Pierre, Feuille, Laser }\n\nstatic class Arbitre\n{\n    public static int Gagnant(Coup a, Coup b)\n    {\n        return 0;\n    }\n}\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "En 3 manches, la partie s'arrête à 2 points gagnants.",
      "code": "Partie p = new Partie(3); p.Marquer(1); Console.WriteLine(p.EstFinie()); p.Marquer(2); p.Marquer(1); Console.WriteLine($\"{p.Score()} {p.EstFinie()}\"); p.Marquer(2); Console.WriteLine(p.Score());",
      "attendu": [
       "False",
       "2 - 1 True",
       "2 - 1"
      ]
     },
     {
      "type": "test",
      "message": "En 5 manches, il faut 3 points.",
      "code": "Partie p = new Partie(5); p.Marquer(2); p.Marquer(2); Console.WriteLine(p.EstFinie()); p.Marquer(2); Console.WriteLine($\"{p.Score()} {p.EstFinie()}\");",
      "attendu": [
       "False",
       "0 - 3 True"
      ]
     }
    ],
    "points": 2,
    "depart": "class Partie\n{\n\n}\n",
    "objets": true
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 0-2, 1-1 puis 1-0, le joueur 1 doit gagner 2 - 0 (une égalité au milieu).",
      "attendu": [
       "1 - 0",
       "1 - 0",
       "2 - 0",
       "Joueur 1 gagne !"
      ],
      "scenario": {
       "entrees": [
        "0",
        "2",
        "1",
        "1",
        "1",
        "0"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 2-0, 2-1 puis 0-1, le joueur 2 doit gagner 2 à 1.",
      "attendu": [
       "0 - 1",
       "1 - 1",
       "1 - 2",
       "Joueur 2 gagne !"
      ],
      "scenario": {
       "entrees": [
        "2",
        "0",
        "2",
        "1",
        "0",
        "1"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "// Lis un coup : Coup x = (Coup)int.Parse(Console.ReadLine());\n\n\nenum Coup { Pierre, Feuille, Laser }\n\n// reprends tes classes Arbitre et Partie ici\n",
    "objets": true
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Pour pouvoir servir aussi dans un jeu à fenêtres",
     "Parce qu'une méthode static ne peut pas afficher",
     "Pour aller plus vite",
     "Parce que Console est privé"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "poo-10-e2": {
  "titre": "Projet : le donjon stellaire",
  "module": "poo-10",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "La classe ne correspond pas au plan.",
      "nom": "Heros",
      "membres": [
       {
        "g": "attribut",
        "nom": "Nom",
        "t": "string",
        "acces": "public"
       },
       {
        "g": "attribut",
        "nom": "Vie",
        "t": "int",
        "acces": "public",
        "ecriture": "private"
       },
       {
        "g": "champ",
        "nom": "potions",
        "t": "int",
        "acces": "private"
       },
       {
        "g": "constructeur",
        "nom": "",
        "params": [
         "string"
        ],
        "acces": "public"
       },
       {
        "g": "methode",
        "nom": "Subir",
        "params": [
         "int"
        ],
        "t": "void",
        "acces": "public"
       },
       {
        "g": "methode",
        "nom": "BoirePotion",
        "params": [],
        "t": "bool",
        "acces": "public"
       }
      ]
     },
     {
      "type": "test",
      "message": "La vie doit rester entre 0 et 100, et une potion rend 30.",
      "code": "Heros h = new Heros(\"Nova\"); h.Subir(50); Console.WriteLine(h.BoirePotion()); Console.WriteLine(h.Vie); h.BoirePotion(); Console.WriteLine(h.Vie); h.Subir(500); Console.WriteLine(h.Vie);",
      "attendu": [
       "True",
       "80",
       "100",
       "0"
      ]
     },
     {
      "type": "test",
      "message": "Il n'y a que trois potions.",
      "code": "Heros h = new Heros(\"Nova\"); h.Subir(99); for (int i = 0; i < 4; i++) Console.WriteLine(h.BoirePotion()); Console.WriteLine(h.Vie);",
      "attendu": [
       "True",
       "True",
       "True",
       "False",
       "91"
      ]
     }
    ],
    "points": 3,
    "depart": "class Heros\n{\n\n}\n",
    "objets": true,
    "html": "<div class='uml-lecon'><div class='uml'><div class='uml-nom'><b>Heros</b></div><ul class='uml-etage'><li class='public'><i>+</i> Nom : string</li><li class='public'><i>+</i> Vie : int { get; private set; }</li><li class='private'><i>−</i> potions : int</li></ul><ul class='uml-etage'><li class='public'><i>+</i> Heros(nom : string)</li><li class='public'><i>+</i> Subir(degats : int) : void</li><li class='public'><i>+</i> BoirePotion() : bool</li></ul></div></div>"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "test",
      "message": "Viser doit marcher dans les quatre directions.",
      "code": "Heros h = new Heros(); h.Viser(4, 2); Console.WriteLine($\"{h.X} {h.Y}\"); h.Viser(1, 0); Console.WriteLine($\"{h.X} {h.Y}\");",
      "attendu": [
       "4 2",
       "1 0"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise des boucles while dans Viser.",
      "contient": "while",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "Heros h = new Heros();\nh.Viser(2, 0);\n// la suite du trajet\n\n\nclass Heros\n{\n    public string Nom = \"Nova\";\n    public int X { get; private set; }\n    public int Y { get; private set; }\n\n    public void Viser(int x, int y)\n    {\n        while (X < x) X++;\n        // il manque trois directions\n    }\n}\n",
    "objets": true,
    "arene": {
     "largeur": 9,
     "hauteur": 5,
     "roles": {
      "Heros": {
       "icone": "🧑‍🚀",
       "nom": "Nom"
      }
     },
     "decor": [
      {
       "x": 3,
       "y": 0,
       "i": "🔥",
       "r": "mur"
      },
      {
       "x": 3,
       "y": 1,
       "i": "🔥",
       "r": "mur"
      },
      {
       "x": 3,
       "y": 2,
       "i": "🔥",
       "r": "mur"
      },
      {
       "x": 1,
       "y": 3,
       "i": "🔥",
       "r": "mur"
      },
      {
       "x": 6,
       "y": 4,
       "i": "🔥",
       "r": "mur"
      },
      {
       "x": 6,
       "y": 3,
       "i": "🔥",
       "r": "mur"
      },
      {
       "x": 7,
       "y": 3,
       "i": "🔥",
       "r": "mur"
      },
      {
       "x": 2,
       "y": 3,
       "i": "🪙",
       "r": "cristal"
      },
      {
       "x": 5,
       "y": 2,
       "i": "🪙",
       "r": "cristal"
      },
      {
       "x": 8,
       "y": 1,
       "i": "🪙",
       "r": "cristal"
      },
      {
       "x": 8,
       "y": 4,
       "i": "🚪",
       "r": "but"
      }
     ],
     "rythme": 130
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "test",
      "message": "L'ordre d'un tour, ou le choix des monstres vivants, n'est pas correct.",
      "code": "Jeu j = new Jeu(); j.Monstres.Add(new Monstre(40, 5)); j.Monstres.Add(new Monstre(60, 10)); j.Tour(); Console.WriteLine($\"{j.VieHeros} {j.Monstres[0].Vie} {j.Monstres[1].Vie}\"); j.Tour(); Console.WriteLine($\"{j.VieHeros} {j.Monstres[1].Vie}\"); j.Tour(); Console.WriteLine($\"{j.VieHeros} {j.Monstres[1].Vie}\"); j.Tour(); Console.WriteLine(j.VieHeros);",
      "attendu": [
       "85 0 60",
       "75 20",
       "65 0",
       "65"
      ]
     }
    ],
    "points": 1,
    "depart": "Jeu j = new Jeu();\nj.Monstres.Add(new Monstre(40, 5));\nj.Monstres.Add(new Monstre(60, 10));\nfor (int t = 1; t <= 3; t++)\n{\n    j.Tour();\n    Console.WriteLine($\"Tour {t} : {j.VieHeros} PV\");\n}\n\nclass Monstre\n{\n    public int Vie { get; private set; }\n    public int Force { get; }\n    public Monstre(int vie, int force) { Vie = vie; Force = force; }\n    public void Subir(int d) { Vie = Math.Max(0, Vie - d); }\n}\n\nclass Jeu\n{\n    public int VieHeros { get; private set; } = 100;\n    public List<Monstre> Monstres { get; } = new List<Monstre>();\n\n    public void Tour()\n    {\n        // les monstres attaquent, puis le héros\n    }\n}\n",
    "objets": true
   }
  ]
 },
 "poo-11-e1": {
  "titre": "La famille des robots",
  "module": "poo-11",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Foreur doit hériter de Robot et avoir Forer().",
      "nom": "Foreur",
      "membres": [
       {
        "g": "methode",
        "nom": "Forer",
        "params": [],
        "t": "void",
        "acces": "public"
       }
      ],
      "parent": "Robot"
     },
     {
      "type": "test",
      "message": "Après deux forages, il doit rester 40 d'énergie.",
      "code": "Foreur f = new Foreur(\"Dig\"); f.Forer(); f.Forer(); Console.WriteLine($\"{f.Nom} {f.Energie}\");",
      "attendu": [
       "Dig 40"
      ]
     }
    ],
    "points": 2,
    "depart": "Foreur f = new Foreur(\"Dig\");\nf.Forer();\nConsole.WriteLine($\"{f.Nom} {f.Energie}\");\n\nclass Robot\n{\n    public string Nom { get; }\n    public int Energie { get; protected set; } = 100;\n    public Robot(string nom) { Nom = nom; }\n}\n\n// class Foreur ici\n",
    "objets": true
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Héritage (est un)",
     "Composition (a un)"
    ],
    "elements": [
     "Voiture et Véhicule",
     "Voiture et Volant",
     "Dragon et Monstre",
     "École et Local",
     "Triangle et Figure",
     "Joueur et Inventaire"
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
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Moto doit hériter de Vehicule.",
      "nom": "Moto",
      "parent": "Vehicule"
     },
     {
      "type": "classe",
      "message": "Bus doit hériter de Vehicule.",
      "nom": "Bus",
      "parent": "Vehicule"
     },
     {
      "type": "test",
      "message": "Les deux véhicules doivent garder le même comportement.",
      "code": "Moto m = new Moto(\"Zip\", 90); Bus b = new Bus(\"Léo\", 50, 80); Console.WriteLine(m.Decrire()); Console.WriteLine(b.Decrire()); Console.WriteLine($\"{m.Cabrer()} {b.Places}\");",
      "attendu": [
       "Zip : 90 km/h",
       "Léo : 50 km/h",
       "Wheeling ! 80"
      ],
      "garde": true
     }
    ],
    "points": 3,
    "depart": "class Moto\n{\n    public string Nom { get; }\n    public int Vitesse { get; }\n    public Moto(string nom, int vitesse) { Nom = nom; Vitesse = vitesse; }\n    public string Decrire() { return $\"{Nom} : {Vitesse} km/h\"; }\n    public string Cabrer() { return \"Wheeling !\"; }\n}\n\nclass Bus\n{\n    public string Nom { get; }\n    public int Vitesse { get; }\n    public int Places { get; }\n    public Bus(string nom, int vitesse, int places) { Nom = nom; Vitesse = vitesse; Places = places; }\n    public string Decrire() { return $\"{Nom} : {Vitesse} km/h\"; }\n}\n",
    "objets": true
   }
  ]
 },
 "poo-11-e2": {
  "titre": "L'arène : l'évolution",
  "module": "poo-11",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "classe",
      "message": "Fusee doit hériter de Robot et avoir Bondir().",
      "nom": "Fusee",
      "membres": [
       {
        "g": "methode",
        "nom": "Bondir",
        "params": [],
        "t": "void",
        "acces": "public"
       }
      ],
      "parent": "Robot"
     },
     {
      "type": "structure",
      "message": "Une seule fusée.",
      "contient": "new:Fusee",
      "min": 1,
      "max": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "Fusee f = new Fusee();\nf.Bondir();\n\n\nclass Robot\n{\n    public string Nom = \"F1\";\n    public int X { get; protected set; }\n    public int Y { get; protected set; }\n    public void Droite() { X++; }\n    public void Bas() { Y++; }\n}\n\n// class Fusee ici\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 4,
     "roles": {
      "Robot": {
       "icone": "🚀",
       "nom": "Nom"
      }
     },
     "decor": [
      {
       "x": 2,
       "y": 0,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 3,
       "y": 1,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 5,
       "y": 1,
       "i": "💎",
       "r": "cristal"
      },
      {
       "x": 4,
       "y": 0,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 3,
       "y": 2,
       "i": "☄️",
       "r": "mur"
      },
      {
       "x": 7,
       "y": 2,
       "i": "🏁",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "f.Forer();",
     "f.Parler();",
     "f.energie = 5;",
     "Aucune"
    ],
    "bonnes": [
     2
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>class Robot\n{\n    protected int energie = 100;\n    public void Parler() { Console.WriteLine(\"Bip\"); }\n}\nclass Foreur : Robot\n{\n    public void Forer() { energie -= 30; }\n}\n\nForeur f = new Foreur();</code></pre>"
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Terminé",
     "Animal",
     "Alien"
    ],
    "ordre": [
     1,
     2,
     0
    ],
    "points": 2,
    "html": "<pre class=\"code-lecon\"><code>new Alien();\nConsole.WriteLine(\"Terminé\");\n\nclass Animal { public Animal() { Console.WriteLine(\"Animal\"); } }\nclass Alien : Animal { public Alien() { Console.WriteLine(\"Alien\"); } }</code></pre>"
   }
  ]
 },
 "poo-12-e1": {
  "titre": "Le bestiaire",
  "module": "poo-12",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Baleine doit hériter d'Animal.",
      "nom": "Baleine",
      "parent": "Animal"
     },
     {
      "type": "classe",
      "message": "Perroquet doit hériter d'Animal.",
      "nom": "Perroquet",
      "parent": "Animal"
     },
     {
      "type": "test",
      "message": "Chaque animal doit pousser son propre cri, même rangé dans une List<Animal>.",
      "code": "List<Animal> l = new List<Animal> { new Perroquet(), new Animal(), new Baleine() }; foreach (Animal a in l) Console.WriteLine(a.Cri());",
      "attendu": [
       "Coco",
       "...",
       "Ouuuh"
      ]
     },
     {
      "type": "structure",
      "message": "Utilise override.",
      "contient": "override",
      "min": 2,
      "garde": true
     }
    ],
    "points": 3,
    "depart": "List<Animal> zoo = new List<Animal> { new Baleine(), new Perroquet() };\nforeach (Animal a in zoo) Console.WriteLine(a.Cri());\n\nclass Animal\n{\n    public virtual string Cri() { return \"...\"; }\n}\n\n",
    "objets": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "Figure doit être abstraite.",
      "nom": "Figure",
      "abstraite": true
     },
     {
      "type": "test",
      "message": "Un rectangle 3 × 2 a une aire de 6, un disque de rayon 1 une aire de 3,14.",
      "code": "List<Figure> l = new List<Figure> { new Rectangle(3, 2), new Disque(1) }; foreach (Figure f in l) Console.WriteLine($\"{f.Aire():F2}\");",
      "attendu": [
       "6,00",
       "3,14"
      ]
     },
     {
      "type": "refus",
      "message": "On ne doit pas pouvoir créer une figure tout court.",
      "code": "Figure f = new Figure();",
      "erreurs": [
       "CS0144"
      ]
     }
    ],
    "points": 3,
    "depart": "// Écris Figure, Rectangle et Disque ici\n",
    "objets": true
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "virtual",
     "override",
     "abstract",
     "interface",
     "is"
    ],
    "droite": [
     "« Tu peux me remplacer »",
     "« Je remplace »",
     "« Tu dois m'écrire »",
     "Un contrat à respecter",
     "Teste le vrai type"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 2
   }
  ]
 },
 "poo-12-e2": {
  "titre": "L'arène : la ménagerie",
  "module": "poo-12",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "arene",
      "message": "La mission n'est pas accomplie."
     },
     {
      "type": "structure",
      "message": "Chaque classe remplace Bouger avec override.",
      "contient": "override",
      "min": 3,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "List<Alien> l = new List<Alien> { new Marcheur(0, 0), new Plongeur(5, 0), new Fonceur(0, 2) };\nfor (int t = 0; t < 3; t++)\n{\n    foreach (Alien a in l) a.Bouger();\n}\n\nabstract class Alien\n{\n    public int X { get; protected set; }\n    public int Y { get; protected set; }\n    public string Icone { get; protected set; } = \"👾\";\n    public Alien(int x, int y) { X = x; Y = y; }\n    public abstract void Bouger();\n}\n\n// Marcheur, Plongeur et Fonceur ici\n",
    "objets": true,
    "arene": {
     "largeur": 8,
     "hauteur": 4,
     "roles": {
      "Alien": {
       "icone": "👾",
       "symbole": "Icone"
      }
     },
     "decor": [
      {
       "x": 3,
       "y": 0,
       "i": "🎯",
       "r": "but"
      },
      {
       "x": 5,
       "y": 3,
       "i": "🎯",
       "r": "but"
      },
      {
       "x": 6,
       "y": 2,
       "i": "🎯",
       "r": "but"
      }
     ]
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "csharp",
    "verifs": [
     {
      "type": "classe",
      "message": "L'interface ICibler doit annoncer bool Toucher(int x, int y).",
      "nom": "ICibler",
      "membres": [
       {
        "g": "methode",
        "nom": "Toucher",
        "params": [
         "int",
         "int"
        ],
        "t": "bool",
        "acces": "public"
       }
      ],
      "genre": "interface"
     },
     {
      "type": "classe",
      "message": "Drone doit respecter ICibler.",
      "nom": "Drone",
      "interfaces": [
       "ICibler"
      ]
     },
     {
      "type": "classe",
      "message": "Tourelle doit respecter ICibler.",
      "nom": "Tourelle",
      "interfaces": [
       "ICibler"
      ]
     },
     {
      "type": "test",
      "message": "Toucher ne répond pas correctement.",
      "code": "List<ICibler> l = new List<ICibler> { new Drone(2, 3), new Tourelle(4) }; foreach (ICibler c in l) Console.WriteLine($\"{c.Toucher(2, 3)} {c.Toucher(4, 0)} {c.Toucher(2, 0)}\");",
      "attendu": [
       "True False False",
       "False True False"
      ]
     }
    ],
    "points": 4,
    "depart": "interface ICibler\n{\n\n}\n\n// Drone(int x, int y) et Tourelle(int x) ici\n",
    "objets": true
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Bip",
     "...",
     "Rien",
     "Une erreur"
    ],
    "bonnes": [
     0
    ],
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>Animal a = new Robochat();\nConsole.WriteLine(a.Cri());\n\nclass Animal { public virtual string Cri() { return \"...\"; } }\nclass Robochat : Animal { public override string Cri() { return \"Bip\"; } }</code></pre>"
   }
  ]
 },
 "uni-01-e1": {
  "titre": "Choisir sa piste",
  "module": "uni-01",
  "taches": [
   {
    "id": "a",
    "type": "classer",
    "categories": [
     "2D (à plat)",
     "2D isométrique",
     "3D"
    ],
    "elements": [
     "Sauter de banc en banc, vu de côté",
     "Visiter la bibliothèque à la première personne",
     "Organiser la cantine, vue de trois quarts en images",
     "Entrer dans une salle et regarder sous les tables",
     "Un couloir vu exactement d'en haut",
     "Poser des meubles sur des cases en losange"
    ],
    "solution": [
     0,
     2,
     1,
     2,
     0,
     1
    ],
    "points": 3
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Chacun garde la sienne, ça ne change rien",
     "Tout le monde installe exactement la même version",
     "On envoie le projet en photo"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "Universal 3D",
     "Un modèle spécial « isométrique »",
     "Universal 2D"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "d",
    "type": "qcm",
    "choix": [
     "Dans un dossier du disque de l'ordinateur",
     "Dans un dossier synchronisé avec le cloud",
     "Directement sur une vieille clé USB"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "e",
    "type": "ordonner",
    "elements": [
     "Cliquer sur New project",
     "Créer les dossiers Scenes, Scripts, Images…",
     "Installer Unity Hub",
     "Choisir le modèle 2D ou 3D",
     "Ajouter une version LTS de l'éditeur"
    ],
    "ordre": [
     2,
     4,
     0,
     3,
     1
    ],
    "points": 2
   }
  ]
 },
 "uni-01-e2": {
  "titre": "Premiers pas dans l'éditeur",
  "module": "uni-01",
  "taches": [
   {
    "id": "a",
    "type": "etiqueter",
    "schema": "medias/editeur-muet.svg",
    "zones": [
     {
      "id": "h",
      "x": 10,
      "y": 40
     },
     {
      "id": "s",
      "x": 47,
      "y": 32
     },
     {
      "id": "i",
      "x": 86,
      "y": 14.5
     },
     {
      "id": "p",
      "x": 21,
      "y": 91
     },
     {
      "id": "c",
      "x": 62,
      "y": 90
     }
    ],
    "etiquettes": [
     "Hierarchy",
     "Scene",
     "Inspector",
     "Project",
     "Console"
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
    "id": "b",
    "type": "qcm",
    "choix": [
     "Les réglages sont enregistrés",
     "Les réglages sont perdus",
     "L'éditeur demande quoi faire"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "c",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#64748b",
         "ordre": -10
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "GameObject",
       "tag": "Untagged",
       "pos": [
        3,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte",
       "tag": "Untagged",
       "pos": [
        5,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "porte",
         "couleur": "#b45309"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {},
     "scenes": []
    },
    "verifs": [
     {
      "type": "objet",
      "message": "L'objet doit s'appeler Joueur.",
      "nom": "Joueur"
     },
     {
      "type": "regle",
      "message": "Joueur doit porter le tag Player.",
      "objet": "Joueur",
      "prop": "tag",
      "val": "Player"
     },
     {
      "type": "regle",
      "message": "Joueur doit être en X = −4.",
      "objet": "Joueur",
      "prop": "x",
      "val": -4
     },
     {
      "type": "regle",
      "message": "Joueur doit rester posé sur le sol (Y = 0,5).",
      "objet": "Joueur",
      "prop": "y",
      "val": 0.5
     }
    ],
    "points": 4
   }
  ]
 },
 "uni-02-e1": {
  "titre": "Meubler le couloir",
  "module": "uni-02",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#64748b",
         "ordre": -10
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        }
       ],
       "fixe": true
      },
      {
       "id": "c1",
       "nom": "Casier 1",
       "tag": "Untagged",
       "pos": [
        -2,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1.4,
        2,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "casier",
         "couleur": "#60a5fa"
        }
       ],
       "fixe": true
      },
      {
       "id": "c2",
       "nom": "Casier 2",
       "tag": "Untagged",
       "pos": [
        -0.5,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1.4,
        2,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "casier",
         "couleur": "#60a5fa"
        }
       ],
       "fixe": true
      },
      {
       "id": "c3",
       "nom": "Casier 3",
       "tag": "Untagged",
       "pos": [
        1,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1.4,
        2,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "casier",
         "couleur": "#60a5fa"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {},
     "scenes": []
    },
    "verifs": [
     {
      "type": "objet",
      "message": "Il faut un objet vide nommé Casiers.",
      "nom": "Casiers"
     },
     {
      "type": "objet",
      "message": "Casier 1 doit être un enfant de Casiers.",
      "nom": "Casier 1",
      "parent": "Casiers"
     },
     {
      "type": "objet",
      "message": "Casier 2 doit être un enfant de Casiers.",
      "nom": "Casier 2",
      "parent": "Casiers"
     },
     {
      "type": "objet",
      "message": "Casier 3 doit être un enfant de Casiers.",
      "nom": "Casier 3",
      "parent": "Casiers"
     },
     {
      "type": "regle",
      "message": "Porte doit être en X = 5.",
      "objet": "Porte",
      "prop": "x",
      "val": 5
     },
     {
      "type": "regle",
      "message": "Porte doit être en Y = 1.",
      "objet": "Porte",
      "prop": "y",
      "val": 1
     },
     {
      "type": "regle",
      "message": "Porte doit avoir Scale Y = 2.",
      "objet": "Porte",
      "prop": "echy",
      "val": 2
     },
     {
      "type": "regle",
      "message": "Ne déplace pas le Joueur.",
      "objet": "Joueur",
      "prop": "x",
      "val": -5,
      "garde": true
     }
    ],
    "points": 7
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Ils restent sur place",
     "Ils se déplacent aussi de 3",
     "Ils disparaissent"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "c",
    "type": "nombre",
    "attendu": 6,
    "tolerance": 0,
    "points": 1
   }
  ]
 },
 "uni-02-e2": {
  "titre": "Composants et prefabs",
  "module": "uni-02",
  "taches": [
   {
    "id": "a",
    "type": "associer",
    "gauche": [
     "Transform",
     "Sprite Renderer",
     "Collider",
     "Rigidbody",
     "Audio Source"
    ],
    "droite": [
     "Position, rotation, taille",
     "Dessine une image 2D",
     "Forme solide de l'objet",
     "Vitesse et gravité",
     "Joue un son"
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
    "id": "b",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#64748b",
         "ordre": -10
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "t",
       "nom": "Table",
       "tag": "Untagged",
       "pos": [
        -4,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "table",
         "couleur": "#ffffff"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {},
     "scenes": []
    },
    "verifs": [
     {
      "type": "objet",
      "message": "La Table doit exister en prefab (Project › Prefabs).",
      "nom": "Table",
      "prefab": true
     },
     {
      "type": "composant",
      "message": "Le prefab doit garder son Box Collider 2D.",
      "objet": "Table",
      "prefab": true,
      "comp": "BoxCollider2D"
     },
     {
      "type": "joue",
      "message": "Il faut au moins 3 tables dans la scène.",
      "scenario": {
       "duree": 0.1,
       "touches": []
      },
      "attend": [
       {
        "compte": "Table",
        "min": 3
       }
      ]
     }
    ],
    "points": 3
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "Seulement la première",
     "Toutes les tables nées de ce prefab",
     "Aucune : il faut les refaire"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "d",
    "type": "qcm",
    "choix": [
     "Remettre la caméra en Z = −10",
     "Agrandir les images",
     "Réinstaller l'éditeur"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "uni-03-e1": {
  "titre": "Le script qui ne compile pas",
  "module": "uni-03",
  "taches": [
   {
    "id": "a",
    "type": "ordonner",
    "elements": [
     "Update",
     "Awake",
     "LateUpdate",
     "Start"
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
    "id": "b",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 3
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#64748b",
         "ordre": -10
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "h",
       "nom": "HautParleur",
       "tag": "Untagged",
       "pos": [
        0,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bulle",
         "couleur": "#ffffff"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Accueil": "using UnityEngine;\n\npublic class Accueil : MonoBehaviour\n{\n    [SerializeField] private float volume = 0.5;\n\n    void start()\n    {\n        Debug.log(\"Bienvenue à l'école !\");\n        Debug.Log($\"Volume : {volume}\")\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "composant",
      "message": "Pose le script Accueil sur HautParleur (Add Component).",
      "objet": "HautParleur",
      "comp": "Script:Accueil"
     },
     {
      "type": "joue",
      "message": "La Console doit afficher « Bienvenue à l'école ! ».",
      "scenario": {
       "duree": 1,
       "touches": []
      },
      "attend": [
       {
        "console": "Bienvenue à l'école !",
        "n": 1
       }
      ]
     },
     {
      "type": "joue",
      "message": "La Console doit afficher « Volume : … ».",
      "scenario": {
       "duree": 1,
       "touches": []
      },
      "attend": [
       {
        "console": "Volume : "
       }
      ]
     }
    ],
    "points": 3
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "Le script est cassé",
     "L'Inspector affiche toujours 4, et c'est lui qui gagne",
     "Il faut redémarrer l'ordinateur"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "d",
    "type": "qcm",
    "choix": [
     "Rien, c'est pareil",
     "Donner exactement le même nom aux deux",
     "Effacer la classe"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-03-e2": {
  "titre": "Le chariot du concierge",
  "module": "uni-03",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 4.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#64748b",
         "ordre": -10
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "c",
       "nom": "Chariot",
       "tag": "Untagged",
       "pos": [
        -6,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "table",
         "couleur": "#ffffff"
        },
        {
         "t": "Script",
         "nom": "Chariot",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte",
       "tag": "Untagged",
       "pos": [
        6,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "porte",
         "couleur": "#b45309"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Chariot": "using UnityEngine;\n\npublic class Chariot : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 0.04f;\n\n    void Update()\n    {\n        transform.Translate(Vector3.right * vitesse);\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "fps",
      "message": "Le chariot doit avancer pareil à 25 et à 100 images par seconde.",
      "scenario": {
       "duree": 2
      },
      "objet": "Chariot",
      "prop": "x"
     },
     {
      "type": "joue",
      "message": "En 2 secondes, le chariot doit avancer de 6 unités.",
      "scenario": {
       "duree": 2,
       "touches": []
      },
      "attend": [
       {
        "objet": "Chariot",
        "prop": "x",
        "min": -0.3,
        "max": 0.3
       }
      ]
     },
     {
      "type": "champ",
      "message": "Vitesse doit rester réglable dans l'Inspector et valoir 3.",
      "objet": "Chariot",
      "script": "Chariot",
      "champ": "vitesse",
      "val": 3
     }
    ],
    "points": 3
   },
   {
    "id": "b",
    "type": "nombre",
    "attendu": 20,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "c",
    "type": "nombre",
    "attendu": 6,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "d",
    "type": "qcm",
    "choix": [
     "L'objet monte à 2",
     "Une erreur : on change le vecteur entier avec new Vector3(…)",
     "L'objet tourne"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-04-e1": {
  "titre": "Le mur traversé",
  "module": "uni-04",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 4.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Carrelage",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#475569",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "Script",
         "nom": "Joueur",
         "champs": {}
        },
        {
         "t": "Rigidbody2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "m",
       "nom": "Mur",
       "tag": "Untagged",
       "pos": [
        1,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#94a3b8"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Joueur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Joueur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        rb.linearVelocity = bouger.ReadValue<Vector2>() * vitesse;\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "joue",
      "message": "Sans toucher au clavier, le Joueur doit rester sur place (regarde Gravity Scale).",
      "scenario": {
       "duree": 1.5,
       "touches": []
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "y",
        "min": -0.1,
        "max": 0.1
       }
      ]
     },
     {
      "type": "composant",
      "message": "Le Joueur a besoin d'un collider 2D.",
      "objet": "Joueur",
      "comp": "Collider2D"
     },
     {
      "type": "composant",
      "message": "Le Mur a besoin d'un collider 2D.",
      "objet": "Mur",
      "comp": "Collider2D"
     },
     {
      "type": "joue",
      "message": "Le Mur doit arrêter le Joueur.",
      "scenario": {
       "duree": 3,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 3
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": -1,
        "max": 0.7
       }
      ]
     },
     {
      "type": "regle",
      "message": "Le Mur ne doit pas bouger.",
      "objet": "Mur",
      "prop": "x",
      "val": 1,
      "garde": true
     }
    ],
    "points": 4
   },
   {
    "id": "b",
    "type": "classer",
    "categories": [
     "Solide",
     "Zone fantôme"
    ],
    "elements": [
     "Un mur",
     "Une clé à ramasser",
     "La zone « Appuie sur E » devant un casier",
     "Un banc",
     "La ligne d'arrivée",
     "Une porte fermée"
    ],
    "solution": [
     0,
     1,
     1,
     0,
     1,
     0
    ],
    "points": 2
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "La clé est ramassée",
     "Rien du tout",
     "Une erreur rouge s'affiche"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-04-e2": {
  "titre": "La clé et la porte",
  "module": "uni-04",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 4.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Carrelage",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#475569",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D"
        },
        {
         "t": "Rigidbody2D",
         "gravite": 0
        },
        {
         "t": "Script",
         "nom": "Joueur",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "k",
       "nom": "Cle",
       "tag": "Untagged",
       "pos": [
        -2,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "cle",
         "couleur": "#ffffff"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte",
       "tag": "Untagged",
       "pos": [
        2,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "porte",
         "couleur": "#b45309"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "m1",
       "nom": "Mur haut",
       "tag": "Untagged",
       "pos": [
        2,
        2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "m2",
       "nom": "Mur bas",
       "tag": "Untagged",
       "pos": [
        2,
        -2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Joueur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Joueur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        rb.linearVelocity = bouger.ReadValue<Vector2>() * vitesse;\n    }\n}\n",
      "SacADos": "using UnityEngine;\n\npublic class SacADos : MonoBehaviour\n{\n    [SerializeField] private GameObject porte;\n\n    void OnTriggerEnter2D(Collider2D autre)\n    {\n        // Si l'autre objet porte le tag \"Cle\" :\n        //   - détruis-le\n        //   - cache la porte\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "regle",
      "message": "Le collider de la Cle doit être un déclencheur (Is Trigger).",
      "objet": "Cle",
      "prop": "BoxCollider2D.declencheur",
      "val": true
     },
     {
      "type": "regle",
      "message": "La Cle doit porter le tag Cle.",
      "objet": "Cle",
      "prop": "tag",
      "val": "Cle"
     },
     {
      "type": "champ",
      "message": "Sur le Joueur, la case Porte de SacADos doit être reliée à la Porte.",
      "objet": "Joueur",
      "script": "SacADos",
      "champ": "porte",
      "vers": "Porte"
     },
     {
      "type": "joue",
      "message": "Quand le Joueur touche la clé, elle doit disparaître.",
      "scenario": {
       "duree": 1.5,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 1.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Cle",
        "detruit": true
       }
      ]
     },
     {
      "type": "joue",
      "message": "Avec la clé, le Joueur doit pouvoir passer la porte.",
      "scenario": {
       "duree": 3,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 3
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": 2.5
       }
      ]
     },
     {
      "type": "joue",
      "message": "Sans la clé (on passe à côté), la porte doit rester fermée.",
      "scenario": {
       "duree": 5,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 0.42
        },
        {
         "t": "droite",
         "de": 0.45,
         "a": 1.6
        },
        {
         "t": "bas",
         "de": 1.65,
         "a": 2.05
        },
        {
         "t": "droite",
         "de": 2.1,
         "a": 5
        }
       ]
      },
      "attend": [
       {
        "objet": "Porte",
        "prop": "actif",
        "val": true
       },
       {
        "objet": "Joueur",
        "prop": "x",
        "max": 1.2
       }
      ],
      "garde": true
     }
    ],
    "points": 5
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "IsPressed()",
     "WasPressedThisFrame()",
     "ReadValue<Vector2>()"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "InputSystem.actions.FindAction(\"Move\") puis ReadValue<Vector2>().x",
     "Input.GetAxis(\"Move\")",
     "transform.position.x"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "uni-05-e1": {
  "titre": "Vue de dessus : le couloir",
  "module": "uni-05",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Carrelage",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#475569",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "mh",
       "nom": "Mur haut",
       "tag": "Untagged",
       "pos": [
        0,
        3.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "mb",
       "nom": "Mur bas",
       "tag": "Untagged",
       "pos": [
        0,
        -3.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D"
        },
        {
         "t": "Script",
         "nom": "Joueur",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "c",
       "nom": "Casiers",
       "tag": "Untagged",
       "pos": [
        0,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1.5,
        2,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "casier",
         "couleur": "#60a5fa"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Joueur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Joueur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        // 1. Lis la direction demandée (un Vector2)\n        // 2. Donne au Rigidbody une vitesse : direction * vitesse\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "regle",
      "message": "Le Joueur a besoin d'un Rigidbody 2D avec Gravity Scale = 0.",
      "objet": "Joueur",
      "prop": "Rigidbody2D.gravite",
      "val": 0
     },
     {
      "type": "joue",
      "message": "Flèche droite : le Joueur doit avancer vers la droite.",
      "scenario": {
       "duree": 1,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 1
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": -1,
        "max": 1
       }
      ]
     },
     {
      "type": "joue",
      "message": "Flèche haut : le Joueur doit monter.",
      "scenario": {
       "duree": 1,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 1
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "y",
        "min": 1
       }
      ]
     },
     {
      "type": "joue",
      "message": "Quand on lâche tout, le Joueur doit s'arrêter.",
      "scenario": {
       "duree": 2,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 0.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": -3,
        "max": -2
       }
      ]
     },
     {
      "type": "joue",
      "message": "Les murs doivent arrêter le Joueur.",
      "scenario": {
       "duree": 2,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 2
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "y",
        "min": 2,
        "max": 2.6
       }
      ]
     },
     {
      "type": "champ",
      "message": "Vitesse doit valoir 5.",
      "objet": "Joueur",
      "script": "Joueur",
      "champ": "vitesse",
      "val": 5
     }
    ],
    "points": 6
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Filter Mode : Point (no filter)",
     "Order in Layer",
     "Gravity Scale"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "c",
    "type": "nombre",
    "attendu": 32,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "d",
    "type": "qcm",
    "choix": [
     "Donner au joueur un Order in Layer plus grand que celui du sol",
     "Déplacer le joueur vers le haut",
     "Supprimer le sol"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "uni-05-e2": {
  "titre": "Vue de côté : les bancs",
  "module": "uni-05",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        2,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 4.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#64748b",
         "ordre": -10
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "b0",
       "nom": "Banc 1",
       "tag": "Untagged",
       "pos": [
        -1,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        2,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#a16207"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "b1",
       "nom": "Banc 2",
       "tag": "Untagged",
       "pos": [
        2.5,
        2.2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        2,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#a16207"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D"
        },
        {
         "t": "Rigidbody2D"
        },
        {
         "t": "Script",
         "nom": "Saut",
         "champs": {}
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Saut": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Saut : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n    [SerializeField] private float forceSaut = 7f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n    private InputAction sauter;\n    private int solsTouches = 0;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n        sauter = InputSystem.actions.FindAction(\"Jump\");\n    }\n\n    void Update()\n    {\n        float x = bouger.ReadValue<Vector2>().x;\n        rb.linearVelocity = new Vector2(x * vitesse, 0f);\n\n        if (solsTouches > 0 && sauter.WasPressedThisFrame())\n        {\n            // Garde la vitesse horizontale et mets forceSaut en vertical\n        }\n    }\n\n    void OnCollisionEnter2D(Collision2D choc)\n    {\n        if (choc.gameObject.CompareTag(\"Sol\")) solsTouches++;\n    }\n\n    void OnCollisionExit2D(Collision2D choc)\n    {\n        if (choc.gameObject.CompareTag(\"Sol\")) solsTouches--;\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "regle",
      "message": "Le Sol doit porter le tag Sol.",
      "objet": "Sol",
      "prop": "tag",
      "val": "Sol"
     },
     {
      "type": "regle",
      "message": "Banc 1 doit porter le tag Sol.",
      "objet": "Banc 1",
      "prop": "tag",
      "val": "Sol"
     },
     {
      "type": "regle",
      "message": "Banc 2 doit porter le tag Sol.",
      "objet": "Banc 2",
      "prop": "tag",
      "val": "Sol"
     },
     {
      "type": "joue",
      "message": "Espace : l'élève doit décoller.",
      "scenario": {
       "duree": 1.1,
       "touches": [
        {
         "t": "espace",
         "de": 0.4,
         "a": 0.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "y",
        "min": 1.5
       }
      ]
     },
     {
      "type": "joue",
      "message": "Après le saut, il doit retomber sur le sol.",
      "scenario": {
       "duree": 3,
       "touches": [
        {
         "t": "espace",
         "de": 0.4,
         "a": 0.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "y",
        "min": 0.4,
        "max": 0.7
       },
       {
        "objet": "Joueur",
        "prop": "x",
        "min": -5.2,
        "max": -4.8
       },
       {
        "scene": ""
       }
      ],
      "garde": true
     },
     {
      "type": "joue",
      "message": "Espace deux fois de suite : pas de second saut en plein air.",
      "scenario": {
       "duree": 1.3,
       "touches": [
        {
         "t": "espace",
         "de": 0.3,
         "a": 0.4
        },
        {
         "t": "espace",
         "de": 0.8,
         "a": 0.9
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "y",
        "max": 3.2
       }
      ],
      "garde": true
     },
     {
      "type": "joue",
      "message": "Depuis le sol, il doit pouvoir monter sur Banc 1.",
      "scenario": {
       "duree": 2.6,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 0.95
        },
        {
         "t": "espace",
         "de": 0.4,
         "a": 0.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "y",
        "min": 1.6,
        "max": 2
       }
      ]
     }
    ],
    "points": 5
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Pour jouer un son",
     "Pour ne pas sauter en plein vol",
     "Pour aller plus vite"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-05-e3": {
  "titre": "La caméra et le surveillant",
  "module": "uni-05",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        -5,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 3.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Carrelage",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        24,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#475569",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D"
        },
        {
         "t": "Rigidbody2D",
         "gravite": 0
        },
        {
         "t": "Script",
         "nom": "Joueur",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "sv",
       "nom": "Surveillant",
       "tag": "Untagged",
       "pos": [
        0,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "gardien",
         "couleur": "#334155"
        },
        {
         "t": "Script",
         "nom": "Patrouille2D",
         "champs": {
          "points": [],
          "vitesse": 3
         }
        }
       ],
       "fixe": true
      },
      {
       "id": "pa",
       "nom": "PointA",
       "tag": "Untagged",
       "pos": [
        0,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [],
       "fixe": true
      },
      {
       "id": "pb",
       "nom": "PointB",
       "tag": "Untagged",
       "pos": [
        4,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [],
       "fixe": true
      }
     ],
     "scripts": {
      "CameraSuivi": "using UnityEngine;\n\npublic class CameraSuivi : MonoBehaviour\n{\n    [SerializeField] private Transform cible;\n\n    void LateUpdate()\n    {\n        // La caméra se place sur la cible… mais garde son propre z\n        transform.position = cible.position;\n    }\n}\n",
      "Joueur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Joueur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        rb.linearVelocity = bouger.ReadValue<Vector2>() * vitesse;\n    }\n}\n",
      "Patrouille2D": "using UnityEngine;\n\n// PISTES 2D et ISO : un surveillant va d'un point à l'autre, sans fin.\n// Crée des objets vides (PointA, PointB…) et glisse-les dans la liste Points.\npublic class Patrouille2D : MonoBehaviour\n{\n    [SerializeField] private Transform[] points;\n    [SerializeField] private float vitesse = 2f;\n\n    private int numero = 0;\n\n    void Update()\n    {\n        if (points.Length == 0) return;\n\n        Vector3 but = points[numero].position;\n        transform.position = Vector3.MoveTowards(transform.position, but, vitesse * Time.deltaTime);\n\n        if (Vector3.Distance(transform.position, but) < 0.05f)\n        {\n            numero++;\n            if (numero >= points.Length) numero = 0;\n        }\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "champ",
      "message": "La case Cible de CameraSuivi doit être reliée au Joueur.",
      "objet": "Main Camera",
      "script": "CameraSuivi",
      "champ": "cible",
      "vers": "Joueur"
     },
     {
      "type": "joue",
      "message": "La caméra doit suivre le Joueur.",
      "scenario": {
       "duree": 2,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 2
        }
       ]
      },
      "attend": [
       {
        "objet": "Main Camera",
        "prop": "x",
        "min": 2
       }
      ]
     },
     {
      "type": "joue",
      "message": "La caméra doit garder z = −10.",
      "scenario": {
       "duree": 2,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 2
        }
       ]
      },
      "attend": [
       {
        "objet": "Main Camera",
        "prop": "z",
        "val": -10
       },
       {
        "objet": "Main Camera",
        "prop": "x",
        "min": 0
       }
      ]
     },
     {
      "type": "joue",
      "message": "Le Surveillant doit aller jusqu'à PointB…",
      "scenario": {
       "duree": 1.3,
       "touches": []
      },
      "attend": [
       {
        "objet": "Surveillant",
        "prop": "x",
        "min": 3
       }
      ]
     },
     {
      "type": "joue",
      "message": "… puis revenir vers PointA.",
      "scenario": {
       "duree": 2.4,
       "touches": []
      },
      "attend": [
       {
        "objet": "Surveillant",
        "prop": "x",
        "max": 1.5
       },
       {
        "objet": "PointB",
        "prop": "x",
        "val": 4
       },
       {
        "objet": "Main Camera",
        "prop": "x",
        "max": -4.5
       }
      ]
     }
    ],
    "points": 5
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Pour qu'elle bouge après le joueur",
     "Pour aller moins vite",
     "Parce que Update est réservé au joueur"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "uni-06-e1": {
  "titre": "Une classe à la bonne taille",
  "module": "uni-06",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "3d",
    "depart": {
     "objets": [
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        8,
        0.2,
        9
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        3.2,
        1.6,
        -4
       ],
       "rot": [
        8,
        -25,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera"
        }
       ],
       "fixe": true
      },
      {
       "id": "mn",
       "nom": "Mur tableau",
       "tag": "Untagged",
       "pos": [
        0,
        1.5,
        4.5
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        8,
        3,
        0.2
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#e2e8f0"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte",
       "tag": "Untagged",
       "pos": [
        3,
        10,
        4.3
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        9,
        21,
        0.1
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#b45309"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "t",
       "nom": "Tableau",
       "tag": "Untagged",
       "pos": [
        0,
        1.6,
        4.36
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        3.6,
        1.3,
        0.08
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#e2e8f0"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "bu",
       "nom": "Bureau",
       "tag": "Untagged",
       "pos": [
        0,
        0.4,
        2.8
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1.6,
        0.8,
        0.7
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#a16207"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {},
     "scenes": []
    },
    "verifs": [
     {
      "type": "regle",
      "message": "La Porte doit faire 0,9 de large.",
      "objet": "Porte",
      "prop": "echx",
      "val": 0.9
     },
     {
      "type": "regle",
      "message": "La Porte doit faire 2,1 de haut.",
      "objet": "Porte",
      "prop": "echy",
      "val": 2.1
     },
     {
      "type": "regle",
      "message": "La Porte doit toucher le sol : son centre est à la moitié de sa hauteur.",
      "objet": "Porte",
      "prop": "y",
      "val": 1.05
     },
     {
      "type": "objet",
      "message": "Il faut un cube nommé Mur gauche.",
      "nom": "Mur gauche"
     },
     {
      "type": "regle",
      "message": "Mur gauche doit être en X = −4.",
      "objet": "Mur gauche",
      "prop": "x",
      "val": -4
     },
     {
      "type": "regle",
      "message": "Mur gauche doit être en Y = 1,5.",
      "objet": "Mur gauche",
      "prop": "y",
      "val": 1.5
     },
     {
      "type": "regle",
      "message": "Mur gauche doit faire 3 de haut.",
      "objet": "Mur gauche",
      "prop": "echy",
      "val": 3
     },
     {
      "type": "regle",
      "message": "Mur gauche doit faire 9 de long (Scale Z).",
      "objet": "Mur gauche",
      "prop": "echz",
      "val": 9
     },
     {
      "type": "composant",
      "message": "Le Bureau a besoin d'un collider (3D, pas 2D !).",
      "objet": "Bureau",
      "comp": "Collider"
     }
    ],
    "points": 9
   },
   {
    "id": "b",
    "type": "nombre",
    "attendu": 0.9,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "Le modèle est cassé",
     "Son Material ne correspond pas au projet",
     "Il manque un Rigidbody"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-06-e2": {
  "titre": "À la première personne",
  "module": "uni-06",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "3d",
    "depart": {
     "objets": [
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        10,
        0.2,
        10
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "me",
       "nom": "Mur est",
       "tag": "Untagged",
       "pos": [
        5,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.2,
        3,
        10
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#e2e8f0"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "mn",
       "nom": "Mur nord",
       "tag": "Untagged",
       "pos": [
        0,
        1.5,
        5
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        10,
        3,
        0.2
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#e2e8f0"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "tb",
       "nom": "Tableau",
       "tag": "Untagged",
       "pos": [
        4.85,
        1.6,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.08,
        1.3,
        3.6
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#14532d"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -3,
        2,
        0
       ],
       "rot": [
        0,
        90,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "CharacterController"
        },
        {
         "t": "Script",
         "nom": "Marcheur",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        -3,
        6,
        -8
       ],
       "rot": [
        35,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Marcheur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Marcheur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 3f;\n\n    private CharacterController corps;\n    private InputAction bouger;\n    private float chute = 0f;\n\n    void Awake()\n    {\n        corps = GetComponent<CharacterController>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        Vector2 touches = bouger.ReadValue<Vector2>();\n        Vector3 pas = Vector3.right * touches.x + Vector3.forward * touches.y;\n\n        // Le corps tombe : ajoute la gravité à chute\n\n        corps.Move((pas * vitesse + Vector3.up * chute) * Time.deltaTime);\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "objet",
      "message": "Main Camera doit être un enfant du Joueur.",
      "nom": "Main Camera",
      "parent": "Joueur"
     },
     {
      "type": "regle",
      "message": "La caméra doit être à 0,6 au-dessus du centre du Joueur (Y = 0,6).",
      "objet": "Main Camera",
      "prop": "y",
      "val": 0.6
     },
     {
      "type": "regle",
      "message": "Rotation X de la caméra : 0.",
      "objet": "Main Camera",
      "prop": "rotx",
      "val": 0
     },
     {
      "type": "joue",
      "message": "Sans rien toucher, le Joueur doit tomber et se poser sur le sol.",
      "scenario": {
       "duree": 1.5,
       "touches": []
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "y",
        "min": 0.9,
        "max": 1.1
       }
      ]
     },
     {
      "type": "joue",
      "message": "Flèche haut : il doit avancer vers l'est (x augmente), là où il regarde.",
      "scenario": {
       "duree": 1.5,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 1.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": -1
       },
       {
        "objet": "Joueur",
        "prop": "z",
        "min": -0.3,
        "max": 0.3
       }
      ]
     },
     {
      "type": "joue",
      "message": "Le mur est doit l'arrêter.",
      "scenario": {
       "duree": 4,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 4
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": 4,
        "max": 4.6
       }
      ]
     }
    ],
    "points": 6
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Aucune",
     "transform.forward suit la rotation de l'objet, Vector3.forward est toujours le même axe du monde",
     "Vector3.forward est plus rapide"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-06-e3": {
  "titre": "La porte qui tourne",
  "module": "uni-06",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "3d",
    "depart": {
     "objets": [
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        10,
        0.2,
        12
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "m1",
       "nom": "Mur gauche",
       "tag": "Untagged",
       "pos": [
        -2.7,
        1.5,
        1
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        4.5,
        3,
        0.2
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#e2e8f0"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "m2",
       "nom": "Mur droit",
       "tag": "Untagged",
       "pos": [
        2.8,
        1.5,
        1
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        4.5,
        3,
        0.2
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#e2e8f0"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        0,
        1,
        -4
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "CharacterController"
        },
        {
         "t": "Script",
         "nom": "Marcheur",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0.6,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera"
        }
       ],
       "parent": "j",
       "fixe": true
      },
      {
       "id": "g",
       "nom": "Gonds",
       "tag": "Untagged",
       "pos": [
        -0.45,
        0,
        1
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "BoxCollider",
         "taille": [
          4,
          2,
          4
         ]
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte",
       "tag": "Untagged",
       "pos": [
        0.45,
        1.05,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.9,
        2.1,
        0.08
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#b45309"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "parent": "g",
       "fixe": true
      }
     ],
     "scripts": {
      "Marcheur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Marcheur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 3f;\n\n    private CharacterController corps;\n    private InputAction bouger;\n    private float chute = 0f;\n\n    void Awake()\n    {\n        corps = GetComponent<CharacterController>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        Vector2 touches = bouger.ReadValue<Vector2>();\n        Vector3 pas = transform.right * touches.x + transform.forward * touches.y;\n\n        if (corps.isGrounded && chute < 0f) chute = -2f;\n        chute += -9.81f * Time.deltaTime;\n\n        corps.Move((pas * vitesse + Vector3.up * chute) * Time.deltaTime);\n    }\n}\n",
      "Gonds": "using UnityEngine;\n\npublic class Gonds : MonoBehaviour\n{\n    [SerializeField] private float angleOuvert = 90f;\n    [SerializeField] private float degresParSeconde = 180f;\n\n    private bool ouverte = false;\n    private float angle = 0f;\n\n    void OnTriggerEnter(Collider autre)\n    {\n        // Le joueur arrive : ouvre la porte\n    }\n\n    void OnTriggerExit(Collider autre)\n    {\n        // Le joueur s'en va : ferme la porte\n    }\n\n    void Update()\n    {\n        float but = ouverte ? angleOuvert : 0f;\n        angle = Mathf.MoveTowards(angle, but, degresParSeconde * Time.deltaTime);\n        transform.localRotation = Quaternion.Euler(0f, angle, 0f);\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "regle",
      "message": "Le Box Collider de Gonds doit être un déclencheur.",
      "objet": "Gonds",
      "prop": "BoxCollider.declencheur",
      "val": true
     },
     {
      "type": "composant",
      "message": "Le script Gonds doit être posé sur l'objet Gonds.",
      "objet": "Gonds",
      "comp": "Script:Gonds"
     },
     {
      "type": "joue",
      "message": "Quand le Joueur approche, la porte doit s'ouvrir (90°).",
      "scenario": {
       "duree": 2,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 1.1
        }
       ]
      },
      "attend": [
       {
        "objet": "Gonds",
        "prop": "roty",
        "min": 85
       }
      ]
     },
     {
      "type": "joue",
      "message": "Quand il s'éloigne, elle doit se refermer (après s'être ouverte).",
      "scenario": {
       "duree": 2.3,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 1.1
        },
        {
         "t": "bas",
         "de": 1.8,
         "a": 2.3
        }
       ]
      },
      "attend": [
       {
        "objet": "Gonds",
        "prop": "roty",
        "min": 1,
        "max": 80
       }
      ]
     },
     {
      "type": "code",
      "message": "Vérifie le tag Player dans le script.",
      "script": "Gonds",
      "contient": "CompareTag\\s*\\(\\s*\"Player\""
     }
    ],
    "points": 5
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Pour qu'elle tourne autour de son bord et pas de son centre",
     "Pour qu'elle soit plus jolie",
     "Pour que le joueur la voie"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "OnTriggerEnter2D(Collider2D autre)",
     "OnTriggerEnter(Collider autre)",
     "OnTriggerEnter3D(Collider3D autre)"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-07-e1": {
  "titre": "Poser sur la bonne case",
  "module": "uni-07",
  "taches": [
   {
    "id": "a",
    "type": "nombre",
    "attendu": 1,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "b",
    "type": "nombre",
    "attendu": 1.5,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "c",
    "type": "scene",
    "vue": "iso",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        1.3,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 2.2
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_0",
       "nom": "Tuile 0,0",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_1",
       "nom": "Tuile 0,1",
       "tag": "Untagged",
       "pos": [
        -0.5,
        0.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_2",
       "nom": "Tuile 0,2",
       "tag": "Untagged",
       "pos": [
        -1,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_3",
       "nom": "Tuile 0,3",
       "tag": "Untagged",
       "pos": [
        -1.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_4",
       "nom": "Tuile 0,4",
       "tag": "Untagged",
       "pos": [
        -2,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_0",
       "nom": "Tuile 1,0",
       "tag": "Untagged",
       "pos": [
        0.5,
        0.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_1",
       "nom": "Tuile 1,1",
       "tag": "Untagged",
       "pos": [
        0,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_2",
       "nom": "Tuile 1,2",
       "tag": "Untagged",
       "pos": [
        -0.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_3",
       "nom": "Tuile 1,3",
       "tag": "Untagged",
       "pos": [
        -1,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_4",
       "nom": "Tuile 1,4",
       "tag": "Untagged",
       "pos": [
        -1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_0",
       "nom": "Tuile 2,0",
       "tag": "Untagged",
       "pos": [
        1,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_1",
       "nom": "Tuile 2,1",
       "tag": "Untagged",
       "pos": [
        0.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_2",
       "nom": "Tuile 2,2",
       "tag": "Untagged",
       "pos": [
        0,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_3",
       "nom": "Tuile 2,3",
       "tag": "Untagged",
       "pos": [
        -0.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_4",
       "nom": "Tuile 2,4",
       "tag": "Untagged",
       "pos": [
        -1,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_0",
       "nom": "Tuile 3,0",
       "tag": "Untagged",
       "pos": [
        1.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_1",
       "nom": "Tuile 3,1",
       "tag": "Untagged",
       "pos": [
        1,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_2",
       "nom": "Tuile 3,2",
       "tag": "Untagged",
       "pos": [
        0.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_3",
       "nom": "Tuile 3,3",
       "tag": "Untagged",
       "pos": [
        0,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_4",
       "nom": "Tuile 3,4",
       "tag": "Untagged",
       "pos": [
        -0.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_0",
       "nom": "Tuile 4,0",
       "tag": "Untagged",
       "pos": [
        2,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_1",
       "nom": "Tuile 4,1",
       "tag": "Untagged",
       "pos": [
        1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_2",
       "nom": "Tuile 4,2",
       "tag": "Untagged",
       "pos": [
        1,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_3",
       "nom": "Tuile 4,3",
       "tag": "Untagged",
       "pos": [
        0.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_4",
       "nom": "Tuile 4,4",
       "tag": "Untagged",
       "pos": [
        0,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "b",
       "nom": "Bureau",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#a16207"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.5,
          0.5,
          1
         ]
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {},
     "scenes": []
    },
    "verifs": [
     {
      "type": "regle",
      "message": "Le Bureau doit être sur la case (3, 1) : vérifie son X.",
      "objet": "Bureau",
      "prop": "x",
      "val": 1
     },
     {
      "type": "regle",
      "message": "Le Bureau doit être sur la case (3, 1) : vérifie son Y.",
      "objet": "Bureau",
      "prop": "y",
      "val": 1
     },
     {
      "type": "objet",
      "message": "Il faut un bloc nommé Armoire.",
      "nom": "Armoire"
     },
     {
      "type": "regle",
      "message": "L'Armoire doit être sur la case (1, 4) : vérifie son X.",
      "objet": "Armoire",
      "prop": "x",
      "val": -1.5
     },
     {
      "type": "regle",
      "message": "L'Armoire doit être sur la case (1, 4) : vérifie son Y.",
      "objet": "Armoire",
      "prop": "y",
      "val": 1.25
     },
     {
      "type": "composant",
      "message": "L'Armoire doit avoir un Box Collider 2D.",
      "objet": "Armoire",
      "comp": "BoxCollider2D"
     }
    ],
    "points": 6
   },
   {
    "id": "d",
    "type": "qcm",
    "choix": [
     "64",
     "128",
     "32"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-07-e2": {
  "titre": "Marcher sur les losanges",
  "module": "uni-07",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "iso",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        1.55,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 2.4
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_0",
       "nom": "Tuile 0,0",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_1",
       "nom": "Tuile 0,1",
       "tag": "Untagged",
       "pos": [
        -0.5,
        0.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_2",
       "nom": "Tuile 0,2",
       "tag": "Untagged",
       "pos": [
        -1,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_3",
       "nom": "Tuile 0,3",
       "tag": "Untagged",
       "pos": [
        -1.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_4",
       "nom": "Tuile 0,4",
       "tag": "Untagged",
       "pos": [
        -2,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_5",
       "nom": "Tuile 0,5",
       "tag": "Untagged",
       "pos": [
        -2.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_0",
       "nom": "Tuile 1,0",
       "tag": "Untagged",
       "pos": [
        0.5,
        0.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_1",
       "nom": "Tuile 1,1",
       "tag": "Untagged",
       "pos": [
        0,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_2",
       "nom": "Tuile 1,2",
       "tag": "Untagged",
       "pos": [
        -0.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_3",
       "nom": "Tuile 1,3",
       "tag": "Untagged",
       "pos": [
        -1,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_4",
       "nom": "Tuile 1,4",
       "tag": "Untagged",
       "pos": [
        -1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_5",
       "nom": "Tuile 1,5",
       "tag": "Untagged",
       "pos": [
        -2,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_0",
       "nom": "Tuile 2,0",
       "tag": "Untagged",
       "pos": [
        1,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_1",
       "nom": "Tuile 2,1",
       "tag": "Untagged",
       "pos": [
        0.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_2",
       "nom": "Tuile 2,2",
       "tag": "Untagged",
       "pos": [
        0,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_3",
       "nom": "Tuile 2,3",
       "tag": "Untagged",
       "pos": [
        -0.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_4",
       "nom": "Tuile 2,4",
       "tag": "Untagged",
       "pos": [
        -1,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_5",
       "nom": "Tuile 2,5",
       "tag": "Untagged",
       "pos": [
        -1.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_0",
       "nom": "Tuile 3,0",
       "tag": "Untagged",
       "pos": [
        1.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_1",
       "nom": "Tuile 3,1",
       "tag": "Untagged",
       "pos": [
        1,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_2",
       "nom": "Tuile 3,2",
       "tag": "Untagged",
       "pos": [
        0.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_3",
       "nom": "Tuile 3,3",
       "tag": "Untagged",
       "pos": [
        0,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_4",
       "nom": "Tuile 3,4",
       "tag": "Untagged",
       "pos": [
        -0.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_5",
       "nom": "Tuile 3,5",
       "tag": "Untagged",
       "pos": [
        -1,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_0",
       "nom": "Tuile 4,0",
       "tag": "Untagged",
       "pos": [
        2,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_1",
       "nom": "Tuile 4,1",
       "tag": "Untagged",
       "pos": [
        1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_2",
       "nom": "Tuile 4,2",
       "tag": "Untagged",
       "pos": [
        1,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_3",
       "nom": "Tuile 4,3",
       "tag": "Untagged",
       "pos": [
        0.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_4",
       "nom": "Tuile 4,4",
       "tag": "Untagged",
       "pos": [
        0,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_5",
       "nom": "Tuile 4,5",
       "tag": "Untagged",
       "pos": [
        -0.5,
        2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_0",
       "nom": "Tuile 5,0",
       "tag": "Untagged",
       "pos": [
        2.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_1",
       "nom": "Tuile 5,1",
       "tag": "Untagged",
       "pos": [
        2,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_2",
       "nom": "Tuile 5,2",
       "tag": "Untagged",
       "pos": [
        1.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_3",
       "nom": "Tuile 5,3",
       "tag": "Untagged",
       "pos": [
        1,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_4",
       "nom": "Tuile 5,4",
       "tag": "Untagged",
       "pos": [
        0.5,
        2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_5",
       "nom": "Tuile 5,5",
       "tag": "Untagged",
       "pos": [
        0,
        2.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "k1",
       "nom": "Casier 1",
       "tag": "Untagged",
       "pos": [
        1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#3b82f6"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.5,
          0.5,
          1
         ]
        }
       ],
       "fixe": true
      },
      {
       "id": "k2",
       "nom": "Casier 2",
       "tag": "Untagged",
       "pos": [
        1,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#3b82f6"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.5,
          0.5,
          1
         ]
        }
       ],
       "fixe": true
      },
      {
       "id": "k3",
       "nom": "Casier 3",
       "tag": "Untagged",
       "pos": [
        0.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#3b82f6"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.5,
          0.5,
          1
         ]
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -1,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.8,
        0.9,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8",
         "ordre": -20
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.4,
          0.2,
          1
         ]
        },
        {
         "t": "Rigidbody2D",
         "gravite": 0
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "JoueurIso": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class JoueurIso : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 2f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        Vector2 t = bouger.ReadValue<Vector2>();\n        Vector2 direction = t;\n        rb.linearVelocity = direction * vitesse;\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "regle",
      "message": "Le Joueur doit avoir le même Order in Layer que les meubles : 0.",
      "objet": "Joueur",
      "prop": "SpriteRenderer.ordre",
      "val": 0
     },
     {
      "type": "composant",
      "message": "Le script JoueurIso doit être posé sur le Joueur.",
      "objet": "Joueur",
      "comp": "Script:JoueurIso"
     },
     {
      "type": "joue",
      "message": "Flèche droite : il doit aller vers la droite ET monter deux fois moins vite.",
      "scenario": {
       "duree": 0.5,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 0.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": -0.05,
        "max": 0.05,
        "tol": 0.05
       },
       {
        "objet": "Joueur",
        "prop": "y",
        "min": 0.95,
        "max": 1.05
       }
      ]
     },
     {
      "type": "joue",
      "message": "Flèche haut : il doit aller vers la gauche ET monter.",
      "scenario": {
       "duree": 0.25,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 0.25
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": -1.55,
        "max": -1.45
       },
       {
        "objet": "Joueur",
        "prop": "y",
        "min": 0.7,
        "max": 0.8
       }
      ]
     },
     {
      "type": "joue",
      "message": "Les Casiers doivent l'arrêter.",
      "scenario": {
       "duree": 1.6,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 1.6
        }
       ]
      },
      "attend": [
       {
        "objet": "Joueur",
        "prop": "x",
        "min": 0.3,
        "max": 1.2
       }
      ]
     }
    ],
    "points": 5
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Transparency Sort Axis : 0 ; 1 ; 0",
     "Gravity Scale",
     "Pixels Per Unit"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "Sur tout le dessin",
     "Seulement aux pieds",
     "Sur la tête"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-08-e1": {
  "titre": "Trois livres à retrouver",
  "module": "uni-08",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 4.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Carrelage",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#475569",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D"
        },
        {
         "t": "Rigidbody2D",
         "gravite": 0
        },
        {
         "t": "Script",
         "nom": "Joueur",
         "champs": {}
        },
        {
         "t": "Script",
         "nom": "Cartable",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "l1",
       "nom": "Livre 1",
       "tag": "Livre",
       "pos": [
        -2.5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.7,
        0.7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "livre",
         "couleur": "#f87171"
        },
        {
         "t": "BoxCollider2D",
         "declencheur": true
        }
       ],
       "fixe": true
      },
      {
       "id": "l2",
       "nom": "Livre 2",
       "tag": "Livre",
       "pos": [
        0.5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.7,
        0.7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "livre",
         "couleur": "#f87171"
        },
        {
         "t": "BoxCollider2D",
         "declencheur": true
        }
       ],
       "fixe": true
      },
      {
       "id": "l3",
       "nom": "Livre 3",
       "tag": "Livre",
       "pos": [
        3.5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.7,
        0.7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "livre",
         "couleur": "#f87171"
        },
        {
         "t": "BoxCollider2D",
         "declencheur": true
        }
       ],
       "fixe": true
      },
      {
       "id": "ts",
       "nom": "TexteScore",
       "tag": "Untagged",
       "pos": [
        0,
        3.2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "TextMeshProUGUI",
         "texte": "Livres : 0 / 3",
         "couleur": "#ffffff"
        }
       ],
       "fixe": true
      },
      {
       "id": "pv",
       "nom": "Victoire",
       "tag": "Untagged",
       "pos": [
        0,
        -2.6,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "TextMeshProUGUI",
         "texte": "Bravo, cartable complet !",
         "couleur": "#facc15"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Joueur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Joueur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        rb.linearVelocity = bouger.ReadValue<Vector2>() * vitesse;\n    }\n}\n",
      "Cartable": "using UnityEngine;\nusing TMPro;\n\npublic class Cartable : MonoBehaviour\n{\n    [SerializeField] private TMP_Text texteScore;\n    [SerializeField] private GameObject panneauVictoire;\n    [SerializeField] private int total = 3;\n\n    private int livres = 0;\n\n    void Start()\n    {\n        panneauVictoire.SetActive(false);\n        texteScore.text = $\"Livres : {livres} / {total}\";\n    }\n\n    void OnTriggerEnter2D(Collider2D autre)\n    {\n        if (!autre.CompareTag(\"Livre\")) return;\n\n        // 1. Détruis le livre touché\n        // 2. Ajoute 1 à livres\n        // 3. Mets à jour texteScore\n        // 4. Si livres vaut total, montre panneauVictoire\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "champ",
      "message": "La case Texte Score doit être reliée à TexteScore.",
      "objet": "Joueur",
      "script": "Cartable",
      "champ": "texteScore",
      "vers": "TexteScore"
     },
     {
      "type": "champ",
      "message": "La case Panneau Victoire doit être reliée à Victoire.",
      "objet": "Joueur",
      "script": "Cartable",
      "champ": "panneauVictoire",
      "vers": "Victoire"
     },
     {
      "type": "joue",
      "message": "Après un livre, le texte doit afficher « Livres : 1 / 3 ».",
      "scenario": {
       "duree": 0.85,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 0.85
        }
       ]
      },
      "attend": [
       {
        "objet": "TexteScore",
        "prop": "texte",
        "val": "Livres : 1 / 3"
       },
       {
        "compte": "Livre ",
        "min": 2,
        "max": 2
       }
      ]
     },
     {
      "type": "joue",
      "message": "Après deux livres, pas encore de victoire.",
      "scenario": {
       "duree": 1.6,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 1.6
        }
       ]
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": false
       },
       {
        "objet": "TexteScore",
        "prop": "texte",
        "val": "Livres : 2 / 3"
       }
      ]
     },
     {
      "type": "joue",
      "message": "Après trois livres, le panneau Victoire doit apparaître.",
      "scenario": {
       "duree": 2.6,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 2.6
        }
       ]
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": true
       },
       {
        "compte": "Livre ",
        "max": 0
       }
      ]
     }
    ],
    "points": 5
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Time.timeScale est resté à 0",
     "Le PC est trop lent",
     "Le Canvas bloque les touches"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "une erreur de Scale à corriger",
     "normal : il est mesuré en pixels d'écran",
     "un bug de l'éditeur"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-08-e2": {
  "titre": "Du couloir à la cour",
  "module": "uni-08",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 4.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Carrelage",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#475569",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -4,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D"
        },
        {
         "t": "Rigidbody2D",
         "gravite": 0
        },
        {
         "t": "Script",
         "nom": "Joueur",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte cour",
       "tag": "Untagged",
       "pos": [
        4,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "porte",
         "couleur": "#16a34a"
        },
        {
         "t": "BoxCollider2D",
         "declencheur": true
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Joueur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Joueur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        rb.linearVelocity = bouger.ReadValue<Vector2>() * vitesse;\n    }\n}\n",
      "Sortie": "using UnityEngine;\nusing UnityEngine.SceneManagement;\n\npublic class Sortie : MonoBehaviour\n{\n    [SerializeField] private string sceneSuivante = \"Couloir\";\n\n    void OnTriggerEnter2D(Collider2D autre)\n    {\n        if (autre.CompareTag(\"Player\"))\n        {\n            // Charge la scène suivante\n        }\n    }\n}\n"
     },
     "scenes": [
      "Couloir"
     ]
    },
    "verifs": [
     {
      "type": "scene",
      "message": "La scène Cour doit être dans la liste des scènes du jeu.",
      "nom": "Cour"
     },
     {
      "type": "champ",
      "message": "Scene Suivante doit valoir Cour dans l'Inspector.",
      "objet": "Porte cour",
      "script": "Sortie",
      "champ": "sceneSuivante",
      "val": "Cour"
     },
     {
      "type": "joue",
      "message": "Quand le Joueur touche la porte, la scène Cour doit se charger.",
      "scenario": {
       "duree": 3,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 3
        }
       ]
      },
      "attend": [
       {
        "scene": "Cour"
       }
      ]
     },
     {
      "type": "joue",
      "message": "Sans toucher la porte, on reste dans le couloir.",
      "scenario": {
       "duree": 1,
       "touches": []
      },
      "attend": [
       {
        "scene": ""
       }
      ],
      "garde": true
     }
    ],
    "points": 3,
    "scenesProjet": [
     "Menu",
     "Couloir",
     "Cour"
    ]
   },
   {
    "id": "b",
    "type": "qcm",
    "choix": [
     "Il reste à 2",
     "Il est perdu : l'objet et ses variables sont détruits",
     "Il double"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-08-e3": {
  "titre": "Avant la sonnerie",
  "module": "uni-08",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 3
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#64748b",
         "ordre": -10
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "tc",
       "nom": "TexteChrono",
       "tag": "Untagged",
       "pos": [
        0,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "TextMeshProUGUI",
         "texte": "?",
         "couleur": "#ffffff"
        }
       ],
       "fixe": true
      },
      {
       "id": "g",
       "nom": "GameManager",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Script",
         "nom": "Sonnerie",
         "champs": {
          "texte": "@tc"
         }
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Sonnerie": "using UnityEngine;\nusing TMPro;\n\npublic class Sonnerie : MonoBehaviour\n{\n    [SerializeField] private float secondes = 60f;\n    [SerializeField] private TMP_Text texte;\n\n    private float reste;\n    private bool fini = false;\n\n    void Start()\n    {\n        reste = secondes;\n    }\n\n    void Update()\n    {\n        if (fini) return;\n\n        reste -= 1f;\n        if (reste <= 0f)\n        {\n            reste = 0f;\n            Debug.Log(\"Ça sonne !\");\n        }\n        texte.text = Mathf.CeilToInt(reste).ToString();\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "champ",
      "message": "Secondes doit valoir 5.",
      "objet": "GameManager",
      "script": "Sonnerie",
      "champ": "secondes",
      "val": 5
     },
     {
      "type": "joue",
      "message": "Après 2,5 secondes, le texte doit afficher 3.",
      "scenario": {
       "duree": 2.5,
       "touches": []
      },
      "attend": [
       {
        "objet": "TexteChrono",
        "prop": "texte",
        "val": "3"
       }
      ]
     },
     {
      "type": "joue",
      "message": "Après 7 secondes, « Ça sonne ! » doit être affiché une seule fois.",
      "scenario": {
       "duree": 7,
       "touches": []
      },
      "attend": [
       {
        "console": "Ça sonne",
        "n": 1
       },
       {
        "objet": "TexteChrono",
        "prop": "texte",
        "val": "0"
       }
      ]
     }
    ],
    "points": 3
   },
   {
    "id": "b",
    "type": "associer",
    "gauche": [
     "Afficher un texte",
     "Changer de lieu",
     "Jouer un bruitage",
     "Figer le jeu"
    ],
    "droite": [
     "TMP_Text",
     "SceneManager.LoadScene",
     "PlayOneShot",
     "Time.timeScale = 0f"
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
 "uni-09-e1": {
  "titre": "Traducteur d'erreurs",
  "module": "uni-09",
  "taches": [
   {
    "id": "a",
    "type": "associer",
    "gauche": [
     "CS1002: ; expected",
     "CS1513: } expected",
     "CS0103: The name 'vitese' does not exist",
     "UnassignedReferenceException",
     "InvalidOperationException … UnityEngine.Input"
    ],
    "droite": [
     "Point-virgule oublié",
     "Accolade pas refermée",
     "Faute de frappe dans un nom",
     "Case vide dans l'Inspector",
     "Ancien système de touches"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 5
   },
   {
    "id": "b",
    "type": "nombre",
    "attendu": 23,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "La dernière",
     "La première",
     "On efface tout et on recommence"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "d",
    "type": "qcm",
    "choix": [
     "Réécrire tout le script",
     "Mettre un Debug.Log dans la fonction pour voir si elle est appelée",
     "Changer de PC"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-09-e2": {
  "titre": "Le jeu en panne",
  "module": "uni-09",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 4.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Carrelage",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#475569",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D"
        },
        {
         "t": "Rigidbody2D",
         "gravite": 0
        },
        {
         "t": "Script",
         "nom": "Joueur",
         "champs": {
          "vitesse": 0
         }
        },
        {
         "t": "Script",
         "nom": "Sac",
         "champs": {
          "texteScore": "@ts"
         }
        }
       ],
       "fixe": true
      },
      {
       "id": "k1",
       "nom": "Cle 1",
       "tag": "Cle",
       "pos": [
        -2,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "cle",
         "couleur": "#ffffff"
        },
        {
         "t": "BoxCollider2D",
         "declencheur": true
        }
       ],
       "fixe": true
      },
      {
       "id": "k2",
       "nom": "Cle 2",
       "tag": "Untagged",
       "pos": [
        1,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "cle",
         "couleur": "#ffffff"
        },
        {
         "t": "BoxCollider2D",
         "declencheur": true
        }
       ],
       "fixe": true
      },
      {
       "id": "ts",
       "nom": "TexteScore",
       "tag": "Untagged",
       "pos": [
        0,
        3.2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "TextMeshProUGUI",
         "texte": "?",
         "couleur": "#ffffff"
        }
       ],
       "fixe": true
      },
      {
       "id": "pv",
       "nom": "Victoire",
       "tag": "Untagged",
       "pos": [
        0,
        -2.6,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "TextMeshProUGUI",
         "texte": "Toutes les clés !",
         "couleur": "#facc15"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Joueur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Joueur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        rb.linearVelocity = bouger.ReadValue<Vector2>() * vitesse;\n    }\n}\n",
      "Sac": "using UnityEngine;\nusing TMPro;\n\npublic class Sac : MonoBehaviour\n{\n    [SerializeField] private TMP_Text texteScore;\n    [SerializeField] private GameObject panneauVictoire;\n    [SerializeField] private int total = 2;\n\n    private int Cles = 0;\n\n    void Start()\n    {\n        panneauVictoire.SetActive(false);\n        texteScore.text = $\"Clés : {cles} / {total}\";\n    }\n\n    void OnTriggerEnter2D(Collider2D autre)\n    {\n        if (!autre.CompareTag(\"Cle\")) return;\n\n        Destroy(autre.gameObject);\n        cles++\n        texteScore.text = $\"Clés : {cles} / {total}\";\n        if (cles == total) panneauVictoire.SetActive(true);\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "champ",
      "message": "Le Joueur a besoin d'une vitesse supérieure à 0 (entre 3 et 6).",
      "objet": "Joueur",
      "script": "Joueur",
      "champ": "vitesse",
      "min": 3,
      "max": 6
     },
     {
      "type": "regle",
      "message": "Cle 2 n'est pas reconnue : regarde son tag.",
      "objet": "Cle 2",
      "prop": "tag",
      "val": "Cle"
     },
     {
      "type": "champ",
      "message": "Une case de Sac est restée vide.",
      "objet": "Joueur",
      "script": "Sac",
      "champ": "panneauVictoire",
      "vers": "Victoire"
     },
     {
      "type": "joue",
      "message": "En allant à droite, on doit gagner avec 2 clés sur 2.",
      "scenario": {
       "duree": 3,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 3
        }
       ]
      },
      "attend": [
       {
        "objet": "TexteScore",
        "prop": "texte",
        "val": "Clés : 2 / 2"
       },
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": true
       }
      ]
     },
     {
      "type": "joue",
      "message": "Au départ, le panneau Victoire doit être caché.",
      "scenario": {
       "duree": 0.3,
       "touches": []
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": false
       }
      ]
     }
    ],
    "points": 5
   }
  ]
 },
 "uni-09-e3": {
  "titre": "Avant de rendre",
  "module": "uni-09",
  "taches": [
   {
    "id": "a",
    "type": "classer",
    "categories": [
     "À garder",
     "Inutile"
    ],
    "elements": [
     "Assets",
     "Library",
     "ProjectSettings",
     "Temp",
     "Packages",
     "Logs"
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
    "id": "b",
    "type": "ordonner",
    "elements": [
     "Cliquer sur Build",
     "Vérifier la liste des scènes",
     "Tester le jeu sur un autre PC",
     "Ouvrir File > Build Profiles",
     "Choisir la plateforme"
    ],
    "ordre": [
     3,
     1,
     4,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "c",
    "type": "qcm",
    "choix": [
     "Le jeu démarre",
     "Le jeu ne démarre pas : il manque les autres fichiers du dossier",
     "Le jeu démarre sans le son"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "d",
    "type": "qcm",
    "choix": [
     "La veille de la remise",
     "Dès la deuxième semaine, même si le jeu est presque vide",
     "Jamais, le professeur s'en charge"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "e",
    "type": "qcm",
    "choix": [
     "Rien, l'éditeur mélange tout seul",
     "Un conflit : le travail de l'un des deux est perdu",
     "Un jeu deux fois plus rapide"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "uni-10-e1": {
  "titre": "Premier niveau en 2D",
  "module": "uni-10",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "2d",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 4.5
        }
       ],
       "fixe": true
      },
      {
       "id": "sol",
       "nom": "Carrelage",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        14,
        7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol",
         "couleur": "#475569",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D"
        },
        {
         "t": "Rigidbody2D",
         "gravite": 0
        },
        {
         "t": "Script",
         "nom": "Joueur",
         "champs": {}
        },
        {
         "t": "Script",
         "nom": "Mission",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "k",
       "nom": "Cle",
       "tag": "Untagged",
       "pos": [
        -5,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "cle",
         "couleur": "#ffffff"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "m1",
       "nom": "Mur haut",
       "tag": "Untagged",
       "pos": [
        1,
        2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "m2",
       "nom": "Mur bas",
       "tag": "Untagged",
       "pos": [
        1,
        -2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "mur",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte",
       "tag": "Untagged",
       "pos": [
        1,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "porte",
         "couleur": "#b45309"
        }
       ],
       "fixe": true
      },
      {
       "id": "s",
       "nom": "Sortie",
       "tag": "Untagged",
       "pos": [
        5,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "etoile",
         "couleur": "#ffffff"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "v",
       "nom": "Victoire",
       "tag": "Untagged",
       "pos": [
        0,
        -3,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "TextMeshProUGUI",
         "texte": "À l'heure en classe !",
         "couleur": "#facc15"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Joueur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Joueur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 4f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        rb.linearVelocity = bouger.ReadValue<Vector2>() * vitesse;\n    }\n}\n",
      "Mission": "using UnityEngine;\n\npublic class Mission : MonoBehaviour\n{\n    [SerializeField] private GameObject porte;\n    [SerializeField] private GameObject victoire;\n\n    void Start()\n    {\n        victoire.SetActive(false);\n    }\n\n    void OnTriggerEnter2D(Collider2D autre)\n    {\n        // Tag \"Cle\"    : détruis la clé et cache la porte\n        // Tag \"Finish\" : montre le panneau victoire\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "champ",
      "message": "La case Porte de Mission doit être reliée à la Porte.",
      "objet": "Joueur",
      "script": "Mission",
      "champ": "porte",
      "vers": "Porte"
     },
     {
      "type": "champ",
      "message": "La case Victoire de Mission doit être reliée à Victoire.",
      "objet": "Joueur",
      "script": "Mission",
      "champ": "victoire",
      "vers": "Victoire"
     },
     {
      "type": "joue",
      "message": "Au départ, Victoire doit être cachée et la Porte fermée.",
      "scenario": {
       "duree": 0.3,
       "touches": []
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": false
       },
       {
        "objet": "Porte",
        "prop": "actif",
        "val": true
       }
      ]
     },
     {
      "type": "joue",
      "message": "En passant par la clé, la porte s'ouvre et on atteint la sortie : victoire !",
      "scenario": {
       "duree": 4.5,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 0.5
        },
        {
         "t": "bas",
         "de": 0.6,
         "a": 1.1
        },
        {
         "t": "droite",
         "de": 1.2,
         "a": 4.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Cle",
        "detruit": true
       },
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": true
       }
      ]
     },
     {
      "type": "joue",
      "message": "Sans la clé, la porte doit rester fermée et solide.",
      "scenario": {
       "duree": 4.5,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 4.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": false
       },
       {
        "objet": "Cle",
        "detruit": false
       }
      ]
     }
    ],
    "points": 5
   }
  ]
 },
 "uni-10-e2": {
  "titre": "Premier niveau en 3D",
  "module": "uni-10",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "3d",
    "depart": {
     "objets": [
      {
       "id": "sol",
       "nom": "Sol",
       "tag": "Untagged",
       "pos": [
        0,
        -0.1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        6,
        0.2,
        16
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "mg",
       "nom": "Mur gauche",
       "tag": "Untagged",
       "pos": [
        -3,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.2,
        3,
        16
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#e2e8f0"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "md",
       "nom": "Mur droit",
       "tag": "Untagged",
       "pos": [
        3,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.2,
        3,
        16
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#e2e8f0"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "m1",
       "nom": "Cloison gauche",
       "tag": "Untagged",
       "pos": [
        -1.75,
        1.5,
        1
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        2.5,
        3,
        0.2
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#cbd5e1"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "m2",
       "nom": "Cloison droite",
       "tag": "Untagged",
       "pos": [
        1.75,
        1.5,
        1
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        2.5,
        3,
        0.2
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#cbd5e1"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte",
       "tag": "Untagged",
       "pos": [
        0,
        1.05,
        1
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2.1,
        0.12
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#b45309"
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        0,
        1,
        -6
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "CharacterController",
         "rayon": 0.35
        },
        {
         "t": "Script",
         "nom": "Marcheur",
         "champs": {}
        },
        {
         "t": "Script",
         "nom": "Mission",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0,
        0.6,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera"
        }
       ],
       "parent": "j",
       "fixe": true
      },
      {
       "id": "k",
       "nom": "Cle",
       "tag": "Untagged",
       "pos": [
        -2,
        0.9,
        -6
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.35,
        0.35,
        0.35
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#facc15"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "s",
       "nom": "Sortie",
       "tag": "Untagged",
       "pos": [
        0,
        1,
        6
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        2,
        0.3
       ],
       "comps": [
        {
         "t": "MeshRenderer",
         "couleur": "#22c55e"
        },
        {
         "t": "BoxCollider"
        }
       ],
       "fixe": true
      },
      {
       "id": "v",
       "nom": "Victoire",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "TextMeshProUGUI",
         "texte": "À l'heure en classe !",
         "couleur": "#facc15"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "Marcheur": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class Marcheur : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 3f;\n\n    private CharacterController corps;\n    private InputAction bouger;\n    private float chute = 0f;\n\n    void Awake()\n    {\n        corps = GetComponent<CharacterController>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        Vector2 touches = bouger.ReadValue<Vector2>();\n        Vector3 pas = transform.right * touches.x + transform.forward * touches.y;\n\n        if (corps.isGrounded && chute < 0f) chute = -2f;\n        chute += -9.81f * Time.deltaTime;\n\n        corps.Move((pas * vitesse + Vector3.up * chute) * Time.deltaTime);\n    }\n}\n",
      "Mission": "using UnityEngine;\n\npublic class Mission : MonoBehaviour\n{\n    [SerializeField] private GameObject porte;\n    [SerializeField] private GameObject victoire;\n\n    void Start()\n    {\n        victoire.SetActive(false);\n    }\n\n    void OnTriggerEnter(Collider autre)\n    {\n        // Tag \"Cle\"    : détruis la clé et cache la porte\n        // Tag \"Finish\" : montre le panneau victoire\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "champ",
      "message": "La case Porte de Mission doit être reliée à la Porte.",
      "objet": "Joueur",
      "script": "Mission",
      "champ": "porte",
      "vers": "Porte"
     },
     {
      "type": "champ",
      "message": "La case Victoire de Mission doit être reliée à Victoire.",
      "objet": "Joueur",
      "script": "Mission",
      "champ": "victoire",
      "vers": "Victoire"
     },
     {
      "type": "joue",
      "message": "Au départ, Victoire doit être cachée et la Porte fermée.",
      "scenario": {
       "duree": 0.3,
       "touches": []
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": false
       },
       {
        "objet": "Porte",
        "prop": "actif",
        "val": true
       }
      ]
     },
     {
      "type": "joue",
      "message": "En passant par la clé, la porte s'ouvre et on atteint la sortie : victoire !",
      "scenario": {
       "duree": 6.5,
       "touches": [
        {
         "t": "gauche",
         "de": 0,
         "a": 0.7
        },
        {
         "t": "droite",
         "de": 0.8,
         "a": 1.5
        },
        {
         "t": "haut",
         "de": 1.6,
         "a": 6.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Cle",
        "detruit": true
       },
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": true
       }
      ]
     },
     {
      "type": "joue",
      "message": "Sans la clé, la porte doit rester fermée et solide.",
      "scenario": {
       "duree": 6.5,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 6.5
        }
       ]
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": false
       },
       {
        "objet": "Cle",
        "detruit": false
       }
      ]
     }
    ],
    "points": 5
   }
  ]
 },
 "uni-10-e3": {
  "titre": "Premier niveau en 2D isométrique",
  "module": "uni-10",
  "taches": [
   {
    "id": "a",
    "type": "scene",
    "vue": "iso",
    "depart": {
     "objets": [
      {
       "id": "cam",
       "nom": "Main Camera",
       "tag": "MainCamera",
       "pos": [
        0.5,
        1.6,
        -10
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "Camera",
         "taille": 2.6
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_0",
       "nom": "Tuile 0,0",
       "tag": "Untagged",
       "pos": [
        0,
        0,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_1",
       "nom": "Tuile 0,1",
       "tag": "Untagged",
       "pos": [
        -0.5,
        0.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_2",
       "nom": "Tuile 0,2",
       "tag": "Untagged",
       "pos": [
        -1,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_3",
       "nom": "Tuile 0,3",
       "tag": "Untagged",
       "pos": [
        -1.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t0_4",
       "nom": "Tuile 0,4",
       "tag": "Untagged",
       "pos": [
        -2,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_0",
       "nom": "Tuile 1,0",
       "tag": "Untagged",
       "pos": [
        0.5,
        0.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_1",
       "nom": "Tuile 1,1",
       "tag": "Untagged",
       "pos": [
        0,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_2",
       "nom": "Tuile 1,2",
       "tag": "Untagged",
       "pos": [
        -0.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_3",
       "nom": "Tuile 1,3",
       "tag": "Untagged",
       "pos": [
        -1,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t1_4",
       "nom": "Tuile 1,4",
       "tag": "Untagged",
       "pos": [
        -1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_0",
       "nom": "Tuile 2,0",
       "tag": "Untagged",
       "pos": [
        1,
        0.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_1",
       "nom": "Tuile 2,1",
       "tag": "Untagged",
       "pos": [
        0.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_2",
       "nom": "Tuile 2,2",
       "tag": "Untagged",
       "pos": [
        0,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_3",
       "nom": "Tuile 2,3",
       "tag": "Untagged",
       "pos": [
        -0.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t2_4",
       "nom": "Tuile 2,4",
       "tag": "Untagged",
       "pos": [
        -1,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_0",
       "nom": "Tuile 3,0",
       "tag": "Untagged",
       "pos": [
        1.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_1",
       "nom": "Tuile 3,1",
       "tag": "Untagged",
       "pos": [
        1,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_2",
       "nom": "Tuile 3,2",
       "tag": "Untagged",
       "pos": [
        0.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_3",
       "nom": "Tuile 3,3",
       "tag": "Untagged",
       "pos": [
        0,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t3_4",
       "nom": "Tuile 3,4",
       "tag": "Untagged",
       "pos": [
        -0.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_0",
       "nom": "Tuile 4,0",
       "tag": "Untagged",
       "pos": [
        2,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_1",
       "nom": "Tuile 4,1",
       "tag": "Untagged",
       "pos": [
        1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_2",
       "nom": "Tuile 4,2",
       "tag": "Untagged",
       "pos": [
        1,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_3",
       "nom": "Tuile 4,3",
       "tag": "Untagged",
       "pos": [
        0.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t4_4",
       "nom": "Tuile 4,4",
       "tag": "Untagged",
       "pos": [
        0,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_0",
       "nom": "Tuile 5,0",
       "tag": "Untagged",
       "pos": [
        2.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_1",
       "nom": "Tuile 5,1",
       "tag": "Untagged",
       "pos": [
        2,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_2",
       "nom": "Tuile 5,2",
       "tag": "Untagged",
       "pos": [
        1.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_3",
       "nom": "Tuile 5,3",
       "tag": "Untagged",
       "pos": [
        1,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t5_4",
       "nom": "Tuile 5,4",
       "tag": "Untagged",
       "pos": [
        0.5,
        2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t6_0",
       "nom": "Tuile 6,0",
       "tag": "Untagged",
       "pos": [
        3,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t6_1",
       "nom": "Tuile 6,1",
       "tag": "Untagged",
       "pos": [
        2.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t6_2",
       "nom": "Tuile 6,2",
       "tag": "Untagged",
       "pos": [
        2,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t6_3",
       "nom": "Tuile 6,3",
       "tag": "Untagged",
       "pos": [
        1.5,
        2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t6_4",
       "nom": "Tuile 6,4",
       "tag": "Untagged",
       "pos": [
        1,
        2.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t7_0",
       "nom": "Tuile 7,0",
       "tag": "Untagged",
       "pos": [
        3.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t7_1",
       "nom": "Tuile 7,1",
       "tag": "Untagged",
       "pos": [
        3,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t7_2",
       "nom": "Tuile 7,2",
       "tag": "Untagged",
       "pos": [
        2.5,
        2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t7_3",
       "nom": "Tuile 7,3",
       "tag": "Untagged",
       "pos": [
        2,
        2.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#7c8ba1",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "t7_4",
       "nom": "Tuile 7,4",
       "tag": "Untagged",
       "pos": [
        1.5,
        2.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "sol-iso",
         "couleur": "#64748b",
         "ordre": -10
        }
       ],
       "fixe": true
      },
      {
       "id": "m0",
       "nom": "Cloison 0",
       "tag": "Untagged",
       "pos": [
        2,
        1,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.5,
          0.5,
          1
         ]
        }
       ],
       "fixe": true
      },
      {
       "id": "m1",
       "nom": "Cloison 1",
       "tag": "Untagged",
       "pos": [
        1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.5,
          0.5,
          1
         ]
        }
       ],
       "fixe": true
      },
      {
       "id": "m3",
       "nom": "Cloison 3",
       "tag": "Untagged",
       "pos": [
        0.5,
        1.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.5,
          0.5,
          1
         ]
        }
       ],
       "fixe": true
      },
      {
       "id": "m4",
       "nom": "Cloison 4",
       "tag": "Untagged",
       "pos": [
        0,
        2,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#94a3b8"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.5,
          0.5,
          1
         ]
        }
       ],
       "fixe": true
      },
      {
       "id": "p",
       "nom": "Porte",
       "tag": "Untagged",
       "pos": [
        1,
        1.5,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        0.5,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "bloc-iso",
         "couleur": "#b45309"
        }
       ],
       "fixe": true
      },
      {
       "id": "k",
       "nom": "Cle",
       "tag": "Untagged",
       "pos": [
        -1.5,
        1.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.6,
        0.6,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "cle",
         "couleur": "#ffffff"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "s",
       "nom": "Sortie",
       "tag": "Untagged",
       "pos": [
        2.5,
        2.25,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.7,
        0.7,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "etoile",
         "couleur": "#ffffff"
        },
        {
         "t": "BoxCollider2D"
        }
       ],
       "fixe": true
      },
      {
       "id": "j",
       "nom": "Joueur",
       "tag": "Player",
       "pos": [
        -0.5,
        0.75,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        0.8,
        0.9,
        1
       ],
       "comps": [
        {
         "t": "SpriteRenderer",
         "sprite": "eleve",
         "couleur": "#38bdf8"
        },
        {
         "t": "BoxCollider2D",
         "taille": [
          0.4,
          0.2,
          1
         ]
        },
        {
         "t": "Rigidbody2D",
         "gravite": 0
        },
        {
         "t": "Script",
         "nom": "JoueurIso",
         "champs": {}
        },
        {
         "t": "Script",
         "nom": "Mission",
         "champs": {}
        }
       ],
       "fixe": true
      },
      {
       "id": "v",
       "nom": "Victoire",
       "tag": "Untagged",
       "pos": [
        0,
        3.6,
        0
       ],
       "rot": [
        0,
        0,
        0
       ],
       "ech": [
        1,
        1,
        1
       ],
       "comps": [
        {
         "t": "TextMeshProUGUI",
         "texte": "À l'heure en classe !",
         "couleur": "#facc15"
        }
       ],
       "fixe": true
      }
     ],
     "scripts": {
      "JoueurIso": "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class JoueurIso : MonoBehaviour\n{\n    [SerializeField] private float vitesse = 2f;\n\n    private Rigidbody2D rb;\n    private InputAction bouger;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody2D>();\n        bouger = InputSystem.actions.FindAction(\"Move\");\n    }\n\n    void Update()\n    {\n        Vector2 t = bouger.ReadValue<Vector2>();\n        Vector2 direction = new Vector2(t.x - t.y, (t.x + t.y) * 0.5f);\n        rb.linearVelocity = direction * vitesse;\n    }\n}\n",
      "Mission": "using UnityEngine;\n\npublic class Mission : MonoBehaviour\n{\n    [SerializeField] private GameObject porte;\n    [SerializeField] private GameObject victoire;\n\n    void Start()\n    {\n        victoire.SetActive(false);\n    }\n\n    void OnTriggerEnter2D(Collider2D autre)\n    {\n        // Tag \"Cle\"    : détruis la clé et cache la porte\n        // Tag \"Finish\" : montre le panneau victoire\n    }\n}\n"
     },
     "scenes": []
    },
    "verifs": [
     {
      "type": "champ",
      "message": "La case Porte de Mission doit être reliée à la Porte.",
      "objet": "Joueur",
      "script": "Mission",
      "champ": "porte",
      "vers": "Porte"
     },
     {
      "type": "champ",
      "message": "La case Victoire de Mission doit être reliée à Victoire.",
      "objet": "Joueur",
      "script": "Mission",
      "champ": "victoire",
      "vers": "Victoire"
     },
     {
      "type": "joue",
      "message": "Au départ, Victoire doit être cachée et la Porte fermée.",
      "scenario": {
       "duree": 0.3,
       "touches": []
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": false
       },
       {
        "objet": "Porte",
        "prop": "actif",
        "val": true
       }
      ]
     },
     {
      "type": "joue",
      "message": "En passant par la clé, la porte s'ouvre et on atteint la sortie : victoire !",
      "scenario": {
       "duree": 4,
       "touches": [
        {
         "t": "haut",
         "de": 0,
         "a": 0.5
        },
        {
         "t": "bas",
         "de": 0.6,
         "a": 1.1
        },
        {
         "t": "droite",
         "de": 1.2,
         "a": 4
        }
       ]
      },
      "attend": [
       {
        "objet": "Cle",
        "detruit": true
       },
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": true
       }
      ]
     },
     {
      "type": "joue",
      "message": "Sans la clé, la porte doit rester fermée et solide.",
      "scenario": {
       "duree": 4,
       "touches": [
        {
         "t": "droite",
         "de": 0,
         "a": 4
        }
       ]
      },
      "attend": [
       {
        "objet": "Victoire",
        "prop": "actif",
        "val": false
       },
       {
        "objet": "Cle",
        "detruit": false
       }
      ]
     }
    ],
    "points": 5
   }
  ]
 },
 "prj-01-e1": {
  "titre": "Dans quelle phase sommes-nous ?",
  "module": "prj-01",
  "taches": [
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Refaire l'exercice 4 pour s'entraîner",
     "Créer un site pour le club de robotique avant le tournoi de mai",
     "Relever ses messages tous les matins",
     "Mettre à jour l'antivirus chaque semaine"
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
     "1. Préparer",
     "2. Développer",
     "3. Clôturer"
    ],
    "elements": [
     "Écrire le cahier des charges",
     "Programmer le formulaire d'inscription",
     "Présenter le site au club",
     "Répartir les tâches",
     "Noter l'état d'avancement",
     "Discuter de ce qui a fonctionné",
     "Tester le menu dès qu'il est prêt",
     "Demander au club ce dont il a besoin"
    ],
    "solution": [
     0,
     1,
     2,
     0,
     1,
     2,
     1,
     0
    ],
    "points": 4
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Réaliser et tester les pages",
     "Comprendre le besoin du club",
     "Faire le bilan",
     "Établir le planning",
     "Contrôler le site avec le cahier des charges",
     "Écrire le cahier des charges"
    ],
    "ordre": [
     1,
     5,
     3,
     0,
     4,
     2
    ],
    "points": 3
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "À choisir les membres de l'équipe",
     "À rien, il est terminé depuis longtemps",
     "À vérifier que le produit fait ce qui était prévu",
     "À noter les absences"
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
     "La programmer sans rien dire",
     "Recommencer tout le projet",
     "Supprimer le planning",
     "En discuter ensemble, vérifier les délais, puis noter la décision dans le cahier des charges"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   }
  ]
 },
 "prj-01-e2": {
  "titre": "Reconnaître les composantes",
  "module": "prj-01",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Contexte",
     "Objectif final",
     "Public cible",
     "Délais",
     "Limites",
     "Ressources humaines"
    ],
    "droite": [
     "Pourquoi ce projet ?",
     "Quel produit sera livré ?",
     "Pour qui ?",
     "Pour quand ?",
     "Que ne fera-t-on pas ?",
     "Qui travaille, avec quels atouts ?"
    ],
    "paires": [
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
    "id": "c1",
    "type": "classer",
    "categories": [
     "Objectifs",
     "Cadre",
     "Ressources"
    ],
    "elements": [
     "Objectif final",
     "Public cible",
     "Ressources documentaires",
     "Délais",
     "Objectifs opérationnels",
     "Ressources matérielles",
     "Limites",
     "Ressources humaines"
    ],
    "solution": [
     0,
     1,
     2,
     1,
     0,
     2,
     1,
     2
    ],
    "points": 4
   },
   {
    "id": "v1",
    "type": "canevas",
    "nomProjet": "le site du club de robotique",
    "rubriques": [
     {
      "id": "contexte",
      "nom": "Contexte",
      "icone": "🌍",
      "aide": "pourquoi ce projet ?"
     },
     {
      "id": "final",
      "nom": "Objectif final",
      "icone": "🎯",
      "aide": "le produit terminé"
     },
     {
      "id": "public",
      "nom": "Public cible",
      "icone": "👥",
      "aide": "pour qui ?"
     },
     {
      "id": "delais",
      "nom": "Délais",
      "icone": "⏳",
      "aide": "pour quand ?"
     },
     {
      "id": "humaines",
      "nom": "Ressources humaines",
      "icone": "🧑‍🚀",
      "aide": "qui, avec quels atouts ?"
     },
     {
      "id": "materielles",
      "nom": "Ressources matérielles",
      "icone": "🖥️",
      "aide": "matériel et logiciels"
     }
    ],
    "fiches": [
     {
      "id": "f1",
      "texte": "Le club reçoit chaque semaine les mêmes questions sur les horaires"
     },
     {
      "id": "f2",
      "texte": "Un site de cinq pages avec horaires, photos et inscription"
     },
     {
      "id": "f3",
      "texte": "Les élèves de 1re et 2e année et leurs parents"
     },
     {
      "id": "f4",
      "texte": "En ligne avant le tournoi du 12 mai"
     },
     {
      "id": "f5",
      "texte": "Inès dessine, Noé programme, Zoé rédige"
     },
     {
      "id": "f6",
      "texte": "Deux ordinateurs de la salle 204 et un appareil photo"
     },
     {
      "id": "f7",
      "texte": "Il faudra que ce soit bien"
     }
    ],
    "solution": {
     "f1": "contexte",
     "f2": "final",
     "f3": "public",
     "f4": "delais",
     "f5": "humaines",
     "f6": "materielles",
     "f7": ""
    },
    "points": 4
   }
  ]
 },
 "prj-01-e3": {
  "titre": "Ton premier chantier",
  "module": "prj-01",
  "taches": [
   {
    "id": "g1",
    "type": "chantier",
    "nomProjet": "la page d'accueil du club",
    "membres": [
     {
      "id": "ines",
      "nom": "Inès",
      "icone": "👩‍🎨",
      "atouts": [
       "graphisme",
       "rédaction"
      ]
     },
     {
      "id": "noe",
      "nom": "Noé",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation"
      ]
     }
    ],
    "taches": [
     {
      "id": "t",
      "nom": "Rédiger les textes",
      "duree": 1,
      "atout": "rédaction"
     },
     {
      "id": "l",
      "nom": "Dessiner le logo",
      "duree": 1,
      "atout": "graphisme"
     },
     {
      "id": "p",
      "nom": "Programmer la page",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "t"
      ]
     }
    ],
    "seances": 9,
    "evenements": [],
    "points": 5,
    "medailles": {
     "or": 5,
     "argent": 6
    },
    "solution": {
     "tours": [
      {
       "ines": "t",
       "noe": "l"
      },
      {
       "ines": "l",
       "noe": "t"
      },
      {
       "ines": "l",
       "noe": "p"
      },
      {
       "ines": "p",
       "noe": "p"
      },
      {
       "ines": "p"
      }
     ]
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un regard neuf voit des défauts que l'auteur ne remarque plus",
     "Pour que l'auteur puisse partir plus tôt",
     "Parce que l'auteur n'a pas le droit d'ouvrir son fichier",
     "Pour faire durer le projet"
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
     "Elle ne sera jamais terminée",
     "Elle prend plus de temps",
     "Elle n'a pas besoin de test",
     "Elle disparaît du cahier des charges"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "prj-02-e1": {
  "titre": "Pourquoi ? Quoi ?",
  "module": "prj-02",
  "taches": [
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Nous allons programmer une application en C#.",
     "Le projet sera noté sur 20.",
     "L'application affichera l'étagère d'un livre.",
     "Chaque semaine, une dizaine d'élèves ne trouvent pas un livre pourtant présent ; la bibliothécaire passe deux heures à chercher à leur place."
    ],
    "bonnes": [
     3
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Une application qui permet aux élèves de savoir sur quelle étagère se trouve un livre",
     "Travailler sérieusement pendant dix séances",
     "Utiliser un tableau à deux dimensions",
     "Rendre la bibliothèque meilleure"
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
     "Contexte",
     "Objectif final",
     "Choix technique"
    ],
    "elements": [
     "La bibliothécaire perd deux heures par semaine",
     "Une application de recherche de livres pour les élèves",
     "Stocker les titres dans un tableau",
     "Les étagères ont été réorganisées en septembre",
     "Écrire une méthode Chercher()"
    ],
    "solution": [
     0,
     1,
     2,
     0,
     2
    ],
    "points": 3
   },
   {
    "id": "q3",
    "type": "qcm",
    "choix": [
     "C'est trop facile",
     "Ce n'est pas un produit que quelqu'un pourra utiliser",
     "C'est interdit par le règlement",
     "C'est une ressource matérielle"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "prj-02-e2": {
  "titre": "La chasse aux objectifs flous",
  "module": "prj-02",
  "taches": [
   {
    "id": "v1",
    "type": "canevas",
    "nomProjet": "la borne de la cantine",
    "rubriques": [
     {
      "id": "operationnels",
      "nom": "Objectifs opérationnels",
      "icone": "🪜",
      "aide": "les étapes vérifiables"
     }
    ],
    "fiches": [
     {
      "id": "f1",
      "texte": "Le total affiché est égal à la somme des prix"
     },
     {
      "id": "f2",
      "texte": "La borne est agréable"
     },
     {
      "id": "f3",
      "texte": "Une commande vide est refusée avec un message"
     },
     {
      "id": "f4",
      "texte": "L'élève commande en moins de deux minutes"
     },
     {
      "id": "f5",
      "texte": "Le programme est bien écrit"
     },
     {
      "id": "f6",
      "texte": "Chaque commande reçoit un numéro de ticket différent"
     },
     {
      "id": "f7",
      "texte": "Tout le monde sera content"
     }
    ],
    "solution": {
     "f1": "operationnels",
     "f2": "",
     "f3": "operationnels",
     "f4": "operationnels",
     "f5": "",
     "f6": "operationnels",
     "f7": ""
    },
    "points": 4
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "« Le site est lisible »",
     "« Le menu fonctionne »",
     "« Le quiz est assez long »",
     "« Le chargement est rapide »"
    ],
    "droite": [
     "Le texte a une taille d'au moins 16 pixels sur toutes les pages",
     "Chaque lien du menu ouvre la page qui porte son nom",
     "Le quiz contient 30 questions",
     "La page s'affiche en moins de 3 secondes"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 4
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il est trop facile",
     "Il ne parle pas du public",
     "Il mélange plusieurs résultats : il faut en faire trois objectifs",
     "Il n'a aucun défaut"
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
     "Le meilleur score reste affiché après une partie",
     "Le code est moderne",
     "Le joueur perd une vie quand le surveillant le touche",
     "Le personnage est sympathique"
    ],
    "bonnes": [
     0,
     2
    ],
    "points": 2
   }
  ]
 },
 "prj-02-e3": {
  "titre": "Du but aux étapes",
  "module": "prj-02",
  "taches": [
   {
    "id": "v1",
    "type": "canevas",
    "nomProjet": "Quiz des sciences",
    "rubriques": [
     {
      "id": "contexte",
      "nom": "Contexte",
      "icone": "🌍",
      "aide": "pourquoi ce projet ?"
     },
     {
      "id": "final",
      "nom": "Objectif final",
      "icone": "🎯",
      "aide": "le produit terminé"
     },
     {
      "id": "operationnels",
      "nom": "Objectifs opérationnels",
      "icone": "🪜",
      "aide": "les étapes vérifiables"
     }
    ],
    "fiches": [
     {
      "id": "f1",
      "texte": "Un quiz qui aide les élèves de 2e à réviser les sciences"
     },
     {
      "id": "f2",
      "texte": "Le score s'affiche après chaque réponse"
     },
     {
      "id": "f3",
      "texte": "Deux élèves sur trois disent réviser sans savoir s'ils ont compris"
     },
     {
      "id": "f4",
      "texte": "Une mauvaise réponse affiche la correction"
     },
     {
      "id": "f5",
      "texte": "Les professeurs de sciences demandent un outil utilisable à la maison"
     },
     {
      "id": "f6",
      "texte": "Les 30 questions sont tirées dans un ordre différent à chaque partie"
     },
     {
      "id": "f7",
      "texte": "On aimerait avoir une bonne note"
     }
    ],
    "solution": {
     "f1": "final",
     "f2": "operationnels",
     "f3": "contexte",
     "f4": "operationnels",
     "f5": "contexte",
     "f6": "operationnels",
     "f7": ""
    },
    "points": 4
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le logo de l'équipe est en couleurs",
     "L'application démarre avec une musique",
     "Le nom des programmeurs apparaît à la fin",
     "La recherche d'un titre présent affiche son étagère"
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
     "La recherche ignore les majuscules et les minuscules",
     "Les élèves perdent du temps à chercher leurs livres",
     "Vérifier que « astérix » et « ASTÉRIX » donnent la même étagère",
     "Une application qui indique l'étagère d'un livre"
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
 "prj-03-e1": {
  "titre": "Poser le cadre",
  "module": "prj-03",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Public cible",
     "Limites",
     "Délais"
    ],
    "elements": [
     "Les élèves de 1re année",
     "Pas de version en anglais",
     "Prêt pour le 27 mars",
     "Les parents, souvent sur téléphone",
     "Budget de 0 €",
     "Huit séances et deux de marge"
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
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Enfants qui apprennent à lire",
     "Personnes qui voient mal",
     "Professeurs pressés",
     "Joueurs débutants"
    ],
    "droite": [
     "Consignes dites à voix haute et grandes images",
     "Fort contraste et textes agrandissables",
     "Le résultat utile dès le premier écran",
     "Un niveau d'essai sans surveillant"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 4
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 10,
    "tolerance": 0,
    "points": 1,
    "unite": "séances"
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 8,
    "tolerance": 0,
    "points": 1,
    "unite": "séances"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "D'accord, on supprime les tests pour gagner du temps",
     "D'accord, sans changer le planning",
     "C'est hors des limites fixées : on note l'idée pour une prochaine version",
     "On arrête le projet"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "prj-03-e2": {
  "titre": "Ai-je le droit ?",
  "module": "prj-03",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Oui, tel quel",
     "Oui, en citant l'auteur",
     "Non, sans autorisation"
    ],
    "elements": [
     "Un dessin que tu as fait",
     "Une image CC BY",
     "La musique d'un film récent",
     "Un tableau peint en 1650",
     "Une icône CC BY-SA",
     "La photo d'un magazine"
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
    "id": "a1",
    "type": "associer",
    "gauche": [
     "BY",
     "NC",
     "ND",
     "SA"
    ],
    "droite": [
     "Citer l'auteur",
     "Pas d'utilisation commerciale",
     "Pas de modification",
     "Partager sous la même licence"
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
     "Oui, si tu cites l'auteur",
     "Oui, si le jeu est gratuit",
     "Oui, sans condition",
     "Non : ND interdit de diffuser une version modifiée"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "« Couloir », M. Dubois, licence CC BY 4.0, avec l'adresse de la page",
     "Image trouvée sur Internet",
     "Merci au moteur de recherche",
     "Photo : couloir.png"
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
     "Rien, puisque tu as pris la photo",
     "Son accord, et celui de ses parents s'il est trop jeune",
     "Changer la couleur de ses cheveux",
     "Attendre la fin du projet"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "q4",
    "type": "qcm",
    "choix": [
     "Poser sa boisson loin du clavier",
     "Faire une pause pour les yeux toutes les 20 minutes",
     "Copier le projet à un second endroit après chaque séance",
     "Garder une seule version nommée « final »"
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
 "prj-03-e3": {
  "titre": "Faire l'inventaire",
  "module": "prj-03",
  "taches": [
   {
    "id": "v1",
    "type": "canevas",
    "nomProjet": "Panique à la cantine",
    "rubriques": [
     {
      "id": "public",
      "nom": "Public cible",
      "icone": "👥",
      "aide": "pour qui ?"
     },
     {
      "id": "limites",
      "nom": "Limites",
      "icone": "🚧",
      "aide": "ce qu'on ne fera pas"
     },
     {
      "id": "delais",
      "nom": "Délais",
      "icone": "⏳",
      "aide": "pour quand ?"
     },
     {
      "id": "documentaires",
      "nom": "Ressources documentaires",
      "icone": "📚",
      "aide": "cours, aides, médias"
     },
     {
      "id": "humaines",
      "nom": "Ressources humaines",
      "icone": "🧑‍🚀",
      "aide": "qui, avec quels atouts ?"
     },
     {
      "id": "materielles",
      "nom": "Ressources matérielles",
      "icone": "🖥️",
      "aide": "matériel et logiciels"
     }
    ],
    "fiches": [
     {
      "id": "f1",
      "texte": "Enfants de 10 à 12 ans en visite"
     },
     {
      "id": "f2",
      "texte": "Pas de mode à deux joueurs"
     },
     {
      "id": "f3",
      "texte": "Dix séances jusqu'aux portes ouvertes"
     },
     {
      "id": "f4",
      "texte": "Sami programme, Jade dessine, Tom compose les sons"
     },
     {
      "id": "f5",
      "texte": "Documentation du moteur de jeu et cours de C#"
     },
     {
      "id": "f6",
      "texte": "Trois ordinateurs avec le moteur de jeu installé"
     },
     {
      "id": "f7",
      "texte": "La chanson d'un groupe connu, sans autorisation"
     },
     {
      "id": "f8",
      "texte": "Un micro prêté par l'école"
     },
     {
      "id": "f9",
      "texte": "Sons de couverts sous licence libre"
     },
     {
      "id": "f10",
      "texte": "N'importe qui"
     }
    ],
    "solution": {
     "f1": "public",
     "f2": "limites",
     "f3": "delais",
     "f4": "humaines",
     "f5": "documentaires",
     "f6": "materielles",
     "f7": "",
     "f8": "materielles",
     "f9": "documentaires",
     "f10": ""
    },
    "points": 5
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le jour de la présentation",
     "Quand la première tâche est terminée",
     "Pendant la préparation, avant de planifier les tâches",
     "Ce n'est pas nécessaire"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "prj-04-e1": {
  "titre": "Le canevas complet",
  "module": "prj-04",
  "taches": [
   {
    "id": "v1",
    "type": "canevas",
    "nomProjet": "la borne de la cantine",
    "rubriques": [
     {
      "id": "contexte",
      "nom": "Contexte",
      "icone": "🌍",
      "aide": "pourquoi ce projet ?"
     },
     {
      "id": "final",
      "nom": "Objectif final",
      "icone": "🎯",
      "aide": "le produit terminé"
     },
     {
      "id": "operationnels",
      "nom": "Objectifs opérationnels",
      "icone": "🪜",
      "aide": "les étapes vérifiables"
     },
     {
      "id": "public",
      "nom": "Public cible",
      "icone": "👥",
      "aide": "pour qui ?"
     },
     {
      "id": "limites",
      "nom": "Limites",
      "icone": "🚧",
      "aide": "ce qu'on ne fera pas"
     },
     {
      "id": "delais",
      "nom": "Délais",
      "icone": "⏳",
      "aide": "pour quand ?"
     },
     {
      "id": "documentaires",
      "nom": "Ressources documentaires",
      "icone": "📚",
      "aide": "cours, aides, médias"
     },
     {
      "id": "humaines",
      "nom": "Ressources humaines",
      "icone": "🧑‍🚀",
      "aide": "qui, avec quels atouts ?"
     },
     {
      "id": "materielles",
      "nom": "Ressources matérielles",
      "icone": "🖥️",
      "aide": "matériel et logiciels"
     }
    ],
    "fiches": [
     {
      "id": "f1",
      "texte": "La file dure vingt minutes chaque midi"
     },
     {
      "id": "f2",
      "texte": "Une borne qui permet de commander un repas et de recevoir un ticket"
     },
     {
      "id": "f3",
      "texte": "Une commande vide est refusée"
     },
     {
      "id": "f4",
      "texte": "Le total tient compte de la remise de 10 % dès 10 €"
     },
     {
      "id": "f5",
      "texte": "Les élèves et le personnel de l'école"
     },
     {
      "id": "f6",
      "texte": "Pas de paiement en ligne"
     },
     {
      "id": "f7",
      "texte": "Fonctionnelle avant les congés d'hiver"
     },
     {
      "id": "f8",
      "texte": "Liste des plats et des prix fournie par la cantine"
     },
     {
      "id": "f9",
      "texte": "Zoé programme, Noé teste, le cuisinier répond aux questions"
     },
     {
      "id": "f10",
      "texte": "Un écran tactile prêté par l'école"
     },
     {
      "id": "f11",
      "texte": "Une borne vraiment géniale"
     },
     {
      "id": "f12",
      "texte": "Le logo d'une chaîne de restaurants, copié sans demander"
     }
    ],
    "solution": {
     "f1": "contexte",
     "f2": "final",
     "f3": "operationnels",
     "f4": "operationnels",
     "f5": "public",
     "f6": "limites",
     "f7": "delais",
     "f8": "documentaires",
     "f9": "humaines",
     "f10": "materielles",
     "f11": "",
     "f12": ""
    },
    "points": 8
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Elle cherche l'information qui manque avant de commencer",
     "Elle supprime la rubrique",
     "Elle écrit « rien » et passe à la suite",
     "Elle attend la clôture"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   }
  ]
 },
 "prj-04-e2": {
  "titre": "L'inspecteur des cahiers",
  "module": "prj-04",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Public : enfants de 6 ans. Objectif : lire dix pages de règles.",
     "Délai : trois séances. Objectif : huit niveaux.",
     "Limite : ordinateurs seulement. Public : parents sur téléphone.",
     "Objectif : une bande-son. Ressources humaines : personne ne sait en faire."
    ],
    "droite": [
     "Expliquer les règles par une courte animation",
     "Se limiter à un niveau réussi",
     "Rendre les pages lisibles sur petit écran",
     "Utiliser des musiques sous licence libre"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 4
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le mot « adolescents » est interdit",
     "« Agréable » ne se vérifie pas : il faut décrire un essai",
     "Il manque une photo",
     "Tout est parfait"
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
     "À corriger avant de commencer",
     "Sans gravité"
    ],
    "elements": [
     "Aucun délai n'est indiqué",
     "Le titre est écrit en bleu",
     "Deux objectifs se contredisent",
     "Personne n'est inscrit en ressources humaines",
     "Les rubriques sont écrites à la main"
    ],
    "solution": [
     0,
     1,
     0,
     0,
     1
    ],
    "points": 3
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Tous les membres de l'équipe",
     "La personne qui demande le projet",
     "Les concurrents",
     "Les futurs employeurs"
    ],
    "bonnes": [
     0,
     1
    ],
    "points": 2
   }
  ]
 },
 "prj-04-e3": {
  "titre": "Prépare ton propre projet",
  "module": "prj-04",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Convient",
     "À revoir"
    ],
    "elements": [
     "Un jeu dans l'école, avec un niveau et un score",
     "Un système d'exploitation complet",
     "Un site Web pour le club photo",
     "Un exposé oral sur les volcans, sans rien réaliser",
     "Une application qui gère les prêts de la bibliothèque",
     "Un robot humanoïde qui marche et parle"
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
     "Relire pour chercher les contradictions",
     "Écarter ce qui est vague, interdit ou hors sujet",
     "Faire accepter le cahier",
     "Lister toutes les idées",
     "Compléter les rubriques vides",
     "Ranger le reste dans les rubriques"
    ],
    "ordre": [
     3,
     1,
     5,
     4,
     0,
     2
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Prendre la plus compliquée",
     "Faire les deux à moitié",
     "Comparer le besoin, la durée et les ressources de chacune",
     "Laisser décider la personne qui parle le plus fort"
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
     "Dans l'album",
     "Dans le sommatif",
     "Dans la boutique",
     "Dans « Mon projet d'équipe »"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   }
  ]
 },
 "prj-05-e1": {
  "titre": "Qui fait quoi ?",
  "module": "prj-05",
  "taches": [
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Faire le jeu",
     "Le jeu",
     "Programmer l'ouverture de la porte avec trois clés",
     "Que tout fonctionne"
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
     "Objectif opérationnel",
     "Tâche"
    ],
    "elements": [
     "Le score augmente de 10 points par clé",
     "Programmer le calcul du score",
     "Une partie dure moins de cinq minutes",
     "Dessiner le décor de la cantine",
     "Rédiger les règles du jeu"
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
    "id": "p1",
    "type": "espace",
    "points": 4,
    "membres": [
     {
      "id": "sami",
      "nom": "Sami",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation"
      ]
     },
     {
      "id": "jade",
      "nom": "Jade",
      "icone": "👩‍🎨",
      "atouts": [
       "graphisme"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🎧",
      "atouts": [
       "son",
       "programmation",
       "rédaction"
      ]
     }
    ],
    "taches": [
     {
      "id": "plan",
      "nom": "Dessiner le plan de la cantine",
      "duree": 1,
      "atout": "graphisme"
     },
     {
      "id": "perso",
      "nom": "Programmer le déplacement",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "plan"
      ]
     },
     {
      "id": "cles",
      "nom": "Programmer les clés et la porte",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "perso"
      ]
     },
     {
      "id": "sons",
      "nom": "Enregistrer les sons",
      "duree": 1,
      "atout": "son"
     },
     {
      "id": "regles",
      "nom": "Écrire les règles du jeu",
      "duree": 1,
      "atout": "rédaction"
     },
     {
      "id": "decor",
      "nom": "Dessiner le décor",
      "duree": 2,
      "atout": "graphisme",
      "apres": [
       "plan"
      ]
     }
    ],
    "seances": 6,
    "verifs": [
     {
      "type": "attribuees",
      "message": "Chaque tâche doit avoir un responsable."
     },
     {
      "type": "atouts",
      "message": "Un responsable n'a pas l'atout utile à sa tâche."
     },
     {
      "type": "equilibre",
      "message": "La charge est mal répartie : plus d'une séance d'écart.",
      "ecart": 1
     },
     {
      "type": "testeurs",
      "message": "Chaque tâche doit être testée par quelqu'un d'autre que son responsable."
     }
    ],
    "solution": {
     "taches": {
      "plan": {
       "qui": "jade",
       "testeur": "sami",
       "seance": null,
       "etat": "afaire",
       "rappel": null
      },
      "perso": {
       "qui": "sami",
       "testeur": "jade",
       "seance": null,
       "etat": "afaire",
       "rappel": null
      },
      "cles": {
       "qui": "sami",
       "testeur": "tom",
       "seance": null,
       "etat": "afaire",
       "rappel": null
      },
      "sons": {
       "qui": "tom",
       "testeur": "jade",
       "seance": null,
       "etat": "afaire",
       "rappel": null
      },
      "regles": {
       "qui": "tom",
       "testeur": "jade",
       "seance": null,
       "etat": "afaire",
       "rappel": null
      },
      "decor": {
       "qui": "jade",
       "testeur": "tom",
       "seance": null,
       "etat": "afaire",
       "rappel": null
      }
     },
     "journal": []
    },
    "vues": [
     "tableau"
    ],
    "champs": [
     "qui",
     "testeur"
    ],
    "nomProjet": "Panique à la cantine"
   },
   {
    "id": "q2",
    "type": "qcm",
    "choix": [
     "Elle la garde telle quelle",
     "Elle la supprime",
     "Elle la confie à trois responsables",
     "Elle la découpe en plusieurs tâches plus courtes"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   }
  ]
 },
 "prj-05-e2": {
  "titre": "Le planning sans collision",
  "module": "prj-05",
  "taches": [
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 4,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "p1",
    "type": "espace",
    "points": 5,
    "membres": [
     {
      "id": "sami",
      "nom": "Sami",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation"
      ]
     },
     {
      "id": "jade",
      "nom": "Jade",
      "icone": "👩‍🎨",
      "atouts": [
       "graphisme"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🎧",
      "atouts": [
       "son",
       "programmation",
       "rédaction"
      ]
     }
    ],
    "taches": [
     {
      "id": "plan",
      "nom": "Dessiner le plan de la cantine",
      "duree": 1,
      "atout": "graphisme"
     },
     {
      "id": "perso",
      "nom": "Programmer le déplacement",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "plan"
      ]
     },
     {
      "id": "cles",
      "nom": "Programmer les clés et la porte",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "perso"
      ]
     },
     {
      "id": "sons",
      "nom": "Enregistrer les sons",
      "duree": 1,
      "atout": "son"
     },
     {
      "id": "regles",
      "nom": "Écrire les règles du jeu",
      "duree": 1,
      "atout": "rédaction"
     },
     {
      "id": "decor",
      "nom": "Dessiner le décor",
      "duree": 2,
      "atout": "graphisme",
      "apres": [
       "plan"
      ]
     }
    ],
    "seances": 6,
    "verifs": [
     {
      "type": "planifie",
      "message": "Chaque tâche doit avoir une séance de départ."
     },
     {
      "type": "ordre",
      "message": "Une tâche commence avant la fin de celle qu'elle attend."
     },
     {
      "type": "sansChevauchement",
      "message": "Quelqu'un mène deux tâches pendant la même séance."
     },
     {
      "type": "delai",
      "message": "Le travail doit être fini à la séance 5.",
      "max": 5
     }
    ],
    "solution": {
     "taches": {
      "plan": {
       "qui": "jade",
       "testeur": "",
       "seance": 1,
       "etat": "afaire",
       "rappel": null
      },
      "perso": {
       "qui": "sami",
       "testeur": "",
       "seance": 2,
       "etat": "afaire",
       "rappel": null
      },
      "cles": {
       "qui": "tom",
       "testeur": "",
       "seance": 4,
       "etat": "afaire",
       "rappel": null
      },
      "sons": {
       "qui": "tom",
       "testeur": "",
       "seance": 1,
       "etat": "afaire",
       "rappel": null
      },
      "regles": {
       "qui": "tom",
       "testeur": "",
       "seance": 2,
       "etat": "afaire",
       "rappel": null
      },
      "decor": {
       "qui": "jade",
       "testeur": "",
       "seance": 2,
       "etat": "afaire",
       "rappel": null
      }
     },
     "journal": []
    },
    "depart": {
     "taches": {
      "plan": {
       "qui": "jade"
      },
      "perso": {
       "qui": "sami"
      },
      "cles": {
       "qui": "tom"
      },
      "sons": {
       "qui": "tom"
      },
      "regles": {
       "qui": "tom"
      },
      "decor": {
       "qui": "jade"
      }
     },
     "journal": []
    },
    "vues": [
     "gantt"
    ],
    "champs": [
     "seance"
    ],
    "jalons": [
     {
      "seance": 3,
      "nom": "plan et déplacement prêts"
     },
     {
      "seance": 6,
      "nom": "jeu complet"
     }
    ],
    "nomProjet": "Panique à la cantine"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Les clés et la porte sont retardées aussi",
     "Aucune",
     "Les sons sont retardés",
     "Le plan doit être refait"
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
     "À la dernière séance",
     "Au début, pour avoir le temps de réagir",
     "Après la présentation",
     "Nulle part"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "prj-05-e3": {
  "titre": "Chantier : la course aux portes ouvertes",
  "module": "prj-05",
  "taches": [
   {
    "id": "g1",
    "type": "chantier",
    "nomProjet": "Panique à la cantine",
    "membres": [
     {
      "id": "sami",
      "nom": "Sami",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation"
      ]
     },
     {
      "id": "jade",
      "nom": "Jade",
      "icone": "👩‍🎨",
      "atouts": [
       "graphisme"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🎧",
      "atouts": [
       "son",
       "programmation",
       "rédaction"
      ]
     }
    ],
    "taches": [
     {
      "id": "plan",
      "nom": "Dessiner le plan",
      "duree": 1,
      "atout": "graphisme"
     },
     {
      "id": "perso",
      "nom": "Programmer le déplacement",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "plan"
      ]
     },
     {
      "id": "cles",
      "nom": "Programmer les clés",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "perso"
      ]
     },
     {
      "id": "sons",
      "nom": "Enregistrer les sons",
      "duree": 1,
      "atout": "son"
     },
     {
      "id": "decor",
      "nom": "Dessiner le décor",
      "duree": 2,
      "atout": "graphisme",
      "apres": [
       "plan"
      ]
     },
     {
      "id": "regles",
      "nom": "Écrire les règles",
      "duree": 1,
      "atout": "rédaction"
     }
    ],
    "seances": 10,
    "evenements": [
     {
      "seance": 4,
      "type": "absent",
      "qui": "jade",
      "texte": "Jade est malade : elle sera absente à cette séance."
     }
    ],
    "points": 6,
    "medailles": {
     "or": 6,
     "argent": 7
    },
    "solution": {
     "tours": [
      {
       "sami": "plan",
       "jade": "plan",
       "tom": "sons"
      },
      {
       "sami": "sons",
       "jade": "plan",
       "tom": "regles"
      },
      {
       "sami": "perso",
       "jade": "decor",
       "tom": "perso"
      },
      {
       "sami": "regles",
       "tom": "perso"
      },
      {
       "sami": "cles",
       "jade": "decor",
       "tom": "cles"
      },
      {
       "sami": "decor",
       "jade": "cles",
       "tom": "cles"
      }
     ]
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Attendre son retour sans rien faire",
     "Supprimer ses tâches",
     "Réorganiser les tâches de la séance et noter la décision",
     "Lui reprocher le retard"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "prj-06-e1": {
  "titre": "Le tableau dit la vérité",
  "module": "prj-06",
  "taches": [
   {
    "id": "p1",
    "type": "espace",
    "points": 4,
    "membres": [
     {
      "id": "sami",
      "nom": "Sami",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation"
      ]
     },
     {
      "id": "jade",
      "nom": "Jade",
      "icone": "👩‍🎨",
      "atouts": [
       "graphisme"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🎧",
      "atouts": [
       "son",
       "programmation",
       "rédaction"
      ]
     }
    ],
    "taches": [
     {
      "id": "plan",
      "nom": "Dessiner le plan de la cantine",
      "duree": 1,
      "atout": "graphisme"
     },
     {
      "id": "perso",
      "nom": "Programmer le déplacement",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "plan"
      ]
     },
     {
      "id": "cles",
      "nom": "Programmer les clés et la porte",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "perso"
      ]
     },
     {
      "id": "sons",
      "nom": "Enregistrer les sons",
      "duree": 1,
      "atout": "son"
     },
     {
      "id": "regles",
      "nom": "Écrire les règles du jeu",
      "duree": 1,
      "atout": "rédaction"
     },
     {
      "id": "decor",
      "nom": "Dessiner le décor",
      "duree": 2,
      "atout": "graphisme",
      "apres": [
       "plan"
      ]
     }
    ],
    "seances": 6,
    "verifs": [
     {
      "type": "etat",
      "message": "Le plan a été testé et validé.",
      "tache": "plan",
      "etat": "fait"
     },
     {
      "type": "etat",
      "message": "Le déplacement est fini mais pas encore validé.",
      "tache": "perso",
      "etat": "entest"
     },
     {
      "type": "etat",
      "message": "Les sons ont été validés.",
      "tache": "sons",
      "etat": "fait"
     },
     {
      "type": "etat",
      "message": "Le décor est en train d'être dessiné.",
      "tache": "decor",
      "etat": "encours"
     },
     {
      "type": "etat",
      "message": "Personne n'a commencé les clés.",
      "tache": "cles",
      "etat": "afaire",
      "garde": true
     },
     {
      "type": "etat",
      "message": "Personne n'a commencé les règles.",
      "tache": "regles",
      "etat": "afaire",
      "garde": true
     }
    ],
    "solution": {
     "taches": {
      "plan": {
       "qui": "jade",
       "testeur": "sami",
       "seance": 1,
       "etat": "fait",
       "rappel": null
      },
      "perso": {
       "qui": "sami",
       "testeur": "tom",
       "seance": 2,
       "etat": "entest",
       "rappel": null
      },
      "cles": {
       "qui": "tom",
       "testeur": "sami",
       "seance": 4,
       "etat": "afaire",
       "rappel": null
      },
      "sons": {
       "qui": "tom",
       "testeur": "jade",
       "seance": 1,
       "etat": "fait",
       "rappel": null
      },
      "regles": {
       "qui": "tom",
       "testeur": "jade",
       "seance": 5,
       "etat": "afaire",
       "rappel": null
      },
      "decor": {
       "qui": "jade",
       "testeur": "sami",
       "seance": 2,
       "etat": "encours",
       "rappel": null
      }
     },
     "journal": []
    },
    "depart": {
     "taches": {
      "plan": {
       "qui": "jade",
       "testeur": "sami",
       "seance": 1
      },
      "perso": {
       "qui": "sami",
       "testeur": "tom",
       "seance": 2
      },
      "cles": {
       "qui": "tom",
       "testeur": "sami",
       "seance": 4
      },
      "sons": {
       "qui": "tom",
       "testeur": "jade",
       "seance": 1
      },
      "regles": {
       "qui": "tom",
       "testeur": "jade",
       "seance": 5
      },
      "decor": {
       "qui": "jade",
       "testeur": "sami",
       "seance": 2
      }
     },
     "journal": []
    },
    "vues": [
     "tableau"
    ],
    "champs": [
     "etat"
    ],
    "nomProjet": "Panique à la cantine"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 25,
    "tolerance": 0,
    "points": 1,
    "unite": "%"
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 65,
    "tolerance": 0,
    "points": 1,
    "unite": "%"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Elle passe dans « Fait »",
     "Elle revient dans « En cours », avec une note",
     "Elle est supprimée",
     "Elle reste là jusqu'à la fin"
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
     "En commencer une cinquième",
     "Tout mettre dans « Fait »",
     "En finir une avant d'en commencer une autre",
     "Changer d'équipe"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "prj-06-e2": {
  "titre": "Le journal de bord",
  "module": "prj-06",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Utile",
     "À préciser"
    ],
    "elements": [
     "« Le score reste à 0 quand on ramasse la 2e clé »",
     "« Ça ne marche pas »",
     "« Sons : 4 sur 6 enregistrés »",
     "« On a bien avancé »",
     "« Décision : un seul niveau, pour tenir le délai »"
    ],
    "solution": [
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
     "« Porte dessinée par M. Dubois, licence CC BY »",
     "« 3 enfants sur 5 n'ont pas compris la règle des clés »",
     "« Déplacement fini, décor à moitié »",
     "« Nous gardons un seul niveau »"
    ],
    "droite": [
     "Source utilisée",
     "Résultat d'un test",
     "État d'avancement",
     "Décision de l'équipe"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 4
   },
   {
    "id": "p1",
    "type": "espace",
    "points": 4,
    "membres": [
     {
      "id": "sami",
      "nom": "Sami",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation"
      ]
     },
     {
      "id": "jade",
      "nom": "Jade",
      "icone": "👩‍🎨",
      "atouts": [
       "graphisme"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🎧",
      "atouts": [
       "son",
       "programmation",
       "rédaction"
      ]
     }
    ],
    "taches": [
     {
      "id": "plan",
      "nom": "Dessiner le plan de la cantine",
      "duree": 1,
      "atout": "graphisme"
     },
     {
      "id": "perso",
      "nom": "Programmer le déplacement",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "plan"
      ]
     },
     {
      "id": "cles",
      "nom": "Programmer les clés et la porte",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "perso"
      ]
     },
     {
      "id": "sons",
      "nom": "Enregistrer les sons",
      "duree": 1,
      "atout": "son"
     },
     {
      "id": "regles",
      "nom": "Écrire les règles du jeu",
      "duree": 1,
      "atout": "rédaction"
     },
     {
      "id": "decor",
      "nom": "Dessiner le décor",
      "duree": 2,
      "atout": "graphisme",
      "apres": [
       "plan"
      ]
     }
    ],
    "seances": 6,
    "verifs": [
     {
      "type": "rappel",
      "message": "Il manque le rappel des clés, à la séance 3 au plus tard.",
      "tache": "cles",
      "min": 1,
      "max": 3
     },
     {
      "type": "rappel",
      "message": "Il manque le rappel des règles à la séance 3.",
      "tache": "regles",
      "min": 3,
      "max": 3
     },
     {
      "type": "note",
      "message": "Il manque une note « Problème rencontré » sur la tâche B, d'au moins 20 caractères.",
      "genre": "probleme",
      "tache": "perso",
      "longueur": 20
     },
     {
      "type": "note",
      "message": "Il manque un état d'avancement d'au moins 20 caractères.",
      "genre": "avancement",
      "longueur": 20
     }
    ],
    "solution": {
     "taches": {
      "plan": {
       "qui": "jade",
       "testeur": "sami",
       "seance": 1,
       "etat": "fait",
       "rappel": null
      },
      "perso": {
       "qui": "sami",
       "testeur": "tom",
       "seance": 2,
       "etat": "encours",
       "rappel": null
      },
      "cles": {
       "qui": "tom",
       "testeur": "sami",
       "seance": 4,
       "etat": "afaire",
       "rappel": 3
      },
      "sons": {
       "qui": "tom",
       "testeur": "jade",
       "seance": 1,
       "etat": "fait",
       "rappel": null
      },
      "regles": {
       "qui": "tom",
       "testeur": "jade",
       "seance": 5,
       "etat": "afaire",
       "rappel": 3
      },
      "decor": {
       "qui": "jade",
       "testeur": "sami",
       "seance": 2,
       "etat": "encours",
       "rappel": null
      }
     },
     "journal": [
      {
       "genre": "probleme",
       "tache": "perso",
       "texte": "Le personnage traverse le mur du fond de la cantine."
      },
      {
       "genre": "avancement",
       "tache": "",
       "texte": "Plan et sons faits, déplacement en cours, décor à moitié."
      }
     ]
    },
    "depart": {
     "taches": {
      "plan": {
       "qui": "jade",
       "testeur": "sami",
       "seance": 1,
       "etat": "fait"
      },
      "perso": {
       "qui": "sami",
       "testeur": "tom",
       "seance": 2,
       "etat": "encours"
      },
      "cles": {
       "qui": "tom",
       "testeur": "sami",
       "seance": 4
      },
      "sons": {
       "qui": "tom",
       "testeur": "jade",
       "seance": 1,
       "etat": "fait"
      },
      "regles": {
       "qui": "tom",
       "testeur": "jade",
       "seance": 5
      },
      "decor": {
       "qui": "jade",
       "testeur": "sami",
       "seance": 2,
       "etat": "encours"
      }
     },
     "journal": []
    },
    "vues": [
     "gantt",
     "journal"
    ],
    "champs": [
     "rappel"
    ],
    "aujourdhui": 3,
    "nomProjet": "Panique à la cantine"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Pour remplir le disque",
     "Pour montrer qu'on a beaucoup travaillé",
     "Parce que les fichiers récents sont interdits",
     "Pour revenir en arrière si une modification casse tout"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   }
  ]
 },
 "prj-06-e3": {
  "titre": "Chantier : la semaine des imprévus",
  "module": "prj-06",
  "taches": [
   {
    "id": "g1",
    "type": "chantier",
    "nomProjet": "la borne de la cantine",
    "membres": [
     {
      "id": "zoe",
      "nom": "Zoé",
      "icone": "👩‍💻",
      "atouts": [
       "programmation"
      ]
     },
     {
      "id": "noe",
      "nom": "Noé",
      "icone": "🧑‍🎨",
      "atouts": [
       "graphisme",
       "programmation"
      ]
     },
     {
      "id": "ines",
      "nom": "Inès",
      "icone": "👩‍🏫",
      "atouts": [
       "rédaction"
      ]
     }
    ],
    "taches": [
     {
      "id": "menu",
      "nom": "Rédiger la liste des plats",
      "duree": 1,
      "atout": "rédaction"
     },
     {
      "id": "ecran",
      "nom": "Dessiner les écrans",
      "duree": 1,
      "atout": "graphisme"
     },
     {
      "id": "panier",
      "nom": "Programmer le panier",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "menu"
      ]
     },
     {
      "id": "ticket",
      "nom": "Programmer le ticket",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "panier"
      ]
     },
     {
      "id": "aide",
      "nom": "Écrire le mode d'emploi",
      "duree": 2,
      "atout": "rédaction",
      "apres": [
       "ecran"
      ]
     }
    ],
    "seances": 12,
    "evenements": [
     {
      "seance": 3,
      "type": "absent",
      "qui": "zoe",
      "texte": "Zoé participe à un tournoi : elle est absente à cette séance."
     },
     {
      "seance": 5,
      "type": "retour",
      "tache": "panier",
      "plus": 2,
      "texte": "Le cuisinier demande une remise : le panier demande une séance de travail en plus."
     }
    ],
    "points": 6,
    "medailles": {
     "or": 8,
     "argent": 9
    },
    "solution": {
     "tours": [
      {
       "zoe": "menu",
       "noe": "ecran",
       "ines": "menu"
      },
      {
       "zoe": "ecran",
       "noe": "menu",
       "ines": "menu"
      },
      {
       "noe": "panier",
       "ines": "aide"
      },
      {
       "zoe": "panier",
       "noe": "panier",
       "ines": "aide"
      },
      {
       "zoe": "panier",
       "noe": "aide",
       "ines": "panier"
      },
      {
       "zoe": "panier",
       "ines": "panier"
      },
      {
       "zoe": "ticket",
       "noe": "ticket",
       "ines": "ticket"
      },
      {
       "noe": "ticket",
       "ines": "ticket"
      }
     ]
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Réduire un objectif secondaire avec l'accord du demandeur",
     "Supprimer tous les tests",
     "Cacher le retard au professeur",
     "Utiliser la marge prévue"
    ],
    "bonnes": [
     0,
     3
    ],
    "points": 2
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Elle modifie le planning",
     "Il explique le problème à la réunion éclair",
     "Elle note la décision dans le journal",
     "L'équipe cherche une solution ensemble"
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
 "prj-07-e1": {
  "titre": "Testeur de la borne",
  "module": "prj-07",
  "taches": [
   {
    "id": "r1",
    "type": "recette",
    "nomProjet": "la borne de la cantine",
    "produit": {
     "type": "borne",
     "titre": "La borne de la cantine",
     "articles": [
      {
       "icone": "🥪",
       "nom": "Sandwich",
       "prix": 3.5
      },
      {
       "icone": "🥤",
       "nom": "Jus de fruits",
       "prix": 1.2,
       "calcul": 1.5
      },
      {
       "icone": "🍎",
       "nom": "Fruit",
       "prix": 0.8
      }
     ],
     "remise": {
      "seuil": 10,
      "taux": 10
     },
     "max": 5,
     "refuseVide": false,
     "annule": true,
     "ticket": 41,
     "pas": 1
    },
    "criteres": [
     {
      "id": "k1",
      "texte": "Le total affiché est la somme exacte des prix."
     },
     {
      "id": "k2",
      "texte": "Dès 10 €, une remise de 10 % est appliquée."
     },
     {
      "id": "k3",
      "texte": "On ne peut pas commander plus de 5 exemplaires du même article."
     },
     {
      "id": "k4",
      "texte": "Une commande vide est refusée avec un message."
     },
     {
      "id": "k5",
      "texte": "« Tout annuler » remet toutes les quantités à 0."
     },
     {
      "id": "k6",
      "texte": "Chaque commande reçoit un numéro de ticket différent."
     }
    ],
    "constats": [
     "Un jus de fruits seul compte 1,50 € au lieu de 1,20 €.",
     "Un ticket est donné alors que le panier est vide.",
     "La remise n'est jamais appliquée.",
     "On peut commander 6 fruits.",
     "Deux commandes ont le même numéro."
    ],
    "solution": {
     "k1": {
      "v": "non",
      "c": 0
     },
     "k2": {
      "v": "ok",
      "c": null
     },
     "k3": {
      "v": "ok",
      "c": null
     },
     "k4": {
      "v": "non",
      "c": 1
     },
     "k5": {
      "v": "ok",
      "c": null
     },
     "k6": {
      "v": "ok",
      "c": null
     }
    },
    "points": 6
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 10.8,
    "tolerance": 0,
    "points": 1,
    "unite": "€"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Commander 2 exemplaires",
     "Commander un article de chaque sorte",
     "Commander 5 exemplaires, puis essayer d'en ajouter un 6e",
     "Lire le programme"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "prj-07-e2": {
  "titre": "Testeur du jeu",
  "module": "prj-07",
  "taches": [
   {
    "id": "r1",
    "type": "recette",
    "nomProjet": "Panique à la cantine",
    "produit": {
     "type": "jeu",
     "plan": [
      "#########",
      "#J..C...#",
      "#.##.##.#",
      "#...S...#",
      "#.##.##.#",
      "#C..C..P#",
      "#########"
     ],
     "cles": 2,
     "annonce": 3,
     "points": 10,
     "vies": 3,
     "victoire": "Gagné ! Tu as quitté la cantine.",
     "garde": 20
    },
    "criteres": [
     {
      "id": "k1",
      "texte": "La porte ne s'ouvre qu'avec 3 clés."
     },
     {
      "id": "k2",
      "texte": "Chaque clé rapporte 10 points."
     },
     {
      "id": "k3",
      "texte": "Le joueur perd une vie quand le surveillant le touche."
     },
     {
      "id": "k4",
      "texte": "Les quatre directions répondent correctement."
     },
     {
      "id": "k5",
      "texte": "« Nouvelle partie » remet le score à 0."
     },
     {
      "id": "k6",
      "texte": "Un message de victoire apparaît à la sortie."
     }
    ],
    "constats": [
     "La porte s'ouvre déjà avec 2 clés.",
     "Une clé rapporte 5 points.",
     "La nouvelle partie commence avec 20 points.",
     "Le bouton du haut fait descendre le personnage.",
     "Le surveillant traverse les murs."
    ],
    "solution": {
     "k1": {
      "v": "non",
      "c": 0
     },
     "k2": {
      "v": "ok",
      "c": null
     },
     "k3": {
      "v": "ok",
      "c": null
     },
     "k4": {
      "v": "ok",
      "c": null
     },
     "k5": {
      "v": "non",
      "c": 2
     },
     "k6": {
      "v": "ok",
      "c": null
     }
    },
    "points": 6
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "« La porte ne s'ouvre qu'avec 3 clés »",
     "« Le joueur perd une vie »",
     "« Le score repart à 0 »"
    ],
    "droite": [
     "Tenter de sortir avec 2 clés, puis avec 3",
     "Se laisser toucher et compter les cœurs",
     "Marquer des points, puis recommencer une partie"
    ],
    "paires": [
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
     "« La porte est nulle »",
     "« Il y a un bug quelque part »",
     "« J'ai perdu »",
     "« Avec 2 clés ramassées, la porte s'ouvre et la partie est gagnée »"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   }
  ]
 },
 "prj-07-e3": {
  "titre": "Le contrôle du projet entier",
  "module": "prj-07",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Planification",
     "Répartition des tâches",
     "État d'avancement",
     "Ressources matérielles"
    ],
    "elements": [
     "Le jeu a été livré deux séances trop tard",
     "Sami a fait 7 séances de travail, Tom 2",
     "Le journal n'a plus été rempli après la séance 4",
     "Le micro n'était pas réservé",
     "La marge a suffi pour absorber une absence",
     "Le tableau était mis à jour à chaque séance"
    ],
    "solution": [
     0,
     1,
     2,
     3,
     0,
     2
    ],
    "points": 4
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Objectifs opérationnels",
     "Planification",
     "Répartition des tâches",
     "État d'avancement"
    ],
    "droite": [
     "La fiche de contrôle du produit",
     "Le diagramme de Gantt comparé aux dates réelles",
     "Le nombre de séances de travail par membre",
     "Le journal de bord"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 4
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Elle le dit clairement et explique ce qui manque",
     "Elle l'efface du cahier des charges",
     "Elle espère que personne ne le remarquera",
     "Elle annule la présentation"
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
     "Noter le verdict et le constat",
     "Les transformer en critères",
     "Corriger, puis refaire l'essai",
     "Reprendre les objectifs du cahier des charges",
     "Essayer le produit"
    ],
    "ordre": [
     3,
     1,
     4,
     0,
     2
    ],
    "points": 2
   }
  ]
 },
 "prj-08-e1": {
  "titre": "À qui parles-tu ?",
  "module": "prj-08",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Le jury est dans la salle et veut voir le jeu fonctionner",
     "La borne sera utilisée sans personne pour aider",
     "Le correspondant étranger regardera quand il aura le temps",
     "Les visiteurs passent dix secondes devant le stand",
     "Le site du club doit proposer le jeu au téléchargement"
    ],
    "droite": [
     "Démonstration en direct",
     "Notice d'utilisation",
     "Vidéo courte",
     "Affiche",
     "Page Web"
    ],
    "paires": [
     0,
     1,
     2,
     3,
     4
    ],
    "points": 5
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Le bilan",
     "La démonstration du produit",
     "Les questions du public",
     "Le besoin de départ",
     "Le déroulement du projet"
    ],
    "ordre": [
     3,
     1,
     4,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Avoir écrit un long texte",
     "Avoir préparé des captures d'écran ou une courte vidéo",
     "Avoir invité moins de monde",
     "Avoir choisi une belle police"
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
     "À garder",
     "À éviter"
    ],
    "elements": [
     "Montrer le jeu dès la première minute",
     "Lire quinze lignes de programme",
     "Faire jouer un volontaire",
     "Projeter un paragraphe entier",
     "Expliquer les règles avec des images"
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
 "prj-08-e2": {
  "titre": "Le bilan et le diaporama",
  "module": "prj-08",
  "taches": [
   {
    "id": "v1",
    "type": "canevas",
    "nomProjet": "Panique à la cantine",
    "rubriques": [
     {
      "id": "plus",
      "nom": "Ce qui a fonctionné",
      "icone": "👍",
      "aide": "un fait précis"
     },
     {
      "id": "moins",
      "nom": "Ce qui devrait être amélioré",
      "icone": "🔧",
      "aide": "un défaut du produit ou de la méthode"
     },
     {
      "id": "idee",
      "nom": "Prochaine version",
      "icone": "💡",
      "aide": "une idée hors du cahier actuel"
     }
    ],
    "fiches": [
     {
      "id": "f1",
      "texte": "La réunion de cinq minutes a évité deux doublons"
     },
     {
      "id": "f2",
      "texte": "Le planning ne comptait aucune marge pour les tests"
     },
     {
      "id": "f3",
      "texte": "4 enfants sur 5 ont fini le niveau sans aide"
     },
     {
      "id": "f4",
      "texte": "Prévoir un mode à deux joueurs"
     },
     {
      "id": "f5",
      "texte": "Les sources des sons ont été notées trop tard"
     },
     {
      "id": "f6",
      "texte": "Jade n'est pas douée"
     },
     {
      "id": "f7",
      "texte": "C'était sympa"
     }
    ],
    "solution": {
     "f1": "plus",
     "f2": "moins",
     "f3": "plus",
     "f4": "idee",
     "f5": "moins",
     "f6": "",
     "f7": ""
    },
    "points": 4
   },
   {
    "id": "d1",
    "type": "diaporama",
    "points": 4,
    "depart": {
     "theme": "neutre",
     "diapos": [
      {
       "disp": "titre",
       "titre": "Panique à la cantine",
       "sousTitre": "Sami, Jade et Tom"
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
      "message": "La deuxième diapositive doit s'appeler « Notre bilan ».",
      "diapo": 1,
      "texte": "Notre bilan"
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Tests croisés réussis ».",
      "texte": "Tests croisés réussis",
      "niv": 0
     },
     {
      "type": "puce",
      "message": "Il manque la puce « Marge trop courte ».",
      "texte": "Marge trop courte",
      "niv": 0
     },
     {
      "type": "titreDiapo",
      "message": "La première diapositive doit garder son titre.",
      "diapo": 0,
      "texte": "Panique à la cantine",
      "garde": true
     }
    ]
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Le micro n'était pas libre le jour prévu",
     "Deux membres ont programmé la même partie",
     "Le public n'a pas compris le but du jeu"
    ],
    "droite": [
     "Réserver le matériel pendant la préparation",
     "Attribuer un seul responsable par tâche",
     "Faire essayer le jeu plus tôt à des enfants"
    ],
    "paires": [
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
     "« Tom est lent »",
     "« Tout est parfait, rien à changer »",
     "« Les sons ont pris trois séances au lieu d'une ; il faudra mieux estimer »",
     "« Ce n'est pas notre faute »"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   }
  ]
 },
 "prj-08-e3": {
  "titre": "Le grand chantier",
  "module": "prj-08",
  "taches": [
   {
    "id": "g1",
    "type": "chantier",
    "nomProjet": "le site de la radio",
    "membres": [
     {
      "id": "sami",
      "nom": "Sami",
      "icone": "🧑‍💻",
      "atouts": [
       "programmation"
      ]
     },
     {
      "id": "jade",
      "nom": "Jade",
      "icone": "👩‍🎨",
      "atouts": [
       "graphisme",
       "rédaction"
      ]
     },
     {
      "id": "tom",
      "nom": "Tom",
      "icone": "🎧",
      "atouts": [
       "son",
       "rédaction"
      ]
     }
    ],
    "taches": [
     {
      "id": "maq",
      "nom": "Dessiner la maquette",
      "duree": 1,
      "atout": "graphisme"
     },
     {
      "id": "txt",
      "nom": "Rédiger les textes",
      "duree": 1,
      "atout": "rédaction"
     },
     {
      "id": "emi",
      "nom": "Enregistrer une émission",
      "duree": 2,
      "atout": "son"
     },
     {
      "id": "pag",
      "nom": "Programmer les pages",
      "duree": 2,
      "atout": "programmation",
      "apres": [
       "maq"
      ]
     },
     {
      "id": "lec",
      "nom": "Programmer le lecteur audio",
      "duree": 1,
      "atout": "programmation",
      "apres": [
       "pag",
       "emi"
      ]
     },
     {
      "id": "fin",
      "nom": "Mettre en ligne",
      "duree": 1,
      "apres": [
       "lec",
       "txt"
      ]
     }
    ],
    "seances": 13,
    "evenements": [
     {
      "seance": 3,
      "type": "absent",
      "qui": "tom",
      "texte": "Tom est en sortie scolaire à cette séance."
     },
     {
      "seance": 4,
      "type": "retour",
      "tache": "emi",
      "plus": 1,
      "texte": "Un fichier audio est abîmé : il faut refaire une partie de l'enregistrement."
     }
    ],
    "points": 6,
    "medailles": {
     "or": 9,
     "argent": 10
    },
    "solution": {
     "tours": [
      {
       "sami": "emi",
       "jade": "maq",
       "tom": "txt"
      },
      {
       "sami": "maq",
       "jade": "txt",
       "tom": "emi"
      },
      {
       "sami": "pag",
       "jade": "emi"
      },
      {
       "sami": "emi",
       "jade": "pag",
       "tom": "pag"
      },
      {
       "jade": "emi",
       "tom": "pag"
      },
      {
       "sami": "lec",
       "jade": "lec",
       "tom": "lec"
      },
      {
       "jade": "lec",
       "tom": "lec"
      },
      {
       "sami": "fin",
       "jade": "fin",
       "tom": "fin"
      },
      {
       "jade": "fin",
       "tom": "fin"
      }
     ]
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Dès que le programme démarre une fois",
     "Le produit et sa notice sont remis au demandeur",
     "Le bilan est écrit",
     "Les fichiers sont sauvegardés avec la liste des sources"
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
 "pro-01-e1": {
  "titre": "Les premiers pas de Bipo",
  "module": "pro-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot-blocs",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "rb_depart",
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D..A#",
       "######"
      ],
      "cap": "est"
     }
    },
    "categories": [
     "r_robot"
    ],
    "voirPython": false
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot-blocs",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "rb_depart",
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D..#",
       "###.#",
       "###A#",
       "#####"
      ],
      "cap": "est"
     }
    },
    "categories": [
     "r_robot"
    ],
    "voirPython": false
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Un ordre que la machine répète sans fin",
     "Une suite d'ordres exécutés un par un, dans l'ordre",
     "Une question posée à la machine",
     "Le nom du robot"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot-blocs",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser tous les cristaux et finir sur la case d'arrivée.",
      "arrivee": true,
      "cristaux": "tous"
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "rb_depart",
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D.*.#",
       "####.#",
       "####A#",
       "######"
      ],
      "cap": "est"
     }
    },
    "categories": [
     "r_robot"
    ],
    "voirPython": false
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "avancer de 1 case",
     "avancer de 2 cases",
     "ramasser le cristal",
     "tourner à droite"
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
 "pro-01-e2": {
  "titre": "Des trajets plus malins",
  "module": "pro-01",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot-blocs",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser tous les cristaux et finir sur la case d'arrivée.",
      "arrivee": true,
      "cristaux": "tous"
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "rb_depart",
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D.*###",
       "###.###",
       "###*.A#",
       "#######"
      ],
      "cap": "est"
     }
    },
    "categories": [
     "r_robot"
    ],
    "voirPython": false
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot-blocs",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "structure",
      "message": "Bipo doit monter : vers quel côté doit-il tourner ?",
      "contient": "appel:tourner_droite",
      "min": 0,
      "max": 0
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "rb_depart",
        "inputs": {
         "CORPS": {
          "block": {
           "type": "rb_avancer_n",
           "inputs": {
            "N": {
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
             "type": "rb_tourner",
             "fields": {
              "SENS": "droite"
             },
             "next": {
              "block": {
               "type": "rb_avancer_n",
               "inputs": {
                "N": {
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
         }
        },
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "###A#",
       "###.#",
       "#D..#",
       "#####"
      ],
      "cap": "est"
     }
    },
    "categories": [
     "r_robot"
    ],
    "voirPython": false
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Précis : une machine peut l'exécuter",
     "Trop vague pour une machine"
    ],
    "elements": [
     "Avance de 3 cases",
     "Va un peu par là",
     "Tourne à droite d'un quart de tour",
     "Dépêche-toi",
     "Attends 2 secondes",
     "Range ça comme il faut"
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
    "id": "n1",
    "type": "nombre",
    "attendu": 2,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot-blocs",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser tous les cristaux et finir sur la case d'arrivée.",
      "arrivee": true,
      "cristaux": "tous"
     }
    ],
    "points": 1,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "rb_depart",
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D..A#",
       "##.###",
       "##*###",
       "######"
      ],
      "cap": "est"
     }
    },
    "categories": [
     "r_robot"
    ],
    "voirPython": false
   }
  ]
 },
 "pro-02-e1": {
  "titre": "Mes premières lignes de Python",
  "module": "pro-02",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "avancer de 5 cases",
     "tourner à gauche",
     "dire « Oui »",
     "ramasser le cristal"
    ],
    "droite": [
     "avancer(5)",
     "tourner_gauche()",
     "dire(\"Oui\")",
     "ramasser()"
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
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     }
    ],
    "points": 1,
    "depart": "avancer(2)\ntourner_droite()\n",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D..##",
       "###.##",
       "###.A#",
       "######"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser tous les cristaux et finir sur la case d'arrivée.",
      "arrivee": true,
      "cristaux": "tous"
     }
    ],
    "points": 1,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#####A#",
       "#####.#",
       "#D.*..#",
       "#######"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Syntaxe correcte",
     "Erreur de syntaxe ou de nom"
    ],
    "elements": [
     "avancer(3)",
     "Avancer(3)",
     "tourner_droite()",
     "tourner droite()",
     "dire(\"Bip\")",
     "dire(\"Bip)",
     "ramasser("
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0,
     1,
     1
    ],
    "points": 2
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Bipo doit dire exactement : Mission accomplie",
      "dit": [
       "Mission accomplie"
      ]
     }
    ],
    "points": 2,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D.A#",
       "#####"
      ],
      "cap": "est"
     }
    }
   }
  ]
 },
 "pro-02-e2": {
  "titre": "Chasse aux fautes et commentaires",
  "module": "pro-02",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser tous les cristaux et finir sur la case d'arrivée.",
      "arrivee": true,
      "cristaux": "tous"
     }
    ],
    "points": 1,
    "depart": "avancer(3\nRamasser()\ntourner-droite()\navancer()\ntourner_gauche()\navencer()\n",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D..*##",
       "####.A#",
       "#######"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "le nom « avence » n'est pas défini",
     "Bipo se cogne contre un mur",
     "il manque une parenthèse fermante",
     "un texte n'est pas fermé"
    ],
    "droite": [
     "Le nom de la fonction est mal écrit",
     "Le trajet est faux, mais la syntaxe est bonne",
     "Un ( n'est pas refermé",
     "Il manque un guillemet"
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
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "commentaires",
      "message": "Il faut au moins 3 commentaires qui commencent par # et qui disent quelque chose.",
      "min": 3
     },
     {
      "type": "labo",
      "message": "Le trajet ne doit pas changer.",
      "arrivee": true,
      "cristaux": "tous",
      "garde": true
     }
    ],
    "points": 1,
    "depart": "avancer(2)\nramasser()\n\ntourner_droite()\navancer(2)\nramasser()\n\ntourner_gauche()\navancer(2)\n",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D.*###",
       "###.###",
       "###*.A#",
       "#######"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "# On contourne le mur par le bas",
     "# avancer de 2",
     "# ligne 4",
     "# ########"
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
     "Syntaxe : sinon, erreur",
     "Convention : sinon, c'est moins lisible"
    ],
    "elements": [
     "Fermer les parenthèses",
     "Mettre un texte entre guillemets",
     "Séparer les parties par une ligne vide",
     "Écrire les noms en minuscules avec _",
     "Un commentaire en début de partie",
     "Écrire le nom exact de la fonction"
    ],
    "solution": [
     0,
     0,
     1,
     1,
     1,
     0
    ],
    "points": 2
   }
  ]
 },
 "pro-03-e1": {
  "titre": "Créer et changer des variables",
  "module": "pro-03",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "entier (int)",
     "flottant (float)",
     "booléen (bool)",
     "texte (str)"
    ],
    "elements": [
     "42",
     "3.14",
     "True",
     "\"42\"",
     "-7",
     "0.5",
     "False",
     "\"vrai\""
    ],
    "solution": [
     0,
     1,
     2,
     3,
     0,
     1,
     2,
     3
    ],
    "points": 3
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "globale",
      "message": "La variable nom doit contenir le texte Bipo.",
      "nom": "nom",
      "valeur": "Bipo",
      "genre": "str"
     },
     {
      "type": "globale",
      "message": "La variable age doit contenir l'entier 3.",
      "nom": "age",
      "valeur": 3,
      "genre": "int"
     },
     {
      "type": "globale",
      "message": "La variable poids doit contenir le flottant 1.5.",
      "nom": "poids",
      "valeur": {
       "float": 1.5
      },
      "genre": "float"
     },
     {
      "type": "globale",
      "message": "La variable en_marche doit contenir le booléen True.",
      "nom": "en_marche",
      "valeur": true,
      "genre": "bool"
     }
    ],
    "points": 4,
    "depart": "# Fiche d'identité de Bipo\n"
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 7,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>cristaux = 5\ncristaux = cristaux + 4\ncristaux = cristaux - 2</code></pre>"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "structure",
      "message": "Déclare une variable et utilise-la dans avancer(…).",
      "contient": "e:nom",
      "min": 3,
      "garde": true
     },
     {
      "type": "globale",
      "message": "Appelle ta variable pas, avec la bonne valeur.",
      "nom": "pas",
      "valeur": 2,
      "genre": "int",
      "garde": true
     }
    ],
    "points": 2,
    "depart": "pas = 1\navancer(pas)\ntourner_droite()\navancer(pas + 1)\ntourner_droite()\navancer(pas)\n",
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D..#",
       "###.#",
       "###.#",
       "#A..#",
       "#####"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "nb tours",
     "2tours",
     "nb-tours",
     "nb_tours"
    ],
    "bonnes": [
     3
    ],
    "points": 1
   }
  ]
 },
 "pro-03-e2": {
  "titre": "Dialoguer avec le programme",
  "module": "pro-03",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec Lina, il faut afficher : Bonjour Lina",
      "attendu": [
       "Bonjour Lina"
      ],
      "scenario": {
       "entrees": [
        "Lina"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec Noé, il faut afficher : Bonjour Noé",
      "attendu": [
       "Bonjour Noé"
      ],
      "scenario": {
       "entrees": [
        "Noé"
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
    "langage": "robot",
    "verifs": [
     {
      "type": "sortie",
      "message": "À 14 ans, il faut afficher 15.",
      "attendu": [
       "15"
      ],
      "scenario": {
       "entrees": [
        "14"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "À 11 ans, il faut afficher 12.",
      "attendu": [
       "12"
      ],
      "scenario": {
       "entrees": [
        "11"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "age = input(\"Ton âge ? \")\nprint(age + 1)\n"
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Un nombre d'élèves",
     "Une taille en mètres",
     "Un prénom"
    ],
    "droite": [
     "int(input(…))",
     "float(input(…))",
     "input(…)"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Si on tape 3, Bipo doit avancer de 3 cases.",
      "pos": [
       4,
       1
      ],
      "scenario": {
       "entrees": [
        "3"
       ]
      }
     },
     {
      "type": "labo",
      "message": "Si on tape 5, Bipo doit avancer de 5 cases.",
      "pos": [
       6,
       1
      ],
      "scenario": {
       "entrees": [
        "5"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "########",
       "#D.....#",
       "########"
      ],
      "cap": "est"
     }
    }
   }
  ]
 },
 "pro-04-e1": {
  "titre": "Calculer avec Python",
  "module": "pro-04",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "17 // 5",
     "17 % 5",
     "17 / 5",
     "5 ** 2",
     "2 + 3 * 4"
    ],
    "droite": [
     "3",
     "2",
     "3.4",
     "25",
     "14"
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
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "globale",
      "message": "parts doit contenir la division ENTIÈRE de cristaux par 4.",
      "nom": "parts",
      "valeur": 6,
      "genre": "int"
     },
     {
      "type": "globale",
      "message": "reste doit contenir le reste de la division de cristaux par 4.",
      "nom": "reste",
      "valeur": 2,
      "genre": "int"
     },
     {
      "type": "structure",
      "message": "Utilise l'opérateur de division entière.",
      "contient": "op://",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Utilise l'opérateur qui donne le reste.",
      "contient": "op:%",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "cristaux = 26\namis = 4\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "sortie",
      "message": "Pour 4 et 2.5, il faut afficher 10.0",
      "attendu": [
       "10.0"
      ],
      "scenario": {
       "entrees": [
        "4",
        "2.5"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Pour 3 et 1.5, il faut afficher 4.5",
      "attendu": [
       "4.5"
      ],
      "scenario": {
       "entrees": [
        "3",
        "1.5"
       ]
      }
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 17,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "globale",
      "message": "restante doit valoir l'énergie de départ moins 3 par case.",
      "nom": "restante",
      "valeur": 38,
      "genre": "int"
     },
     {
      "type": "structure",
      "message": "Fais calculer la dépense par Python, avec une multiplication.",
      "contient": "op:*",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "energie = 50\ncases = 4\nrestante = 0\n"
   }
  ]
 },
 "pro-04-e2": {
  "titre": "Vrai ou faux ?",
  "module": "pro-04",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "True",
     "False"
    ],
    "elements": [
     "a < b",
     "a == b",
     "a != b",
     "a >= 5",
     "b <= 7",
     "a + 3 == b"
    ],
    "solution": [
     0,
     1,
     0,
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
     "mathématique",
     "de comparaison",
     "logique"
    ],
    "elements": [
     "%",
     "==",
     "and",
     "//",
     ">=",
     "not",
     "**",
     "or",
     "!="
    ],
    "solution": [
     0,
     1,
     2,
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
    "id": "c3",
    "type": "classer",
    "categories": [
     "True",
     "False"
    ],
    "elements": [
     "pluie and froid",
     "pluie or froid",
     "not froid",
     "not pluie",
     "pluie and not froid"
    ],
    "solution": [
     1,
     0,
     0,
     1,
     0
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "globale",
      "message": "À 13 ans et 1.55 m, accepte doit valoir True.",
      "nom": "accepte",
      "valeur": true,
      "genre": "bool",
      "scenario": {
       "entrees": [
        "13",
        "1.55"
       ]
      }
     },
     {
      "type": "globale",
      "message": "À 13 ans et 1.30 m, accepte doit valoir False.",
      "nom": "accepte",
      "valeur": false,
      "genre": "bool",
      "scenario": {
       "entrees": [
        "13",
        "1.30"
       ]
      },
      "garde": true
     },
     {
      "type": "globale",
      "message": "À 12 ans et 1.40 m (les limites), accepte doit valoir True.",
      "nom": "accepte",
      "valeur": true,
      "genre": "bool",
      "scenario": {
       "entrees": [
        "12",
        "1.40"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Relie les deux conditions avec l'opérateur logique qui convient.",
      "contient": "and",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "age = int(input(\"Âge ? \"))\ntaille = float(input(\"Taille ? \"))\naccepte = False\nprint(accepte)\n"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "globale",
      "message": "Pour samedi, weekend doit valoir True.",
      "nom": "weekend",
      "valeur": true,
      "genre": "bool",
      "scenario": {
       "entrees": [
        "samedi"
       ]
      }
     },
     {
      "type": "globale",
      "message": "Pour dimanche, weekend doit valoir True.",
      "nom": "weekend",
      "valeur": true,
      "genre": "bool",
      "scenario": {
       "entrees": [
        "dimanche"
       ]
      }
     },
     {
      "type": "globale",
      "message": "Pour lundi, weekend doit valoir False.",
      "nom": "weekend",
      "valeur": false,
      "genre": "bool",
      "scenario": {
       "entrees": [
        "lundi"
       ]
      }
     }
    ],
    "points": 3,
    "depart": "jour = input(\"Quel jour ? \")\n"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "mur_devant() == True",
     "not mur_devant()",
     "mur_devant() and True",
     "mur_devant()"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "pro-05-e1": {
  "titre": "Les symboles du logigramme",
  "module": "pro-05",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Ovale",
     "Rectangle",
     "Parallélogramme",
     "Losange"
    ],
    "droite": [
     "Début ou fin",
     "Action ou calcul",
     "Entrée ou sortie",
     "Test : oui ou non"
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
     "Rectangle",
     "Parallélogramme",
     "Losange"
    ],
    "elements": [
     "tourner à gauche",
     "afficher le score",
     "score > 10 ?",
     "vies ← vies - 1",
     "lire l'âge",
     "arrivé ?",
     "dire « Bravo »"
    ],
    "solution": [
     0,
     1,
     2,
     0,
     1,
     2,
     1
    ],
    "points": 3
   },
   {
    "id": "e1",
    "type": "etiqueter",
    "schema": "medias/logi-bouilloire.svg",
    "zones": [
     {
      "x": 50,
      "y": 4.7
     },
     {
      "x": 50,
      "y": 15.6
     },
     {
      "x": 50,
      "y": 30.4
     },
     {
      "x": 50,
      "y": 45.2
     },
     {
      "x": 50,
      "y": 56.7
     },
     {
      "x": 50,
      "y": 72.9
     },
     {
      "x": 50,
      "y": 84.4
     },
     {
      "x": 50,
      "y": 95.3
     }
    ],
    "etiquettes": [
     "Température < 100 ET couvercle fermé ?",
     "Couper le courant",
     "Début",
     "Chauffer l'eau",
     "Jouer un bip",
     "Lire la température",
     "Relire la température",
     "Fin"
    ],
    "solution": [
     2,
     5,
     0,
     3,
     6,
     1,
     4,
     7
    ],
    "points": 4
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 5,
    "tolerance": 0,
    "points": 1,
    "html": "<p><img class='schema-consigne schema-logi' src='modules/programmation/contenu/programmation/medias/logi-notes.svg' alt='n reçoit 0. Tant que n est plus petit que 5 : jouer une note, puis n reçoit n + 1. Sinon : fin.'></p>"
   }
  ]
 },
 "pro-05-e2": {
  "titre": "Suivre et traduire",
  "module": "pro-05",
  "taches": [
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 64,
    "tolerance": 0,
    "points": 1,
    "html": "<p><img class='schema-consigne schema-logi' src='modules/programmation/contenu/programmation/medias/logi-double.svg' alt='n reçoit 1. Tant que n est plus petit que 20, n est multiplié par 2. Puis on affiche n.'></p>"
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Il avance",
     "Il tourne à droite",
     "Il recommence au début",
     "Il ramasse le cristal"
    ],
    "bonnes": [
     3
    ],
    "points": 1,
    "html": "<p><img class='schema-consigne schema-logi' src='modules/programmation/contenu/programmation/medias/logi-cristal.svg' alt='Tant qu’il n’y a pas de mur ET pas de cristal, avancer. Ensuite, ramasser le cristal.'></p>"
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot-blocs",
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir A : Bipo doit s'arrêter sur le cristal et le ramasser.",
      "cristaux": "tous"
     },
     {
      "type": "labo",
      "message": "Couloir B : Bipo doit s'arrêter sur le cristal et le ramasser.",
      "cristaux": "tous",
      "scenario": {
       "labo": {
        "carte": [
         "########",
         "#D...*.#",
         "########"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "structure",
      "message": "La flèche qui remonte se traduit par un bloc « tant que ».",
      "contient": "while",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Le losange contient un ET.",
      "contient": "and",
      "min": 1
     }
    ],
    "points": 4,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "rb_depart",
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D.*..#",
       "#######"
      ],
      "cap": "est"
     }
    },
    "categories": [
     "r_robot",
     "r_capteurs",
     "r_repeter",
     "r_logique"
    ],
    "voirPython": false,
    "mondes": [
     {
      "nom": "Couloir A",
      "labo": {
       "carte": [
        "#######",
        "#D.*..#",
        "#######"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Couloir B",
      "labo": {
       "carte": [
        "########",
        "#D...*.#",
        "########"
       ],
       "cap": "est"
      }
     }
    ],
    "html": "<p><img class='schema-consigne schema-logi' src='modules/programmation/contenu/programmation/medias/logi-cristal.svg' alt='Tant qu’il n’y a pas de mur ET pas de cristal, avancer. Ensuite, ramasser le cristal.'></p>"
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Test : pas de mur ? Non",
     "Test : pas de mur ? Oui",
     "Il dit « Fini »",
     "Il avance : reste 1 case libre",
     "Il tourne à droite",
     "Test : encore oui, il avance"
    ],
    "ordre": [
     1,
     3,
     5,
     0,
     4,
     2
    ],
    "points": 3,
    "html": "<p><img class='schema-consigne schema-logi' src='modules/programmation/contenu/programmation/medias/logi-couloir.svg' alt='Tant qu’il n’y a pas de mur devant, avancer. Ensuite, tourner à droite et dire Fini.'></p>"
   }
  ]
 },
 "pro-06-e1": {
  "titre": "La boucle for",
  "module": "pro-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot-blocs",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser les 3 cristaux.",
      "cristaux": "tous"
     },
     {
      "type": "structure",
      "message": "Utilise le bloc « répéter … fois ».",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": {
     "blocks": {
      "languageVersion": 0,
      "blocks": [
       {
        "type": "rb_depart",
        "x": 20,
        "y": 20
       }
      ]
     }
    },
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D.*#",
       "#.#.#",
       "#*.*#",
       "#####"
      ],
      "cap": "est"
     }
    },
    "categories": [
     "r_robot",
     "r_repeter"
    ],
    "voirPython": true
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle : pas question de tout recopier.",
      "contient": "for",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "for marche in range(1):\n    avancer()\n",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D.###",
       "##..##",
       "###..#",
       "####A#",
       "######"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 9,
    "tolerance": 0,
    "points": 1,
    "html": "<pre class=\"code-lecon\"><code>for tour in range(3):\n    avancer(tour + 2)</code></pre>"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "sortie",
      "message": "Il faut afficher 1, 2, 3, 4, 5, 6.",
      "attendu": [
       "1",
       "2",
       "3",
       "4",
       "5",
       "6"
      ]
     },
     {
      "type": "structure",
      "message": "Il faut une boucle : pas question de tout recopier.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": ""
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle : pas question de tout recopier.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "########",
       "#D.#####",
       "##..####",
       "###..###",
       "####..##",
       "#####..#",
       "######A#",
       "########"
      ],
      "cap": "est"
     }
    },
    "medailles": {
     "or": 5,
     "argent": 7
    },
    "mesure": "lignes"
   }
  ]
 },
 "pro-06-e2": {
  "titre": "La boucle while",
  "module": "pro-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir court : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Couloir long : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true,
      "scenario": {
       "labo": {
        "carte": [
         "#########",
         "#D.....A#",
         "#########"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "structure",
      "message": "Utilise une boucle while avec un capteur.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D..A#",
       "######"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Couloir court",
      "labo": {
       "carte": [
        "######",
        "#D..A#",
        "######"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Couloir long",
      "labo": {
       "carte": [
        "#########",
        "#D.....A#",
        "#########"
       ],
       "cap": "est"
      }
     }
    ]
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "for",
     "while"
    ],
    "elements": [
     "Avancer jusqu'au mur",
     "Dire « Bip » 10 fois",
     "Attendre que la température baisse",
     "Dessiner les 4 côtés d'un carré",
     "Recommencer tant que le code est faux",
     "Distribuer 5 cartes"
    ],
    "solution": [
     1,
     0,
     1,
     0,
     1,
     0
    ],
    "points": 2
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit dire 3, 2, 1, puis Partez.",
      "dit": [
       "3",
       "2",
       "1",
       "Partez"
      ],
      "exact": true
     },
     {
      "type": "structure",
      "message": "Garde la boucle while.",
      "contient": "while",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "n = 3\nwhile n > 0:\n    dire(n)\ndire(\"Partez\")\n",
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D..#",
       "#####"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Quand sa condition devient fausse",
     "Quand sa condition devient vraie",
     "Après 10 tours",
     "Quand on arrive à la dernière ligne du fichier"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Labyrinthe A : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Labyrinthe B : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true,
      "scenario": {
       "labo": {
        "carte": [
         "#######",
         "#D...##",
         "####.##",
         "####A##",
         "#######",
         "#######"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "structure",
      "message": "Utilise des boucles while.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D..##",
       "###.##",
       "###.##",
       "###A##",
       "######"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Labyrinthe A",
      "labo": {
       "carte": [
        "######",
        "#D..##",
        "###.##",
        "###.##",
        "###A##",
        "######"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Labyrinthe B",
      "labo": {
       "carte": [
        "#######",
        "#D...##",
        "####.##",
        "####A##",
        "#######",
        "#######"
       ],
       "cap": "est"
      }
     }
    ],
    "medailles": {
     "or": 4,
     "argent": 5
    },
    "mesure": "lignes"
   }
  ]
 },
 "pro-06-e3": {
  "titre": "Des conditions plus fines",
  "module": "pro-06",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir A : Bipo doit s'arrêter sur le cristal.",
      "pos": [
       3,
       1
      ],
      "cristaux": 0,
      "scenario": {
       "labo": {
        "carte": [
         "#######",
         "#D.*..#",
         "#######"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "labo",
      "message": "Couloir B : il n'y a pas de cristal, Bipo doit s'arrêter devant le mur.",
      "pos": [
       4,
       1
      ],
      "scenario": {
       "labo": {
        "carte": [
         "######",
         "#D...#",
         "######"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "structure",
      "message": "Il faut deux conditions reliées par un opérateur logique.",
      "contient": "and",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D.*..#",
       "#######"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Couloir A",
      "labo": {
       "carte": [
        "#######",
        "#D.*..#",
        "#######"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Couloir B",
      "labo": {
       "carte": [
        "######",
        "#D...#",
        "######"
       ],
       "cap": "est"
      }
     }
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir A : Les cases avant la verte doivent être bleues, et seulement elles.",
      "dessin": true
     },
     {
      "type": "labo",
      "message": "Couloir B : Les cases avant la verte doivent être bleues, et seulement elles.",
      "dessin": true,
      "scenario": {
       "labo": {
        "carte": [
         "########",
         "#D.....#",
         "########"
        ],
        "cap": "est",
        "modele": [
         "........",
         ".bbbbv..",
         "........"
        ],
        "sol": [
         "........",
         ".....v..",
         "........"
        ]
       }
      }
     },
     {
      "type": "structure",
      "message": "Le nombre de cases change d'un couloir à l'autre : utilise while.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D....#",
       "#######"
      ],
      "cap": "est",
      "modele": [
       ".......",
       ".bbbv..",
       "......."
      ],
      "sol": [
       ".......",
       "....v..",
       "......."
      ]
     }
    },
    "mondes": [
     {
      "nom": "Couloir A",
      "labo": {
       "carte": [
        "#######",
        "#D....#",
        "#######"
       ],
       "cap": "est",
       "modele": [
        ".......",
        ".bbbv..",
        "......."
       ],
       "sol": [
        ".......",
        "....v..",
        "......."
       ]
      }
     },
     {
      "nom": "Couloir B",
      "labo": {
       "carte": [
        "########",
        "#D.....#",
        "########"
       ],
       "cap": "est",
       "modele": [
        "........",
        ".bbbbv..",
        "........"
       ],
       "sol": [
        "........",
        ".....v..",
        "........"
       ]
      }
     }
    ]
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Issue en bas : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Issue à gauche : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true,
      "scenario": {
       "labo": {
        "carte": [
         "######",
         "#A..D#",
         "######"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "structure",
      "message": "Une boucle pour tourner, une boucle pour avancer.",
      "contient": "while",
      "min": 2
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "###",
       "#D#",
       "#.#",
       "#.#",
       "#A#",
       "###"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Issue en bas",
      "labo": {
       "carte": [
        "###",
        "#D#",
        "#.#",
        "#.#",
        "#A#",
        "###"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Issue à gauche",
      "labo": {
       "carte": [
        "######",
        "#A..D#",
        "######"
       ],
       "cap": "est"
      }
     }
    ]
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "not mur_devant()",
     "cristal_ici() and est_arrive()",
     "mur_devant() or cristal_ici()",
     "nb_cristaux() < 3"
    ],
    "droite": [
     "La voie est libre",
     "Il y a un cristal sur le portail",
     "Un mur, un cristal, ou les deux",
     "Le sac contient moins de 3 cristaux"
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
 "pro-07-e1": {
  "titre": "Construire un logigramme",
  "module": "pro-07",
  "taches": [
   {
    "id": "l1",
    "type": "logigramme",
    "langage": "robot",
    "banque": [
     {
      "id": "av",
      "texte": "avancer",
      "py": "avancer()",
      "genre": "action"
     },
     {
      "id": "dr",
      "texte": "tourner à droite",
      "py": "tourner_droite()",
      "genre": "action"
     },
     {
      "id": "ga",
      "texte": "tourner à gauche",
      "py": "tourner_gauche()",
      "genre": "action"
     },
     {
      "id": "ram",
      "texte": "ramasser le cristal",
      "py": "ramasser()",
      "genre": "action"
     },
     {
      "id": "libre",
      "texte": "pas de mur devant ?",
      "py": "not mur_devant()",
      "genre": "test"
     },
     {
      "id": "pasla",
      "texte": "pas arrivé ?",
      "py": "not est_arrive()",
      "genre": "test"
     },
     {
      "id": "fini",
      "texte": "dire « Fini »",
      "py": "dire(\"Fini\")",
      "genre": "es"
     }
    ],
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir court : Bipo doit aller jusqu'au bout du couloir.",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Couloir long : Bipo doit aller jusqu'au bout du couloir.",
      "arrivee": true,
      "scenario": {
       "labo": {
        "carte": [
         "########",
         "#D....A#",
         "########"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "labo",
      "message": "Couloir court : Bipo doit dire Fini.",
      "dit": [
       "Fini"
      ],
      "exact": true
     },
     {
      "type": "labo",
      "message": "Couloir long : Bipo doit dire Fini.",
      "dit": [
       "Fini"
      ],
      "exact": true,
      "scenario": {
       "labo": {
        "carte": [
         "########",
         "#D....A#",
         "########"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie."
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "tantque",
       "v": "libre",
       "corps": [
        {
         "k": "action",
         "v": "av"
        }
       ]
      },
      {
       "k": "es",
       "v": "fini"
      }
     ]
    },
    "points": 5,
    "symboles": [
     "action",
     "es",
     "tantque"
    ],
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D..A#",
       "######"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Couloir court",
      "labo": {
       "carte": [
        "######",
        "#D..A#",
        "######"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Couloir long",
      "labo": {
       "carte": [
        "########",
        "#D....A#",
        "########"
       ],
       "cap": "est"
      }
     }
    ]
   },
   {
    "id": "l2",
    "type": "logigramme",
    "langage": "robot",
    "banque": [
     {
      "id": "n0",
      "texte": "n ← 0",
      "py": "n = 0",
      "genre": "action"
     },
     {
      "id": "n1",
      "texte": "n ← n + 1",
      "py": "n = n + 1",
      "genre": "action"
     },
     {
      "id": "t3",
      "texte": "n < 3 ?",
      "py": "n < 3",
      "genre": "test"
     },
     {
      "id": "t4",
      "texte": "n < 4 ?",
      "py": "n < 4",
      "genre": "test"
     },
     {
      "id": "av2",
      "texte": "avancer de 2 cases",
      "py": "avancer(2)",
      "genre": "action"
     },
     {
      "id": "dr",
      "texte": "tourner à droite",
      "py": "tourner_droite()",
      "genre": "action"
     },
     {
      "id": "bip",
      "texte": "jouer la note do",
      "py": "jouer(\"do\")",
      "genre": "es"
     },
     {
      "id": "ram",
      "texte": "ramasser le cristal",
      "py": "ramasser()",
      "genre": "action"
     }
    ],
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser les 3 cristaux.",
      "cristaux": "tous"
     },
     {
      "type": "structure",
      "message": "Il faut une boucle.",
      "contient": "while",
      "min": 1
     },
     {
      "type": "formes",
      "message": "Une forme ne convient pas : rectangle pour une action, parallélogramme pour une entrée ou une sortie."
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "action",
       "v": "n0"
      },
      {
       "k": "tantque",
       "v": "t3",
       "corps": [
        {
         "k": "action",
         "v": "av2"
        },
        {
         "k": "action",
         "v": "ram"
        },
        {
         "k": "action",
         "v": "dr"
        },
        {
         "k": "action",
         "v": "n1"
        }
       ]
      }
     ]
    },
    "points": 3,
    "symboles": [
     "action",
     "es",
     "tantque"
    ],
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D.*#",
       "#.#.#",
       "#*.*#",
       "#####"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "l3",
    "type": "logigramme",
    "langage": "robot",
    "banque": [
     {
      "id": "av",
      "texte": "avancer",
      "py": "avancer()",
      "genre": "action"
     },
     {
      "id": "dr",
      "texte": "tourner à droite",
      "py": "tourner_droite()",
      "genre": "action"
     },
     {
      "id": "ga",
      "texte": "tourner à gauche",
      "py": "tourner_gauche()",
      "genre": "action"
     },
     {
      "id": "ram",
      "texte": "ramasser le cristal",
      "py": "ramasser()",
      "genre": "action"
     },
     {
      "id": "libre",
      "texte": "pas de mur devant ?",
      "py": "not mur_devant()",
      "genre": "test"
     },
     {
      "id": "pasla",
      "texte": "pas arrivé ?",
      "py": "not est_arrive()",
      "genre": "test"
     },
     {
      "id": "fini",
      "texte": "dire « Fini »",
      "py": "dire(\"Fini\")",
      "genre": "es"
     },
     {
      "id": "et",
      "texte": "pas de mur ET pas arrivé ?",
      "py": "not mur_devant() and not est_arrive()",
      "genre": "test"
     },
     {
      "id": "ou",
      "texte": "pas de mur OU pas arrivé ?",
      "py": "not mur_devant() or not est_arrive()",
      "genre": "test"
     }
    ],
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir A : le portail est au milieu, Bipo doit s'arrêter dessus.",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Couloir B : pas de portail, Bipo doit s'arrêter devant le mur sans se cogner.",
      "pos": [
       4,
       1
      ],
      "scenario": {
       "labo": {
        "carte": [
         "######",
         "#D...#",
         "######"
        ],
        "cap": "est"
       }
      }
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "tantque",
       "v": "et",
       "corps": [
        {
         "k": "action",
         "v": "av"
        }
       ]
      }
     ]
    },
    "points": 2,
    "symboles": [
     "action",
     "es",
     "tantque"
    ],
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D.A..#",
       "#######"
      ],
      "cap": "est"
     }
    }
   }
  ]
 },
 "pro-07-e2": {
  "titre": "Du logigramme au Python",
  "module": "pro-07",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "n ← 0",
     "n < 4 ? avec flèche qui remonte",
     "dire n",
     "lire n (entier)"
    ],
    "droite": [
     "n = 0",
     "while n < 4:",
     "dire(n)",
     "n = int(input())"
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
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit dire « Tour complet » une seule fois, à la fin.",
      "dit": [
       "Tour complet"
      ],
      "exact": true
     },
     {
      "type": "sons",
      "message": "Il faut jouer la note do 4 fois.",
      "notes": [
       262,
       262,
       262,
       262
      ]
     },
     {
      "type": "labo",
      "message": "Bipo doit revenir à son point de départ après 8 cases.",
      "pos": [
       1,
       1
      ],
      "pasMax": 8,
      "garde": true
     },
     {
      "type": "structure",
      "message": "La flèche qui remonte se traduit par while.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "n = 0\n",
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D..#",
       "#.#.#",
       "#...#",
       "#####"
      ],
      "cap": "est"
     }
    },
    "html": "<p><img class='schema-consigne schema-logi' src='modules/programmation/contenu/programmation/medias/logi-traduire1.svg' alt='n reçoit 0. Tant que n est plus petit que 4 : avancer de 2 cases, jouer la note do, tourner à droite, n reçoit n + 1. Ensuite, dire Tour complet.'></p>"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Avec 9 vies, Bipo doit atteindre le portail et dire 5.",
      "arrivee": true,
      "dit": [
       "5"
      ],
      "scenario": {
       "entrees": [
        "9"
       ]
      }
     },
     {
      "type": "labo",
      "message": "Avec 2 vies, Bipo doit s'arrêter en route et dire 0.",
      "pos": [
       3,
       1
      ],
      "dit": [
       "0"
      ],
      "scenario": {
       "entrees": [
        "2"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Le losange contient un ET.",
      "contient": "and",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D...A#",
       "#######"
      ],
      "cap": "est"
     }
    },
    "html": "<p><img class='schema-consigne schema-logi' src='modules/programmation/contenu/programmation/medias/logi-traduire2.svg' alt='Lire vies, un entier. Tant que vies est plus grand que 0 ET que Bipo n’est pas arrivé : avancer, puis vies reçoit vies moins 1. Ensuite, dire vies.'></p>"
   }
  ]
 },
 "pro-07-e3": {
  "titre": "Améliorer un logigramme",
  "module": "pro-07",
  "taches": [
   {
    "id": "l1",
    "type": "logigramme",
    "langage": "robot",
    "banque": [
     {
      "id": "av",
      "texte": "avancer",
      "py": "avancer()",
      "genre": "action"
     },
     {
      "id": "dr",
      "texte": "tourner à droite",
      "py": "tourner_droite()",
      "genre": "action"
     },
     {
      "id": "ga",
      "texte": "tourner à gauche",
      "py": "tourner_gauche()",
      "genre": "action"
     },
     {
      "id": "ram",
      "texte": "ramasser le cristal",
      "py": "ramasser()",
      "genre": "action"
     },
     {
      "id": "libre",
      "texte": "pas de mur devant ?",
      "py": "not mur_devant()",
      "genre": "test"
     },
     {
      "id": "pasla",
      "texte": "pas arrivé ?",
      "py": "not est_arrive()",
      "genre": "test"
     },
     {
      "id": "fini",
      "texte": "dire « Fini »",
      "py": "dire(\"Fini\")",
      "genre": "es"
     }
    ],
    "verifs": [
     {
      "type": "labo",
      "message": "Labyrinthe A : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Labyrinthe B : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true,
      "scenario": {
       "labo": {
        "carte": [
         "######",
         "#D...#",
         "####.#",
         "####.#",
         "####A#",
         "######"
        ],
        "cap": "est"
       }
      }
     }
    ],
    "solution": {
     "arbre": [
      {
       "k": "tantque",
       "v": "libre",
       "corps": [
        {
         "k": "action",
         "v": "av"
        }
       ]
      },
      {
       "k": "action",
       "v": "dr"
      },
      {
       "k": "tantque",
       "v": "pasla",
       "corps": [
        {
         "k": "action",
         "v": "av"
        }
       ]
      }
     ]
    },
    "points": 2,
    "symboles": [
     "action",
     "es",
     "tantque"
    ],
    "depart": {
     "arbre": [
      {
       "k": "tantque",
       "v": "libre",
       "corps": [
        {
         "k": "action",
         "v": "av"
        }
       ]
      }
     ]
    },
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D..#",
       "###.#",
       "###A#",
       "#####"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Labyrinthe A",
      "labo": {
       "carte": [
        "#####",
        "#D..#",
        "###.#",
        "###A#",
        "#####"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Labyrinthe B",
      "labo": {
       "carte": [
        "######",
        "#D...#",
        "####.#",
        "####.#",
        "####A#",
        "######"
       ],
       "cap": "est"
      }
     }
    ]
   },
   {
    "id": "l2",
    "type": "logigramme",
    "langage": "robot",
    "banque": [
     {
      "id": "n0",
      "texte": "n ← 0",
      "py": "n = 0",
      "genre": "action"
     },
     {
      "id": "n1",
      "texte": "n ← n + 1",
      "py": "n = n + 1",
      "genre": "action"
     },
     {
      "id": "t3",
      "texte": "n < 3 ?",
      "py": "n < 3",
      "genre": "test"
     },
     {
      "id": "t4",
      "texte": "n < 4 ?",
      "py": "n < 4",
      "genre": "test"
     },
     {
      "id": "av2",
      "texte": "avancer de 2 cases",
      "py": "avancer(2)",
      "genre": "action"
     },
     {
      "id": "dr",
      "texte": "tourner à droite",
      "py": "tourner_droite()",
      "genre": "action"
     },
     {
      "id": "bip",
      "texte": "jouer la note do",
      "py": "jouer(\"do\")",
      "genre": "es"
     },
     {
      "id": "ram",
      "texte": "ramasser le cristal",
      "py": "ramasser()",
      "genre": "action"
     }
    ],
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit faire le tour complet et revenir au départ.",
      "pos": [
       1,
       1
      ],
      "pasMax": 8
     },
     {
      "type": "sons",
      "message": "Il faut un do à chaque coin : 4 notes.",
      "notes": [
       262,
       262,
       262,
       262
      ]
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
       "v": "n0"
      },
      {
       "k": "tantque",
       "v": "t4",
       "corps": [
        {
         "k": "action",
         "v": "av2"
        },
        {
         "k": "es",
         "v": "bip"
        },
        {
         "k": "action",
         "v": "dr"
        },
        {
         "k": "action",
         "v": "n1"
        }
       ]
      }
     ]
    },
    "points": 2,
    "symboles": [
     "action",
     "es",
     "tantque"
    ],
    "depart": {
     "arbre": [
      {
       "k": "action",
       "v": "n0"
      },
      {
       "k": "tantque",
       "v": "t3",
       "corps": [
        {
         "k": "action",
         "v": "av2"
        },
        {
         "k": "action",
         "v": "dr"
        },
        {
         "k": "action",
         "v": "n1"
        }
       ]
      }
     ]
    },
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D..#",
       "#.#.#",
       "#...#",
       "#####"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le mot Début",
     "La dernière action seulement",
     "La condition de la boucle, en ajoutant un ET",
     "La couleur du losange"
    ],
    "bonnes": [
     2
    ],
    "points": 1
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser les 5 cristaux.",
      "cristaux": "tous"
     },
     {
      "type": "labo",
      "message": "Bipo doit dire Sac plein, une seule fois.",
      "dit": [
       "Sac plein"
      ],
      "exact": true
     }
    ],
    "points": 2,
    "depart": "n = 0\nwhile n < 2:\n    avancer(2)\n    ramasser()\n    n = n + 1\n",
    "monde": {
     "labo": {
      "carte": [
       "#############",
       "#D.*.*.*.*.*#",
       "#############"
      ],
      "cap": "est"
     }
    }
   }
  ]
 },
 "pro-08-e1": {
  "titre": "Animer Bipo",
  "module": "pro-08",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Elle agit",
     "Elle rend une réponse"
    ],
    "elements": [
     "avancer(2)",
     "mur_devant()",
     "dire(\"Oui\")",
     "distance_mur()",
     "peindre(\"vert\")",
     "couleur_ici()",
     "max(4, 9)"
    ],
    "solution": [
     0,
     1,
     0,
     1,
     0,
     1,
     1
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit dire Bonsoir, puis Merci.",
      "dit": [
       "Bonsoir",
       "Merci"
      ],
      "exact": true
     },
     {
      "type": "sons",
      "message": "Il faut jouer do, puis mi, puis sol.",
      "notes": [
       262,
       330,
       392
      ]
     },
     {
      "type": "labo",
      "message": "Bipo doit avancer de 2 cases.",
      "pos": [
       3,
       1
      ]
     },
     {
      "type": "structure",
      "message": "Il faut attendre 1 seconde avec attendre(…).",
      "contient": "appel:attendre",
      "min": 1
     }
    ],
    "points": 4,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D...#",
       "######"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "avancer(…)",
     "peindre(…)",
     "attendre(…)",
     "est_arrive()"
    ],
    "droite": [
     "un entier",
     "un texte : une couleur",
     "un nombre de secondes",
     "rien du tout"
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
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "sons",
      "message": "Il faut jouer do, ré, mi, do, puis encore do, ré, mi, do.",
      "notes": [
       262,
       294,
       330,
       262,
       262,
       294,
       330,
       262
      ]
     },
     {
      "type": "structure",
      "message": "Utilise une boucle for.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "###",
       "#D#",
       "###"
      ],
      "cap": "est"
     }
    }
   }
  ]
 },
 "pro-08-e2": {
  "titre": "Pixel art",
  "module": "pro-08",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Chaque case doit avoir la bonne couleur.",
      "dessin": true
     }
    ],
    "points": 1,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D..#",
       "#####"
      ],
      "cap": "est",
      "modele": [
       ".....",
       ".njr.",
       "....."
      ]
     }
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "La guirlande doit alterner rouge et vert.",
      "dessin": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle : pas question de tout recopier.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "##########",
       "#D.......#",
       "##########"
      ],
      "cap": "est",
      "modele": [
       "..........",
       ".rvrvrvrv.",
       ".........."
      ]
     }
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Tout le cadre doit être bleu.",
      "dessin": true
     },
     {
      "type": "structure",
      "message": "Il faut une boucle : pas question de tout recopier.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 2,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D...#",
       "#.##.#",
       "#.##.#",
       "#....#",
       "######"
      ],
      "cap": "est",
      "modele": [
       "......",
       ".bbbb.",
       ".b..b.",
       ".b..b.",
       ".bbbb.",
       "......"
      ]
     }
    },
    "medailles": {
     "or": 5,
     "argent": 8
    },
    "mesure": "lignes"
   }
  ]
 },
 "pro-08-e3": {
  "titre": "Les fonctions de Python",
  "module": "pro-08",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "round(7.8)",
     "max(3, 11, 6)",
     "min(3, 11, 6)",
     "abs(-4)",
     "len(\"robot\")"
    ],
    "droite": [
     "8",
     "11",
     "3",
     "4",
     "5"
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
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 12 et 17, il faut afficher 17.",
      "attendu": [
       "17"
      ],
      "scenario": {
       "entrees": [
        "12",
        "17"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 20 et 5, il faut afficher 20.",
      "attendu": [
       "20"
      ],
      "scenario": {
       "entrees": [
        "20",
        "5"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise la fonction max.",
      "contient": "appel:max",
      "min": 1
     }
    ],
    "points": 3,
    "depart": ""
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir A : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Couloir B : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true,
      "scenario": {
       "labo": {
        "carte": [
         "########",
         "#D....A#",
         "########"
        ],
        "cap": "est"
       }
      }
     },
     {
      "type": "structure",
      "message": "Demande la distance au capteur.",
      "contient": "appel:distance_mur",
      "min": 1
     },
     {
      "type": "structure",
      "message": "Pas de boucle cette fois : un seul ordre avancer.",
      "contient": "while",
      "min": 0,
      "max": 0
     }
    ],
    "points": 4,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D..A#",
       "######"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Couloir A",
      "labo": {
       "carte": [
        "######",
        "#D..A#",
        "######"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Couloir B",
      "labo": {
       "carte": [
        "########",
        "#D....A#",
        "########"
       ],
       "cap": "est"
      }
     }
    ]
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 12.75, il faut afficher 13.",
      "attendu": [
       "13"
      ],
      "scenario": {
       "entrees": [
        "12.75"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 8.2, il faut afficher 8.",
      "attendu": [
       "8"
      ],
      "scenario": {
       "entrees": [
        "8.2"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Utilise la fonction qui arrondit.",
      "contient": "appel:round",
      "min": 1
     }
    ],
    "points": 3,
    "depart": ""
   }
  ]
 },
 "pro-09-e1": {
  "titre": "La brigade anti-bugs",
  "module": "pro-09",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "De syntaxe",
     "D'exécution",
     "De logique"
    ],
    "elements": [
     "Il manque le « : » après while",
     "Bipo se cogne à la ligne 4",
     "Le programme affiche 12 au lieu de 15",
     "Un guillemet n'est pas fermé",
     "int() ne peut pas transformer « abc »",
     "Bipo tourne à gauche au lieu de droite, sans se cogner"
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
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     },
     {
      "type": "structure",
      "message": "Garde la boucle while.",
      "contient": "while",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "n = 1\nwhile n < 5:\n    avancer()\n    n = n + 1\n",
    "monde": {
     "labo": {
      "carte": [
       "########",
       "#D....A#",
       "########"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit ramasser les 3 cristaux.",
      "cristaux": "tous"
     },
     {
      "type": "structure",
      "message": "Garde la boucle for.",
      "contient": "for",
      "min": 1,
      "garde": true
     }
    ],
    "points": 1,
    "depart": "for fois in range(3):\n    avancer(2)\nramasser()\n",
    "monde": {
     "labo": {
      "carte": [
       "#########",
       "#D.*.*.*#",
       "#########"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Labyrinthe A : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true,
      "garde": true
     },
     {
      "type": "labo",
      "message": "Labyrinthe B : Bipo doit finir sur la case d'arrivée.",
      "arrivee": true,
      "scenario": {
       "labo": {
        "carte": [
         "######",
         "#D...#",
         "####.#",
         "####.#",
         "####A#",
         "######"
        ],
        "cap": "est"
       }
      }
     }
    ],
    "points": 2,
    "depart": "avancer(2)\ntourner_droite()\navancer(2)\n",
    "monde": {
     "labo": {
      "carte": [
       "#####",
       "#D..#",
       "###.#",
       "###A#",
       "#####"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Labyrinthe A",
      "labo": {
       "carte": [
        "#####",
        "#D..#",
        "###.#",
        "###A#",
        "#####"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Labyrinthe B",
      "labo": {
       "carte": [
        "######",
        "#D...#",
        "####.#",
        "####.#",
        "####A#",
        "######"
       ],
       "cap": "est"
      }
     }
    ]
   },
   {
    "id": "p4",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "sortie",
      "message": "Avec 10 et 16, il faut afficher 13.0",
      "attendu": [
       "13.0"
      ],
      "scenario": {
       "entrees": [
        "10",
        "16"
       ]
      }
     },
     {
      "type": "sortie",
      "message": "Avec 6 et 8, il faut afficher 7.0",
      "attendu": [
       "7.0"
      ],
      "scenario": {
       "entrees": [
        "6",
        "8"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "a = int(input(\"Note 1 ? \"))\nb = int(input(\"Note 2 ? \"))\nprint(a + b / 2)\n"
   }
  ]
 },
 "pro-09-e2": {
  "titre": "Le programme évolue",
  "module": "pro-09",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Couloir de 5 cases libres",
     "Un mur juste devant lui",
     "Couloir de 1 case libre"
    ],
    "droite": [
     "Il avance de 5 cases",
     "Il ne bouge pas",
     "Il avance de 1 case"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir A : Toutes les cases du couloir doivent être vertes.",
      "dessin": true
     },
     {
      "type": "labo",
      "message": "Couloir B : Toutes les cases du couloir doivent être vertes.",
      "dessin": true,
      "scenario": {
       "labo": {
        "carte": [
         "########",
         "#D.....#",
         "########"
        ],
        "cap": "est",
        "modele": [
         "........",
         ".vvvvvv.",
         "........"
        ]
       }
      }
     },
     {
      "type": "structure",
      "message": "Garde la boucle while.",
      "contient": "while",
      "min": 1,
      "garde": true
     }
    ],
    "points": 2,
    "depart": "while not mur_devant():\n    avancer()\n",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D...#",
       "######"
      ],
      "cap": "est",
      "modele": [
       "......",
       ".vvvv.",
       "......"
      ]
     }
    },
    "mondes": [
     {
      "nom": "Couloir A",
      "labo": {
       "carte": [
        "######",
        "#D...#",
        "######"
       ],
       "cap": "est",
       "modele": [
        "......",
        ".vvvv.",
        "......"
       ]
      }
     },
     {
      "nom": "Couloir B",
      "labo": {
       "carte": [
        "########",
        "#D.....#",
        "########"
       ],
       "cap": "est",
       "modele": [
        "........",
        ".vvvvvv.",
        "........"
       ]
      }
     }
    ]
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit toujours ramasser les 3 cristaux.",
      "cristaux": "tous",
      "garde": true
     },
     {
      "type": "structure",
      "message": "Remplace la répétition par une boucle for.",
      "contient": "for",
      "min": 1
     },
     {
      "type": "commentaires",
      "message": "Ajoute un commentaire qui explique le motif.",
      "min": 1
     },
     {
      "type": "structure",
      "message": "« ramasser » ne doit plus être écrit qu'une seule fois.",
      "contient": "appel:ramasser",
      "min": 1,
      "max": 1
     }
    ],
    "points": 3,
    "depart": "avancer(3)\nramasser()\ntourner_droite()\navancer(3)\nramasser()\ntourner_droite()\navancer(3)\nramasser()\ntourner_droite()\n",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D..*#",
       "#.##.#",
       "#.##.#",
       "#*..*#",
       "######"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Corriger une seule chose",
     "Lancer le test et comparer",
     "Relancer tous les tests",
     "Écrire le résultat attendu",
     "Chercher la ligne coupable en pas à pas"
    ],
    "ordre": [
     3,
     1,
     4,
     0,
     2
    ],
    "points": 2
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Si on tape 2, Bipo avance de 2 cases.",
      "pos": [
       3,
       1
      ],
      "scenario": {
       "entrees": [
        "2"
       ]
      },
      "garde": true
     },
     {
      "type": "labo",
      "message": "Si on tape 50, Bipo s'arrête devant le mur.",
      "pos": [
       5,
       1
      ],
      "scenario": {
       "entrees": [
        "50"
       ]
      }
     }
    ],
    "points": 2,
    "depart": "n = int(input(\"Combien de cases ? \"))\navancer(n)\n",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D....#",
       "#######"
      ],
      "cap": "est"
     }
    }
   }
  ]
 },
 "pro-10-e1": {
  "titre": "Les trois labyrinthes d'or",
  "module": "pro-10",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Bipo doit finir sur la case d'arrivée.",
      "arrivee": true
     }
    ],
    "points": 1,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D....#",
       "#####.#",
       "#..A#.#",
       "#.###.#",
       "#.....#",
       "#######"
      ],
      "cap": "est"
     }
    },
    "medailles": {
     "or": 4,
     "argent": 8
    },
    "mesure": "lignes"
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Couloir A : Bipo doit ramasser tous les cristaux et s'arrêter sur le portail.",
      "cristaux": "tous",
      "arrivee": true
     },
     {
      "type": "labo",
      "message": "Couloir B : Bipo doit ramasser tous les cristaux et s'arrêter sur le portail.",
      "cristaux": "tous",
      "arrivee": true,
      "scenario": {
       "labo": {
        "carte": [
         "#########",
         "#D*****A#",
         "#########"
        ],
        "cap": "est"
       }
      }
     }
    ],
    "points": 2,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "#D***A#",
       "#######"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Couloir A",
      "labo": {
       "carte": [
        "#######",
        "#D***A#",
        "#######"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Couloir B",
      "labo": {
       "carte": [
        "#########",
        "#D*****A#",
        "#########"
       ],
       "cap": "est"
      }
     }
    ],
    "medailles": {
     "or": 4,
     "argent": 6
    },
    "mesure": "lignes"
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Les quatre branches doivent être jaunes, pas le centre.",
      "dessin": true
     },
     {
      "type": "labo",
      "message": "Bipo doit finir au centre.",
      "pos": [
       3,
       3
      ]
     }
    ],
    "points": 2,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "#######",
       "###.###",
       "###.###",
       "#..D..#",
       "###.###",
       "###.###",
       "#######"
      ],
      "cap": "nord",
      "modele": [
       ".......",
       "...j...",
       "...j...",
       ".jj.jj.",
       "...j...",
       "...j...",
       "......."
      ]
     }
    },
    "medailles": {
     "or": 6,
     "argent": 9
    },
    "mesure": "lignes"
   }
  ]
 },
 "pro-10-e2": {
  "titre": "Bipo en liberté",
  "module": "pro-10",
  "taches": [
   {
    "id": "p1",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "structure",
      "message": "Utilise au moins une boucle for.",
      "contient": "for",
      "min": 1
     },
     {
      "type": "commentaires",
      "message": "Explique ton dessin avec au moins 2 commentaires.",
      "min": 2
     },
     {
      "type": "labo",
      "message": "Ton programme doit peindre au moins 8 cases de 3 couleurs différentes, sans se cogner.",
      "peintes": 8,
      "couleurs": 3
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "########",
       "#D.....#",
       "#......#",
       "#......#",
       "#......#",
       "#......#",
       "########"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "p2",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "sons",
      "message": "Il faut jouer au moins 8 notes.",
      "min": 8
     },
     {
      "type": "sons",
      "message": "Il faut au moins 4 notes différentes.",
      "differentes": 4
     },
     {
      "type": "structure",
      "message": "Le refrain se répète : utilise une boucle for.",
      "contient": "for",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "###",
       "#D#",
       "###"
      ],
      "cap": "est"
     }
    }
   },
   {
    "id": "p3",
    "type": "programme",
    "langage": "robot",
    "verifs": [
     {
      "type": "labo",
      "message": "Dans le couloir A, avec Sam, Bipo doit dire « Bienvenue Sam », puis 3.",
      "dit": [
       "Bienvenue Sam",
       "3"
      ],
      "scenario": {
       "labo": {
        "carte": [
         "######",
         "#D...#",
         "######"
        ],
        "cap": "est"
       },
       "entrees": [
        "Sam"
       ]
      }
     },
     {
      "type": "labo",
      "message": "Dans le couloir B, avec Zoé, Bipo doit dire « Bienvenue Zoé », puis 5.",
      "dit": [
       "Bienvenue Zoé",
       "5"
      ],
      "scenario": {
       "labo": {
        "carte": [
         "########",
         "#D.....#",
         "########"
        ],
        "cap": "est"
       },
       "entrees": [
        "Zoé"
       ]
      }
     },
     {
      "type": "structure",
      "message": "Le couloir n'a pas toujours la même longueur.",
      "contient": "while",
      "min": 1
     }
    ],
    "points": 3,
    "depart": "",
    "monde": {
     "labo": {
      "carte": [
       "######",
       "#D...#",
       "######"
      ],
      "cap": "est"
     }
    },
    "mondes": [
     {
      "nom": "Couloir A",
      "labo": {
       "carte": [
        "######",
        "#D...#",
        "######"
       ],
       "cap": "est"
      }
     },
     {
      "nom": "Couloir B",
      "labo": {
       "carte": [
        "########",
        "#D.....#",
        "########"
       ],
       "cap": "est"
      }
     }
    ]
   }
  ]
 }
};
