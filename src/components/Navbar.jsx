import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useCommon } from "../context/useCommon";
import ThemeToggle from "./ThemeToggle";
import InstallAppButton from "./InstallAppButton";
import pkg from "../../package.json";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/metal-testing", label: "Metal Testing" },
  { to: "/building-testing", label: "Building Testing" },
  { to: "/career", label: "Career" },
  { to: "/customer-login", label: "Customer Login" },
  { to: "/certificates-and-scopes", label: "Certificates & Scopes" },
  { to: "/contact-us", label: "Contact Us" },
];

const Navbar = () => {
  const { theme, setTheme } = useCommon();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="navbar">
      <nav className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <span className="navbar-logo">SOHAM ANALYTICAL</span>
          <span className="navbar-tagline">The Proof Of Quality</span>
        </NavLink>

        <ul className="navbar-links">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-controls">
          <div className="navbar-theme-desktop">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>

          <button
            type="button"
            className={`navbar-toggle ${menuOpen ? "open" : ""}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <button
        type="button"
        className={`navbar-backdrop ${menuOpen ? "open" : ""}`}
        onClick={closeMenu}
        aria-label="Close menu"
        tabIndex={menuOpen ? 0 : -1}
      />

      <aside
        className={`navbar-sidebar ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="navbar-close"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <ul className="navbar-sidebar-links">
          {navLinks.map(({ to, label }, index) => (
            <li key={to} style={{ "--item-index": index }}>
              <NavLink
                to={to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-sidebar-footer">
          <InstallAppButton />
          <div className="navbar-sidebar-footer-meta">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <span className="navbar-version">v{pkg.version}</span>
          </div>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
