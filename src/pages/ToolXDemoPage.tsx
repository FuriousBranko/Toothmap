import { RealisticTeethDiagram } from "../teeth/components/RealisticTeethDiagram";

export function ToolXDemoPage() {
  return (
    <>
      <h2>Tool Demo: X in center</h2>
      <RealisticTeethDiagram
        mode="toolsOnly"
        initialActiveTools={["X_CENTER"]}
      />
    </>
  );
}
