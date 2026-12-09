# Mode d'emploi

Ce guide explique comment créer une présentation VinzWorld à partir du modèle, puis la faire évoluer. Il commence par l'essentiel et entre ensuite dans les détails.

- [Démarrage rapide](#démarrage-rapide)
- [Écrire ses scènes](#écrire-ses-scènes)
- [Produire la vidéo](#produire-la-vidéo)
- [Mettre à jour une présentation](#mettre-à-jour-une-présentation)
- [Usages avancés](#usages-avancés)
- [Dépannage](#dépannage)

## Démarrage rapide

### Prérequis

- **Node.js** et **npm** : version indiquée dans `.tool-versions`, à installer par exemple avec [mise](https://mise.jdx.dev) ou asdf ;
- **[Copier](https://copier.readthedocs.io)** 9 ou plus récent : `pipx install copier` ;
- les polices **Fira Sans** et **Fira Code**, installées sur le système ;
- **Chromium**, pour le rendu MP4 uniquement.

### Créer, prévisualiser, rendre

```sh
copier copy gh:bigbrozer/vinzworld-prez-theme ma-prez
cd ma-prez
npm install
npm start          # éditeur + aperçu : http://localhost:9000
npm run make       # rendu → output/<nom>.mp4
```

Copier pose quelques questions. Les valeurs par défaut conviennent pour un premier essai.

| Question       | Rôle                                                                |
| -------------- | ------------------------------------------------------------------- |
| `project_name` | Nom technique, en minuscules et tirets. Donne le nom du MP4         |
| `title`        | Titre affiché dans l'intro et l'outro                               |
| `tagline`      | Phrase d'accroche sous le titre                                     |
| `url`          | URL mise en avant dans l'intro et l'outro. Laisser vide pour aucune |
| `github_repo`  | Dépôt du thème. Ne changer que pour utiliser un fork                |
| `theme_ref`    | Version du thème installée. Par défaut, celle du modèle utilisé     |

Le projet généré contient trois scènes : une intro, une scène d'exemple et une outro. Pensez à l'initialiser comme dépôt git (`git init`, premier commit) : `copier update` en aura besoin.

## Écrire ses scènes

### Le principe

Une présentation est une suite de scènes, une par fichier :

```text
src/
  project.ts          liste ordonnée des scènes
  constants.ts        titre, accroche et URL (réponses Copier)
  scenes/
    00-intro.tsx
    01-example.tsx    modèle à dupliquer, puis à supprimer
    99-outro.tsx
```

### Ajouter une scène

1. Copier `src/scenes/01-example.tsx` vers `src/scenes/02-mon-sujet.tsx`.
2. L'enregistrer dans `src/project.ts`, à sa place dans la liste :

   ```ts
   import monSujet from './scenes/02-mon-sujet?scene';
   // …
   scenes: [intro, example, monSujet, outro],
   ```

3. Modifier le contenu, en gardant `npm start` ouvert : l'aperçu se recharge à chaque enregistrement.
4. Une fois vos scènes en place, supprimer `01-example.tsx` et son import.

### Une scène minimale

```tsx
import { makeScene2D, Txt } from "@motion-canvas/2d";
import {
  createRef,
  Direction,
  slideTransition,
  waitFor,
} from "@motion-canvas/core";
import { addHeader, C, F, riseIn, setupBackground } from "vinzworld-prez-theme";

export default makeScene2D(function* (view) {
  yield* setupBackground(view); // fond, halos, grille
  const header = addHeader(view, { kicker: "02 · Sujet", title: "Mon titre" });

  const msg = createRef<Txt>();
  view.add(
    <Txt
      ref={msg}
      text={"Bonjour"}
      fontFamily={F.sans}
      fontSize={60}
      fill={C.text}
      opacity={0}
    />,
  );

  yield* slideTransition(Direction.Right, 0.7); // entrée depuis la scène précédente
  yield* header();
  yield* riseIn(msg());
  yield* waitFor(2); // temps de lecture
});
```

Trois règles suffisent pour garder le style :

- tout s'importe depuis `vinzworld-prez-theme` ;
- les couleurs passent par les jetons `C.*` et par `alpha(couleur, opacité)`, jamais par un code hexadécimal ;
- les éléments sont créés invisibles (`opacity={0}`) puis animés.

Le catalogue complet (couleurs, composants, animations, mise en page, pièges connus) se trouve dans le `AGENTS.md` du projet généré. Pour voir chaque composant en action, lancez la vitrine du thème (voir [Développer le thème](README.md#développer-le-thème)).

### Avec un agent IA

Le `AGENTS.md` du projet sert aussi de consigne à un agent IA (Claude Code, Codex…). Il lui demande de proposer d'abord un plan de scènes, puis d'écrire une scène par fichier, de vérifier les types et d'inspecter le rendu. Il suffit de décrire le sujet de la présentation à l'agent.

## Produire la vidéo

```sh
npx tsc --noEmit   # vérifie les types avant de lancer un rendu
npm run make
```

Le rendu tourne sans fenêtre : un serveur Vite et un Chromium headless pilotent l'éditeur Motion Canvas. La vidéo est écrite dans `output/<project_name>.mp4`, en 1920×1080 et 60 fps.

Pour contrôler le résultat sans tout regarder :

```sh
ffprobe -v error -show_entries format=duration -of csv=p=0 output/ma-prez.mp4   # durée
ffmpeg -ss 12 -i output/ma-prez.mp4 -frames:v 1 frame.png                     # image à 12 s
```

## Mettre à jour une présentation

Deux choses évoluent séparément : le **thème** (composants, palette, rendu) et le **modèle** (fichiers de configuration, `AGENTS.md`).

### Seulement le thème

Changer la référence dans `package.json`, puis réinstaller :

```json
"vinzworld-prez-theme": "github:bigbrozer/vinzworld-prez-theme#v0.2.0"
```

```sh
npm install
```

### Le modèle et le thème

Dans le dépôt de la présentation, sans modification en attente :

```sh
copier update
```

Copier repose les questions, avec les réponses précédentes comme valeurs par défaut, puis fusionne les changements du modèle. `theme_ref` garde l'ancienne version : répondre avec le nouveau tag pour mettre aussi le thème à jour. En cas de conflit, Copier laisse des marqueurs à résoudre comme dans un `git merge`.

Terminer par `npm install`, puis relire les différences avec `git diff` avant de committer.

## Usages avancés

### Choisir la version du modèle

Par défaut, Copier utilise le dernier tag du dépôt. Pour en viser un autre, ou une branche :

```sh
copier copy --vcs-ref v0.1.0 gh:bigbrozer/vinzworld-prez-theme ma-prez
copier update --vcs-ref main
```

### Créer un projet sans questions

Pour un script ou un agent, les réponses se passent en ligne de commande :

```sh
copier copy --defaults \
  --data project_name=demo-ia \
  --data title="L'IA au quotidien" \
  --data tagline="Démo en 3 minutes" \
  --data url=example.com \
  gh:bigbrozer/vinzworld-prez-theme demo-ia
```

### Réglages du rendu

| Variable        | Défaut                                                                          | Effet                            |
| --------------- | ------------------------------------------------------------------------------- | -------------------------------- |
| `CHROMIUM_PATH` | Chromium de Playwright, puis `/usr/bin/chromium`, puis `/usr/bin/google-chrome` | Navigateur utilisé pour le rendu |
| `RENDER_PORT`   | `9123`                                                                          | Port du serveur de rendu         |

```sh
CHROMIUM_PATH=/opt/chromium/chrome RENDER_PORT=9200 npm run make
```

Les réglages vidéo (fps de l'aperçu et du rendu, couleur de fond, plage rendue) sont dans `src/project.meta`. Le plus simple est de les modifier depuis l'onglet _Video Settings_ de l'éditeur, qui réécrit ce fichier. Les fichiers `.meta` se committent mais ne s'éditent pas à la main.

Le nom de la vidéo vient du `name` de `makeProject` dans `src/project.ts`.

### Configuration Vite

`vinzworld()` accepte deux options :

```ts
export default defineConfig({
  plugins: vinzworld({
    project: "./src/project.ts", // un ou plusieurs projets Motion Canvas
    output: "./output", // dossier des rendus
  }),
});
```

### Composants propres à une présentation

Un composant qui ne sert qu'à une présentation va dans `src/components/` du projet. Il suit les mêmes règles que le thème : jetons `C.*`, polices `F.*`, `alpha()`. S'il devient utile ailleurs, mieux vaut l'ajouter au thème que le copier d'un projet à l'autre.

### Tester une modification du thème dans une présentation

Pour essayer un changement du thème avant de publier une version, pointer la présentation vers le dossier local :

```json
"vinzworld-prez-theme": "file:../vinzworld-prez-theme"
```

```sh
npm install
```

npm crée un lien symbolique. Dans le dossier du thème, recompiler `dist/` à chaque modification, ou en continu :

```sh
npx tsc -p tsconfig.build.json --watch
```

`vinzworld()` évite qu'une seconde copie de Motion Canvas soit chargée depuis le dossier lié. Une fois la version publiée, remettre la référence GitHub dans `package.json`.

### npm 12 et ses blocages

npm 12 refuse par défaut les dépendances git et les scripts d'installation. Le modèle prévoit deux réglages, limités au projet :

- `.npmrc` contient `allow-git=root`, qui autorise les dépendances git déclarées dans `package.json` ;
- `allowScripts` dans `package.json` autorise la compilation du thème, les binaires ffmpeg/ffprobe et esbuild.

Ne pas les retirer : sans eux, `npm install` échoue ou installe un thème sans `dist/`.

## Dépannage

| Symptôme                                                        | Cause probable                                   | Solution                                            |
| --------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------- |
| Le texte change de police ou la mise en page se décale          | Fira Sans ou Fira Code absente                   | Installer les polices, puis relancer l'éditeur      |
| `Cannot find module 'vinzworld-prez-theme'` ou `dist/` manquant | Script `prepare` bloqué par npm                  | Vérifier `allowScripts`, puis `npm install`         |
| Erreur `instanceof`, ou nœud non reconnu                        | Deux copies de Motion Canvas chargées            | Vérifier que `vite.config.ts` utilise `vinzworld()` |
| `npm run make` : port déjà utilisé                              | Un autre rendu tourne, ou le port est pris       | Changer `RENDER_PORT`                               |
| `npm run make` : navigateur introuvable                         | Pas de Chromium                                  | Installer Chromium ou définir `CHROMIUM_PATH`       |
| `copier update` refuse de démarrer                              | Projet hors git, ou modifications non committées | Committer, puis relancer                            |
