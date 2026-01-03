export function HomePage() {
  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>Demos</h2>
      <ul>
        <li>Chain Demo: incremental connections (1-2-4-...)</li>
        <li>Tool demos: each annotation tool alone</li>
        <li>Combined: chain + multi-toggle annotations</li>
      </ul>
      <p style={{ opacity: 0.8 }}>
        Replace demo rectangles with your real tooth SVG components later.
      </p>
    </div>
  );
}
