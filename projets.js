/* Fichier écrit par editeur.html : passe par l'éditeur pour le modifier. */
window.PROJETS = [
  {
    "id": "app-repas",
    "section": "projets",
    "nom": "EasyMeal",
    "theme": "App iPhone",
    "etat": "encours",
    "description": "Tu photographies ton assiette, l'IA repère les aliments et estime les portions. L'app affiche les *calories et macros*, un *score sur 100* et un conseil selon ton objectif. Les résultats sont des estimations et ne remplacent pas un avis médical professionnel.",
    "points": [
      "*Code-barres* : scanne un produit emballé, il est noté",
      "*Protéines et eau* suivies sur la journée",
      "*Rendu Apple* : SwiftUI, Liquid Glass, mode sombre"
    ],
    "technos": [
      "Swift",
      "SwiftUI",
      "Python",
      "FastAPI"
    ],
    "lien": "",
    "media": {
      "type": "image",
      "src": "media/projets/easymeal.webp"
    },
    "lienTexte": "",
    "cadrage": "remplir",
    "cache": false
  },
  {
    "id": "ui-imgui",
    "section": "projets",
    "nom": "Arcane Cheats",
    "theme": "Design d'interface",
    "etat": "encours",
    "description": "Loader signé avec CDN chiffré. Marvel Rivals , Rob Run et Arcane / Hogwarts Legacy.",
    "points": [
      "*Avada* : thème vert, pour ArcaneMP",
      "*Rob Run* : thème orange",
      "*Ruby* : thème violet, pour Marvel Rivals"
    ],
    "technos": [
      "C++",
      "Dear ImGui"
    ],
    "lien": "",
    "media": {
      "type": "video",
      "src": "media/projets/ui-imgui.mp4",
      "poster": "media/projets/ui-imgui.jpg"
    },
    "cadrage": "entier",
    "lienTexte": "",
    "cache": false
  },
  {
    "id": "myhomio",
    "section": "projets",
    "nom": "MyHomio",
    "theme": "Boutique en ligne",
    "etat": "encours",
    "description": "Le site d'une marque de *canapés livrés compressés* en Belgique et en France : pas de montage, on déballe et le canapé se déploie. J'ai fait la boutique Shopify.",
    "technos": [
      "Shopify",
      "Liquid"
    ],
    "lien": "https://myhomio.be",
    "media": {
      "type": "image",
      "src": "media/projets/myhomio.webp"
    },
    "lienTexte": "Voir le site"
  },
  {
    "id": "studio-agents",
    "section": "projets",
    "nom": "Studio d'agents",
    "theme": "Orchestration",
    "etat": "encours",
    "visuel": "agents",
    "description": "Un *directeur* qui reçoit mes idées à l'oral et répartit le travail entre dix agents spécialisés : produit, design, iOS, backend, vision, nutrition, sécurité, business, tests, recherche. Chaque décision est notée dans un *vault Obsidian*.",
    "points": [
      "*Règle d'or* : rien n'est publié, payé ou soumis sans mon feu vert"
    ],
    "technos": [
      "Claude Code",
      "Agents",
      "Obsidian"
    ],
    "lien": ""
  },
  {
    "id": "creature-jump",
    "section": "projets",
    "nom": "Creature Jump",
    "theme": "Jeu Roblox",
    "etat": "encours",
    "media": {
      "type": "video",
      "src": "media/projets/creature-jump.mp4",
      "poster": "media/projets/creature-jump.jpg"
    },
    "description": "Un simulateur de saut sur Roblox : arrête la barre au bon moment, grimpe de la prairie jusqu'aux planètes et *débloque des créatures* qui travaillent pour toi dans ton enclos.",
    "points": [
      "*18 biomes* à traverser, de plus en plus haut",
      "Collection de créatures avec *raretés* et révélations animées",
      "Le *serveur décide de tout* : sauts, argent et inventaire"
    ],
    "technos": [
      "Roblox",
      "Luau"
    ],
    "lien": ""
  },
  {
    "id": "foc-jjk",
    "section": "termines",
    "nom": "FOC JJK",
    "theme": "Founder & lead dev",
    "etat": "termine",
    "description": "Serveur roleplay *Jujutsu Kaisen* sur Garry's Mod, dont j'étais fondateur et lead dev : sorts, clans et écoles. Avant, le serveur s'appelait *SDA JJK*.",
    "technos": [
      "Garry's Mod",
      "Lua"
    ],
    "lien": "https://www.tiktok.com/@foc_jjk",
    "lienTexte": "Voir le TikTok"
  },
  {
    "id": "zcreator",
    "section": "outils",
    "nom": "ZCreator",
    "theme": "Garry's Mod",
    "etat": "publie",
    "media": {
      "type": "video",
      "src": "media/zcreator.mp4",
      "poster": "media/zcreator.jpg"
    },
    "description": "Génère en quelques secondes la structure complète d'un addon Garry's Mod : client, serveur, partagé, fichiers de config. Livré en *exécutable autonome*.",
    "technos": [
      "Python",
      "PyInstaller"
    ],
    "lien": "https://github.com/70lty/ZCreator"
  },
  {
    "id": "z-utils",
    "section": "outils",
    "nom": "Z-Utils",
    "theme": "3D",
    "etat": "publie",
    "media": {
      "type": "video",
      "src": "media/zutils.mp4",
      "poster": "media/zutils.jpg"
    },
    "description": "Addon Blender avec *mise à jour automatique* depuis GitHub et outils pour les os (rotation des bones) dans un onglet dédié.",
    "technos": [
      "Python",
      "Blender API"
    ],
    "lien": "https://github.com/70lty/Z-Utils"
  },
  {
    "id": "salatreminder",
    "section": "outils",
    "nom": "SalatReminder",
    "theme": "Windows",
    "etat": "publie",
    "media": {
      "type": "video",
      "src": "media/salat.mp4",
      "poster": "media/salat.jpg"
    },
    "description": "Petit outil Windows qui se lance au démarrage et rappelle l'heure de la prière par un triple bip, selon ta ville.",
    "technos": [
      "C#",
      ".NET"
    ],
    "lien": "https://github.com/70lty/SalatReminder"
  },
  {
    "id": "addons-zolty",
    "section": "outils",
    "nom": "Addons Zolty",
    "theme": "Garry's Mod",
    "etat": "publie",
    "media": {
      "type": "video",
      "src": "media/addons.mp4",
      "poster": "media/addons.jpg"
    },
    "description": "Ma collection d'addons Garry's Mod regroupée dans un seul dépôt : thème, correctifs Lua et mécaniques de jeu.",
    "technos": [
      "Lua",
      "GMod"
    ],
    "lien": "https://github.com/70lty/zolty"
  }
];
