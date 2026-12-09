import { Circle, Gradient, Layout, LayoutProps, Txt } from "@motion-canvas/2d";
import { C } from "../theme/colors";
import { F } from "../theme/fonts";

export interface AvatarProps extends LayoutProps {
  /** Initiale affichée au centre. */
  letter: string;
  /** Couleurs du dégradé diagonal (haut-gauche → bas-droite). */
  a?: string;
  b?: string;
  size?: number;
}

/** Avatar rond en dégradé avec une initiale. Fonctionne dans un conteneur flex comme hors layout. */
export function Avatar({
  letter,
  a = C.redLight,
  b = C.blood,
  size = 150,
  ...rest
}: AvatarProps) {
  const h = size / 2;
  return (
    <Layout
      width={size}
      height={size}
      alignItems={"center"}
      justifyContent={"center"}
      {...rest}
    >
      <Circle
        layout={false}
        size={size}
        fill={
          new Gradient({
            from: [-h, -h],
            to: [h, h],
            stops: [
              { offset: 0, color: a },
              { offset: 1, color: b },
            ],
          })
        }
      />
      <Txt
        text={letter}
        fontFamily={F.sans}
        fontWeight={800}
        fontSize={size * 0.47}
        fill={"#ffffff"}
      />
    </Layout>
  );
}
