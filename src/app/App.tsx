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
        <div className="brand">Toothmap (React)</div>
        <nav className="nav">
          <NavLink to="/" style={linkStyle}>
            Home
          </NavLink>
        </nav>
      </header>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
