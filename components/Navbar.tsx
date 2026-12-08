
"use client";

import { useState } from "react";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Productos", href: "#productos" },
  { label: "Categorías", href: "#categorias" },
  { label: "Nosotros", href: "#nosotros" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.dataset.theme = darkMode ? "light" : "dark";
  };

  return (
    <header className="navbar">
      <a href="#inicio" className="brand">
        <span className="brand-icon">✦</span>
        <span>
          ESCARABAJO
          <small>TECH ZONE</small>
        </span>
      </a>

      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        {searchOpen && (
          <input
            className="nav-search"
            type="search"
            placeholder="Buscar productos..."
            aria-label="Buscar productos"
          />
        )}

        <button
          className="nav-icon"
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Abrir buscador"
        >
          ⌕
        </button>

        <button
          className="nav-icon"
          onClick={toggleTheme}
          aria-label="Cambiar tema"
        >
          {darkMode ? "☀" : "☾"}
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
