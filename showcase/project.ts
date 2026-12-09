import { makeProject } from "@motion-canvas/core";

import palette from "./scenes/palette?scene";
import components from "./scenes/components?scene";

export default makeProject({
  name: "vinzworld-showcase",
  scenes: [palette, components],
});
