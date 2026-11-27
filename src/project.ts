import {makeProject} from '@motion-canvas/core';

import intro from './scenes/00-intro?scene';
import models from './scenes/01-models?scene';
import tools from './scenes/02-tools?scene';
import skills from './scenes/03-skills?scene';
import generation from './scenes/04-generation?scene';
import terminal from './scenes/05-terminal?scene';
import display from './scenes/06-display?scene';
import organization from './scenes/07-organization?scene';
import sharing from './scenes/08-sharing?scene';
import outro from './scenes/09-outro?scene';

export default makeProject({
  name: 'vinzworld-chat',
  scenes: [
    intro,
    models,
    tools,
    skills,
    generation,
    terminal,
    display,
    organization,
    sharing,
    outro,
  ],
});
