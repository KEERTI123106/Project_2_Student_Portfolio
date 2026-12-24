import React from "react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Certificates", "#certifications"],
    ["Contact", "#contact"]
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">Keerti<span>.</span></a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        ☰
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map(([name, link]) => (
          <a
            href={link}
            key={name}
            onClick={() => setMenuOpen(false)}
          >
            {name}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;