# Plan de présentation animée — VinzWorld[CHAT]

## Objectif

Présenter le service **VinzWorld[CHAT]**, instance OpenWebUI d'IA, à destination des utilisateurs du VinzWorld.

---

## Structure de la présentation

| # | Scène                            | Contenu visuel                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Durée   |
|---|----------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|
| 0 | **Intro**                        | Titre « VinzWorld[CHAT] » + tagline « Le service d'IA du VinzWorld » + URL `https://chat.ia.vinzworld.fr`                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 5-8 s   |
| 1 | **Chat avec l'IA**               | Les 3 modèles sous forme de cartes animées :<br>• **Le Chaton** — « Petit, vif et étonnamment bavard. Il retombe toujours sur ses pattes, même après une question piège. »<br>• **Le Chage** — « Un vieux matou qui a de la bouteille. Il somnole en apparence, mais rien ne lui échappe. »<br>• **Démochat** — « Il ne dort pas sur le lit, il dort en dessous. Posez-lui n'importe quelle question, il n'a jamais appris à dire non. »                                                                                                                                   | 15-20 s |
| 2 | **Outils intégrés**              | Titre + explication courte (outils que l'IA peut invoquer automatiquement) + liste animée :<br>• Navigateur web<br>• Recherche web<br>• Exécution de code (Python, etc.)<br>• Lecture/écriture de fichiers<br>• Affichage de fichiers et images<br>• Recherche dans la base de connaissances<br>• Requête de chat<br>• Recherche d'utilisateurs                                                                                                                                                                                                                            | 10-15 s |
| 3 | **Skills**                       | Titre + explication (instructions spécialisées que l'IA peut charger pour certaines tâches) + liste :<br>• `danbooru-tags` — Conversion d'images/descriptions en tags Danbooru<br>• `diagram-design` — Création de diagrammes (architecture, flux, Gantt, radar…) en HTML/SVG/PNG<br>• `minimax-h3-image-prompt-writing` — Rédaction de prompts image pour MiniMax-H3<br>• `minimax-h3-prompt-writing` — Prompts vidéo pour MiniMax H3<br>• `krea2-prompting` — Prompts image pour Krea 2 / ComfyUI<br>• `moss-image-prompt-enhancer` — Amélioration de prompts image MOSS | 10-15 s |
| 4 | **Génération d'images & vidéos** | Titre + visuel (galerie générée en temps réel) + explication : l'IA peut générer des images et vidéos à partir de descriptions textuelles + liste des moteurs :<br>• MiniMax H3 — Images haute qualité<br>• MiniMax H3 — Vidéos courtes<br>• Krea 2 / ComfyUI — Génération avancée via Stable Diffusion<br>• MOSS — Enhancement et variation d'images                                                                                                                                                                                                                      | 10-15 s |
| 5 | **Terminal / Code**              | Explication : exécution directe de commandes shell, scripts Python, vérification d'état du système… + visuel terminal animé                                                                                                                                                                                                                                                                                                                                                                                                                                                | 10-12 s |
| 6 | **Présentation / Affichage**     | Visualisation inline de fichiers (images PNG/JPEG, PDF, documents) directement dans le chat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 8-10 s  |
| 7 | **Organisation des messages**    | Gestion par dossiers et tags pour structurer ses conversations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 10-12 s |
| 8 | **Partages**                     | Partage de chats, fichiers et collaboration entre utilisateurs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 8-10 s  |
| 9 | **Outro**                        | Rappel du lien `https://chat.ia.vinzworld.fr` + animation de fin                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 5 s     |

**Durée totale estimée : ~2 min 45 s**

---

## Approche technique

### Option retenue : Motion Canvas (projet TypeScript)

| Critère         | Détail                                                                                                                                          |
|-----------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| **Technologie** | Motion Canvas — framework d'animation programmée en TypeScript                                                                                  |
| **Rendu**       | Compilation en vidéo MP4 via `npm run make` (`scripts/render.mjs` : Vite + Chromium headless via Playwright, exporteur `@motion-canvas/ffmpeg`) |
| **Thème**       | Fond sombre (`#1a1a2e`), accents violet/bleu électrique, typographie moderne sans-serif                                                         |
| **Animations**  | Fade in/out, slide, zoom sur les cartes modèles, apparition progressive des listes, transitions fluides entre scènes                            |
| **Livrable**    | Projet Motion Canvas (racine du dépôt, scènes dans `src/scenes/`) + vidéo `output/vinzworld-chat.mp4`                                           |
| **Avantage**    | Code versionnable, réutilisable, animations vectorielles de qualité professionnelle                                                             |

### Alternatives envisagées

| Outil                | Pourquoi écarté ici                                                                 |
|----------------------|-------------------------------------------------------------------------------------|
| **Manim**            | Réservé aux vidéos mathématiques ; surkill pour une démo UI et très lent à compiler |
| **Page HTML animée** | Moins de contrôle sur les animations vectorielles, pas de rendu vidéo natif         |

---

## Étapes de réalisation

1. ✅ Plan validé (ce document)
2. ✅ Initialisation du projet Motion Canvas (`npx @motion-canvas/create vinzworld-chat`)
3. ✅ Installation des dépendances (`npm install` + Playwright Chromium)
4. ✅ Écriture des scènes (`src/scenes/00-intro.tsx` … `09-outro.tsx`, composants partagés dans `src/lib/`)
5. ⬜ Revue du contenu et ajustements (corrections visuelles faites ; relecture humaine du texte à faire)
6. ✅ Compilation de la vidéo MP4 (`npm run make` → `output/vinzworld-chat.mp4`, 1920×1080, 60 fps, 1 min 47 s)
7. ✅ Inspection du rendu final

---

*Document créé le 27/11/2026*
