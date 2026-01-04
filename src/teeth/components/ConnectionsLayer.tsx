import { useEffect, useState } from "react";
import type { ToothId, Point } from "../types";
import { getElementCenter } from "../utils/svgGeometry";

export function ConnectionsLayer({
  svgRef,
  pairs,
}: {
  svgRef: React.RefObject<SVGSVGElement | null>;
  pairs: Array<[ToothId, ToothId]>;
}) {
  const [lines, setLines] = useState<Array<{ key: string; p1: Point; p2: Point } | null>>([]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || pairs.length === 0) {
      setLines([]);
      return;
    }

    // Small delay to ensure DOM is updated
    const timer = setTimeout(() => {
      const newLines = pairs.map(([a, b]) => {
        const elA = svg.querySelector(
          `[data-tooth-id="${a}"]`
        ) as SVGGraphicsElement | null;
        const elB = svg.querySelector(
          `[data-tooth-id="${b}"]`
        ) as SVGGraphicsElement | null;
        if (!elA || !elB) return null;

        const p1 = getElementCenter(svg, elA);
        const p2 = getElementCenter(svg, elB);
        if (!p1 || !p2) return null;

        return {
          key: `${a}-${b}`,
          p1,
          p2,
        };
      });

      setLines(newLines);
    }, 0);

    return () => clearTimeout(timer);
  }, [pairs, svgRef]);

  return (
    <g>
      {lines.map((line) => {
        if (!line) return null;
        return (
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
        );
      })}
    </g>
  );
}
