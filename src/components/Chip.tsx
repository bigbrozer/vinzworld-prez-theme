import { Rect, RectProps, Txt } from "@motion-canvas/2d";
import { alpha } from "../theme/alpha";
import { C } from "../theme/colors";
import { F } from "../theme/fonts";
import { Icon, IconName } from "./Icon";

export interface ChipProps extends RectProps {
  /** Texte de la pastille (ex. `#code`). */
  label: string;
  color?: string;
  /** Icône à gauche (défaut `tag`, `null` pour aucune). */
  icon?: IconName | null;
  fontSize?: number;
}

/** Petite pastille teintée (tag, statut, catégorie). */
export function Chip({
  label,
  color = C.redLight,
  icon = "tag",
  fontSize = 22,
  ...rest
}: ChipProps) {
  return (
    <Rect
      layout
      alignItems={"center"}
      gap={6}
      paddingTop={6}
      paddingBottom={6}
      paddingLeft={12}
      paddingRight={14}
      radius={16}
      fill={alpha(color, 0.16)}
      {...rest}
    >
      {icon ? <Icon name={icon} color={color} size={fontSize * 0.82} /> : null}
      <Txt
        text={label}
        fontFamily={F.sans}
        fontSize={fontSize}
        fontWeight={600}
        fill={color}
      />
    </Rect>
  );
}
