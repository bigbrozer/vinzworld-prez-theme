/** Palette et typographie partagées par toutes les scènes. */
export const C = {
  bg: '#1a1a2e',
  bgDeep: '#12121f',
  surface: '#232342',
  surface2: '#2c2c55',
  border: '#3b3b6e',

  violet: '#8b5cf6',
  violetLight: '#a78bfa',
  blue: '#3b82f6',
  cyan: '#22d3ee',
  pink: '#f472b6',
  red: '#f43f5e',
  amber: '#fbbf24',
  green: '#34d399',

  text: '#f1f5f9',
  muted: '#a3aec2',
  dim: '#6b7590',
};

export const F = {
  sans: 'Fira Sans',
  mono: 'Fira Code',
};

export const URL_CHAT = 'https://chat.ia.vinzworld.fr';

/** Convertit une couleur hexadécimale (#rrggbb) en rgba() avec l'opacité donnée. */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
