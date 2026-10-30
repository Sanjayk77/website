import React, { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',     href: '/' },
  { label: 'Packages', href: '/packages' },
  { label: 'Gallery',  href: '/gallery' },
  { label: 'About',    href: '/about' },
  { label: 'Contact',  href: '/contact' },
];

export default function Navbar() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const currentPage = NAV_LINKS.find(({ href }) => href === currentPath)?.label || 'Home';
  const [active, setActive] = useState(currentPage);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* ── Logo ── */}
        <a href="/" className="navbar__logo" aria-label="Saraz Pasni Rental Home">
          <div className="navbar__logo-icon" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="20" fill="#7B1B2E"/>
              {/* Decorative mandala-style lotus */}
              <circle cx="20" cy="20" r="6" fill="#FAF5EE" opacity="0.9"/>
              <ellipse cx="20" cy="11" rx="2.5" ry="5" fill="#FAF5EE" opacity="0.7"/>
              <ellipse cx="20" cy="29" rx="2.5" ry="5" fill="#FAF5EE" opacity="0.7"/>
              <ellipse cx="11" cy="20" rx="5" ry="2.5" fill="#FAF5EE" opacity="0.7"/>
              <ellipse cx="29" cy="20" rx="5" ry="2.5" fill="#FAF5EE" opacity="0.7"/>
              <ellipse cx="14" cy="14" rx="2" ry="4.5" fill="#FAF5EE" opacity="0.5"
                transform="rotate(-45 14 14)"/>
              <ellipse cx="26" cy="26" rx="2" ry="4.5" fill="#FAF5EE" opacity="0.5"
                transform="rotate(-45 26 26)"/>
              <ellipse cx="26" cy="14" rx="2" ry="4.5" fill="#FAF5EE" opacity="0.5"
                transform="rotate(45 26 14)"/>
              <ellipse cx="14" cy="26" rx="2" ry="4.5" fill="#FAF5EE" opacity="0.5"
                transform="rotate(45 14 26)"/>
              <circle cx="20" cy="20" r="3" fill="#C4832A"/>
            </svg>
          </div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">Saraz</span>
            <span className="navbar__logo-tagline">PASNI RENTAL</span>
          </div>
        </a>

        {/* ── Desktop Nav ── */}
        <nav className="navbar__links" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              id={`nav-${label.toLowerCase()}`}
              className={`navbar__link ${active === label ? 'navbar__link--active' : ''}`}
              onClick={() => setActive(label)}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* ── CTA Button ── */}
        <a href="/contact" className="navbar__cta" id="nav-reserve-btn">
          Reserve Your Date
        </a>

        {/* ── Mobile Hamburger ── */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          aria-label="Toggle mobile menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* ── Mobile Dropdown ── */}
      <div className={`navbar__mobile-menu ${menuOpen ? 'navbar__mobile-menu--open' : ''}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className={`navbar__mobile-link ${active === label ? 'navbar__mobile-link--active' : ''}`}
            onClick={() => { setActive(label); setMenuOpen(false); }}
          >
            {label}
          </a>
        ))}
        <a href="/contact" className="navbar__mobile-cta" onClick={() => setMenuOpen(false)}>
          Reserve Your Date
        </a>
      </div>
    </header>
  );
}
