import { useCallback, useMemo, useState } from "react";
import type { ToothId } from "../types";

/**
 * Determines if a tooth is in the upper jaw (quadrants 1 and 2)
 * FDI notation: 11-18 (quadrant 1) and 21-28 (quadrant 2)
 */
function isUpperTooth(id: ToothId): boolean {
  return id >= 11 && id <= 28;
}

/**
 * Sort teeth in natural arch order (following the jaw curve)
 * Upper: 18→17→16→15→14→13→12→11→21→22→23→24→25→26→27→28
 * Lower: 38→37→36→35→34→33→32→31→41→42→43→44→45→46→47→48
 */
function sortTeethByArchPosition(teeth: ToothId[]): ToothId[] {
  return [...teeth].sort((a, b) => {
    // Determine quadrants
    const aQuadrant = Math.floor(a / 10);
    const bQuadrant = Math.floor(b / 10);


    // Upper arch: Quadrant 1 (descending), then Quadrant 2 (ascending)
    if (aQuadrant === 1 && bQuadrant === 1) {
      return b - a; // 18, 17, 16... 11 (descending)
    }
    if (aQuadrant === 2 && bQuadrant === 2) {
      return a - b; // 21, 22, 23... 28 (ascending)
    }
    if (aQuadrant === 1 && bQuadrant === 2) {
      return -1; // Quadrant 1 comes before Quadrant 2
    }
    if (aQuadrant === 2 && bQuadrant === 1) {
      return 1; // Quadrant 2 comes after Quadrant 1
    }

    // Lower arch: Quadrant 3 (descending), then Quadrant 4 (ascending)
    if (aQuadrant === 3 && bQuadrant === 3) {
      return b - a; // 38, 37, 36... 31 (descending)
    }
    if (aQuadrant === 4 && bQuadrant === 4) {
      return a - b; // 41, 42, 43... 48 (ascending)
    }
    if (aQuadrant === 3 && bQuadrant === 4) {
      return -1; // Quadrant 3 comes before Quadrant 4
    }
    if (aQuadrant === 4 && bQuadrant === 3) {
      return 1; // Quadrant 4 comes after Quadrant 3
    }

    return 0;
  });
}

export function useTeethChain() {
  // Separate arrays for upper and lower teeth chains
  const [upperChain, setUpperChain] = useState<ToothId[]>([]);
  const [lowerChain, setLowerChain] = useState<ToothId[]>([]);

  const toggleToothInChain = useCallback((id: ToothId) => {
    const isUpper = isUpperTooth(id);

    if (isUpper) {
      setUpperChain((prev) => {
        const existingIndex = prev.indexOf(id);

        if (existingIndex !== -1) {
          // Tooth is already in chain - remove it and all teeth after it (sequential deletion)
          return prev.slice(0, existingIndex);
        }

        // Add tooth and sort by arch position
        return sortTeethByArchPosition([...prev, id]);
      });
    } else {
      setLowerChain((prev) => {
        const existingIndex = prev.indexOf(id);

        if (existingIndex !== -1) {
          // Tooth is already in chain - remove it and all teeth after it (sequential deletion)
          return prev.slice(0, existingIndex);
        }

        // Add tooth and sort by arch position
        return sortTeethByArchPosition([...prev, id]);
      });
    }
  }, []);

  const pairs = useMemo(() => {
    const res: Array<[ToothId, ToothId]> = [];

    // Create sequential pairs for upper chain (no loop back)
    for (let i = 0; i < upperChain.length - 1; i++) {
      res.push([upperChain[i], upperChain[i + 1]]);
    }

    // Create sequential pairs for lower chain (no loop back)
    for (let i = 0; i < lowerChain.length - 1; i++) {
      res.push([lowerChain[i], lowerChain[i + 1]]);
    }

    return res;
  }, [upperChain, lowerChain]);

  const selected = useMemo(
    () => [...upperChain, ...lowerChain],
    [upperChain, lowerChain]
  );

  return {
    selected,
    pairs,
    toggleToothInChain,
    clearChain: () => {
      setUpperChain([]);
      setLowerChain([]);
    },
  };
}
