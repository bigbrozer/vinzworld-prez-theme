import { Layout, makeScene2D, Rect, Txt } from "@motion-canvas/2d";
import { all, createRef, sequence, waitFor } from "@motion-canvas/core";
import {
  addHeader,
  alpha,
  C,
  ColorToken,
  F,
  popIn,
  riseIn,
  setupBackground,
  VinzWorldLogo,
} from "../../src";

const SWATCHES: ColorToken[][] = [
  ["bg", "bgDeep", "surface", "surface2", "border"],
  ["red", "redLight", "blood", "silver", "success"],
  ["ember", "amber", "rose", "steel", "text"],
];

export default makeScene2D(function* (view) {
  yield* setupBackground(view);

  const header = addHeader(view, {
    kicker: "00 · Thème",
    title: "Palette VinzWorld",
    subtitle: "Jetons C — fond sombre, rouge de marque, accents chauds",
  });

  const logo = createRef<Layout>();
  const rows = SWATCHES.map(() => createRef<Layout>());

  view.add(
    <>
      <Layout ref={logo} x={-620} y={110} opacity={0}>
        <VinzWorldLogo size={420} />
      </Layout>
      <Layout layout direction={"column"} gap={26} x={260} y={130}>
        {SWATCHES.map((row, i) => (
          <Layout ref={rows[i]} gap={22} opacity={0}>
            {row.map((token) => (
              <Rect
                layout
                direction={"column"}
                width={200}
                radius={20}
                fill={C.surface}
                stroke={alpha(C.silver, 0.15)}
                lineWidth={2}
                clip
              >
                <Rect height={110} width={"100%"} fill={C[token]} />
                <Layout direction={"column"} padding={14} gap={4}>
                  <Txt
                    text={token}
                    fontFamily={F.sans}
                    fontWeight={700}
                    fontSize={24}
                    fill={C.text}
                  />
                  <Txt
                    text={C[token]}
                    fontFamily={F.mono}
                    fontSize={18}
                    fill={C.muted}
                  />
                </Layout>
              </Rect>
            ))}
          </Layout>
        ))}
      </Layout>
    </>,
  );

  yield* header();
  yield* all(
    popIn(logo(), 0.7, 0.6),
    sequence(0.15, ...rows.map((r) => riseIn(r(), 0.5, 30))),
  );
  yield* waitFor(2);
});
