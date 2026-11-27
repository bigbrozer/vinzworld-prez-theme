import {makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {
  all,
  createRef,
  Direction,
  easeInOutCubic,
  sequence,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';
import {addHeader, CatHead, CatVariant, riseIn, setupBackground} from '../lib/components';
import {alpha, C, F} from '../lib/theme';

interface Model {
  name: string;
  text: string;
  variant: CatVariant;
  a: string;
  b: string;
}

const MODELS: Model[] = [
  {
    name: 'Le Chaton',
    text: 'Petit, vif et étonnamment bavard. Il retombe toujours sur ses pattes, même après une question piège.',
    variant: 'kitten',
    a: C.cyan,
    b: C.blue,
  },
  {
    name: 'Le Chage',
    text: 'Un vieux matou qui a de la bouteille. Il somnole en apparence, mais rien ne lui échappe.',
    variant: 'sage',
    a: C.amber,
    b: C.violet,
  },
  {
    name: 'Démochat',
    text: "Il ne dort pas sur le lit, il dort en dessous. Posez-lui n'importe quelle question, il n'a jamais appris à dire non.",
    variant: 'demon',
    a: C.pink,
    b: C.red,
  },
];

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.blue, C.pink);

  const header = addHeader(view, {
    kicker: '01 · Chat avec l’IA',
    title: 'Trois modèles, trois caractères',
    subtitle: 'Choisissez votre compagnon de conversation',
  });

  const cards = MODELS.map(() => createRef<Rect>());

  MODELS.forEach((m, i) => {
    view.add(
      <Rect
        ref={cards[i]}
        layout
        direction={'column'}
        alignItems={'center'}
        x={(i - 1) * 580}
        y={110}
        width={520}
        height={620}
        paddingTop={50}
        paddingLeft={44}
        paddingRight={44}
        gap={22}
        radius={36}
        fill={alpha(C.surface, 0.85)}
        stroke={alpha(m.a, 0.35)}
        lineWidth={3}
        shadowColor={alpha(m.a, 0)}
        shadowBlur={60}
        opacity={0}
      >
        <Rect width={200} height={220} layout={false} y={-150}>
          <CatHead variant={m.variant} colorA={m.a} colorB={m.b} scale={0.9} y={10} />
        </Rect>
        <Rect height={220} />
        <Txt text={m.name} fontFamily={F.sans} fontWeight={800} fontSize={54} fill={m.a} />
        <Txt
          text={m.text}
          fontFamily={F.sans}
          fontSize={30}
          lineHeight={44}
          fill={C.text}
          textWrap
          textAlign={'center'}
          width={'100%'}
        />
      </Rect>,
    );
  });

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* sequence(0.25, ...cards.map(c => riseIn(c(), 0.7, 80)));
  yield* waitFor(0.8);

  // Mise en avant de chaque modèle, l'un après l'autre.
  for (let i = 0; i < cards.length; i++) {
    const focus = cards[i]();
    const accent = MODELS[i].a;
    yield* all(
      focus.scale(1.06, 0.5, easeInOutCubic),
      focus.stroke(accent, 0.5),
      focus.shadowColor(alpha(accent, 0.45), 0.5),
      ...cards.filter((_, j) => j !== i).map(c => all(c().opacity(0.45, 0.5), c().scale(0.96, 0.5))),
    );
    yield* waitFor(3.6);
    yield* all(
      focus.scale(1, 0.4, easeInOutCubic),
      focus.stroke(alpha(accent, 0.35), 0.4),
      focus.shadowColor(alpha(accent, 0), 0.4),
    );
  }
  yield* all(...cards.map(c => all(c().opacity(1, 0.5), c().scale(1, 0.5))));
  yield* waitFor(1.2);
});
