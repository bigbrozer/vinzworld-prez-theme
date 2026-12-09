/**
 * Configuration Vite partagée des présentations VinzWorld.
 *
 * ```ts
 * // vite.config.ts
 * import {defineConfig} from 'vite';
 * import {vinzworld} from 'vinzworld-prez-theme/vite';
 * export default defineConfig({plugins: vinzworld()});
 * ```
 */
import motionCanvasModule from "@motion-canvas/vite-plugin";
import ffmpegModule from "@motion-canvas/ffmpeg";
import type { Plugin, PluginOption } from "vite";

// Les plugins Motion Canvas sont publiés en CommonJS : sous Node ESM, l'import
// par défaut renvoie `module.exports`, d'où le dépliage de `default`.
const unwrap = <T>(m: T): T => (m as { default?: T }).default ?? m;
const motionCanvas = unwrap(motionCanvasModule);
const ffmpeg = unwrap(ffmpegModule);

export interface VinzWorldOptions {
  /** Fichier(s) projet Motion Canvas (défaut `./src/project.ts`). */
  project?: string | string[];
  /** Dossier de sortie des rendus (défaut `./output`). */
  output?: string;
}

/**
 * Plugins Vite : Motion Canvas, exporteur FFmpeg (MP4) et réglages qui
 * garantissent une seule instance de Motion Canvas quand le thème est
 * installé depuis git ou lié localement.
 */
export function vinzworld(options: VinzWorldOptions = {}): PluginOption[] {
  const theme: Plugin = {
    name: "vinzworld-prez-theme",
    config: () => ({
      resolve: {
        dedupe: ["@motion-canvas/core", "@motion-canvas/2d"],
      },
      optimizeDeps: {
        // Servi tel quel : pas de pré-bundle qui embarquerait sa propre copie de Motion Canvas.
        exclude: ["vinzworld-prez-theme"],
      },
    }),
  };
  return [
    motionCanvas({ project: options.project, output: options.output }),
    ffmpeg(),
    theme,
  ];
}
