import { Circle, Gradient, Grid, Node, View2D } from "@motion-canvas/2d";
import {
  all,
  createRef,
  easeInOutSine,
  loop,
  ThreadGenerator,
} from "@motion-canvas/core";
import { alpha } from "../theme/alpha";
import { C } from "../theme/colors";

function radial(color: string, strength: number, radius: number) {
  return new Gradient({
    type: "radial",
    fromRadius: 0,
    toRadius: radius,
    stops: [
      { offset: 0, color: alpha(color, strength) },
      { offset: 0.55, color: alpha(color, strength * 0.35) },
      { offset: 1, color: alpha(color, 0) },
    ],
  });
}

/**
 * Fond commun : couleur de base, deux halos colorés qui dérivent lentement
 * (haut-gauche `a`, bas-droite `b`) et une grille discrète.
 * À appeler avec `yield*` en tout début de scène : la dérive des halos
 * tourne ensuite en tâche de fond.
 */
export function* setupBackground(
  view: View2D,
  a: string = C.red,
  b: string = C.ember,
): ThreadGenerator {
  view.fill(C.bg);
  const orbA = createRef<Circle>();
  const orbB = createRef<Circle>();
  view.add(
    <Node>
      <Circle
        ref={orbA}
        size={1500}
        x={-720}
        y={-380}
        fill={radial(a, 0.3, 750)}
      />
      <Circle
        ref={orbB}
        size={1500}
        x={760}
        y={420}
        fill={radial(b, 0.24, 750)}
      />
      <Grid
        width={1920}
        height={1080}
        spacing={64}
        stroke={"rgba(255,255,255,0.035)"}
        lineWidth={1}
      />
    </Node>,
  );
  yield loop(() =>
    all(
      orbA()
        .position([-560, -300], 7, easeInOutSine)
        .to([-720, -380], 7, easeInOutSine),
      orbB()
        .position([620, 330], 7, easeInOutSine)
        .to([760, 420], 7, easeInOutSine),
    ),
  );
}
