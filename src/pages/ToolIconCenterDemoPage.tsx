import { RealisticTeethDiagram } from "../teeth/components/RealisticTeethDiagram";

export function ToolIconCenterDemoPage() {
  return (
    <>
      <h2>Tool Demo: Icon in center</h2>
      <RealisticTeethDiagram
        mode="toolsOnly"
        initialActiveTools={["ICON_CENTER"]}
      />
    </>
  );
}
