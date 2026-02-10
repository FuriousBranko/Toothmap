import type { DesignTool } from "../types";

const TOOLS: Array<{ id: DesignTool; label: string }> = [
  { id: "X_CENTER", label: "X in center" },
  { id: "ICON_CENTER", label: "Icon in center" },
  { id: "ICON_INNER_EDGE", label: "Icon on inner edge" },
  { id: "SLASH_RED", label: "Red slash /" },
  { id: "QUARTER_CIRCLE_INNER", label: "Quarter circle (inner)" },
  { id: "QUARTER_CIRCLE_OUTER", label: "Quarter circle (outer)" },
  { id: "TWO_CIRCLES", label: "Two circles" },
  { id: "BIG_CIRCLE", label: "Circle around tooth" },
  { id: "PIN", label: "Pin" },
];

export function DesignToolbar({
  isToolActive,
  toggleActiveTool,
  onClearDesigns,
}: {
  isToolActive: (t: DesignTool) => boolean;
  toggleActiveTool: (t: DesignTool) => void;
  onClearDesigns: () => void;
}) {
  return (
    <div className="card">
      <div className="row">
        {TOOLS.map((t) => (
          <label
            key={t.id}
            style={{ display: "inline-flex", gap: 6, alignItems: "center" }}
          >
            <input
              type="checkbox"
              checked={isToolActive(t.id)}
              onChange={() => toggleActiveTool(t.id)}
            />
            <span>{t.label}</span>
          </label>
        ))}
        <button onClick={onClearDesigns}>Clear designs</button>
      </div>
      <p style={{ margin: "10px 0 0", opacity: 0.8 }}>
        Click a tooth to apply/remove the currently toggled tools.
      </p>
    </div>
  );
}
