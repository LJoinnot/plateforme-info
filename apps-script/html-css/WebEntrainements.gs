// WebEntrainements.gs — COPIE AUTOMATIQUE des entraînements HTML/CSS publics (modules/html-css/contenu). Ne pas modifier : lancer node tools/sync-engine.js
var WEB_ENTRAINEMENTS = {
 "web-01-e1": {
  "titre": "Ranger le site du club",
  "module": "web-01",
  "taches": [
   {
    "id": "t1",
    "type": "fichier",
    "chemin": "css/"
   },
   {
    "id": "t2",
    "type": "fichier",
    "chemin": "css/style.css"
   },
   {
    "id": "t3",
    "type": "fichier",
    "chemin": "pages/"
   },
   {
    "id": "t4",
    "type": "fichier",
    "chemin": "pages/agenda.html"
   },
   {
    "id": "t5",
    "type": "fichier",
    "chemin": "pages/membres.html"
   }
  ]
 },
 "web-01-e2": {
  "titre": "Réparer les chemins",
  "module": "web-01",
  "taches": [
   {
    "id": "t1",
    "type": "chemin",
    "libelle": "l'image de l'accueil",
    "selecteur": "img",
    "attribut": "src",
    "vers": "images/livre.svg"
   },
   {
    "id": "t2",
    "type": "chemin",
    "libelle": "le lien de l'accueil",
    "selecteur": "a",
    "vers": "pages/agenda.html"
   },
   {
    "id": "t3",
    "type": "lienCss",
    "page": "pages/agenda.html"
   },
   {
    "id": "t4",
    "type": "chemin",
    "page": "pages/agenda.html",
    "libelle": "l'image de l'agenda",
    "selecteur": "img",
    "attribut": "src",
    "vers": "images/livre.svg"
   },
   {
    "id": "t5",
    "type": "chemin",
    "page": "pages/agenda.html",
    "libelle": "le lien « Retour »",
    "selecteur": "a",
    "vers": "index.html"
   }
  ]
 },
 "web-02-e1": {
  "titre": "Ma première page",
  "module": "web-02",
  "taches": [
   {
    "id": "t1",
    "type": "texte",
    "libelle": "le titre de l'onglet",
    "selecteur": "title",
    "egal": "Club de lecture"
   },
   {
    "id": "t2",
    "type": "texte",
    "libelle": "un grand titre <h1> dans <body>",
    "selecteur": "body > h1",
    "egal": "Bienvenue au club de lecture"
   },
   {
    "id": "t3",
    "type": "element",
    "libelle": "paragraphe <p> dans <body>",
    "selecteur": "body > p",
    "min": 2
   },
   {
    "id": "t4",
    "type": "element",
    "libelle": "<strong> dans un paragraphe",
    "selecteur": "p strong"
   },
   {
    "id": "t5",
    "type": "valide"
   }
  ]
 },
 "web-02-e2": {
  "titre": "Chasse aux erreurs",
  "module": "web-02",
  "taches": [
   {
    "id": "t1",
    "type": "texte",
    "libelle": "le titre <h1>",
    "selecteur": "h1",
    "egal": "Recette des crêpes"
   },
   {
    "id": "t2",
    "type": "element",
    "libelle": "<strong> dans le premier paragraphe",
    "selecteur": "p > strong"
   },
   {
    "id": "t3",
    "type": "texte",
    "libelle": "le sous-titre <h2>",
    "selecteur": "h2",
    "egal": "Ingrédients"
   },
   {
    "id": "t4",
    "type": "element",
    "libelle": "paragraphe",
    "selecteur": "body > p",
    "min": 3,
    "max": 3
   },
   {
    "id": "t5",
    "type": "valide"
   }
  ]
 },
 "web-03-e1": {
  "titre": "Le menu du club",
  "module": "web-03",
  "taches": [
   {
    "id": "t1",
    "type": "element",
    "libelle": "liste à puces <ul>",
    "selecteur": "body > ul"
   },
   {
    "id": "t2",
    "type": "element",
    "libelle": "élément de liste <li>",
    "selecteur": "ul > li",
    "min": 3
   },
   {
    "id": "t3",
    "type": "chemin",
    "libelle": "lien du menu",
    "selecteur": "li a",
    "vers": "index.html"
   },
   {
    "id": "t4",
    "type": "chemin",
    "libelle": "lien du menu",
    "selecteur": "li a",
    "vers": "pages/agenda.html"
   },
   {
    "id": "t5",
    "type": "chemin",
    "libelle": "lien du menu",
    "selecteur": "li a",
    "vers": "pages/membres.html"
   },
   {
    "id": "t6",
    "type": "texte",
    "libelle": "lien du menu",
    "selecteur": "li a",
    "motif": "\\S"
   }
  ]
 },
 "web-03-e2": {
  "titre": "La page du chat mascotte",
  "module": "web-03",
  "taches": [
   {
    "id": "t1",
    "type": "chemin",
    "libelle": "image",
    "selecteur": "img",
    "attribut": "src",
    "vers": "images/chat.svg"
   },
   {
    "id": "t2",
    "type": "attribut",
    "libelle": "image",
    "selecteur": "img",
    "nom": "alt",
    "nonVide": true
   },
   {
    "id": "t3",
    "type": "attribut",
    "libelle": "image",
    "selecteur": "img",
    "nom": "width",
    "motif": "^\\d+$"
   },
   {
    "id": "t4",
    "type": "element",
    "libelle": "liste numérotée <ol> avec au moins 3 <li>",
    "selecteur": "ol > li",
    "min": 3
   },
   {
    "id": "t5",
    "type": "attribut",
    "libelle": "lien",
    "selecteur": "a",
    "nom": "href",
    "motif": "^https?://",
    "tous": false
   },
   {
    "id": "t6",
    "type": "valide"
   }
  ]
 },
 "web-04-e1": {
  "titre": "Le palmarès du concours de lecture",
  "module": "web-04",
  "taches": [
   {
    "id": "t1",
    "type": "element",
    "libelle": "tableau <table>",
    "selecteur": "body > table",
    "max": 1
   },
   {
    "id": "t2",
    "type": "texte",
    "libelle": "titre du tableau <caption>",
    "selecteur": "table > caption",
    "contient": "palmarès"
   },
   {
    "id": "t3",
    "type": "element",
    "libelle": "cellule d'en-tête <th>",
    "selecteur": "table th",
    "min": 3,
    "max": 3
   },
   {
    "id": "t4",
    "type": "element",
    "libelle": "ligne <tr> du tableau",
    "selecteur": "table tr",
    "min": 4
   },
   {
    "id": "t5",
    "type": "element",
    "libelle": "cellule <td>",
    "selecteur": "table td",
    "min": 9
   },
   {
    "id": "t6",
    "type": "valide"
   }
  ]
 },
 "web-05-e1": {
  "titre": "Structurer la page d'accueil",
  "module": "web-05",
  "taches": [
   {
    "id": "t1",
    "type": "parent",
    "libelle": "le titre <h1>",
    "selecteur": "h1",
    "dans": "header"
   },
   {
    "id": "t2",
    "type": "element",
    "libelle": "<main>",
    "selecteur": "body > main",
    "min": 1,
    "max": 1
   },
   {
    "id": "t3",
    "type": "element",
    "libelle": "<div class=\"carte\"> dans <main>",
    "selecteur": "main > div.carte",
    "min": 2
   },
   {
    "id": "t4",
    "type": "parent",
    "libelle": "chaque sous-titre <h2>",
    "selecteur": "h2",
    "dans": "div.carte",
    "direct": true
   },
   {
    "id": "t5",
    "type": "element",
    "libelle": "<footer id=\"contact\">",
    "selecteur": "body > footer#contact"
   },
   {
    "id": "t6",
    "type": "ordre",
    "liste": [
     "header",
     "main",
     "footer"
    ]
   },
   {
    "id": "t7",
    "type": "valide"
   }
  ]
 },
 "web-06-e1": {
  "titre": "Les couleurs du club",
  "module": "web-06",
  "taches": [
   {
    "id": "t1",
    "type": "style",
    "libelle": "la page (body)",
    "selecteur": "body",
    "propriete": "background-color",
    "valeur": [
     "#fff8ec"
    ],
    "sansEnLigne": true
   },
   {
    "id": "t2",
    "type": "style",
    "libelle": "le paragraphe",
    "selecteur": "p",
    "propriete": "font-family",
    "valeur": [
     "arial, sans-serif",
     "arial"
    ],
    "sansEnLigne": true
   },
   {
    "id": "t3",
    "type": "style",
    "libelle": "le titre <h1>",
    "selecteur": "h1",
    "propriete": "color",
    "valeur": [
     "navy"
    ],
    "sansEnLigne": true
   },
   {
    "id": "t4",
    "type": "style",
    "libelle": "le titre <h1>",
    "selecteur": "h1",
    "propriete": "text-align",
    "valeur": "center"
   },
   {
    "id": "t5",
    "type": "style",
    "libelle": "les sous-titres <h2>",
    "selecteur": "h2",
    "propriete": "font-size",
    "valeur": "22px"
   },
   {
    "id": "t6",
    "type": "style",
    "libelle": "les liens du menu",
    "selecteur": "#menu a",
    "propriete": "text-decoration",
    "valeur": [
     "none"
    ]
   },
   {
    "id": "t7",
    "type": "valide"
   }
  ]
 },
 "web-06-e2": {
  "titre": "Classes et identifiants en CSS",
  "module": "web-06",
  "taches": [
   {
    "id": "t1",
    "type": "style",
    "libelle": "les cartes",
    "selecteur": ".carte:not(.important)",
    "propriete": "background-color",
    "valeur": [
     "white",
     "#ffffff"
    ]
   },
   {
    "id": "t2",
    "type": "style",
    "libelle": "la carte importante",
    "selecteur": ".important",
    "propriete": "background-color",
    "valeur": [
     "lightyellow",
     "#ffffe0"
    ]
   },
   {
    "id": "t3",
    "type": "style",
    "libelle": "le menu",
    "selecteur": "#menu",
    "propriete": "background-color",
    "different": "transparent"
   },
   {
    "id": "t4",
    "type": "style",
    "libelle": "le texte en note",
    "selecteur": ".note",
    "propriete": "font-weight",
    "valeur": "bold"
   },
   {
    "id": "t5",
    "type": "style",
    "libelle": "le pied de page",
    "selecteur": "footer",
    "propriete": "color",
    "valeur": [
     "gray",
     "grey",
     "#808080"
    ]
   },
   {
    "id": "t6",
    "type": "sansStyleEnLigne"
   }
  ]
 },
 "web-07-e1": {
  "titre": "Quadriller l'horaire",
  "module": "web-07",
  "taches": [
   {
    "id": "t1",
    "type": "style",
    "libelle": "les cellules <td>",
    "selecteur": "td",
    "propriete": "border-top-style",
    "valeur": "solid"
   },
   {
    "id": "t2",
    "type": "style",
    "libelle": "les cellules <td>",
    "selecteur": "td",
    "propriete": "border-top-width",
    "valeur": "1px"
   },
   {
    "id": "t3",
    "type": "style",
    "libelle": "les cellules d'en-tête <th>",
    "selecteur": "th",
    "propriete": "border-top-style",
    "valeur": "solid"
   },
   {
    "id": "t4",
    "type": "style",
    "libelle": "le tableau",
    "selecteur": "table",
    "propriete": "border-collapse",
    "valeur": "collapse"
   },
   {
    "id": "t5",
    "type": "style",
    "libelle": "les cellules <td>",
    "selecteur": "td",
    "propriete": "padding-left",
    "min": 6,
    "unite": "px"
   },
   {
    "id": "t6",
    "type": "style",
    "libelle": "les cellules d'en-tête <th>",
    "selecteur": "th",
    "propriete": "background-color",
    "different": "transparent"
   },
   {
    "id": "t7",
    "type": "valide"
   }
  ]
 },
 "web-07-e2": {
  "titre": "Des cartes bien espacées",
  "module": "web-07",
  "taches": [
   {
    "id": "t1",
    "type": "style",
    "libelle": "les cartes",
    "selecteur": ".carte",
    "propriete": "border-top-style",
    "valeur": [
     "solid",
     "dashed",
     "dotted",
     "double"
    ]
   },
   {
    "id": "t2",
    "type": "style",
    "libelle": "les cartes",
    "selecteur": ".carte",
    "propriete": "border-radius",
    "min": 1,
    "unite": "px"
   },
   {
    "id": "t3",
    "type": "style",
    "libelle": "les cartes",
    "selecteur": ".carte",
    "propriete": "padding-top",
    "valeur": "10px"
   },
   {
    "id": "t4",
    "type": "style",
    "libelle": "les cartes",
    "selecteur": ".carte",
    "propriete": "padding-left",
    "valeur": "10px"
   },
   {
    "id": "t5",
    "type": "style",
    "libelle": "les cartes",
    "selecteur": ".carte",
    "propriete": "margin-bottom",
    "valeur": "20px"
   },
   {
    "id": "t6",
    "type": "style",
    "libelle": "les cartes",
    "selecteur": ".carte",
    "propriete": "width",
    "valeur": "300px"
   },
   {
    "id": "t7",
    "type": "style",
    "libelle": "le menu",
    "selecteur": "#menu",
    "propriete": "border-bottom-style",
    "valeur": "solid"
   },
   {
    "id": "t8",
    "type": "style",
    "libelle": "le menu",
    "selecteur": "#menu",
    "propriete": "border-top-style",
    "valeur": [
     "none"
    ]
   },
   {
    "id": "t9",
    "type": "valide"
   }
  ]
 },
 "web-08-e1": {
  "titre": "L'octet à interrupteurs",
  "module": "web-08",
  "moteur": "theorie",
  "taches": [
   {
    "id": "b1",
    "type": "octet",
    "attendu": 5,
    "nbits": 8,
    "poids": true,
    "somme": true,
    "points": 1
   },
   {
    "id": "b2",
    "type": "octet",
    "attendu": 20,
    "nbits": 8,
    "poids": true,
    "somme": true,
    "points": 1
   },
   {
    "id": "b3",
    "type": "octet",
    "attendu": 100,
    "nbits": 8,
    "poids": true,
    "somme": false,
    "points": 2
   },
   {
    "id": "b4",
    "type": "octet",
    "attendu": 255,
    "nbits": 8,
    "poids": true,
    "somme": false,
    "points": 1
   },
   {
    "id": "b5",
    "type": "octet",
    "attendu": 130,
    "nbits": 8,
    "poids": false,
    "somme": false,
    "points": 2
   },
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
    "attendu": 65,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "n3",
    "type": "nombre",
    "attendu": 256,
    "tolerance": 0,
    "points": 1
   }
  ]
 },
 "web-08-e2": {
  "titre": "Binaire et hexadécimal",
  "module": "web-08",
  "moteur": "theorie",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "A",
     "C",
     "E",
     "F"
    ],
    "droite": [
     "10",
     "12",
     "14",
     "15"
    ],
    "paires": [
     0,
     1,
     2,
     3
    ],
    "points": 1
   },
   {
    "id": "a2",
    "type": "associer",
    "gauche": [
     "3",
     "8",
     "A",
     "F"
    ],
    "droite": [
     "0011",
     "1000",
     "1010",
     "1111"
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
    "attendu": 28,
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
    "id": "t1",
    "type": "texte",
    "acceptes": [
     "20",
     "0x20",
     "#20"
    ],
    "points": 1
   },
   {
    "id": "t2",
    "type": "texte",
    "acceptes": [
     "F0",
     "0xF0",
     "#F0"
    ],
    "points": 1
   },
   {
    "id": "t3",
    "type": "texte",
    "acceptes": [
     "1001"
    ],
    "points": 1
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "10 en hexadécimal",
     "FF en hexadécimal",
     "111 en binaire",
     "11111 en binaire",
     "10 en décimal"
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
   }
  ]
 },
 "web-09-e1": {
  "titre": "Le mélangeur de lumière",
  "module": "web-09",
  "moteur": "theorie",
  "taches": [
   {
    "id": "c1",
    "type": "couleur",
    "attendu": [
     255,
     255,
     0
    ],
    "tolerance": 5,
    "hexa": true,
    "points": 1
   },
   {
    "id": "c2",
    "type": "couleur",
    "attendu": [
     0,
     255,
     255
    ],
    "tolerance": 5,
    "hexa": true,
    "points": 1
   },
   {
    "id": "c3",
    "type": "couleur",
    "attendu": [
     255,
     128,
     0
    ],
    "tolerance": 30,
    "cible": "#ff8000",
    "hexa": false,
    "points": 2
   },
   {
    "id": "c4",
    "type": "couleur",
    "attendu": [
     51,
     102,
     204
    ],
    "tolerance": 0,
    "hexa": true,
    "points": 2
   },
   {
    "id": "t1",
    "type": "texte",
    "acceptes": [
     "#FF0080",
     "FF0080"
    ],
    "points": 2
   },
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "#FFFFFF",
     "#000000",
     "#00FF00",
     "#777777",
     "#FF00FF"
    ],
    "droite": [
     "Blanc",
     "Noir",
     "Vert",
     "Gris",
     "Magenta"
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
 "web-09-e2": {
  "titre": "La palette du club",
  "module": "web-09",
  "taches": [
   {
    "id": "t1",
    "type": "style",
    "libelle": "la page <body>",
    "selecteur": "body",
    "propriete": "background-color",
    "valeur": "#101040",
    "points": 1
   },
   {
    "id": "t2",
    "type": "style",
    "libelle": "le titre <h1>",
    "selecteur": "h1",
    "propriete": "color",
    "valeur": "#ffcc00",
    "points": 1
   },
   {
    "id": "t3",
    "type": "style",
    "libelle": "les paragraphes",
    "selecteur": "p:not(.alerte)",
    "propriete": "color",
    "valeur": "#ffffff",
    "points": 1
   },
   {
    "id": "t4",
    "type": "style",
    "libelle": "l'alerte",
    "selecteur": ".alerte",
    "propriete": "color",
    "valeur": "#ff8080",
    "points": 1
   }
  ]
 },
 "web-09-e3": {
  "titre": "Quelle image pour quel usage ?",
  "module": "web-09",
  "moteur": "theorie",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "Le nombre de pixels, largeur × hauteur",
     "Le nombre de pixels par pouce",
     "La façon d'enregistrer l'image : .jpg, .png, .svg…",
     "Les nombres qui représentent chaque pixel"
    ],
    "droite": [
     "Définition",
     "Résolution",
     "Format",
     "Codage"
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
    "attendu": 480000,
    "tolerance": 0,
    "unite": "pixels",
    "points": 1
   },
   {
    "id": "n2",
    "type": "nombre",
    "attendu": 1440000,
    "tolerance": 0,
    "unite": "octets",
    "points": 1
   },
   {
    "id": "n3",
    "type": "nombre",
    "attendu": 5,
    "tolerance": 0,
    "unite": "pouces",
    "points": 1
   },
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "JPEG",
     "PNG",
     "SVG",
     "GIF"
    ],
    "elements": [
     "Photo des vacances",
     "Capture d'écran bien nette",
     "Détourage d'un personnage sur fond transparent, avec 16 millions de couleurs",
     "Logo affiché en petit et sur une bâche géante",
     "Petite animation en boucle"
    ],
    "solution": [
     0,
     1,
     1,
     2,
     3
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Elle gagne des détails",
     "Elle devient floue ou pixelisée",
     "Son format change"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "web-10-e1": {
  "titre": "Le détective des caractères",
  "module": "web-10",
  "moteur": "theorie",
  "taches": [
   {
    "id": "a1",
    "type": "associer",
    "gauche": [
     "ASCII",
     "ISO 8859-1",
     "ISO 8859-15",
     "UTF-8"
    ],
    "droite": [
     "128 caractères, sans accent",
     "1 octet, avec é et ç, mais sans €",
     "1 octet, avec € et œ",
     "1 à 4 octets, toutes les écritures"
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
    "id": "b1",
    "type": "octet",
    "attendu": 65,
    "nbits": 8,
    "poids": true,
    "somme": false,
    "points": 1
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 68,
    "tolerance": 0,
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Le clavier est en anglais",
     "Un fichier UTF-8 est lu comme de l'ISO 8859-1",
     "La police de caractères manque"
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
     "ASCII suffit",
     "ASCII ne suffit pas"
    ],
    "elements": [
     "Bonjour",
     "robot-42",
     "élève",
     "ça va",
     "12 €"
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
    "id": "n2",
    "type": "nombre",
    "attendu": 5,
    "tolerance": 0,
    "unite": "octets",
    "points": 1
   }
  ]
 },
 "web-10-e2": {
  "titre": "Réparer les accents",
  "module": "web-10",
  "taches": [
   {
    "id": "t1",
    "type": "attribut",
    "libelle": "la balise <meta charset>",
    "selecteur": "head > meta[charset]",
    "nom": "charset",
    "motif": "^utf-8$",
    "points": 1
   },
   {
    "id": "t2",
    "type": "texte",
    "libelle": "le titre <h1>",
    "selecteur": "h1",
    "contient": "Bibliothèque de l'école",
    "points": 1
   },
   {
    "id": "t3",
    "type": "texte",
    "libelle": "le paragraphe",
    "selecteur": "p",
    "contient": "à tous les élèves, de 8 h à 16 h",
    "points": 1
   },
   {
    "id": "t4",
    "type": "texte",
    "libelle": "le lien",
    "selecteur": "a",
    "contient": "réseau des bibliothèques",
    "points": 1
   },
   {
    "id": "t5",
    "type": "attribut",
    "libelle": "le lien",
    "selecteur": "a",
    "nom": "href",
    "motif": "^https://www\\.bibliotheque\\.exemple/?$",
    "points": 1
   }
  ]
 },
 "web-10-e3": {
  "titre": "Relatif ou absolu ?",
  "module": "web-10",
  "moteur": "theorie",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "Lien relatif",
     "Lien absolu",
     "Ne marchera pas en ligne"
    ],
    "elements": [
     "pages/agenda.html",
     "../index.html",
     "https://www.musee.exemple",
     "https://meteo.exemple/demain.html",
     "C:/Documents/logo.svg"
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
    "id": "t1",
    "type": "texte",
    "acceptes": [
     "../images/logo.svg"
    ],
    "points": 1
   },
   {
    "id": "t2",
    "type": "texte",
    "acceptes": [
     "membres.html",
     "./membres.html"
    ],
    "points": 1
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Ils sont plus colorés",
     "Ils continuent de marcher si on déplace tout le site",
     "Ils sont obligatoires en HTML"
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
     "Une recette expliquée étape par étape",
     "Le site de l'école, avec un menu",
     "Une encyclopédie des animaux aux articles liés entre eux"
    ],
    "droite": [
     "Linéaire",
     "Hiérarchique",
     "En réseau"
    ],
    "paires": [
     0,
     1,
     2
    ],
    "points": 2
   },
   {
    "id": "o1",
    "type": "ordonner",
    "elements": [
     "Créer les dossiers et les fichiers",
     "Tester tous les liens",
     "Dessiner l'arbre du site",
     "Lister les pages nécessaires",
     "Écrire le menu et les liens"
    ],
    "ordre": [
     3,
     2,
     0,
     4,
     1
    ],
    "partiel": true,
    "points": 2
   }
  ]
 },
 "web-10-e4": {
  "titre": "Dessiner l'arbre d'un site",
  "module": "web-10",
  "moteur": "theorie",
  "taches": [
   {
    "id": "a1",
    "type": "arbre",
    "pages": [
     "Matchs",
     "Accueil",
     "Contact",
     "Équipe"
    ],
    "solution": [
     1,
     -1,
     1,
     1
    ],
    "points": 2
   },
   {
    "id": "a2",
    "type": "arbre",
    "pages": [
     "Cantine",
     "Options",
     "Accueil",
     "Informatique",
     "Vie à l'école",
     "Clubs",
     "Contact",
     "Sciences"
    ],
    "solution": [
     4,
     2,
     -1,
     1,
     2,
     4,
     2,
     1
    ],
    "points": 3
   },
   {
    "id": "n1",
    "type": "nombre",
    "attendu": 2,
    "tolerance": 0,
    "unite": "clics",
    "points": 1
   },
   {
    "id": "a3",
    "type": "arbre",
    "pages": [
     "soupes.html",
     "index.html",
     "brouillon.html",
     "recettes.html",
     "tartes.html",
     "astuces.html"
    ],
    "solution": [
     3,
     -1,
     null,
     1,
     3,
     1
    ],
    "points": 3,
    "html": "<table><tr><th>Dans la page…</th><th>… il y a des liens vers</th></tr><tr><td>index.html</td><td>recettes.html, astuces.html</td></tr><tr><td>recettes.html</td><td>tartes.html, soupes.html</td></tr></table>"
   },
   {
    "id": "a4",
    "type": "arbre",
    "pages": [
     "Chapitre 2",
     "Fin",
     "Accueil",
     "Chapitre 1"
    ],
    "solution": [
     3,
     0,
     -1,
     2
    ],
    "points": 2
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Toutes les pages, même les plus petites",
     "L'accueil et les rubriques, juste sous l'accueil",
     "Seulement la dernière page"
    ],
    "bonnes": [
     1
    ],
    "points": 1
   }
  ]
 },
 "web-11-e1": {
  "titre": "Comprendre une demande",
  "module": "web-11",
  "moteur": "theorie",
  "taches": [
   {
    "id": "c1",
    "type": "classer",
    "categories": [
     "But",
     "Public",
     "Contenu",
     "Contrainte"
    ],
    "elements": [
     "Faire connaître la ludothèque",
     "Les familles du quartier",
     "Les heures d'ouverture",
     "La liste des jeux",
     "Six pages au maximum",
     "En vert et blanc",
     "Pour le 1er mars"
    ],
    "solution": [
     0,
     1,
     2,
     2,
     3,
     3,
     3
    ],
    "points": 3
   },
   {
    "id": "q1",
    "type": "qcm",
    "choix": [
     "Quelles sont vos heures d'ouverture exactes ?",
     "De quelle couleur voulez-vous le site ?",
     "Combien de pages au maximum ?"
    ],
    "bonnes": [
     0
    ],
    "points": 1
   },
   {
    "id": "a1",
    "type": "arbre",
    "pages": [
     "Nos jeux",
     "Jeux de plateau",
     "Accueil",
     "Météo du jour",
     "Contact",
     "Jeux de cartes",
     "Infos pratiques"
    ],
    "solution": [
     2,
     0,
     -1,
     null,
     2,
     0,
     2
    ],
    "points": 3
   },
   {
    "id": "a2",
    "type": "associer",
    "gauche": [
     "Accueil",
     "Nos jeux",
     "Les couleurs du site",
     "La photo de la salle"
    ],
    "droite": [
     "index.html",
     "pages/nos-jeux.html",
     "css/style.css",
     "images/salle.jpg"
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
    "id": "a3",
    "type": "associer",
    "gauche": [
     "Le menu",
     "Les prix par durée de prêt",
     "La liste des jeux",
     "La photo"
    ],
    "droite": [
     "<nav>",
     "<table>",
     "<ul>",
     "<img>"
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
     "Copier le modèle et remplir chaque page",
     "Lire la demande et poser des questions",
     "Contrôler le site avec la demande sous les yeux",
     "Coder une page modèle et la tester",
     "Choisir les pages et dessiner l'arbre"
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
   }
  ]
 },
 "web-11-e2": {
  "titre": "À toi de concevoir : le refuge de montagne",
  "module": "web-11",
  "taches": [
   {
    "id": "t1",
    "type": "nbPages",
    "min": 4,
    "points": 1
   },
   {
    "id": "t2",
    "type": "nomsFichiers",
    "min": 4,
    "points": 1
   },
   {
    "id": "t3",
    "type": "menuCommun",
    "min": 4,
    "points": 1
   },
   {
    "id": "t4",
    "type": "element",
    "portee": "toutes",
    "pages": 4,
    "libelle": "<h1>",
    "selecteur": "h1",
    "min": 1,
    "max": 1,
    "points": 1
   },
   {
    "id": "t5",
    "type": "lienCss",
    "portee": "toutes",
    "pages": 4,
    "points": 1
   },
   {
    "id": "t6",
    "type": "element",
    "portee": "une",
    "libelle": "<table> avec des en-têtes",
    "selecteur": "table th",
    "min": 2,
    "points": 1
   },
   {
    "id": "t7",
    "type": "texte",
    "portee": "une",
    "libelle": "le tableau",
    "selecteur": "table",
    "motif": "24[\\s\\S]*62|62[\\s\\S]*24",
    "points": 1
   },
   {
    "id": "t8",
    "type": "element",
    "portee": "une",
    "libelle": "les éléments <li> de la liste",
    "selecteur": "li:not(nav li)",
    "min": 3,
    "points": 1
   },
   {
    "id": "t9",
    "type": "texte",
    "portee": "une",
    "libelle": "la page",
    "selecteur": "body",
    "contient": "refuge@troislacs.exemple",
    "points": 1
   },
   {
    "id": "t10",
    "type": "chemin",
    "portee": "une",
    "libelle": "l'image",
    "selecteur": "img[alt]",
    "attribut": "src",
    "vers": "images/refuge.svg",
    "points": 1
   },
   {
    "id": "t11",
    "type": "style",
    "portee": "toutes",
    "pages": 4,
    "libelle": "la page <body>",
    "selecteur": "body",
    "propriete": "background-color",
    "different": [
     "transparent",
     "#ffffff"
    ],
    "sansEnLigne": true,
    "points": 1
   },
   {
    "id": "t12",
    "type": "style",
    "portee": "toutes",
    "pages": 4,
    "libelle": "le titre <h1>",
    "selecteur": "h1",
    "propriete": "color",
    "different": [
     "#000000"
    ],
    "sansEnLigne": true,
    "points": 1
   },
   {
    "id": "t13",
    "type": "valide",
    "portee": "toutes",
    "pages": 4,
    "points": 1
   }
  ]
 }
};
