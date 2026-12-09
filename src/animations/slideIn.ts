import { Node } from "@motion-canvas/2d";
import { all, easeOutCubic, ThreadGenerator } from "@motion-canvas/core";

/** Apparition en glissant horizontalement (depuis la gauche si dx < 0). Le nœud doit partir de opacity 0. */
export function* slideIn(
  node: Node,
  duration = 0.5,
  dx = -40,
): ThreadGenerator {
  const x = node.x();
  node.x(x + dx);
  yield* all(node.opacity(1, duration), node.x(x, duration, easeOutCubic));
}
