"use client";

import { useState } from "react";
import Button from "./ui/Button";

type NavbarProps = {
  onGetStarted: () => void;
};

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "How it works", href: "#about" },
];

function Logo() {
  return (
    <a aria-label="Kodebitx home" className="brand" href="#home">
      <span aria-hidden="true" className="brand-mark">K</span>
      <span>Kodebitx</span>
    </a>
  );
}

export default function Navbar({ onGetStarted }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="nav-shell">
        <Logo />
        <div className="desktop-nav">
          {navLinks.map((link) => (
            <a className="nav-link" href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="nav-plan-link" href="#pricing">
            See plans
          </a>
          <Button className="nav-cta" onClick={onGetStarted}>
            Get started <span aria-hidden="true">↗</span>
          </Button>
        </div>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
        </button>
      </nav>
      <div className={`mobile-nav${menuOpen ? " is-open" : ""}`}>
        <div className="mobile-nav-inner">
          {navLinks.map((link) => (
            <a href={link.href} key={link.label} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#pricing" onClick={closeMenu}>
            See plans
          </a>
          <Button
            onClick={() => {
              closeMenu();
              onGetStarted();
            }}
          >
            Get started <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
