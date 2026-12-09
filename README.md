# vinzworld-prez-theme

Thème **VinzWorld** pour [Motion Canvas](https://motioncanvas.io). Il fournit :

- une palette tirée du logo ;
- des composants, des animations et une configuration Vite ;
- une commande de rendu MP4 ;
- un modèle [Copier](https://copier.readthedocs.io) pour créer une nouvelle présentation.

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src=".readme/vinzworld-showcase.webp" alt="Démonstration du thème VinzWorld" width="100%"></p>

## Créer une présentation

```sh
copier copy gh:bigbrozer/vinzworld-prez-theme ma-prez
cd ma-prez && npm install
npm start          # éditeur + aperçu : http://localhost:9000
npm run make       # rendu → output/<nom>.mp4
```

Le projet généré contient un `AGENTS.md`, qui guide un agent IA dans l'écriture des scènes. Les présentations existantes récupèrent les évolutions du modèle avec `copier update`.

Le [mode d'emploi](USAGE.md) détaille la suite : écrire ses scènes, produire la vidéo, mettre à jour une présentation et les usages avancés.

## Utiliser le thème

```tsx
import { addHeader, C, setupBackground } from "vinzworld-prez-theme";
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import { vinzworld } from "vinzworld-prez-theme/vite";
export default defineConfig({ plugins: vinzworld() });
```

La dépendance s'installe depuis GitHub :

```json
"vinzworld-prez-theme": "github:bigbrozer/vinzworld-prez-theme#v0.1.0"
```

npm compile `dist/` à l'installation, via le script `prepare`.

npm 12 bloque par défaut les dépendances git et les scripts d'installation. Le modèle ajoute donc deux réglages, limités au projet :

- `.npmrc` avec `allow-git=root` ;
- `allowScripts` dans `package.json`, pour le thème et les binaires ffmpeg/ffprobe.

## Structure

```text
src/
  theme/        colors.ts (C, ACCENTS, accent), fonts.ts (F), alpha.ts
  components/   un composant par fichier (Background, Header, Icon, IconBadge, Pill, Chip,
                Avatar, AppWindow, MonoLine, WindowDots, VinzWorldLogo)
  animations/   popIn, riseIn, slideIn, highlight/unhighlight
  utils/        noLayout
  vite.ts       vinzworld() : Motion Canvas + FFmpeg + dédoublonnage de Motion Canvas
  index.ts      point d'entrée du paquet
assets/         vinzworld-logo.webp (512×512, alpha)
bin/            vinzworld-prez render (Vite + Chromium headless + exporteur FFmpeg)
showcase/       présentation vitrine de tous les jetons et composants
template/       modèle Copier (copier.yml à la racine)
```

## Développer le thème

```sh
npm install        # compile aussi dist/
npm start          # vitrine dans l'éditeur Motion Canvas
npm run showcase   # rendu de la vitrine → output/vinzworld-showcase.mp4
npm run build      # recompile dist/
```

Après une modification, vérifier le résultat dans la vitrine. Pour publier une version :

1. Mettre à jour `version` dans `package.json`.
2. Créer le tag `git tag vX.Y.Z` et le pousser.

Copier propose le dernier tag par défaut. Les présentations, elles, épinglent la version dans leur `package.json`.
