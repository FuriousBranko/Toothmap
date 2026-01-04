import { RealisticTeethDiagram } from "../teeth/components/RealisticTeethDiagram";

export function ToolInnerEdgeDemoPage() {
  return (
    <>
      <h2>Tool Demo: Icon on inner edge</h2>
      <RealisticTeethDiagram
        mode="toolsOnly"
        initialActiveTools={["ICON_INNER_EDGE"]}
      />
    </>
  );
}
