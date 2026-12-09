import { defineConfig } from "vite";
import { vinzworld } from "./src/vite";

// Aperçu du thème : `npm start` ouvre la vitrine (showcase/), `npm run showcase` la rend en MP4.
export default defineConfig({
  plugins: vinzworld({ project: "./showcase/project.ts" }),
});
