import type { ExportedToothData } from "../types";

interface ToothInfoTableProps {
  teethData: ExportedToothData[];
}

function formatToolNames(tools: string[]): string {
  if (tools.length === 0) return "—";

  const names: Record<string, string> = {
    X_CENTER: "X",
    ICON_CENTER: "Icon",
    ICON_INNER_EDGE: "Edge Icon",
    SLASH_RED: "Slash",
  };

  return tools.map(tool => names[tool] || tool).join(", ");
}

function getQuadrantName(quadrant: 1 | 2 | 3 | 4): string {
  const names = {
    1: "UR",
    2: "UL",
    3: "LL",
    4: "LR",
  };
  return names[quadrant];
}

export function ToothInfoTable({ teethData }: ToothInfoTableProps) {
  if (teethData.length === 0) {
    return (
      <div className="card" style={{ minHeight: 200 }}>
        <h3>Affected Teeth</h3>
        <p style={{ opacity: 0.6 }}>No teeth with chains or tools applied</p>
      </div>
    );
  }

  return (
    <div className="card" style={{ overflow: "auto" }}>
      <h3>Affected Teeth ({teethData.length})</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
            <th style={{ padding: "8px", textAlign: "left", fontWeight: 600 }}>
              Tooth ID
            </th>
            <th style={{ padding: "8px", textAlign: "left", fontWeight: 600 }}>
              Type
            </th>
            <th style={{ padding: "8px", textAlign: "center", fontWeight: 600 }}>
              Quad
            </th>
            <th style={{ padding: "8px", textAlign: "center", fontWeight: 600 }}>
              Chain
            </th>
            <th style={{ padding: "8px", textAlign: "left", fontWeight: 600 }}>
              Tools
            </th>
          </tr>
        </thead>
        <tbody>
          {teethData.map((tooth) => (
            <tr
              key={tooth.toothId}
              style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}
            >
              <td style={{ padding: "8px", fontWeight: 500 }}>
                {tooth.toothId}
              </td>
              <td style={{ padding: "8px", fontSize: "13px" }}>
                {tooth.toothType}
              </td>
              <td style={{ padding: "8px", textAlign: "center", fontSize: "12px" }}>
                {getQuadrantName(tooth.quadrant)}
              </td>
              <td style={{ padding: "8px", textAlign: "center" }}>
                {tooth.chainInfo.isInChain ? (
                  <span title={`Position ${tooth.chainInfo.positionInChain! + 1} of ${tooth.chainInfo.totalInChain}`}>
                    {tooth.chainInfo.positionInChain! + 1}/{tooth.chainInfo.totalInChain}
                  </span>
                ) : (
                  <span style={{ opacity: 0.4 }}>—</span>
                )}
              </td>
              <td style={{ padding: "8px", fontSize: "13px" }}>
                {formatToolNames(tooth.appliedTools)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
