import { Rect, RectProps } from "@motion-canvas/2d";
import { alpha } from "../theme/alpha";
import { C } from "../theme/colors";

export type PillSize = "sm" | "md" | "lg";
export type PillVariant = "tint" | "dark";

export interface PillProps extends Omit<RectProps, "size"> {
  /** Couleur de la bordure (et du fond en variante `tint`). Défaut `C.red`. */
  color?: string;
  /** `tint` : fond teinté de `color` ; `dark` : fond noir profond. */
  variant?: PillVariant;
  size?: PillSize;
}

const PADDING: Record<PillSize, [number, number]> = {
  sm: [14, 24],
  md: [18, 36],
  lg: [22, 48],
};

/**
 * Conteneur en forme de gélule, en flex horizontal centré : URL, barre de
 * prompt, lien copié… Les props passées en plus (fill, stroke…) priment.
 */
export function Pill({
  color = C.red,
  variant = "tint",
  size = "md",
  children,
  ...rest
}: PillProps) {
  const [py, px] = PADDING[size];
  return (
    <Rect
      layout
      alignItems={"center"}
      gap={16}
      paddingTop={py}
      paddingBottom={py}
      paddingLeft={px}
      paddingRight={px}
      radius={999}
      fill={variant === "tint" ? alpha(color, 0.14) : alpha(C.bgDeep, 0.92)}
      stroke={alpha(color, variant === "tint" ? 0.6 : 0.45)}
      lineWidth={size === "lg" ? 3 : 2}
      {...rest}
    >
      {children}
    </Rect>
  );
}
