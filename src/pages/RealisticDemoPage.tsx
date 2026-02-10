import { RealisticTeethDiagram } from "../teeth/components/RealisticTeethDiagram";
import type { ExportedToothData } from "../teeth/types";

export function RealisticDemoPage() {
  const handleExportData = (data: ExportedToothData[]) => {
    console.log("Exported tooth data:", data);
    alert(
      `Exported ${data.length} teeth with applied data!\n\nCheck the console for details.`
    );
  };

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <h2 style={{ marginTop: 0 }}>Realistic Teeth Demo</h2>

      <RealisticTeethDiagram mode="combined" onExportData={handleExportData} />

      <div className="card">
        <h3>About this demo</h3>
        <p>
          This demo uses realistic tooth SVG paths from the react-odontogram library.
          Each tooth is rendered with:
        </p>
        <ul>
          <li><strong>Outline path</strong> - defines the tooth shape</li>
          <li><strong>Shadow path</strong> - adds depth and dimension</li>
          <li><strong>Highlight paths</strong> - adds definition lines</li>
        </ul>
        <p>
          The dental chart follows the FDI (Fédération Dentaire Internationale) notation
          with 4 quadrants containing 8 teeth each (32 total).
        </p>
        <p>
          You can click teeth to chain them together and apply design tools just like in the other demos.
        </p>
      </div>
    </div>
  );
}
