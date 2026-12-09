import { Layout, Node, Txt } from "@motion-canvas/2d";

/**
 * Désactive le layout flexbox sur un nœud et tous ses descendants, pour
 * qu'un dessin vectoriel garde ses coordonnées absolues même placé dans
 * un conteneur `layout`.
 */
export function noLayout<T extends Node>(node: T): T {
  // Un Txt forcé hors layout perd son dimensionnement : on le laisse hériter.
  if (node instanceof Txt) return node;
  if (node instanceof Layout) node.layout(false);
  node.children().forEach((c) => noLayout(c));
  return node;
}
