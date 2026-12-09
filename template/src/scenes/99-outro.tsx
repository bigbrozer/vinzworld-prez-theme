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
  easeInCubic,
  easeOutBack,
  easeOutCubic,
  fadeTransition,
  waitFor,
} from "@motion-canvas/core";
import {
  alpha,
  C,
  F,
  Pill,
  popIn,
  riseIn,
  setupBackground,
  VinzWorldLogo,
} from "vinzworld-prez-theme";
import { LINK, TITLE } from "../constants";

export default makeScene2D(function* (view) {
  yield* setupBackground(view);

  const logo = createRef<Layout>();
  const thanks = createRef<Txt>();
  const ring = createRef<Circle>();
  const url = createRef<Rect>();
  const brand = createRef<Txt>();
  const curtain = createRef<Rect>();

  view.add(
    <>
      <Layout ref={logo} y={-250} opacity={0}>
        <VinzWorldLogo size={260} />
      </Layout>
      <Txt
        ref={thanks}
        y={-20}
        text={"Merci !"}
        fontFamily={F.sans}
        fontWeight={800}
        fontSize={110}
        fill={C.text}
        opacity={0}
      />
      {LINK ? (
        <>
          <Circle
            ref={ring}
            y={150}
            width={1000}
            height={130}
            stroke={alpha(C.ember, 0.6)}
            lineWidth={3}
            opacity={0}
          />
          <Pill
            ref={url}
            y={150}
            size={"lg"}
            stroke={alpha(C.redLight, 0.8)}
            opacity={0}
          >
            <Txt
              text={LINK}
              fontFamily={F.mono}
              fontWeight={600}
              fontSize={54}
              fill={
                new Gradient({
                  from: [-400, 0],
                  to: [400, 0],
                  stops: [
                    { offset: 0, color: C.redLight },
                    { offset: 1, color: C.ember },
                  ],
                })
              }
            />
          </Pill>
        </>
      ) : null}
      <Txt
        ref={brand}
        y={330}
        text={TITLE}
        fontFamily={F.sans}
        fontSize={34}
        fill={C.muted}
        opacity={0}
      />
      <Rect
        ref={curtain}
        width={1920}
        height={1080}
        fill={"#000000"}
        opacity={0}
      />
    </>,
  );

  yield* fadeTransition(0.6);
  yield* popIn(logo(), 0.6, 0.5);
  yield* riseIn(thanks(), 0.6, 30);
  if (LINK) {
    yield* all(popIn(url(), 0.6, 0.9), brand().opacity(1, 0.8));
    yield* all(
      ring().opacity(1, 0.1).to(0, 1.2),
      ring().scale(1.25, 1.3, easeOutCubic),
      url().scale(1.04, 0.4, easeOutBack).to(1, 0.4),
    );
  } else {
    yield* brand().opacity(1, 0.8);
  }
  yield* waitFor(0.8);
  yield* curtain().opacity(1, 0.9, easeInCubic);
});
