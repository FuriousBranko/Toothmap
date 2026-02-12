import type { BBox, DesignTool, InnerEdgeSide } from "../types";

// Rotation angles (degrees) for the quarter circle at each arch position.
// Computed from the inward normal of the dental arch curve at each tooth.
// Negative = counter-clockwise from straight-down, following the arch curvature.
const QUARTER_CIRCLE_ROTATION: number[] = [
  -12, // pos 0: Central Incisor
  -18, // pos 1: Lateral Incisor
  -37, // pos 2: Canine
  -52, // pos 3: First Premolar
  -69, // pos 4: Second Premolar
  -76, // pos 5: First Molar
  -77, // pos 6: Second Molar
  -78, // pos 7: Third Molar
];

export function ToothDecorations({
  tools,
  bbox,
  innerEdgeSide = "left",
  positionInQuadrant,
}: {
  tools: Set<DesignTool>;
  bbox: BBox | null;
  innerEdgeSide?: InnerEdgeSide;
  positionInQuadrant?: number;
}) {
  if (!bbox || tools.size === 0) return null;

  const cx = bbox.x + bbox.width / 2;
  const cy = bbox.y + bbox.height / 2;

  const innerX =
    innerEdgeSide === "left"
      ? bbox.x + bbox.width * 0.18
      : bbox.x + bbox.width * 0.82;
  const innerY = cy;

  return (
    <g pointerEvents="none">
      {tools.has("X_CENTER") && (
        <g
          stroke="black"
          strokeWidth={3}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        >
          <line x1={cx - 12} y1={cy - 12} x2={cx + 12} y2={cy + 12} />
          <line x1={cx + 12} y1={cy - 12} x2={cx - 12} y2={cy + 12} />
        </g>
      )}

      {tools.has("ICON_CENTER") && (
        <circle cx={cx} cy={cy} r={10} fill="black" />
      )}

      {tools.has("ICON_INNER_EDGE") && (
        <rect
          x={innerX - 8}
          y={innerY - 8}
          width={16}
          height={16}
          rx={3}
          fill="black"
        />
      )}

      {tools.has("SLASH_RED") && (
        <line
          x1={bbox.x + bbox.width * 0.2}
          y1={bbox.y + bbox.height * 0.85}
          x2={bbox.x + bbox.width * 0.8}
          y2={bbox.y + bbox.height * 0.15}
          stroke="red"
          strokeWidth={4}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      )}

      {(tools.has("QUARTER_CIRCLE_INNER") ||
        tools.has("QUARTER_CIRCLE_OUTER") ||
        tools.has("TWO_CIRCLES")) &&
        (() => {
          const r = bbox.width * 0.3;
          const arcY = bbox.y + bbox.height + 10;
          const cos45 = Math.SQRT2 / 2;
          const startX = cx - r * cos45;
          const endX = cx + r * cos45;
          const baseRotation =
            positionInQuadrant != null
              ? (QUARTER_CIRCLE_ROTATION[positionInQuadrant] ?? 0)
              : 0;
          const arcPath = `M ${startX} ${arcY} A ${r} ${r} 0 0 0 ${endX} ${arcY}`;

          return (
            <>
              {tools.has("QUARTER_CIRCLE_INNER") && (
                <g transform={`rotate(${baseRotation}, ${cx}, ${cy})`}>
                  <path
                    d={arcPath}
                    fill="none"
                    stroke="black"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              )}
              {tools.has("QUARTER_CIRCLE_OUTER") && (
                <>
                  <g transform={`rotate(${baseRotation + 180}, ${cx}, ${cy})`}>
                    <path
                      d={arcPath}
                      fill="none"
                      stroke="black"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                  <g transform={`rotate(${baseRotation}, ${cx}, ${cy})`}>
                    <path
                      d={arcPath}
                      fill="none"
                      stroke="black"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                </>
              )}
              {tools.has("TWO_CIRCLES") && (
                <g transform={`rotate(${baseRotation + 180}, ${cx}, ${cy})`}>
                  <circle
                    cx={startX}
                    cy={arcY}
                    r={4}
                    fill="white"
                    stroke="black"
                    strokeWidth={2}
                  />
                  <circle
                    cx={endX}
                    cy={arcY}
                    r={4}
                    fill="white"
                    stroke="black"
                    strokeWidth={2}
                  />
                </g>
              )}
            </>
          );
        })()}

      {tools.has("BIG_CIRCLE") && (
        <ellipse
          cx={cx}
          cy={cy}
          rx={bbox.width / 2 + 4}
          ry={bbox.height / 2 + 4}
          fill="none"
          stroke="black"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          style={{ zIndex: 1000 }}
        />
      )}

      {tools.has("PIN") && (
        <g transform={`translate(${cx}, ${cy}) scale(0.4) translate(-24, -27)`}>
          <path
            d="M 40 27 A 16 16 0 1 0 8 27 A 16 16 0 1 0 40 27 M 40 26 H 73 V 29 H 40 Z"
            fill="#000"
          />
        </g>
      )}
    </g>
  );
}
