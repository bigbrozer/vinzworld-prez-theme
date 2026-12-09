import { Layout, makeScene2D, Rect, Txt } from "@motion-canvas/2d";
import {
  createRef,
  Direction,
  linear,
  sequence,
  slideTransition,
  waitFor,
} from "@motion-canvas/core";
import {
  accent,
  addHeader,
  alpha,
  AppWindow,
  Avatar,
  C,
  Chip,
  F,
  highlight,
  IconBadge,
  IconName,
  MonoLine,
  Pill,
  popIn,
  setupBackground,
  slideIn,
  unhighlight,
} from "../../src";

const ICONS: IconName[] = [
  "globe",
  "search",
  "code",
  "file",
  "image",
  "database",
  "chat",
  "users",
  "folder",
  "tag",
  "link",
  "terminal",
  "spark",
  "video",
];

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.blood, C.amber);

  const header = addHeader(view, {
    kicker: "01 · Composants",
    title: "Briques réutilisables",
    subtitle: "Icônes, cartes, pastilles, avatars, fenêtres",
    accent: C.ember,
  });

  const icons = createRef<Layout>();
  const card = createRef<Rect>();
  const chips = createRef<Layout>();
  const avatars = createRef<Layout>();
  const win = createRef<Rect>();
  const url = createRef<Txt>();
  const pill = createRef<Rect>();

  view.add(
    <>
      <Layout ref={icons} layout gap={18} y={-170} opacity={0}>
        {ICONS.map((name, i) => (
          <Rect width={86} height={86}>
            <IconBadge name={name} color={accent(i)} size={86} />
          </Rect>
        ))}
      </Layout>
      <Rect
        ref={card}
        layout
        alignItems={"center"}
        gap={28}
        x={-520}
        y={10}
        width={760}
        height={112}
        paddingLeft={24}
        radius={24}
        fill={alpha(C.surface, 0.8)}
        stroke={alpha(C.red, 0.25)}
        lineWidth={2}
        shadowBlur={40}
        shadowColor={alpha(C.red, 0)}
        opacity={0}
      >
        <Rect width={72} height={72}>
          <IconBadge name={"spark"} color={C.red} size={72} />
        </Rect>
        <Layout direction={"column"} gap={6}>
          <Txt
            text={"Carte d’élément"}
            fontFamily={F.sans}
            fontWeight={700}
            fontSize={34}
            fill={C.text}
          />
          <Txt
            text={"highlight() / unhighlight()"}
            fontFamily={F.mono}
            fontSize={24}
            fill={C.muted}
          />
        </Layout>
      </Rect>
      <Layout ref={chips} layout gap={12} x={-520} y={130} opacity={0}>
        <Chip label={"#code"} color={C.red} />
        <Chip label={"#voyage"} color={C.ember} />
        <Chip label={"#cuisine"} color={C.amber} />
        <Chip label={"en ligne"} color={C.success} icon={null} />
      </Layout>
      <Layout ref={avatars} layout gap={30} x={-520} y={290} opacity={0}>
        <Avatar letter={"V"} size={120} />
        <Avatar letter={"A"} a={C.rose} b={C.red} size={120} />
        <Avatar letter={"B"} a={C.amber} b={C.ember} size={120} />
        <Avatar letter={"C"} a={C.silver} b={C.steel} size={120} />
      </Layout>
      <AppWindow
        ref={win}
        title={"vinz@world — terminal"}
        width={820}
        x={430}
        y={150}
        opacity={0}
      >
        <Layout direction={"column"} padding={28}>
          <MonoLine text={"$ df -h /"} color={C.text} />
          <MonoLine
            text={"Filesystem      Size  Used Avail Use%"}
            color={C.dim}
          />
          <MonoLine text={"/dev/nvme0n1p2  500G  212G  288G  43%"} />
          <MonoLine text={"✓ tout va bien"} color={C.success} />
        </Layout>
      </AppWindow>
      <Pill ref={pill} y={440} opacity={0}>
        <Txt
          ref={url}
          text={""}
          fontFamily={F.mono}
          fontSize={36}
          fill={C.ember}
        />
      </Pill>
    </>,
  );

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* popIn(icons(), 0.5, 0.9);
  yield* sequence(
    0.15,
    slideIn(card()),
    slideIn(chips()),
    slideIn(avatars()),
    popIn(win(), 0.5, 0.94),
  );
  yield* highlight(card(), C.red);
  yield* popIn(pill(), 0.4, 0.9);
  yield* url().text("https://example.com", 1, linear);
  yield* unhighlight(card(), C.red, { rest: 0.25 });
  yield* waitFor(1.5);
});
