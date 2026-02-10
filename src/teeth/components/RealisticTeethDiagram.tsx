import React, { useCallback, useMemo, useRef } from "react";
import type { DesignTool, ToothId, ExportedToothData } from "../types";
import { useTeethChain } from "../hooks/useTeethChain";
import { useToothDesign } from "../hooks/useTeethDesign";
import { ConnectionsLayer } from "./ConnectionsLayer";
import { DesignToolbar } from "./DesignToolbar";
import { RealisticTooth } from "./RealisticTooth";
import { realisticTeeth } from "../data/realisticTeethData";
import { ToothInfoTable } from "./ToothInfoTable";

type Mode = "chainOnly" | "toolsOnly" | "combined";

export function RealisticTeethDiagram({
  mode,
  initialActiveTools,
  onExportData,
}: {
  mode: Mode;
  initialActiveTools?: DesignTool[];
  onExportData?: (data: ExportedToothData[]) => void;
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
    [chainEnabled, toolsEnabled, toggleToothInChain, applyActiveToolsToTooth],
  );

  const chainText = useMemo(
    () => (selected.length ? selected.join(" - ") : "(none)"),
    [selected],
  );

  const getChainDataForTooth = useCallback(
    (toothId: ToothId) => {
      const chainIndex = selected.indexOf(toothId);
      const isInChain = chainIndex !== -1;

      if (!isInChain) {
        return {
          isInChain: false,
          positionInChain: null,
          totalInChain: 0,
          previousTooth: null,
          nextTooth: null,
        };
      }

      return {
        isInChain: true,
        positionInChain: chainIndex,
        totalInChain: selected.length,
        previousTooth: chainIndex > 0 ? selected[chainIndex - 1] : null,
        nextTooth:
          chainIndex < selected.length - 1 ? selected[chainIndex + 1] : null,
      };
    },
    [selected],
  );

  const affectedTeeth = useMemo(() => {
    const teethWithData: ExportedToothData[] = [];

    realisticTeeth.forEach((tooth) => {
      const chainData = getChainDataForTooth(tooth.id);
      const tools = getToothTools(tooth.id);

      // Only include teeth that have either chain connections or applied tools
      if (chainData.isInChain || tools.size > 0) {
        teethWithData.push({
          toothId: tooth.id,
          toothType: tooth.toothType,
          quadrant: tooth.quadrant,
          chainInfo: chainData,
          appliedTools: Array.from(tools),
        });
      }
    });

    return teethWithData;
  }, [getChainDataForTooth, getToothTools]);

  const handleExportData = useCallback(() => {
    const teethWithData: ExportedToothData[] = [];

    realisticTeeth.forEach((tooth) => {
      const chainData = getChainDataForTooth(tooth.id);
      const tools = getToothTools(tooth.id);

      // Only include teeth that have either chain connections or applied tools
      if (chainData.isInChain || tools.size > 0) {
        teethWithData.push({
          toothId: tooth.id,
          toothType: tooth.toothType,
          quadrant: tooth.quadrant,
          chainInfo: chainData,
          appliedTools: Array.from(tools),
        });
      }
    });

    if (onExportData) {
      onExportData(teethWithData);
    }
  }, [getChainDataForTooth, getToothTools, onExportData]);

  return (
    <div
      style={{ display: "grid", gridTemplateColumns: "auto 350px", gap: 14 }}
    >
      {/* Left Column: Diagram */}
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

        {onExportData && (
          <div className="row">
            <button onClick={handleExportData} style={{ fontWeight: 600 }}>
              Export Data to Parent
            </button>
          </div>
        )}

        <svg
          ref={svgRef}
          viewBox="0 0 819 1388"
          style={{ width: "100%", height: "auto", overflow: "visible" }}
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
                appliedTools={
                  toolsEnabled ? getToothTools(tooth.id) : new Set()
                }
                onClickTooth={onClickTooth}
              />
            ))}
          </g>

          {chainEnabled && <ConnectionsLayer svgRef={svgRef} pairs={pairs} />}
        </svg>
      </div>

      {/* Right Column: Info Table */}
      <ToothInfoTable teethData={affectedTeeth} />
    </div>
  );
}
