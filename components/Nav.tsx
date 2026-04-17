'use client';

import { useState, useEffect } from 'react';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setMenuOpen(false);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="nav">
      <a href="#" className="nav-logo" onClick={closeMenu}>
        Madina Grill
      </a>
      <button
        type="button"
        className="nav-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-label="Toggle menu"
      >
        <span className="nav-toggle-bar" />
        <span className="nav-toggle-bar" />
        <span className="nav-toggle-bar" />
      </button>
      <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
        <a href="#gallery" onClick={scrollTo('gallery')}>Photos</a>
        <a href="#offers" onClick={scrollTo('offers')}>Offers</a>
        <a href="#videos" onClick={scrollTo('videos')}>Videos</a>
        <a href="#contact" onClick={scrollTo('contact')}>Contact</a>
        <a href="#menu" onClick={scrollTo('menu')}>Menu</a>
        <a href="#map" onClick={scrollTo('map')}>Map</a>
      </div>
    </nav>
  );
}
