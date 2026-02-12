import type { ToothId } from "../types";

export function makePairKey(a: ToothId, b: ToothId): string {
  return `${Math.min(a, b)},${Math.max(a, b)}`;
}
