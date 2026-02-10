import { useLayoutEffect, useRef, useState } from "react";
import type { BBox, DesignTool, RealisticTooth as RealisticToothType, ToothId } from "../types";
import { ToothDecorations } from "./ToothDecorations";

// Quadrant configuration matching react-odontogram layout
const QUADRANT_CONFIG = {
  1: {
    // Upper Right - no transform
    baseX: 100,
    baseY: 30,
    transform: "",
  },
  2: {
    // Upper Left - horizontal flip
    baseX: 309,
    baseY: 30,
    transform: "scale(-1, 1) translate(-409, 0)",
  },
  3: {
    // Lower Left - vertical flip
    baseX: 309,
    baseY: 664,
    transform: "scale(-1, -1) translate(-409, -694)",
  },
  4: {
    // Lower Right - vertical flip only
    baseX: 100,
    baseY: 664,
    transform: "scale(1, -1) translate(0, -694)",
  },
};

export function RealisticTooth({
  tooth,
  toothId,
  selectedInChain,
  appliedTools,
  onClickTooth,
}: {
  tooth: RealisticToothType;
  toothId: ToothId;
  selectedInChain: boolean;
  appliedTools: Set<DesignTool>;
  onClickTooth: (id: ToothId) => void;
}) {
  const rootRef = useRef<SVGGElement | null>(null);
  const [bbox, setBbox] = useState<BBox | null>(null);

  useLayoutEffect(() => {
    const el = rootRef.current as unknown as SVGGraphicsElement | null;
    if (!el) return;
    try {
      const b = el.getBBox();
      setBbox({ x: b.x, y: b.y, width: b.width, height: b.height });
    } catch {
      // ignore
    }
  }, [tooth]);

  const { quadrant, outlinePath, shadowPath, lineHighlightPath } = tooth;
  const config = QUADRANT_CONFIG[quadrant];

  // Render line highlight paths (can be single string or array)
  const renderHighlightPaths = () => {
    if (Array.isArray(lineHighlightPath)) {
      return lineHighlightPath.map((path, idx) => (
        <path
          key={`highlight-${idx}`}
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ));
    }
    return (
      <path
        d={lineHighlightPath}
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    );
  };

  return (
    <g
      ref={rootRef}
      data-tooth-id={toothId}
      onClick={() => onClickTooth(toothId)}
      style={{ cursor: "pointer", transition: "opacity 0.2s" }}
      opacity={selectedInChain ? 1 : 0.75}
      transform={config.transform}
    >
      {/* Shadow layer for depth */}
      <path
        d={shadowPath}
        fill="rgba(0, 0, 0, 0.15)"
        stroke="none"
      />

      {/* Main outline */}
      <path
        d={outlinePath}
        fill="#f5f5f5"
        stroke="#333"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Highlight lines */}
      {renderHighlightPaths()}

      {/* Decorations (X marks, icons, etc.) */}
      <ToothDecorations
        tools={appliedTools}
        bbox={bbox}
        innerEdgeSide={tooth.innerEdge}
        positionInQuadrant={tooth.positionInQuadrant}
      />
    </g>
  );
}
