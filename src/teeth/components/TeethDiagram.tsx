import React, { useCallback, useMemo, useRef } from "react";
import type { DesignTool, DemoTooth, ToothId } from "../types";
import { useTeethChain } from "../hooks/useTeethChain";
import { ConnectionsLayer } from "./ConnectionsLayer";
import { DesignToolbar } from "./DesignToolbar";
import { Tooth } from "./Tooth";
import { useToothDesign } from "../hooks/useTeethDesign";

type Mode = "chainOnly" | "toolsOnly" | "combined";

export function TeethDiagram({
  teeth,
  mode,
  initialActiveTools,
}: {
  teeth: DemoTooth[];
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

  // Ensure initialActiveTools actually applied when page loads (simple & safe)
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

      <svg ref={svgRef} viewBox="0 0 1000 600" width={900} height={540}>
        <g id="teeth">
          {teeth.map((t) => (
            <Tooth
              key={t.id}
              toothId={t.id}
              selectedInChain={chainEnabled ? selected.includes(t.id) : false}
              appliedTools={toolsEnabled ? getToothTools(t.id) : new Set()}
              innerEdgeSide={t.innerEdge}
              onClickTooth={onClickTooth}
            >
              <rect
                x={t.x}
                y={t.y}
                width={t.w}
                height={t.h}
                rx={14}
                fill="#ddd"
                stroke="#111"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
              />
              <text
                x={t.x + t.w / 2}
                y={t.y + t.h / 2}
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {t.id}
              </text>
            </Tooth>
          ))}
        </g>

        {chainEnabled && <ConnectionsLayer svgRef={svgRef} pairs={pairs} />}
      </svg>
    </div>
  );
}
