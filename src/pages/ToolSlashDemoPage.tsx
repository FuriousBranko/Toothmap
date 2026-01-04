import { RealisticTeethDiagram } from "../teeth/components/RealisticTeethDiagram";

export function ToolSlashDemoPage() {
  return (
    <>
      <h2>Tool Demo: Red slash /</h2>
      <RealisticTeethDiagram
        mode="toolsOnly"
        initialActiveTools={["SLASH_RED"]}
      />
    </>
  );
}
