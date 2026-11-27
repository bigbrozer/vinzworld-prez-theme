import {Circle, Gradient, Layout, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {all, createRef, easeOutBack, easeOutCubic, linear, waitFor} from '@motion-canvas/core';
import {CatHead, setupBackground} from '../lib/components';
import {alpha, C, F, URL_CHAT} from '../lib/theme';

export default makeScene2D(function* (view) {
  yield* setupBackground(view);

  const halo = createRef<Circle>();
  const cat = createRef<Layout>();
  const title = createRef<Layout>();
  const tag = createRef<Txt>();
  const pill = createRef<Rect>();
  const url = createRef<Txt>();

  view.add(
    <>
      <Circle
        ref={halo}
        y={-170}
        size={320}
        scale={0}
        fill={
          new Gradient({
            type: 'radial',
            fromRadius: 0,
            toRadius: 160,
            stops: [
              {offset: 0, color: alpha(C.violet, 0.55)},
              {offset: 1, color: alpha(C.violet, 0)},
            ],
          })
        }
      />
      <Layout ref={cat} y={-170} scale={0}>
        <CatHead variant={'kitten'} colorA={C.violetLight} colorB={C.blue} scale={1.1} />
      </Layout>
      <Layout ref={title} layout y={60} gap={0} opacity={0}>
        <Txt text={'VinzWorld'} fontFamily={F.sans} fontWeight={800} fontSize={128} fill={C.text} />
        <Txt
          text={'[CHAT]'}
          fontFamily={F.mono}
          fontWeight={700}
          fontSize={118}
          fill={
            new Gradient({
              from: [-200, 0],
              to: [200, 0],
              stops: [
                {offset: 0, color: C.violetLight},
                {offset: 1, color: C.cyan},
              ],
            })
          }
        />
      </Layout>
      <Txt
        ref={tag}
        y={190}
        text={"Le service d'IA du VinzWorld"}
        fontFamily={F.sans}
        fontSize={44}
        fill={C.muted}
        opacity={0}
      />
      <Rect
        ref={pill}
        layout
        y={300}
        paddingTop={18}
        paddingBottom={18}
        paddingLeft={36}
        paddingRight={36}
        radius={40}
        fill={alpha(C.violet, 0.14)}
        stroke={alpha(C.violetLight, 0.6)}
        lineWidth={2}
        opacity={0}
      >
        <Txt ref={url} text={''} fontFamily={F.mono} fontSize={36} fill={C.cyan} />
      </Rect>
    </>,
  );

  yield* all(
    cat().scale(1, 0.9, easeOutBack),
    halo().scale(1.6, 1.2, easeOutCubic),
  );
  yield* all(title().opacity(1, 0.6), title().y(30, 0.7, easeOutCubic));
  yield* all(tag().opacity(1, 0.6), tag().y(170, 0.6, easeOutCubic));
  yield* pill().opacity(1, 0.4);
  yield* url().text(URL_CHAT, 1.4, linear);
  yield* waitFor(2.2);
});
