import { Circle, Line, Node, NodeProps, Rect } from "@motion-canvas/2d";
import { C } from "../theme/colors";
import { noLayout } from "../utils/noLayout";

/* Icônes vectorielles dessinées dans une grille 24 × 24 centrée. */

export type IconName =
  | "globe"
  | "search"
  | "code"
  | "file"
  | "image"
  | "database"
  | "chat"
  | "users"
  | "folder"
  | "tag"
  | "link"
  | "terminal"
  | "spark"
  | "video";

export interface IconProps extends NodeProps {
  name: IconName;
  color?: string;
  size?: number;
}

/** Icône au trait, `size` px de côté. */
export function Icon({ name, color = C.text, size = 48, ...rest }: IconProps) {
  const s = {
    stroke: color,
    lineWidth: 1.8,
    lineCap: "round" as const,
    lineJoin: "round" as const,
  };
  let body: Node[];
  switch (name) {
    case "globe":
      body = [
        <Circle size={19} {...s} />,
        <Circle width={8} height={19} {...s} />,
        <Line
          points={[
            [-9.5, 0],
            [9.5, 0],
          ]}
          {...s}
        />,
      ];
      break;
    case "search":
      body = [
        <Circle x={-2} y={-2} size={14} {...s} />,
        <Line
          points={[
            [3.2, 3.2],
            [9, 9],
          ]}
          {...s}
          lineWidth={2.4}
        />,
      ];
      break;
    case "code":
      body = [
        <Line
          points={[
            [-4, -6],
            [-10, 0],
            [-4, 6],
          ]}
          {...s}
        />,
        <Line
          points={[
            [4, -6],
            [10, 0],
            [4, 6],
          ]}
          {...s}
        />,
        <Line
          points={[
            [2, -8],
            [-2, 8],
          ]}
          {...s}
        />,
      ];
      break;
    case "file":
      body = [
        <Line
          closed
          points={[
            [-7, -10],
            [3, -10],
            [8, -5],
            [8, 10],
            [-7, 10],
          ]}
          {...s}
        />,
        <Line
          points={[
            [3, -10],
            [3, -5],
            [8, -5],
          ]}
          {...s}
        />,
        <Line
          points={[
            [-3, 1],
            [4, 1],
          ]}
          {...s}
        />,
        <Line
          points={[
            [-3, 5],
            [4, 5],
          ]}
          {...s}
        />,
      ];
      break;
    case "image":
      body = [
        <Rect width={20} height={16} radius={2.5} {...s} />,
        <Circle x={-4} y={-3} size={3.5} fill={color} />,
        <Line
          points={[
            [-10, 6],
            [-3, -1],
            [2, 4],
            [5, 1],
            [10, 6],
          ]}
          {...s}
        />,
      ];
      break;
    case "database":
      body = [
        <Circle y={-7} width={16} height={6} {...s} />,
        <Line
          points={[
            [-8, -7],
            [-8, 7],
          ]}
          {...s}
        />,
        <Line
          points={[
            [8, -7],
            [8, 7],
          ]}
          {...s}
        />,
        <Circle
          y={0}
          width={16}
          height={6}
          startAngle={0}
          endAngle={180}
          {...s}
        />,
        <Circle
          y={7}
          width={16}
          height={6}
          startAngle={0}
          endAngle={180}
          {...s}
        />,
      ];
      break;
    case "chat":
      body = [
        <Line
          closed
          points={[
            [-10, -8],
            [10, -8],
            [10, 5],
            [-1, 5],
            [-6, 10],
            [-6, 5],
            [-10, 5],
          ]}
          radius={2}
          {...s}
        />,
        <Circle x={-4.5} y={-1.5} size={2.4} fill={color} />,
        <Circle x={0} y={-1.5} size={2.4} fill={color} />,
        <Circle x={4.5} y={-1.5} size={2.4} fill={color} />,
      ];
      break;
    case "users":
      body = [
        <Circle x={-3} y={-5} size={8} {...s} />,
        <Circle
          x={-3}
          y={9}
          size={16}
          startAngle={180}
          endAngle={360}
          {...s}
        />,
        <Circle x={6} y={-3} size={6} {...s} />,
        <Circle x={7} y={9} size={11} startAngle={210} endAngle={360} {...s} />,
      ];
      break;
    case "folder":
      body = [
        <Line
          closed
          points={[
            [-11, -8],
            [-3, -8],
            [0, -5],
            [11, -5],
            [11, 9],
            [-11, 9],
          ]}
          radius={1.5}
          {...s}
        />,
      ];
      break;
    case "tag":
      body = [
        <Line
          closed
          points={[
            [-10, -10],
            [0, -10],
            [10, 0],
            [0, 10],
            [-10, 0],
          ]}
          radius={1.5}
          {...s}
        />,
        <Circle x={-5} y={-5} size={3} fill={color} />,
      ];
      break;
    case "link":
      body = [
        <Rect
          x={-4}
          y={0}
          width={12}
          height={8}
          radius={4}
          rotation={-45}
          {...s}
        />,
        <Rect
          x={4}
          y={0}
          width={12}
          height={8}
          radius={4}
          rotation={-45}
          {...s}
        />,
      ];
      break;
    case "terminal":
      body = [
        <Rect width={20} height={16} radius={2.5} {...s} />,
        <Line
          points={[
            [-6, -3],
            [-2, 0],
            [-6, 3],
          ]}
          {...s}
        />,
        <Line
          points={[
            [0, 4],
            [6, 4],
          ]}
          {...s}
        />,
      ];
      break;
    case "video":
      body = [
        <Rect x={-2} width={16} height={14} radius={2.5} {...s} />,
        <Line
          closed
          points={[
            [6, -3],
            [11, -6],
            [11, 6],
            [6, 3],
          ]}
          {...s}
        />,
      ];
      break;
    case "spark":
    default:
      body = [
        <Line
          closed
          points={[
            [0, -10],
            [2.5, -2.5],
            [10, 0],
            [2.5, 2.5],
            [0, 10],
            [-2.5, 2.5],
            [-10, 0],
            [-2.5, -2.5],
          ]}
          {...s}
        />,
      ];
      break;
  }
  return (
    <Rect width={size} height={size} {...rest}>
      {noLayout(<Node scale={size / 24}>{body}</Node>)}
    </Rect>
  );
}
