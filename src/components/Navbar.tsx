'use client';

import { useEffect, useRef, useState } from 'react';
import { COMING_SOON_PROJECTS, NAV_PROJECTS } from '@/data/site';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (menuOpen && navRef.current) {
      navRef.current.classList.remove('hide');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleDocClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleDocClick);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      document.removeEventListener('click', handleDocClick);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <header className={`nav hide${menuOpen ? ' open' : ''}`} id="nav" ref={navRef}>
      <a className="brand" href="#top">
        <img
          src="/assets/images/drushika-logo.webp"
          alt="Drushika Real Estate"
          width={40}
          height={40}
        />
        <span className="wm">Drushika</span>
      </a>
      <nav className="menu" id="menu" aria-label="Main">
        <a href="#top" onClick={() => setMenuOpen(false)}>
          Home
        </a>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>
        <div className={`dd${dropdownOpen ? ' open' : ''}`} ref={dropdownRef}>
          <button
            type="button"
            id="ddb"
            aria-expanded={dropdownOpen}
            aria-controls="ddm"
            onClick={(e) => {
              e.stopPropagation();
              setDropdownOpen((prev) => !prev);
            }}
          >
            Projects <i aria-hidden="true">▾</i>
          </button>
          <div className="ddm" id="ddm">
            {NAV_PROJECTS.map((project) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener"
                onClick={() => setMenuOpen(false)}
              >
                {project.name}
              </a>
            ))}
            {COMING_SOON_PROJECTS.map((project) => (
              <a
                key={project.name}
                className="soon"
                href={project.href}
                target="_blank"
                rel="noopener"
                onClick={() => setMenuOpen(false)}
              >
                {project.name}
              </a>
            ))}
          </div>
        </div>
        <a href="#blog" onClick={() => setMenuOpen(false)}>
          Blog
        </a>
        <a href="#visit" onClick={() => setMenuOpen(false)}>
          Contact
        </a>
      </nav>
      <a className="ul book" href="#visit">
        Book a site visit
      </a>
      <button
        className="burger"
        id="burger"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="menu"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <b />
        <b />
      </button>
    </header>
  );
}
