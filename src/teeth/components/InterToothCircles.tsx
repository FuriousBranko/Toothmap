import { useEffect, useMemo, useState } from "react";
import type { ToothId, Point } from "../types";
import { getElementCenter } from "../utils/svgGeometry";
import { makePairKey } from "./logic";

// Adjacent tooth pairs along the dental arch
const ADJACENT_PAIRS: [ToothId, ToothId][] = [
  // Upper arch (right to left, patient perspective)
  [18, 17],
  [17, 16],
  [16, 15],
  [15, 14],
  [14, 13],
  [13, 12],
  [12, 11],
  [11, 21],
  [21, 22],
  [22, 23],
  [23, 24],
  [24, 25],
  [25, 26],
  [26, 27],
  [27, 28],
  // Lower arch
  [48, 47],
  [47, 46],
  [46, 45],
  [45, 44],
  [44, 43],
  [43, 42],
  [42, 41],
  [41, 31],
  [31, 32],
  [32, 33],
  [33, 34],
  [34, 35],
  [35, 36],
  [36, 37],
  [37, 38],
];

// Pre-computed circle positions for all 30 adjacent tooth pairs.
// Coordinates are in SVG viewBox space (0 0 819 1388).
// Computed as: midpoint of adjacent teeth + 50px outward from arch center (204.5, 347).
const FIXED_CIRCLE_POSITIONS: Record<string, Point> = {
  // Upper arch — right side (Q1)
  "17,18": { x: -22, y: 261 },
  "16,17": { x: -20, y: 191 },
  "15,16": { x: 1, y: 120 },
  "14,15": { x: 19, y: 81 },
  "13,14": { x: 53, y: 38 },
  "12,13": { x: 101, y: 2 },
  "11,12": { x: 147, y: -14 },
  // Upper arch — cross midline
  "11,21": { x: 205, y: -20 },
  // Upper arch — left side (Q2)
  "21,22": { x: 262, y: -14 },
  "22,23": { x: 318, y: 2 },
  "23,24": { x: 362, y: 38 },
  "24,25": { x: 390, y: 81 },
  "25,26": { x: 410, y: 120 },
  "26,27": { x: 430, y: 191 },
  "27,28": { x: 430, y: 261 },
  // Lower arch — right side (Q4)
  "47,48": { x: -20, y: 433 },
  "46,47": { x: -20, y: 500 },
  "45,46": { x: -10, y: 575 },
  "44,45": { x: 10, y: 613 },
  "43,44": { x: 37, y: 656 },
  "42,43": { x: 85, y: 692 },
  "41,42": { x: 147, y: 709 },
  // Lower arch — cross midline
  "31,41": { x: 205, y: 714 },
  // Lower arch — left side (Q3)
  "31,32": { x: 262, y: 709 },
  "32,33": { x: 318, y: 692 },
  "33,34": { x: 362, y: 656 },
  "34,35": { x: 390, y: 613 },
  "35,36": { x: 410, y: 575 },
  "36,37": { x: 430, y: 500 },
  "37,38": { x: 430, y: 433 },
};

// Auto mode constants
const ARCH_CENTER: Point = { x: 204.5, y: 347 };
const CIRCLE_OFFSET = 50;
const CIRCLE_RADIUS = 10;

export type PlacementMode = "fixed" | "auto";

type CircleData = {
  x: number;
  y: number;
  key: string;
  toothA: ToothId;
  toothB: ToothId;
};

function computeFixedCircles(): CircleData[] {
  return ADJACENT_PAIRS.map(([a, b]) => {
    const key = makePairKey(a, b);
    const pos = FIXED_CIRCLE_POSITIONS[key];
    if (!pos) return null;
    return { x: pos.x, y: pos.y, key, toothA: a, toothB: b };
  }).filter((c): c is CircleData => c !== null);
}

function computeAutoCircles(svg: SVGSVGElement): CircleData[] {
  const result: CircleData[] = [];

  for (const [a, b] of ADJACENT_PAIRS) {
    const elA = svg.querySelector(
      `[data-tooth-id="${a}"]`,
    ) as SVGGraphicsElement | null;
    const elB = svg.querySelector(
      `[data-tooth-id="${b}"]`,
    ) as SVGGraphicsElement | null;
    if (!elA || !elB) continue;

    const centerA = getElementCenter(svg, elA);
    const centerB = getElementCenter(svg, elB);
    if (!centerA || !centerB) continue;

    const mx = (centerA.x + centerB.x) / 2;
    const my = (centerA.y + centerB.y) / 2;

    const outX = mx - ARCH_CENTER.x;
    const outY = my - ARCH_CENTER.y;
    const len = Math.sqrt(outX * outX + outY * outY);
    if (len === 0) continue;

    result.push({
      x: mx + (outX / len) * CIRCLE_OFFSET,
      y: my + (outY / len) * CIRCLE_OFFSET,
      key: makePairKey(a, b),
      toothA: a,
      toothB: b,
    });
  }

  return result;
}

export function InterToothCircles({
  svgRef,
  selectedPairs,
  onTogglePair,
  placementMode = "fixed",
}: {
  svgRef: React.RefObject<SVGSVGElement | null>;
  selectedPairs: Set<string>;
  onTogglePair: (key: string) => void;
  placementMode?: PlacementMode;
}) {
  const fixedCircles = useMemo(
    () => (placementMode === "fixed" ? computeFixedCircles() : []),
    [placementMode],
  );

  const [autoCircles, setAutoCircles] = useState<CircleData[]>([]);

  useEffect(() => {
    if (placementMode !== "auto") return;

    const svg = svgRef.current;
    if (!svg) return;

    const timer = setTimeout(() => {
      setAutoCircles(computeAutoCircles(svg));
    }, 0);

    return () => clearTimeout(timer);
  }, [svgRef, placementMode]);

  const circles = placementMode === "fixed" ? fixedCircles : autoCircles;

  return (
    <g>
      {circles.map((c) => (
        <circle
          key={c.key}
          cx={c.x}
          cy={c.y}
          r={CIRCLE_RADIUS}
          fill={selectedPairs.has(c.key) ? "#4CAF50" : "#999"}
          stroke="white"
          strokeWidth={2}
          style={{ cursor: "pointer", transition: "fill 0.15s" }}
          onClick={(e) => {
            e.stopPropagation();
            onTogglePair(c.key);
          }}
        />
      ))}
    </g>
  );
}
