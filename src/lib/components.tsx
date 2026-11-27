import {
  Circle,
  Gradient,
  Grid,
  Layout,
  Line,
  Node,
  NodeProps,
  Rect,
  Txt,
  View2D,
} from '@motion-canvas/2d';
import {
  all,
  createRef,
  easeInOutSine,
  easeOutBack,
  easeOutCubic,
  loop,
  ThreadGenerator,
} from '@motion-canvas/core';
import {alpha, C, F} from './theme';

/**
 * Désactive le layout flexbox sur un nœud et tous ses descendants, pour
 * qu'un dessin vectoriel garde ses coordonnées absolues même placé dans
 * un conteneur `layout`.
 */
export function noLayout<T extends Node>(node: T): T {
  // Un Txt forcé hors layout perd son dimensionnement : on le laisse hériter.
  if (node instanceof Txt) return node;
  if (node instanceof Layout) node.layout(false);
  node.children().forEach(c => noLayout(c));
  return node;
}

/* ------------------------------------------------------------------ */
/* Fond                                                                */
/* ------------------------------------------------------------------ */

function radial(color: string, strength: number, radius: number) {
  return new Gradient({
    type: 'radial',
    fromRadius: 0,
    toRadius: radius,
    stops: [
      {offset: 0, color: alpha(color, strength)},
      {offset: 0.55, color: alpha(color, strength * 0.35)},
      {offset: 1, color: alpha(color, 0)},
    ],
  });
}

/**
 * Fond commun : couleur de base, deux halos colorés qui dérivent lentement
 * et une grille discrète. À appeler avec `yield*` en début de scène
 * (la dérive des halos tourne ensuite en tâche de fond).
 */
export function* setupBackground(
  view: View2D,
  a: string = C.violet,
  b: string = C.blue,
): ThreadGenerator {
  view.fill(C.bg);
  const orbA = createRef<Circle>();
  const orbB = createRef<Circle>();
  view.add(
    <Node>
      <Circle ref={orbA} size={1500} x={-720} y={-380} fill={radial(a, 0.32, 750)} />
      <Circle ref={orbB} size={1500} x={760} y={420} fill={radial(b, 0.28, 750)} />
      <Grid
        width={1920}
        height={1080}
        spacing={64}
        stroke={'rgba(255,255,255,0.035)'}
        lineWidth={1}
      />
    </Node>,
  );
  yield loop(() =>
    all(
      orbA().position([-560, -300], 7, easeInOutSine).to([-720, -380], 7, easeInOutSine),
      orbB().position([620, 330], 7, easeInOutSine).to([760, 420], 7, easeInOutSine),
    ),
  );
}

/* ------------------------------------------------------------------ */
/* En-tête de scène                                                    */
/* ------------------------------------------------------------------ */

export interface HeaderRefs {
  root: Layout;
  bar: Rect;
}

/**
 * Ajoute l'en-tête d'une scène (numéro, titre, sous-titre) et renvoie
 * l'animation d'apparition.
 */
export function addHeader(
  view: View2D,
  opts: {kicker: string; title: string; subtitle?: string; y?: number; accent?: string},
): () => ThreadGenerator {
  const root = createRef<Layout>();
  const bar = createRef<Rect>();
  const accent = opts.accent ?? C.violetLight;
  view.add(
    <Layout
      ref={root}
      layout
      direction={'column'}
      alignItems={'center'}
      gap={14}
      y={(opts.y ?? -390) + 24}
      opacity={0}
    >
      <Txt
        text={opts.kicker.toUpperCase()}
        fontFamily={F.mono}
        fontSize={24}
        letterSpacing={6}
        fill={accent}
      />
      <Txt
        text={opts.title}
        fontFamily={F.sans}
        fontWeight={800}
        fontSize={76}
        fill={C.text}
      />
      <Rect ref={bar} width={0} height={6} radius={3} fill={accent} marginTop={2} />
      {opts.subtitle ? (
        <Txt
          text={opts.subtitle}
          fontFamily={F.sans}
          fontSize={32}
          fill={C.muted}
          marginTop={8}
          textAlign={'center'}
        />
      ) : null}
    </Layout>,
  );
  const y = opts.y ?? -390;
  return function* () {
    yield* all(
      root().opacity(1, 0.6),
      root().y(y, 0.7, easeOutCubic),
      bar().width(140, 0.9, easeOutCubic),
    );
  };
}

/* ------------------------------------------------------------------ */
/* Petites animations réutilisables                                    */
/* ------------------------------------------------------------------ */

/** Apparition avec léger rebond. Le nœud doit partir de opacity 0. */
export function* popIn(node: Node, duration = 0.5, from = 0.7): ThreadGenerator {
  node.scale(from);
  yield* all(node.opacity(1, duration * 0.7), node.scale(1, duration, easeOutBack));
}

/** Apparition en glissant vers le haut. Le nœud doit partir de opacity 0. */
export function* riseIn(node: Node, duration = 0.6, dy = 40): ThreadGenerator {
  const y = node.y();
  node.y(y + dy);
  yield* all(node.opacity(1, duration), node.y(y, duration, easeOutCubic));
}

/** Apparition en glissant depuis la gauche. Le nœud doit partir de opacity 0. */
export function* slideIn(node: Node, duration = 0.5, dx = -40): ThreadGenerator {
  const x = node.x();
  node.x(x + dx);
  yield* all(node.opacity(1, duration), node.x(x, duration, easeOutCubic));
}

/* ------------------------------------------------------------------ */
/* Chat (mascotte)                                                     */
/* ------------------------------------------------------------------ */

export type CatVariant = 'kitten' | 'sage' | 'demon';

export interface CatProps extends NodeProps {
  variant?: CatVariant;
  colorA?: string;
  colorB?: string;
}

/** Tête de chat vectorielle, dessinée dans une grille de 200 × 200. */
export function CatHead({
  variant = 'kitten',
  colorA = C.violetLight,
  colorB = C.blue,
  ...rest
}: CatProps) {
  const fur = new Gradient({
    from: [0, -110],
    to: [0, 110],
    stops: [
      {offset: 0, color: colorA},
      {offset: 1, color: colorB},
    ],
  });
  const ink = C.bgDeep;
  const earInner = alpha('#ffffff', 0.22);

  const whiskers = [-1, 1].flatMap(s => [
    <Line points={[[s * 42, 30], [s * 112, 16]]} stroke={alpha('#ffffff', 0.75)} lineWidth={3} lineCap={'round'} />,
    <Line points={[[s * 42, 38], [s * 114, 40]]} stroke={alpha('#ffffff', 0.75)} lineWidth={3} lineCap={'round'} />,
  ]);

  let eyes: Node[] | Node;
  let mouth: Node[] | Node;
  let extra: Node[] = [];

  if (variant === 'kitten') {
    eyes = [-1, 1].flatMap(s => [
      <Circle x={s * 38} y={0} size={38} fill={ink} />,
      <Circle x={s * 38 + 8} y={-8} size={12} fill={'#ffffff'} />,
    ]);
    mouth = (
      <Line
        points={[[-16, 32], [-8, 40], [0, 33], [8, 40], [16, 32]]}
        stroke={ink}
        lineWidth={5}
        lineCap={'round'}
        lineJoin={'round'}
        radius={5}
      />
    );
  } else if (variant === 'sage') {
    // Yeux mi-clos + lunettes rondes : le vieux matou qui a de la bouteille.
    eyes = [-1, 1].flatMap(s => [
      <Circle x={s * 38} y={-2} size={32} startAngle={10} endAngle={170} stroke={ink} lineWidth={6} lineCap={'round'} />,
      <Circle x={s * 38} y={2} size={54} stroke={ink} lineWidth={5} />,
      <Line points={[[s * 60, -30], [s * 20, -24]]} stroke={alpha('#ffffff', 0.85)} lineWidth={7} lineCap={'round'} />,
    ]);
    extra = [<Line points={[[-11, 0], [11, 0]]} stroke={ink} lineWidth={5} />];
    mouth = (
      <Line
        points={[[-16, 34], [-8, 41], [0, 35], [8, 41], [16, 34]]}
        stroke={ink}
        lineWidth={5}
        lineCap={'round'}
        lineJoin={'round'}
        radius={5}
      />
    );
  } else {
    // Petites cornes, yeux fendus et sourire en coin : le chat sous le lit.
    extra = [-1, 1].map(s => (
      <Line
        closed
        points={[[s * 22, -74], [s * 48, -122], [s * 50, -70]]}
        fill={C.red}
        radius={4}
      />
    ));
    eyes = [-1, 1].flatMap(s => [
      <Circle x={s * 38} y={2} width={40} height={28} rotation={s * 14} fill={C.amber} />,
      <Rect x={s * 38} y={2} width={6} height={24} radius={3} fill={ink} />,
    ]);
    mouth = [
      <Line
        points={[[-30, 38], [-10, 50], [10, 50], [30, 38]]}
        stroke={ink}
        lineWidth={5}
        lineCap={'round'}
        radius={10}
      />,
      <Line closed points={[[-14, 49], [-6, 49], [-10, 58]]} fill={'#ffffff'} />,
      <Line closed points={[[6, 49], [14, 49], [10, 58]]} fill={'#ffffff'} />,
    ];
  }

  return noLayout(
    <Node {...rest}>
      {variant === 'demon' ? extra : null}
      <Line closed points={[[-92, -8], [-80, -104], [-18, -66]]} fill={fur} radius={12} />
      <Line closed points={[[92, -8], [80, -104], [18, -66]]} fill={fur} radius={12} />
      <Line closed points={[[-74, -42], [-70, -82], [-40, -62]]} fill={earInner} radius={6} />
      <Line closed points={[[74, -42], [70, -82], [40, -62]]} fill={earInner} radius={6} />
      <Circle width={200} height={176} y={8} fill={fur} />
      {whiskers}
      {eyes}
      {variant === 'sage' ? extra : null}
      <Line closed points={[[-9, 20], [9, 20], [0, 30]]} fill={C.pink} radius={3} />
      {mouth}
    </Node>,
  );
}

/* ------------------------------------------------------------------ */
/* Icônes (grille 24 × 24, centrée)                                    */
/* ------------------------------------------------------------------ */

export type IconName =
  | 'globe'
  | 'search'
  | 'code'
  | 'file'
  | 'image'
  | 'database'
  | 'chat'
  | 'users'
  | 'folder'
  | 'tag'
  | 'link'
  | 'terminal'
  | 'spark'
  | 'video';

export interface IconProps extends NodeProps {
  name: IconName;
  color?: string;
  size?: number;
}

export function Icon({name, color = C.text, size = 48, ...rest}: IconProps) {
  const s = {stroke: color, lineWidth: 1.8, lineCap: 'round' as const, lineJoin: 'round' as const};
  let body: Node[];
  switch (name) {
    case 'globe':
      body = [
        <Circle size={19} {...s} />,
        <Circle width={8} height={19} {...s} />,
        <Line points={[[-9.5, 0], [9.5, 0]]} {...s} />,
      ];
      break;
    case 'search':
      body = [
        <Circle x={-2} y={-2} size={14} {...s} />,
        <Line points={[[3.2, 3.2], [9, 9]]} {...s} lineWidth={2.4} />,
      ];
      break;
    case 'code':
      body = [
        <Line points={[[-4, -6], [-10, 0], [-4, 6]]} {...s} />,
        <Line points={[[4, -6], [10, 0], [4, 6]]} {...s} />,
        <Line points={[[2, -8], [-2, 8]]} {...s} />,
      ];
      break;
    case 'file':
      body = [
        <Line closed points={[[-7, -10], [3, -10], [8, -5], [8, 10], [-7, 10]]} {...s} />,
        <Line points={[[3, -10], [3, -5], [8, -5]]} {...s} />,
        <Line points={[[-3, 1], [4, 1]]} {...s} />,
        <Line points={[[-3, 5], [4, 5]]} {...s} />,
      ];
      break;
    case 'image':
      body = [
        <Rect width={20} height={16} radius={2.5} {...s} />,
        <Circle x={-4} y={-3} size={3.5} fill={color} />,
        <Line points={[[-10, 6], [-3, -1], [2, 4], [5, 1], [10, 6]]} {...s} />,
      ];
      break;
    case 'database':
      body = [
        <Circle y={-7} width={16} height={6} {...s} />,
        <Line points={[[-8, -7], [-8, 7]]} {...s} />,
        <Line points={[[8, -7], [8, 7]]} {...s} />,
        <Circle y={0} width={16} height={6} startAngle={0} endAngle={180} {...s} />,
        <Circle y={7} width={16} height={6} startAngle={0} endAngle={180} {...s} />,
      ];
      break;
    case 'chat':
      body = [
        <Line
          closed
          points={[[-10, -8], [10, -8], [10, 5], [-1, 5], [-6, 10], [-6, 5], [-10, 5]]}
          radius={2}
          {...s}
        />,
        <Circle x={-4.5} y={-1.5} size={2.4} fill={color} />,
        <Circle x={0} y={-1.5} size={2.4} fill={color} />,
        <Circle x={4.5} y={-1.5} size={2.4} fill={color} />,
      ];
      break;
    case 'users':
      body = [
        <Circle x={-3} y={-5} size={8} {...s} />,
        <Circle x={-3} y={9} size={16} startAngle={180} endAngle={360} {...s} />,
        <Circle x={6} y={-3} size={6} {...s} />,
        <Circle x={7} y={9} size={11} startAngle={210} endAngle={360} {...s} />,
      ];
      break;
    case 'folder':
      body = [
        <Line closed points={[[-11, -8], [-3, -8], [0, -5], [11, -5], [11, 9], [-11, 9]]} radius={1.5} {...s} />,
      ];
      break;
    case 'tag':
      body = [
        <Line closed points={[[-10, -10], [0, -10], [10, 0], [0, 10], [-10, 0]]} radius={1.5} {...s} />,
        <Circle x={-5} y={-5} size={3} fill={color} />,
      ];
      break;
    case 'link':
      body = [
        <Rect x={-4} y={0} width={12} height={8} radius={4} rotation={-45} {...s} />,
        <Rect x={4} y={0} width={12} height={8} radius={4} rotation={-45} {...s} />,
      ];
      break;
    case 'terminal':
      body = [
        <Rect width={20} height={16} radius={2.5} {...s} />,
        <Line points={[[-6, -3], [-2, 0], [-6, 3]]} {...s} />,
        <Line points={[[0, 4], [6, 4]]} {...s} />,
      ];
      break;
    case 'video':
      body = [
        <Rect x={-2} width={16} height={14} radius={2.5} {...s} />,
        <Line closed points={[[6, -3], [11, -6], [11, 6], [6, 3]]} {...s} />,
      ];
      break;
    case 'spark':
    default:
      body = [
        <Line
          closed
          points={[[0, -10], [2.5, -2.5], [10, 0], [2.5, 2.5], [0, 10], [-2.5, 2.5], [-10, 0], [-2.5, -2.5]]}
          {...s}
        />,
      ];
      break;
  }
  return (
    <Rect width={size} height={size} {...rest}>
      {noLayout(<Node scale={size / 24}>{body}</Node>)}
    </Rect>
  );
}

/** Pastille ronde colorée contenant une icône. */
export function IconBadge({
  name,
  color = C.violetLight,
  size = 72,
  ...rest
}: IconProps) {
  return (
    <Rect
      width={size}
      height={size}
      radius={size * 0.3}
      fill={alpha(color, 0.16)}
      stroke={alpha(color, 0.45)}
      lineWidth={2}
      layout={false}
      {...rest}
    >
      <Icon name={name} color={color} size={size * 0.56} />
    </Rect>
  );
}

/* ------------------------------------------------------------------ */
/* Fenêtre d'application                                               */
/* ------------------------------------------------------------------ */

export function WindowDots(): Node[] {
  return [C.red, C.amber, C.green].map((c, i) => (
    <Circle size={16} fill={c} x={i * 26} />
  ));
}
