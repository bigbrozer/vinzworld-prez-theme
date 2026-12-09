import { Layout, Rect, Txt, View2D } from "@motion-canvas/2d";
import {
  all,
  createRef,
  easeOutCubic,
  ThreadGenerator,
} from "@motion-canvas/core";
import { C } from "../theme/colors";
import { F } from "../theme/fonts";

export interface HeaderOptions {
  /** Petit texte au-dessus du titre, par convention `NN · Thème` (affiché en capitales). */
  kicker: string;
  title: string;
  subtitle?: string;
  /** Position verticale finale (défaut -390). */
  y?: number;
  /** Couleur du kicker et de la barre (défaut `C.redLight`). */
  accent?: string;
}

/**
 * Ajoute l'en-tête d'une scène (kicker, titre, barre, sous-titre), invisible,
 * et renvoie l'animation d'apparition à lancer avec `yield* header()`.
 */
export function addHeader(
  view: View2D,
  opts: HeaderOptions,
): () => ThreadGenerator {
  const root = createRef<Layout>();
  const bar = createRef<Rect>();
  const accent = opts.accent ?? C.redLight;
  const y = opts.y ?? -390;
  view.add(
    <Layout
      ref={root}
      layout
      direction={"column"}
      alignItems={"center"}
      gap={14}
      y={y + 24}
      opacity={0}
    >
      <Txt
        text={opts.kicker.toUpperCase()}
        fontFamily={F.mono}
        fontSize={24}
        letterSpacing={6}
        fill={accent}
      />
      <Txt
        text={opts.title}
        fontFamily={F.sans}
        fontWeight={800}
        fontSize={76}
        fill={C.text}
      />
      <Rect
        ref={bar}
        width={0}
        height={6}
        radius={3}
        fill={accent}
        marginTop={2}
      />
      {opts.subtitle ? (
        <Txt
          text={opts.subtitle}
          fontFamily={F.sans}
          fontSize={32}
          fill={C.muted}
          marginTop={8}
          textAlign={"center"}
        />
      ) : null}
    </Layout>,
  );
  return function* () {
    yield* all(
      root().opacity(1, 0.6),
      root().y(y, 0.7, easeOutCubic),
      bar().width(140, 0.9, easeOutCubic),
    );
  };
}
