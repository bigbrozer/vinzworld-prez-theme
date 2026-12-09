import { Node } from "@motion-canvas/2d";
import { all, easeOutBack, ThreadGenerator } from "@motion-canvas/core";

/** Apparition avec léger rebond. Le nœud doit partir de opacity 0. */
export function* popIn(
  node: Node,
  duration = 0.5,
  from = 0.7,
): ThreadGenerator {
  node.scale(from);
  yield* all(
    node.opacity(1, duration * 0.7),
    node.scale(1, duration, easeOutBack),
  );
}
