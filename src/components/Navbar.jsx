import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BsX } from "react-icons/bs";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <>
      <header style={{ width: "100%", background: "#fff", position: "sticky", top: 0, zIndex: 1000, boxSizing: "border-box", borderBottom: "1px solid #eee" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", boxSizing: "border-box" }}>

          {/* LEFT - COMPANY NAME */}
          <Link to="/" onClick={closeMenu} style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", flexShrink: 0 }}>
            <span style={{ width: "38px", height: "38px", minWidth: "38px", background: "#2563EB", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "900", fontSize: "20px" }}>T</span>
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <strong style={{ fontSize: "20px", letterSpacing: "0.5px" }}>
                <span style={{ color: "#2563EB" }}>TECH</span>
                <span style={{ color: "#F5B800" }}>NOVA</span>
              </strong>
              <small style={{ fontSize: "8px", letterSpacing: "1.5px", color: "#555", marginTop: "3px" }}>IT SOLUTIONS </small>
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <nav className="navbar-desktop">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Home</NavLink>
            <NavLink to="/services" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Services</NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>About</NavLink>
            <NavLink to="/blog" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Blogs</NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Contact</NavLink>
            <NavLink to="/careers" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Careers</NavLink>
          </nav>

          {/* RIGHT - ICON */}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center" }}>
            <button
              type="button"
              className="navbar-hamburger"
              onClick={() => setOpen(!open)}
              style={{ width: "44px", height: "44px", background: "#FFFF00", border: "2px solid #000", borderRadius: "8px", fontSize: "24px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              {open ? <BsX size={28} /> : "☰"}
            </button>
          </div>

        </div>
      </header>

      {open && <div className="navbar-overlay" onClick={closeMenu} />}

      <div className={`navbar-drawer ${open ? "open" : ""}`}>
        <div className="drawer-top">
          <Link to="/" className="drawer-brand" onClick={closeMenu} aria-label="TechNova home">
            <span className="drawer-brand-icon" aria-hidden="true">T</span>
            <span className="drawer-brand-text">
              <strong><span>TECH</span><span>NOVA</span></strong>
              <small>IT SOLUTIONS</small>
            </span>
          </Link>
          <button type="button" className="drawer-close" onClick={closeMenu} aria-label="Close navigation menu"><BsX size={28} /></button>
        </div>
        <NavLink to="/" end className="drawer-link" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/services" className="drawer-link" onClick={closeMenu}>Services</NavLink>
        <NavLink to="/about" className="drawer-link" onClick={closeMenu}>About</NavLink>
        <NavLink to="/blog" className="drawer-link" onClick={closeMenu}>Blogs</NavLink>
        <NavLink to="/contact" className="drawer-link" onClick={closeMenu}>Contact</NavLink>
        <NavLink to="/careers" className="drawer-link" onClick={closeMenu}>Careers</NavLink>
      </div>
    </>
  );
}

export default Navbar;