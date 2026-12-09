import { Rect } from "@motion-canvas/2d";
import { all, easeInOutCubic, ThreadGenerator } from "@motion-canvas/core";
import { alpha } from "../theme/alpha";

export interface HighlightOptions {
  /** Échelle de la carte mise en avant (défaut 1.06). */
  scale?: number;
  /** Opacité du halo (défaut 0.45). */
  glow?: number;
  /** Durée de la transition (défaut 0.5 s). */
  duration?: number;
}

/**
 * Met une carte en avant : agrandissement, bordure pleine couleur et halo.
 * La carte doit avoir `shadowBlur` > 0 et `shadowColor={alpha(color, 0)}`.
 */
export function* highlight(
  node: Rect,
  color: string,
  { scale = 1.06, glow = 0.45, duration = 0.5 }: HighlightOptions = {},
): ThreadGenerator {
  yield* all(
    node.scale(scale, duration, easeInOutCubic),
    node.stroke(color, duration),
    node.shadowColor(alpha(color, glow), duration),
  );
}

export interface UnhighlightOptions {
  /** Opacité de la bordure au repos (défaut 0.35). */
  rest?: number;
  /** Durée de la transition (défaut 0.4 s). */
  duration?: number;
}

/** Inverse de `highlight` : retour à l'échelle 1, bordure discrète, sans halo. */
export function* unhighlight(
  node: Rect,
  color: string,
  { rest = 0.35, duration = 0.4 }: UnhighlightOptions = {},
): ThreadGenerator {
  yield* all(
    node.scale(1, duration, easeInOutCubic),
    node.stroke(alpha(color, rest), duration),
    node.shadowColor(alpha(color, 0), duration),
  );
}
