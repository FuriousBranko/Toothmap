import type { RealisticTooth } from "../types";
import { toothSvgPaths } from "./toothSvgPaths";

/**
 * Dental chart with FDI (Fédération Dentaire Internationale) notation
 *
 * Quadrant 1 (Upper Right): Teeth 11-18
 * Quadrant 2 (Upper Left): Teeth 21-28
 * Quadrant 3 (Lower Left): Teeth 31-38
 * Quadrant 4 (Lower Right): Teeth 41-48
 *
 * Each quadrant contains 8 teeth (from center to back):
 * 1 = Central Incisor
 * 2 = Lateral Incisor
 * 3 = Canine
 * 4 = First Premolar
 * 5 = Second Premolar
 * 6 = First Molar
 * 7 = Second Molar
 * 8 = Third Molar (Wisdom tooth)
 */

// Helper function to create a tooth with proper SVG paths
const createTooth = (
  id: number,
  quadrant: 1 | 2 | 3 | 4,
  positionInQuadrant: number,
  innerEdge?: "left" | "right"
): RealisticTooth => {
  const toothData = toothSvgPaths[positionInQuadrant];
  return {
    id,
    toothType: toothData.type,
    quadrant,
    positionInQuadrant,
    innerEdge,
    outlinePath: toothData.outlinePath,
    shadowPath: toothData.shadowPath,
    lineHighlightPath: toothData.lineHighlightPath,
  };
};

export const realisticTeeth: RealisticTooth[] = [
  // Quadrant 1 - Upper Right (from patient's perspective, dentist's left)
  createTooth(18, 1, 7), // Third Molar
  createTooth(17, 1, 6), // Second Molar
  createTooth(16, 1, 5), // First Molar
  createTooth(15, 1, 4), // Second Premolar
  createTooth(14, 1, 3), // First Premolar
  createTooth(13, 1, 2), // Canine
  createTooth(12, 1, 1, "left"), // Lateral Incisor
  createTooth(11, 1, 0, "left"), // Central Incisor

  // Quadrant 2 - Upper Left (from patient's perspective, dentist's right)
  createTooth(21, 2, 0, "right"), // Central Incisor
  createTooth(22, 2, 1, "right"), // Lateral Incisor
  createTooth(23, 2, 2), // Canine
  createTooth(24, 2, 3), // First Premolar
  createTooth(25, 2, 4), // Second Premolar
  createTooth(26, 2, 5), // First Molar
  createTooth(27, 2, 6), // Second Molar
  createTooth(28, 2, 7), // Third Molar

  // Quadrant 3 - Lower Left (from patient's perspective, dentist's right)
  createTooth(38, 3, 7), // Third Molar
  createTooth(37, 3, 6), // Second Molar
  createTooth(36, 3, 5), // First Molar
  createTooth(35, 3, 4), // Second Premolar
  createTooth(34, 3, 3), // First Premolar
  createTooth(33, 3, 2), // Canine
  createTooth(32, 3, 1, "right"), // Lateral Incisor
  createTooth(31, 3, 0, "right"), // Central Incisor

  // Quadrant 4 - Lower Right (from patient's perspective, dentist's left)
  createTooth(41, 4, 0, "left"), // Central Incisor
  createTooth(42, 4, 1, "left"), // Lateral Incisor
  createTooth(43, 4, 2), // Canine
  createTooth(44, 4, 3), // First Premolar
  createTooth(45, 4, 4), // Second Premolar
  createTooth(46, 4, 5), // First Molar
  createTooth(47, 4, 6), // Second Molar
  createTooth(48, 4, 7), // Third Molar
];
