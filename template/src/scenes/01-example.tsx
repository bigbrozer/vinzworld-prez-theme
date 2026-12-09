/**
 * Scène d'exemple : en-tête + liste de cartes à icône, puis mise en avant
 * de chaque carte. À dupliquer / remplacer par les scènes de la présentation.
 */
import { Layout, makeScene2D, Rect, Txt } from "@motion-canvas/2d";
import {
  createRef,
  Direction,
  sequence,
  slideTransition,
  waitFor,
} from "@motion-canvas/core";
import {
  accent,
  addHeader,
  alpha,
  C,
  F,
  highlight,
  IconBadge,
  IconName,
  setupBackground,
  slideIn,
  unhighlight,
} from "vinzworld-prez-theme";

interface Item {
  icon: IconName;
  name: string;
  hint: string;
}

const ITEMS: Item[] = [
  {
    icon: "chat",
    name: "Discuter",
    hint: "Posez vos questions en langage naturel",
  },
  { icon: "search", name: "Chercher", hint: "Trouvez l'information à jour" },
  { icon: "code", name: "Coder", hint: "Écrivez et exécutez des scripts" },
  { icon: "image", name: "Créer", hint: "Générez images et vidéos" },
];

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.red, C.amber);

  const header = addHeader(view, {
    kicker: "01 · Exemple",
    title: "Une scène type",
    subtitle: "En-tête, cartes à icône et mise en avant",
  });

  const cards = ITEMS.map(() => createRef<Rect>());
  ITEMS.forEach((item, i) => {
    const color = accent(i);
    view.add(
      <Rect
        ref={cards[i]}
        layout
        alignItems={"center"}
        gap={28}
        x={i % 2 === 0 ? -400 : 400}
        y={20 + Math.floor(i / 2) * 170}
        width={760}
        height={130}
        paddingLeft={28}
        radius={24}
        fill={alpha(C.surface, 0.8)}
        stroke={alpha(color, 0.25)}
        lineWidth={2}
        shadowBlur={40}
        shadowColor={alpha(color, 0)}
        opacity={0}
      >
        <Rect width={76} height={76}>
          <IconBadge name={item.icon} color={color} size={76} />
        </Rect>
        <Layout direction={"column"} gap={6}>
          <Txt
            text={item.name}
            fontFamily={F.sans}
            fontWeight={700}
            fontSize={36}
            fill={C.text}
          />
          <Txt
            text={item.hint}
            fontFamily={F.sans}
            fontSize={26}
            fill={C.muted}
          />
        </Layout>
      </Rect>,
    );
  });

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* sequence(0.18, ...cards.map((c) => slideIn(c(), 0.5, -50)));
  yield* waitFor(0.6);

  for (let i = 0; i < cards.length; i++) {
    yield* highlight(cards[i](), accent(i));
    yield* waitFor(0.8);
    yield* unhighlight(cards[i](), accent(i), { rest: 0.25 });
  }
  yield* waitFor(1);
});
