import { RealisticTeethDiagram } from "../teeth/components/RealisticTeethDiagram";
import type { ExportedToothData } from "../teeth/types";

export function CombinedDemoPage() {
  const handleExportData = (data: ExportedToothData[]) => {
    console.log("Exported tooth data:", data);
    alert(
      `Exported ${data.length} teeth with applied data!\n\nCheck the console for details.`,
    );
  };

  return (
    <>
      <h2>Combined Demo (Chain + Tools)</h2>
      <RealisticTeethDiagram
        mode="combined"
        onExportData={handleExportData}
      />
    </>
  );
}
