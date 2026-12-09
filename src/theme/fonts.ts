/**
 * Familles de polices du thème. Elles doivent être installées sur la machine
 * (paquets Fira Sans / Fira Code) : le canvas utilise les polices système.
 */
export const F = {
  sans: "Fira Sans",
  mono: "Fira Code",
} as const;

/** Chasse d'un caractère de Fira Code : 600/1000 em. */
export const MONO_CHAR_WIDTH = 0.6;
