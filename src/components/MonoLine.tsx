import { Layout, LayoutProps, Txt } from "@motion-canvas/2d";
import { C } from "../theme/colors";
import { F, MONO_CHAR_WIDTH } from "../theme/fonts";

export interface MonoLineProps extends LayoutProps {
  text: string;
  color?: string;
  fontSize?: number;
}

/**
 * Ligne monospace qui conserve les espaces multiples (Motion Canvas les
 * fusionne au rendu) : chaque mot est placé à sa colonne d'origine.
 * Idéal pour des sorties de terminal alignées en colonnes.
 */
export function MonoLine({
  text,
  color = C.muted,
  fontSize = 28,
  ...rest
}: MonoLineProps) {
  const cw = fontSize * MONO_CHAR_WIDTH;
  const tokens = [...text.matchAll(/\S+/g)];
  return (
    <Layout
      height={Math.round((fontSize * 11) / 7)}
      alignItems={"center"}
      marginLeft={(tokens[0]?.index ?? 0) * cw}
      {...rest}
    >
      {tokens.map((t, i) => (
        <Txt
          text={t[0]}
          fontFamily={F.mono}
          fontSize={fontSize}
          fill={color}
          width={
            i < tokens.length - 1
              ? (tokens[i + 1].index! - t.index!) * cw
              : null
          }
        />
      ))}
    </Layout>
  );
}
