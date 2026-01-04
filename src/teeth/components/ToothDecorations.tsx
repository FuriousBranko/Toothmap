import type { BBox, DesignTool, InnerEdgeSide } from "../types";

export function ToothDecorations({
  tools,
  bbox,
  innerEdgeSide = "left",
}: {
  tools: Set<DesignTool>;
  bbox: BBox | null;
  innerEdgeSide?: InnerEdgeSide;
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
    </g>
  );
}
