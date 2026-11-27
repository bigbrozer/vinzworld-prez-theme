import {Circle, Gradient, Layout, Line, makeScene2D, Node, Rect, Txt} from '@motion-canvas/2d';
import {
  all,
  createRef,
  delay,
  Direction,
  easeInOutSine,
  linear,
  loop,
  Random,
  sequence,
  slideTransition,
  useRandom,
  waitFor,
} from '@motion-canvas/core';
import {
  addHeader,
  CatHead,
  IconBadge,
  IconName,
  popIn,
  setupBackground,
  slideIn,
} from '../lib/components';
import {alpha, C, F} from '../lib/theme';

const PROMPT = 'Un chat astronaute qui flotte au-dessus de la ville, style néon';

const TILE_W = 330;
const TILE_H = 220;
const CELL = 30;

interface Palette {
  sky: [string, string];
  cat: [string, string];
  city: string;
}

const PALETTES: Palette[] = [
  {sky: ['#1e1b4b', '#db2777'], cat: [C.cyan, C.blue], city: '#0f0a24'},
  {sky: ['#0c4a6e', '#22d3ee'], cat: [C.amber, C.pink], city: '#082032'},
  {sky: ['#3b0764', '#f97316'], cat: [C.violetLight, C.cyan], city: '#1c0630'},
  {sky: ['#022c22', '#34d399'], cat: [C.pink, C.violet], city: '#011a14'},
  {sky: ['#172554', '#a78bfa'], cat: [C.green, C.cyan], city: '#0b1230'},
  {sky: ['#450a0a', '#fbbf24'], cat: [C.violetLight, C.blue], city: '#240505'},
];

const ENGINES: {icon: IconName; name: string; text: string; color: string}[] = [
  {icon: 'image', name: 'MiniMax H3', text: 'Images haute qualité', color: C.pink},
  {icon: 'video', name: 'MiniMax H3', text: 'Vidéos courtes', color: C.amber},
  {icon: 'spark', name: 'Krea 2 / ComfyUI', text: 'Génération avancée via Stable Diffusion', color: C.cyan},
  {icon: 'image', name: 'MOSS', text: "Enhancement et variation d'images", color: C.green},
];

/** Illustration procédurale « générée » pour une vignette. */
function Art({p, random, cat}: {p: Palette; random: Random; cat: Node}) {
  const sky = new Gradient({
    from: [0, -TILE_H / 2],
    to: [0, TILE_H / 2],
    stops: [
      {offset: 0, color: p.sky[0]},
      {offset: 1, color: p.sky[1]},
    ],
  });
  const stars = Array.from({length: 14}, () => (
    <Circle
      x={random.nextFloat(-TILE_W / 2, TILE_W / 2)}
      y={random.nextFloat(-TILE_H / 2, 0)}
      size={random.nextFloat(2, 5)}
      fill={alpha('#ffffff', random.nextFloat(0.4, 0.9))}
    />
  ));
  const buildings = [];
  for (let x = -TILE_W / 2; x < TILE_W / 2; ) {
    const w = random.nextInt(18, 42);
    const h = random.nextInt(30, 95);
    buildings.push(
      <Rect x={x + w / 2} y={TILE_H / 2 - h / 2} width={w - 3} height={h} fill={p.city} />,
    );
    x += w;
  }
  return (
    <Node>
      <Rect width={TILE_W} height={TILE_H} fill={sky} />
      {stars}
      {buildings}
      {cat}
    </Node>
  );
}

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.pink, C.amber);
  const random = useRandom(42);

  const header = addHeader(view, {
    kicker: '04 · Génération d’images & vidéos',
    title: 'Décrivez, l’IA crée',
    subtitle: 'Des images et des vidéos à partir d’une simple description',
    accent: C.pink,
  });

  // Barre de prompt.
  const bar = createRef<Rect>();
  const prompt = createRef<Txt>();
  const btn = createRef<Rect>();
  view.add(
    <Rect
      ref={bar}
      layout
      alignItems={'center'}
      justifyContent={'space-between'}
      x={-370}
      y={-210}
      width={1040}
      height={84}
      paddingLeft={30}
      paddingRight={12}
      radius={42}
      fill={alpha(C.bgDeep, 0.9)}
      stroke={alpha(C.pink, 0.45)}
      lineWidth={2}
      opacity={0}
    >
      <Txt ref={prompt} text={''} fontFamily={F.sans} fontSize={26} fill={C.text} />
      <Rect
        ref={btn}
        layout
        paddingTop={14}
        paddingBottom={14}
        paddingLeft={26}
        paddingRight={26}
        radius={30}
        fill={new Gradient({from: [-80, 0], to: [80, 0], stops: [{offset: 0, color: C.pink}, {offset: 1, color: C.violet}]})}
      >
        <Txt text={'Générer'} fontFamily={F.sans} fontWeight={700} fontSize={26} fill={'#ffffff'} />
      </Rect>
    </Rect>,
  );

  // Galerie.
  const tiles = PALETTES.map(() => createRef<Rect>());
  const noise: Rect[][] = PALETTES.map((): Rect[] => []);
  const cats = PALETTES.map(() => createRef<Node>());
  PALETTES.forEach((p, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cat = (
      <Node ref={cats[i]} x={random.nextInt(-60, 60)} y={-12} rotation={random.nextInt(-14, 14)}>
        <Circle size={150} fill={alpha('#ffffff', 0.08)} stroke={alpha('#ffffff', 0.7)} lineWidth={4} />
        <CatHead variant={'kitten'} colorA={p.cat[0]} colorB={p.cat[1]} scale={0.52} y={6} />
      </Node>
    ) as Node;
    const cells: Rect[] = [];
    const cols = Math.ceil(TILE_W / CELL);
    const rows = Math.ceil(TILE_H / CELL);
    const palette = [p.sky[0], p.sky[1], p.cat[0], p.cat[1], p.city, '#ffffff'];
    for (let cy = 0; cy < rows; cy++) {
      for (let cx = 0; cx < cols; cx++) {
        cells.push(
          (
            <Rect
              x={-TILE_W / 2 + CELL / 2 + cx * CELL}
              y={-TILE_H / 2 + CELL / 2 + cy * CELL}
              width={CELL + 1}
              height={CELL + 1}
              fill={alpha(palette[random.nextInt(0, palette.length)], 1)}
            />
          ) as Rect,
        );
      }
    }
    noise[i] = cells;
    view.add(
      <Rect
        ref={tiles[i]}
        x={-725 + col * 355}
        y={-40 + row * 245}
        width={TILE_W}
        height={TILE_H}
        radius={20}
        clip
        stroke={alpha('#ffffff', 0.15)}
        lineWidth={2}
        opacity={0}
      >
        <Art p={p} random={random} cat={cat} />
        <Node>{cells}</Node>
        {i === 5 ? (
          <Node>
            <Circle size={64} fill={alpha('#000000', 0.45)} />
            <Line closed points={[[-10, -16], [18, 0], [-10, 16]]} fill={'#ffffff'} radius={3} />
            <Rect
              layout
              x={TILE_W / 2 - 50}
              y={TILE_H / 2 - 26}
              padding={6}
              paddingLeft={10}
              paddingRight={10}
              radius={8}
              fill={alpha('#000000', 0.55)}
            >
              <Txt text={'0:06'} fontFamily={F.mono} fontSize={18} fill={'#ffffff'} />
            </Rect>
          </Node>
        ) : null}
      </Rect>,
    );
  });

  // Moteurs.
  const engines = ENGINES.map(() => createRef<Rect>());
  ENGINES.forEach((e, i) => {
    view.add(
      <Rect
        ref={engines[i]}
        layout
        alignItems={'center'}
        gap={24}
        x={560}
        y={-190 + i * 150}
        width={640}
        height={124}
        paddingLeft={24}
        paddingRight={24}
        radius={24}
        fill={alpha(C.surface, 0.85)}
        stroke={alpha(e.color, 0.3)}
        lineWidth={2}
        opacity={0}
      >
        <Rect width={68} height={68}>
          <IconBadge name={e.icon} color={e.color} size={68} />
        </Rect>
        <Layout direction={'column'} gap={6} width={500}>
          <Txt text={e.name} fontFamily={F.sans} fontWeight={700} fontSize={32} fill={e.color} />
          <Txt text={e.text} fontFamily={F.sans} fontSize={25} fill={C.text} textWrap width={500} />
        </Layout>
      </Rect>,
    );
  });

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* popIn(bar(), 0.5, 0.95);
  yield* prompt().text(PROMPT, 2.2, linear);
  yield* btn().scale(0.92, 0.12).to(1, 0.2);

  // Les vignettes apparaissent en « bruit », puis se débruitent.
  yield* all(...tiles.map(t => t().opacity(1, 0.3)));
  yield loop(() => cats[5]().y(-26, 0.8, easeInOutSine).to(-4, 0.8, easeInOutSine));
  yield* all(
    sequence(
      0.25,
      ...noise.map(cells =>
        all(...cells.map(c => delay(random.nextFloat(0, 1.6), c.opacity(0, 0.35)))),
      ),
    ),
    delay(0.8, sequence(0.2, ...engines.map(e => slideIn(e(), 0.5, 60)))),
  );
  yield* waitFor(3.2);
});
