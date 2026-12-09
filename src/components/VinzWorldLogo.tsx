import { Img, ImgProps } from "@motion-canvas/2d";
import logo from "../../assets/vinzworld-logo.webp";

/** URL du logo VinzWorld (512 × 512, fond transparent). */
export const VINZWORLD_LOGO: string = logo;

export interface VinzWorldLogoProps extends Omit<ImgProps, "src"> {
  /** Côté en px (défaut 320). */
  size?: number;
}

/** Logo VinzWorld (image carrée à fond transparent). */
export function VinzWorldLogo({ size = 320, ...rest }: VinzWorldLogoProps) {
  return <Img src={logo} width={size} height={size} {...rest} />;
}
