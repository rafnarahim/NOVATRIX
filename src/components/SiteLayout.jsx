
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import Chatbot from "../Chatbot";
import "./SiteLayout.css";

function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="site-navbar">
          <Link to="/" className="site-logo" onClick={closeMenu}>
            NOVATRIX<span>.</span>
          </Link>

          <button
            className="site-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`site-nav-links ${menuOpen ? "open" : ""}`}>
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/about" onClick={closeMenu}>
              About
            </NavLink>

            <NavLink to="/services" onClick={closeMenu}>
              Services
            </NavLink>

            <NavLink to="/portfolio" onClick={closeMenu}>
              Portfolio
            </NavLink>

            <Link
              to="/contact"
              className="site-contact-button"
              onClick={closeMenu}
            >
              Let's Talk <span>↗</span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <Link to="/" className="site-logo">
              NOVATRIX<span>.</span>
            </Link>

            <p>
              Building digital experiences and intelligent solutions
              that help businesses move forward.
            </p>
          </div>

          <div className="site-footer-column">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Our Services</Link>
            <Link to="/portfolio">Portfolio</Link>
          </div>

          <div className="site-footer-column">
            <h3>Services</h3>
            <Link to="/services/web-development">Web Development</Link>
            <Link to="/services/ai-ml">AI & Machine Learning</Link>
            <Link to="/services/ui-ux-design">UI/UX Design</Link>
            <Link to="/services/cloud-solutions">Cloud Solutions</Link>
          </div>

          <div className="site-footer-column">
            <h3>Get in Touch</h3>
            <Link to="/contact">Contact Us</Link>
            <Link to="/contact">Let's Talk</Link>
            <Link to="/admin" className="site-admin-link">
              Administrator Access
            </Link>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© {new Date().getFullYear()} NOVATRIX. All rights reserved.</p>
          <p>Designed for a smarter digital future.</p>
        </div>
      </footer>

      <Chatbot />
    </>
  );
}

export default SiteLayout;
