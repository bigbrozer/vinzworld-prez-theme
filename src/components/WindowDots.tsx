import { Circle, Node } from "@motion-canvas/2d";
import { C } from "../theme/colors";

/** Les trois pastilles (fermer / réduire / agrandir) d'une barre de fenêtre, espacées de 26 px. */
export function WindowDots(): Node[] {
  return [C.red, C.amber, C.success].map((c, i) => (
    <Circle size={16} fill={c} x={i * 26} />
  ));
}
