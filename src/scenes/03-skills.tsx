import {Layout, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {
  all,
  createRef,
  Direction,
  easeInOutCubic,
  easeOutBack,
  sequence,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';
import {addHeader, riseIn, setupBackground} from '../lib/components';
import {alpha, C, F} from '../lib/theme';

const SKILLS = [
  {name: 'danbooru-tags', text: "Convertit images et descriptions en tags Danbooru", color: C.pink},
  {name: 'diagram-design', text: 'Diagrammes (architecture, flux, Gantt, radar…) en HTML/SVG/PNG', color: C.cyan},
  {name: 'minimax-h3-image-prompt-writing', text: 'Rédige des prompts image pour MiniMax-H3', color: C.violetLight},
  {name: 'minimax-h3-prompt-writing', text: 'Rédige des prompts vidéo pour MiniMax H3', color: C.blue},
  {name: 'krea2-prompting', text: 'Prompts image pour Krea 2 / ComfyUI', color: C.amber},
  {name: 'moss-image-prompt-enhancer', text: 'Améliore les prompts image MOSS', color: C.green},
];

const W = 860;
const BAR_W = W - 64;

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.violet, C.green);

  const header = addHeader(view, {
    kicker: '03 · Skills',
    title: 'Des savoir-faire à la demande',
    subtitle: "Des instructions spécialisées que l'IA charge pour certaines tâches",
    accent: C.violetLight,
  });

  const cards = SKILLS.map(() => createRef<Rect>());
  const bars = SKILLS.map(() => createRef<Rect>());
  const checks = SKILLS.map(() => createRef<Txt>());

  SKILLS.forEach((s, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    view.add(
      <Rect
        ref={cards[i]}
        layout
        direction={'column'}
        x={col === 0 ? -445 : 445}
        y={-130 + row * 190}
        width={W}
        height={160}
        padding={32}
        paddingBottom={0}
        gap={14}
        radius={24}
        fill={alpha(C.surface, 0.85)}
        stroke={alpha(s.color, 0.3)}
        lineWidth={2}
        clip
        opacity={0}
      >
        <Layout alignItems={'center'} justifyContent={'space-between'} width={'100%'}>
          <Rect
            layout
            paddingTop={6}
            paddingBottom={6}
            paddingLeft={14}
            paddingRight={14}
            radius={10}
            fill={alpha(s.color, 0.15)}
          >
            <Txt text={s.name} fontFamily={F.mono} fontSize={28} fontWeight={600} fill={s.color} />
          </Rect>
          <Txt
            ref={checks[i]}
            text={'✓ chargé'}
            fontFamily={F.sans}
            fontWeight={700}
            fontSize={24}
            fill={C.green}
            opacity={0}
          />
        </Layout>
        <Txt text={s.text} fontFamily={F.sans} fontSize={27} fill={C.text} />
        <Rect ref={bars[i]} layout={false} x={-W / 2 + 32} y={68} offset={[-1, 0]} width={0} height={6} radius={3} fill={s.color} />
      </Rect>,
    );
  });

  const caption = createRef<Txt>();
  view.add(
    <Txt
      ref={caption}
      y={440}
      text={'Chargés seulement quand la tâche le demande : réponses plus précises, sans encombrer la conversation'}
      fontFamily={F.sans}
      fontSize={28}
      fill={C.muted}
      opacity={0}
    />,
  );

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* sequence(0.15, ...cards.map(c => riseIn(c(), 0.5, 50)));
  yield* waitFor(0.5);

  // Chargement des skills, l'un après l'autre.
  yield* sequence(
    0.55,
    ...SKILLS.map((_, i) =>
      (function* () {
        yield* bars[i]().width(BAR_W, 0.9, easeInOutCubic);
        checks[i]().scale(0.6);
        yield* all(checks[i]().opacity(1, 0.3), checks[i]().scale(1, 0.4, easeOutBack));
      })(),
    ),
  );
  yield* riseIn(caption(), 0.6, 20);
  yield* waitFor(3);
});
