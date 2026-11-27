import {Circle, Gradient, Layout, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {
  all,
  createRef,
  easeInCubic,
  easeOutBack,
  easeOutCubic,
  fadeTransition,
  sequence,
  waitFor,
} from '@motion-canvas/core';
import {CatHead, popIn, riseIn, setupBackground} from '../lib/components';
import {alpha, C, F, URL_CHAT} from '../lib/theme';

export default makeScene2D(function* (view) {
  yield* setupBackground(view);

  const cats = [createRef<Layout>(), createRef<Layout>(), createRef<Layout>()];
  const line1 = createRef<Txt>();
  const url = createRef<Rect>();
  const brand = createRef<Txt>();
  const ring = createRef<Circle>();
  const curtain = createRef<Rect>();

  const variants = [
    {v: 'kitten' as const, a: C.cyan, b: C.blue},
    {v: 'sage' as const, a: C.amber, b: C.violet},
    {v: 'demon' as const, a: C.pink, b: C.red},
  ];

  view.add(
    <>
      {variants.map((m, i) => (
        <Layout ref={cats[i]} x={(i - 1) * 240} y={-220} opacity={0}>
          <CatHead variant={m.v} colorA={m.a} colorB={m.b} scale={0.9} />
        </Layout>
      ))}
      <Txt
        ref={line1}
        y={-20}
        text={'À vous de jouer !'}
        fontFamily={F.sans}
        fontWeight={800}
        fontSize={96}
        fill={C.text}
        opacity={0}
      />
      <Circle ref={ring} y={150} width={1000} height={130} stroke={alpha(C.cyan, 0.6)} lineWidth={3} opacity={0} />
      <Rect
        ref={url}
        layout
        y={150}
        paddingTop={22}
        paddingBottom={22}
        paddingLeft={48}
        paddingRight={48}
        radius={56}
        fill={alpha(C.violet, 0.18)}
        stroke={alpha(C.violetLight, 0.8)}
        lineWidth={3}
        opacity={0}
      >
        <Txt
          text={URL_CHAT}
          fontFamily={F.mono}
          fontWeight={600}
          fontSize={54}
          fill={new Gradient({from: [-400, 0], to: [400, 0], stops: [{offset: 0, color: C.violetLight}, {offset: 1, color: C.cyan}]})}
        />
      </Rect>
      <Txt
        ref={brand}
        y={330}
        text={'VinzWorld[CHAT] — le service d’IA du VinzWorld'}
        fontFamily={F.sans}
        fontSize={34}
        fill={C.muted}
        opacity={0}
      />
      <Rect ref={curtain} width={1920} height={1080} fill={'#000000'} opacity={0} />
    </>,
  );

  yield* fadeTransition(0.6);
  yield* sequence(0.15, ...cats.map(c => popIn(c(), 0.6, 0.4)));
  yield* riseIn(line1(), 0.6, 30);
  yield* all(popIn(url(), 0.6, 0.9), brand().opacity(1, 0.8));
  yield* all(
    ring().opacity(1, 0.1).to(0, 1.2),
    ring().scale(1.25, 1.3, easeOutCubic),
    url().scale(1.04, 0.4, easeOutBack).to(1, 0.4),
  );
  yield* waitFor(0.6);
  yield* curtain().opacity(1, 0.9, easeInCubic);
});
