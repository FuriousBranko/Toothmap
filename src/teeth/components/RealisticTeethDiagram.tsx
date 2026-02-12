import React, {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  DesignTool,
  ToothId,
  ExportedToothData,
  RealisticTooth as RealisticToothType,
} from "../types";
import { useTeethChain } from "../hooks/useTeethChain";
import { useToothDesign } from "../hooks/useTeethDesign";
import { ConnectionsLayer } from "./ConnectionsLayer";
import { DesignToolbar } from "./DesignToolbar";
import { RealisticTooth, QUADRANT_CONFIG } from "./RealisticTooth";
import { realisticTeeth } from "../data/realisticTeethData";
import { ToothInfoTable } from "./ToothInfoTable";
import { InterToothCircles } from "./InterToothCircles";

// Text in Q2/Q3/Q4 gets flipped by the quadrant transform — undo that for readability
const QUADRANT_TEXT_UNFLIP: Record<number, string> = {
  1: "",
  2: "scale(-1, 1)",
  3: "scale(-1, -1)",
  4: "scale(1, -1)",
};

function ToothLabel({ tooth }: { tooth: RealisticToothType }) {
  const pathRef = useRef<SVGPathElement>(null);
  const [center, setCenter] = useState<{ x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    if (!pathRef.current) return;
    try {
      const b = pathRef.current.getBBox();
      setCenter({ x: b.x + b.width / 2, y: b.y + b.height / 2 });
    } catch {
      // ignore
    }
  }, []);

  const config = QUADRANT_CONFIG[tooth.quadrant];
  const unflip = QUADRANT_TEXT_UNFLIP[tooth.quadrant];

  return (
    <g transform={config.transform}>
      {/* Hidden path used only for bbox measurement */}
      <path ref={pathRef} d={tooth.outlinePath} fill="none" stroke="none" />
      {center && (
        <text
          x={center.x}
          y={center.y}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={35}
          fontWeight="bold"
          fill="#555"
          style={{ userSelect: "none" }}
          transform={`translate(${center.x}, ${center.y}) ${unflip} translate(${-center.x}, ${-center.y})`}
        >
          {tooth.id}
        </text>
      )}
    </g>
  );
}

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

  const [selectedPairs, setSelectedPairs] = useState<Set<string>>(new Set());
  const togglePair = useCallback((key: string) => {
    setSelectedPairs((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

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
        <div className="flex p-5 gap-4">
          <svg
            ref={svgRef}
            viewBox="0 0 819 1388"
            style={{ width: "30vw", height: "auto", overflow: "visible" }}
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

            {/* Miniature label-only teeth in the center gap */}
            <g
              transform="translate(210, 347) scale(0.55) translate(-205, -347)"
              opacity={0.7}
            >
              {realisticTeeth.map((tooth) => (
                <ToothLabel key={`label-${tooth.id}`} tooth={tooth} />
              ))}
            </g>

            {chainEnabled && <ConnectionsLayer svgRef={svgRef} pairs={pairs} />}

            <InterToothCircles
              svgRef={svgRef}
              selectedPairs={selectedPairs}
              onTogglePair={togglePair}
              placementMode="fixed"
            />
          </svg>
          {/* Right Column: Info Table */}
          <ToothInfoTable
            teethData={affectedTeeth}
            selectedPairs={selectedPairs}
          />
        </div>
      </div>
    </div>
  );
}
