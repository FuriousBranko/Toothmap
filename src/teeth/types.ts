export type ToothId = number;

export type Point = { x: number; y: number };

export type BBox = { x: number; y: number; width: number; height: number };

export type DesignTool =
  | "X_CENTER"
  | "ICON_CENTER"
  | "ICON_INNER_EDGE"
  | "SLASH_RED"
  | "QUARTER_CIRCLE_INNER"
  | "QUARTER_CIRCLE_OUTER"
  | "TWO_CIRCLES"
  | "BIG_CIRCLE"
  | "PIN";

export type ToothDesignState = Record<ToothId, Set<DesignTool>>;

export type InnerEdgeSide = "left" | "right";
export type InnerEdgeMap = Record<ToothId, InnerEdgeSide>;

export type DemoTooth = {
  id: ToothId;
  // simple rectangle positions for demo; replace with your real tooth SVG components later
  x: number;
  y: number;
  w: number;
  h: number;
  innerEdge?: InnerEdgeSide;
};

export type RealisticTooth = {
  id: ToothId;
  toothType: string; // e.g., "Central Incisor", "Molar", etc.
  quadrant: 1 | 2 | 3 | 4; // Dental quadrant (1=Upper Right, 2=Upper Left, 3=Lower Right, 4=Lower Left)
  positionInQuadrant: number; // 0-7 representing tooth position within quadrant
  innerEdge?: InnerEdgeSide;
  outlinePath: string;
  shadowPath: string;
  lineHighlightPath: string | string[];
};

export type ExportedToothData = {
  toothId: ToothId;
  toothType: string;
  quadrant: 1 | 2 | 3 | 4;
  chainInfo: {
    isInChain: boolean;
    positionInChain: number | null;
    totalInChain: number;
    previousTooth: ToothId | null;
    nextTooth: ToothId | null;
  };
  appliedTools: DesignTool[];
};
