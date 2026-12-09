import { Node } from "@motion-canvas/2d";
import { all, easeOutCubic, ThreadGenerator } from "@motion-canvas/core";

/** Apparition en glissant vers le haut. Le nœud doit partir de opacity 0. */
export function* riseIn(node: Node, duration = 0.6, dy = 40): ThreadGenerator {
  const y = node.y();
  node.y(y + dy);
  yield* all(node.opacity(1, duration), node.y(y, duration, easeOutCubic));
}
