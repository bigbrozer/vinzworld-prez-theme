import { Rect } from "@motion-canvas/2d";
import { alpha } from "../theme/alpha";
import { C } from "../theme/colors";
import { Icon, IconProps } from "./Icon";

/**
 * Pastille arrondie teintée contenant une icône. Hors layout : la placer dans
 * un `<Rect width={size} height={size}>` pour qu'elle occupe sa place dans un flex.
 */
export function IconBadge({
  name,
  color = C.redLight,
  size = 72,
  ...rest
}: IconProps) {
  return (
    <Rect
      width={size}
      height={size}
      radius={size * 0.3}
      fill={alpha(color, 0.16)}
      stroke={alpha(color, 0.45)}
      lineWidth={2}
      layout={false}
      {...rest}
    >
      <Icon name={name} color={color} size={size * 0.56} />
    </Rect>
  );
}
