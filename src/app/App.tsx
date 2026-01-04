import { NavLink, Outlet } from "react-router-dom";

const linkStyle = ({ isActive }: { isActive: boolean }) => ({
  padding: "8px 10px",
  borderRadius: 8,
  textDecoration: "none",
  color: "inherit",
  background: isActive ? "rgba(0,0,0,0.08)" : "transparent",
});

export function App() {
  return (
    <div className="layout">
      <header className="header">
        <div className="brand">Dental SVG Annotator (React)</div>
        <nav className="nav">
          <NavLink to="/" style={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/demo/chain" style={linkStyle}>
            Chain
          </NavLink>
          <NavLink to="/demo/tool/x" style={linkStyle}>
            X tool
          </NavLink>
          <NavLink to="/demo/tool/icon-center" style={linkStyle}>
            Icon center
          </NavLink>
          <NavLink to="/demo/tool/inner-edge" style={linkStyle}>
            Inner edge
          </NavLink>
          <NavLink to="/demo/tool/slash" style={linkStyle}>
            Slash
          </NavLink>
          <NavLink to="/demo/combined" style={linkStyle}>
            Combined
          </NavLink>
          <NavLink to="/demo/realistic" style={linkStyle}>
            Realistic Teeth
          </NavLink>
        </nav>
      </header>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
