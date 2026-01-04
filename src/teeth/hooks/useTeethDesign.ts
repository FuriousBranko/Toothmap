import { useCallback, useMemo, useState } from "react";
import type { DesignTool, ToothDesignState, ToothId } from "../types";

export function useToothDesign(initialActive?: DesignTool[]) {
  const [activeTools, setActiveTools] = useState<Set<DesignTool>>(
    () => new Set(initialActive ?? [])
  );

  const [byTooth, setByTooth] = useState<ToothDesignState>({});

  const toggleActiveTool = useCallback((tool: DesignTool) => {
    setActiveTools((prev) => {
      const next = new Set(prev);
      if (next.has(tool)) next.delete(tool);
      else next.add(tool);
      return next;
    });
  }, []);

  const applyActiveToolsToTooth = useCallback(
    (toothId: ToothId) => {
      setByTooth((prev) => {
        if (activeTools.size === 0) return prev;

        const next: ToothDesignState = { ...prev };
        const current = new Set(next[toothId] ?? []);

        for (const tool of activeTools) {
          if (current.has(tool)) current.delete(tool);
          else current.add(tool);
        }

        next[toothId] = current;
        return next;
      });
    },
    [activeTools]
  );

  const getToothTools = useCallback(
    (toothId: ToothId) => byTooth[toothId] ?? new Set<DesignTool>(),
    [byTooth]
  );

  const isToolActive = useCallback(
    (tool: DesignTool) => activeTools.has(tool),
    [activeTools]
  );

  const activeToolsArray = useMemo(
    () => Array.from(activeTools),
    [activeTools]
  );

  return {
    activeTools,
    activeToolsArray,
    isToolActive,
    toggleActiveTool,
    byTooth,
    getToothTools,
    applyActiveToolsToTooth,
    clearDesigns: () => setByTooth({}),
    setActiveTools,
  };
}
