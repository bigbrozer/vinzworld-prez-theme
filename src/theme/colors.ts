/**
 * Palette VinzWorld — tirée du logo (noir, rouge « peinture », argent, blanc),
 * complétée d'accents chauds pour différencier les éléments d'une liste.
 *
 * Toujours passer par ces jetons plutôt que par des valeurs hexadécimales
 * en dur, et par `alpha()` pour les transparences.
 */
export const C = {
  /* Fonds et surfaces */
  bg: "#0e0c0d",
  bgDeep: "#080707",
  surface: "#1b1819",
  surface2: "#252122",
  border: "#3a3334",

  /* Marque */
  red: "#e3262e",
  redLight: "#ff5c61",
  blood: "#8f1016",
  silver: "#b8babd",

  /* Accents secondaires */
  ember: "#ff7a1a",
  amber: "#f5b82e",
  rose: "#ff8fa3",
  steel: "#7d8a99",

  /* Statut (succès, en ligne, ✓) — à réserver à cet usage */
  success: "#3ecf8e",

  /* Typographie */
  text: "#f5f3f3",
  muted: "#b3abac",
  dim: "#6f6768",
} as const;

export type ColorToken = keyof typeof C;

/** Accents ordonnés, à parcourir pour colorer les éléments d'une liste. */
export const ACCENTS: readonly string[] = [
  C.red,
  C.ember,
  C.amber,
  C.silver,
  C.rose,
  C.steel,
];

/** Renvoie l'accent n° `i` (en boucle). */
export function accent(i: number): string {
  return ACCENTS[((i % ACCENTS.length) + ACCENTS.length) % ACCENTS.length];
}
