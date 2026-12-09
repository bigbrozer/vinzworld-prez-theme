# AGENTS.md — Présentation animée VinzWorld (Motion Canvas)

Ce projet est une **vidéo de présentation** programmée avec [Motion Canvas](https://motioncanvas.io)
(TypeScript + JSX) et rendue en MP4. Le style visuel vient du paquet **`vinzworld-prez-theme`** :
palette, composants, animations, configuration Vite et commande de rendu.
Le projet a été généré avec Copier à partir du dépôt du thème.

Le contenu affiché est **en français** : textes à l'écran, commentaires de code et documents.

---

## Commandes

| Commande           | Effet                                                                        |
| ------------------ | ---------------------------------------------------------------------------- |
| `npm install`      | Installe Motion Canvas et le thème (depuis GitHub, compilé à l'installation) |
| `npm start`        | Éditeur Motion Canvas avec aperçu en direct sur <http://localhost:9000>      |
| `npx tsc --noEmit` | Vérification des types : à lancer après chaque modification                  |
| `npm run make`     | Rendu headless → `output/<project_name>.mp4` (1920×1080, 60 fps)             |

Prérequis du rendu :

- **Chromium** : celui de Playwright, sinon `/usr/bin/chromium`, ou le chemin donné par `CHROMIUM_PATH`.
- **ffmpeg** : fourni par `@motion-canvas/ffmpeg`.
- **Polices** : _Fira Sans_ et _Fira Code_ installées sur le système. Le canvas utilise les polices système ; sans elles, le texte retombe sur une autre police et la mise en page se décale.
- **Port** : `RENDER_PORT`, 9123 par défaut, change le port du serveur de rendu.

---

## Flux de travail

1. **Plan de scènes.** Avant d'écrire du code, se mettre d'accord avec l'utilisateur sur une table des scènes :

   | #   | Scène     | Contenu visuel                                 | Durée   |
   | --- | --------- | ---------------------------------------------- | ------- |
   | 0   | **Intro** | Logo, titre, accroche, URL                     | 5-8 s   |
   | 1   | **…**     | Titre + explication courte + liste animée de … | 10-15 s |

2. **Une scène par ligne.** Chaque scène est un fichier `src/scenes/NN-slug.tsx`, enregistré dans l'ordre dans `src/project.ts`. La scène `01-example.tsx` est un modèle à dupliquer puis à supprimer.
3. **Vérification.** Lancer `npx tsc --noEmit`, puis contrôler l'aperçu avec `npm start` si un navigateur est disponible.
4. **Rendu** avec `npm run make`.
5. **Inspection du rendu.** Extraire une image par scène et la regarder :
   - image : `ffmpeg -ss <s> -i output/<nom>.mp4 -frames:v 1 frame.png`
   - durée : `ffprobe -v error -show_entries format=duration -of csv=p=0 output/<nom>.mp4`

   Chercher les textes qui débordent, les chevauchements et les éléments restés invisibles.

---

## Arborescence

```text
src/
  project.ts          liste ordonnée des scènes (makeProject, name = nom du MP4)
  project.meta        réglages de rendu (60 fps, exporteur FFmpeg, fond) — généré, à committer
  constants.ts        titre, accroche, URL communs à plusieurs scènes
  scenes/NN-*.tsx     une scène par fichier
  scenes/NN-*.meta    généré par Motion Canvas (graine aléatoire…) — à committer, ne pas éditer
  components/         composants propres à cette présentation (si besoin)
vite.config.ts        plugins: vinzworld()  (Motion Canvas + FFmpeg + dédoublonnage)
.copier-answers.yml   réponses Copier — ne pas modifier à la main
```

---

## Anatomie d'une scène

```tsx
import { Layout, makeScene2D, Rect, Txt } from "@motion-canvas/2d";
import {
  createRef,
  Direction,
  sequence,
  slideTransition,
  waitFor,
} from "@motion-canvas/core";
import {
  addHeader,
  alpha,
  C,
  F,
  riseIn,
  setupBackground,
} from "vinzworld-prez-theme";

export default makeScene2D(function* (view) {
  // 1. Fond : halos de deux couleurs (haut-gauche, bas-droite) + grille.
  yield* setupBackground(view, C.red, C.amber);

  // 2. En-tête : kicker « NN · Thème », titre, sous-titre. Couleur d'accent cohérente avec la scène.
  const header = addHeader(view, {
    kicker: "02 · Outils",
    title: "L'IA a des outils",
    subtitle: "Elle les invoque automatiquement",
    accent: C.ember,
  });

  // 3. Construire tous les nœuds invisibles (opacity={0}), avec des refs.
  const cards = [createRef<Rect>(), createRef<Rect>()];
  // view.add(<Rect ref={cards[0]} … opacity={0}>…</Rect>);

  // 4. Animer : transition d'entrée, en-tête, apparitions, mises en avant, pause finale.
  yield* slideTransition(Direction.Right, 0.7); // fadeTransition(0.6) pour l'outro
  yield* header();
  yield* sequence(0.15, ...cards.map((c) => riseIn(c(), 0.5, 40)));
  yield* waitFor(1.5); // laisser le temps de lire avant la scène suivante
});
```

Conventions :

- La première scène (intro) n'a pas de transition. Les scènes suivantes utilisent `slideTransition(Direction.Right, 0.7)` et l'outro `fadeTransition(0.6)`, puis un rideau noir.
- Un **kicker** est numéroté comme le fichier : `'03 · Skills'`. Il s'affiche en capitales.
- Chaque scène finit sur un `waitFor` de 1 à 3 s.
- Les durées visées viennent du plan de scènes. Pour juger le rythme, se baser sur `ffprobe`.

---

## Thème

Tout s'importe depuis `'vinzworld-prez-theme'`. **Ne jamais écrire de couleur hexadécimale en dur** dans une scène. Utiliser les jetons, et `alpha(couleur, opacité)` pour les transparences.

| Jeton `C.*`                       | Valeur                                     | Usage                                               |
| --------------------------------- | ------------------------------------------ | --------------------------------------------------- |
| `bg`, `bgDeep`                    | `#0e0c0d`, `#080707`                       | fond de scène ; terminaux, barres, gélules sombres  |
| `surface`, `surface2`, `border`   | `#1b1819`, `#252122`, `#3a3334`            | cartes (souvent `alpha(C.surface, 0.8–0.9)`)        |
| `red`, `redLight`, `blood`        | `#e3262e`, `#ff5c61`, `#8f1016`            | **marque** : accent principal, titres, halos        |
| `silver`                          | `#b8babd`                                  | gris du logo, accent neutre                         |
| `ember`, `amber`, `rose`, `steel` | `#ff7a1a`, `#f5b82e`, `#ff8fa3`, `#7d8a99` | accents secondaires (listes)                        |
| `success`                         | `#3ecf8e`                                  | **statut uniquement** : ✓, en ligne, pastille verte |
| `text`, `muted`, `dim`            | `#f5f3f3`, `#b3abac`, `#6f6768`            | texte principal, secondaire, discret                |

- Pour colorer les éléments d'une liste, utiliser `ACCENTS` ou `accent(i)` (rouge, braise, ambre, argent, rose, acier, en boucle).
- Polices : `F.sans` (Fira Sans) pour le texte et `F.mono` (Fira Code) pour le code, les URL et les kickers.
- Recette de carte : `fill={alpha(C.surface, 0.85)}`, `stroke={alpha(couleur, 0.25–0.35)}`, `lineWidth={2}`, `radius={24}`.
- Texte blanc pur (`'#ffffff'`) seulement sur un fond coloré plein (bouton, avatar, badge).

---

## Catalogue

### Composants (JSX)

| Composant                                     | Props principales                                         | Rôle                                                                                                                         |
| --------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `<Icon name color size/>`                     | `name: IconName`                                          | Icône au trait, dessinée sur une grille 24×24                                                                                |
| `<IconBadge name color size/>`                |                                                           | Icône dans une pastille teintée. Hors layout : l'envelopper dans `<Rect width={size} height={size}>` à l'intérieur d'un flex |
| `<Chip label color icon fontSize/>`           | `icon: IconName \| null`                                  | Petite étiquette teintée (tag, statut)                                                                                       |
| `<Avatar letter a b size/>`                   | `a`, `b` : couleurs du dégradé                            | Avatar rond avec une initiale                                                                                                |
| `<Pill color variant size>…</Pill>`           | `variant: 'tint' \| 'dark'`, `size: 'sm' \| 'md' \| 'lg'` | Gélule flex horizontale : URL, barre de prompt, lien copié                                                                   |
| `<AppWindow title width accent>…</AppWindow>` | `width: number`                                           | Fenêtre sombre avec barre de titre et pastilles. Les enfants s'empilent en colonne                                           |
| `<MonoLine text color fontSize/>`             |                                                           | Ligne monospace qui **conserve les espaces multiples** (sortie de terminal en colonnes)                                      |
| `<VinzWorldLogo size/>`                       |                                                           | Logo VinzWorld, carré à fond transparent                                                                                     |
| `WindowDots()`                                |                                                           | Les 3 pastilles d'une barre de fenêtre (tableau de nœuds)                                                                    |

`IconName` vaut l'une de ces valeurs :
`globe`, `search`, `code`, `file`, `image`, `database`, `chat`, `users`, `folder`, `tag`, `link`, `terminal`, `spark`, `video`.

### Fonctions de scène

| Fonction                                                                               | Rôle                                                                                            |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `yield* setupBackground(view, a?, b?)`                                                 | Fond, halos dérivants et grille. Toujours en premier                                            |
| `const h = addHeader(view, {kicker, title, subtitle?, y?, accent?})` puis `yield* h()` | En-tête de scène, en y = -390 par défaut                                                        |
| `yield* popIn(node, duration?, from?)`                                                 | Apparition avec rebond (le nœud part de `opacity={0}`)                                          |
| `yield* riseIn(node, duration?, dy?)`                                                  | Apparition en montant                                                                           |
| `yield* slideIn(node, duration?, dx?)`                                                 | Apparition en glissant (`dx < 0` : depuis la gauche)                                            |
| `yield* highlight(rect, color, {scale, glow, duration}?)`                              | Mise en avant d'une carte : la carte doit avoir `shadowBlur` et `shadowColor={alpha(color, 0)}` |
| `yield* unhighlight(rect, color, {rest, duration}?)`                                   | Retour au repos (`rest` = opacité de la bordure)                                                |
| `noLayout(node)`                                                                       | Désactive le flex sur un dessin vectoriel (coordonnées absolues)                                |

---

## Mise en page

- La scène fait 1920×1080 et l'**origine est au centre** : x va de -960 à 960, y de -540 à 540.
- Avec l'en-tête (kicker, titre et sous-titre), le contenu tient entre **y ≈ -200 et y ≈ 470**. Garder environ 60 px de marge sur les côtés.
- Positionner les blocs principaux en absolu (`x`, `y`) et utiliser `layout` (flex) **à l'intérieur** des cartes.
- Pour une grille en 2 colonnes : `x = col === 0 ? -400 : 400`, `y = y0 + row * pas`, avec des cartes de 760 px de large.

---

## Pièges Motion Canvas déjà rencontrés

- **Dessins vectoriels dans un layout.** Les nœuds positionnés à la main (`Line`, `Circle`…) sont repris par le flex de leur parent. Les envelopper avec `noLayout(...)` ou leur donner `layout={false}`. `noLayout` laisse volontairement les `Txt` dans le flux.
- **Espaces multiples fusionnés.** Un `Txt` ne conserve pas les espaces répétés : utiliser `MonoLine` pour aligner des colonnes, ou `textWrap={'pre'}` pour un seul espace final (prompt `:~$ `).
- **Taper du texte.** Créer le `Txt` avec `text={''}`, puis `yield* ref().text('…', durée, linear)`. Une durée proportionnelle à la longueur (environ 0,04 s par caractère) donne un rythme naturel.
- **Animations en tâche de fond** (clignotement, flottement) : `yield loop(...)`, **sans** étoile. La boucle s'arrête avec la scène.
- **Aléatoire.** `useRandom(graine)` donne des rendus reproductibles. Ne pas utiliser `Math.random()`.
- **Fichiers `.meta`.** Ils sont créés automatiquement au premier lancement : ne pas les écrire à la main, mais les committer.
- **Refs.** Une ref (`createRef`) ne se lit qu'après `view.add(...)`. Les nœuds construits hors JSX doivent être typés (`as Txt`).
- **Une seule instance de Motion Canvas.** Si une erreur ressemble à « instanceof » ou à un nœud non reconnu, vérifier que `vite.config.ts` utilise bien `vinzworld()`.

---

## Mettre à jour le thème

- **Composants et palette.** Changer la référence (tag ou commit) de `vinzworld-prez-theme` dans `package.json`, puis lancer `npm install`.
- **Fichiers du modèle** (configuration, `AGENTS.md`…). Lancer `copier update` : il demande les réponses manquantes et fusionne les changements.
- **npm ≥ 12.** Les dépendances git et les scripts d'installation sont bloqués par défaut. `.npmrc` (`allow-git=root`) autorise les dépendances git déclarées dans `package.json`, et `allowScripts` dans `package.json` autorise le thème et les binaires ffmpeg/ffprobe. Ne pas retirer ces réglages.
- **Composant propre à la présentation.** Le placer dans `src/components/`. S'il devient générique, le proposer au dépôt du thème plutôt que de le dupliquer.
