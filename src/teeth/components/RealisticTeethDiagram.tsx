import React, { useCallback, useMemo, useRef } from "react";
import type { DesignTool, ToothId } from "../types";
import { useTeethChain } from "../hooks/useTeethChain";
import { useToothDesign } from "../hooks/useTeethDesign";
import { ConnectionsLayer } from "./ConnectionsLayer";
import { DesignToolbar } from "./DesignToolbar";
import { RealisticTooth } from "./RealisticTooth";
import { realisticTeeth } from "../data/realisticTeethData";

type Mode = "chainOnly" | "toolsOnly" | "combined";

export function RealisticTeethDiagram({
  mode,
  initialActiveTools,
}: {
  mode: Mode;
  initialActiveTools?: DesignTool[];
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const chainEnabled = mode === "chainOnly" || mode === "combined";
  const toolsEnabled = mode === "toolsOnly" || mode === "combined";

  const { selected, pairs, toggleToothInChain, clearChain } = useTeethChain();

  const {
    isToolActive,
    toggleActiveTool,
    getToothTools,
    applyActiveToolsToTooth,
    clearDesigns,
    setActiveTools,
  } = useToothDesign(initialActiveTools);

  // Ensure initialActiveTools actually applied when page loads
  React.useEffect(() => {
    if (!initialActiveTools) return;
    setActiveTools(new Set(initialActiveTools));
  }, [initialActiveTools, setActiveTools]);

  const onClickTooth = useCallback(
    (id: ToothId) => {
      if (chainEnabled) toggleToothInChain(id);
      if (toolsEnabled) applyActiveToolsToTooth(id);
    },
    [chainEnabled, toolsEnabled, toggleToothInChain, applyActiveToolsToTooth]
  );

  const chainText = useMemo(
    () => (selected.length ? selected.join(" - ") : "(none)"),
    [selected]
  );

  return (
    <div className="card" style={{ display: "grid", gap: 12 }}>
      {toolsEnabled && (
        <DesignToolbar
          isToolActive={isToolActive}
          toggleActiveTool={toggleActiveTool}
          onClearDesigns={clearDesigns}
        />
      )}

      {chainEnabled && (
        <div className="row">
          <button onClick={clearChain}>Clear chain</button>
          <div>Chain: {chainText}</div>
        </div>
      )}

      <svg
        ref={svgRef}
        viewBox="0 0 819 1388"
        width={819}
        height={1388}
        style={{ maxWidth: "100%", height: "auto" }}
      >
        <g id="teeth">
          {realisticTeeth.map((tooth) => (
            <RealisticTooth
              key={tooth.id}
              tooth={tooth}
              toothId={tooth.id}
              selectedInChain={
                chainEnabled ? selected.includes(tooth.id) : false
              }
              appliedTools={toolsEnabled ? getToothTools(tooth.id) : new Set()}
              onClickTooth={onClickTooth}
            />
          ))}
        </g>

        {chainEnabled && <ConnectionsLayer svgRef={svgRef} pairs={pairs} />}
      </svg>
    </div>
  );
}
