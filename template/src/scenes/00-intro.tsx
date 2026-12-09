import {
  Circle,
  Gradient,
  Layout,
  makeScene2D,
  Rect,
  Txt,
} from "@motion-canvas/2d";
import {
  all,
  createRef,
  easeOutBack,
  easeOutCubic,
  linear,
  waitFor,
} from "@motion-canvas/core";
import {
  alpha,
  C,
  F,
  Pill,
  setupBackground,
  VinzWorldLogo,
} from "vinzworld-prez-theme";
import { LINK, TAGLINE, TITLE } from "../constants";

export default makeScene2D(function* (view) {
  yield* setupBackground(view);

  const halo = createRef<Circle>();
  const logo = createRef<Layout>();
  const title = createRef<Txt>();
  const tag = createRef<Txt>();
  const pill = createRef<Rect>();
  const url = createRef<Txt>();

  view.add(
    <>
      <Circle
        ref={halo}
        y={-190}
        size={360}
        scale={0}
        fill={
          new Gradient({
            type: "radial",
            fromRadius: 0,
            toRadius: 180,
            stops: [
              { offset: 0, color: alpha(C.red, 0.5) },
              { offset: 1, color: alpha(C.red, 0) },
            ],
          })
        }
      />
      <Layout ref={logo} y={-190} scale={0}>
        <VinzWorldLogo size={340} />
      </Layout>
      <Txt
        ref={title}
        y={90}
        text={TITLE}
        fontFamily={F.sans}
        fontWeight={800}
        fontSize={120}
        fill={C.text}
        opacity={0}
      />
      <Txt
        ref={tag}
        y={210}
        text={TAGLINE}
        fontFamily={F.sans}
        fontSize={44}
        fill={C.muted}
        opacity={0}
      />
      {LINK ? (
        <Pill ref={pill} y={320} opacity={0}>
          <Txt
            ref={url}
            text={""}
            fontFamily={F.mono}
            fontSize={36}
            fill={C.ember}
          />
        </Pill>
      ) : null}
    </>,
  );

  yield* all(
    logo().scale(1, 0.9, easeOutBack),
    halo().scale(1.6, 1.2, easeOutCubic),
  );
  yield* all(title().opacity(1, 0.6), title().y(60, 0.7, easeOutCubic));
  yield* all(tag().opacity(1, 0.6), tag().y(190, 0.6, easeOutCubic));
  if (LINK) {
    yield* pill().opacity(1, 0.4);
    yield* url().text(LINK, 1.4, linear);
  }
  yield* waitFor(2);
});
