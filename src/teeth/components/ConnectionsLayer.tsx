import { useLayoutEffect, useState } from "react";
import type { ToothId, Point } from "../types";
import { getElementCenter } from "../utils/svgGeometry";

export function ConnectionsLayer({
  svgRef,
  pairs,
}: {
  svgRef: React.RefObject<SVGSVGElement | null>;
  pairs: Array<[ToothId, ToothId]>;
}) {
  const [lines, setLines] = useState<
    Array<{ key: string; p1: Point; p2: Point }>
  >([]);

  useLayoutEffect(() => {
    if (pairs.length === 0) return;

    const svg = svgRef.current;
    if (!svg) return;

    const newLines: Array<{ key: string; p1: Point; p2: Point }> = [];

    for (const [a, b] of pairs) {
      const elA = svg.querySelector(
        `[data-tooth-id="${a}"]`,
      ) as SVGGraphicsElement | null;
      const elB = svg.querySelector(
        `[data-tooth-id="${b}"]`,
      ) as SVGGraphicsElement | null;
      if (!elA || !elB) continue;

      const p1 = getElementCenter(svg, elA);
      const p2 = getElementCenter(svg, elB);
      if (!p1 || !p2) continue;

      newLines.push({ key: `${a}-${b}`, p1, p2 });
    }

    // DOM measurement requires setState in a layout effect
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLines(newLines);
  }, [pairs, svgRef]);

  if (pairs.length === 0) return <g />;

  return (
    <g>
      {lines.map((line) => (
        <line
          key={line.key}
          x1={line.p1.x}
          y1={line.p1.y}
          x2={line.p2.x}
          y2={line.p2.y}
          stroke="red"
          strokeWidth={3}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pointerEvents="none"
        />
      ))}
    </g>
  );
}
