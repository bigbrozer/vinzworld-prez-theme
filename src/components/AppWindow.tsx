import { Layout, Rect, RectProps, Txt } from "@motion-canvas/2d";
import { alpha } from "../theme/alpha";
import { C } from "../theme/colors";
import { F } from "../theme/fonts";
import { WindowDots } from "./WindowDots";

export interface AppWindowProps extends Omit<RectProps, "width"> {
  /** Largeur en px (nécessaire pour placer les pastilles). Défaut 1440. */
  width?: number;
  /** Texte centré dans la barre de titre. */
  title?: string;
  /** Couleur de la bordure (défaut `C.red`). */
  accent?: string;
}

/**
 * Fenêtre d'application sombre (terminal, éditeur…) : barre de titre avec
 * pastilles, puis le contenu (`children`) empilé en colonne.
 */
export function AppWindow({
  width = 1440,
  title = "",
  accent = C.red,
  children,
  ...rest
}: AppWindowProps) {
  return (
    <Rect
      layout
      direction={"column"}
      width={width}
      radius={24}
      fill={alpha(C.bgDeep, 0.96)}
      stroke={alpha(accent, 0.3)}
      lineWidth={2}
      shadowColor={alpha("#000000", 0.5)}
      shadowBlur={60}
      clip
      {...rest}
    >
      <Rect
        layout
        alignItems={"center"}
        justifyContent={"center"}
        width={"100%"}
        height={60}
        fill={alpha(C.surface, 0.9)}
      >
        <Layout layout={false} x={-width / 2 + 36}>
          {WindowDots()}
        </Layout>
        <Txt text={title} fontFamily={F.mono} fontSize={22} fill={C.dim} />
      </Rect>
      {children}
    </Rect>
  );
}
