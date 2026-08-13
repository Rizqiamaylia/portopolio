import { useEffect, useState } from 'react';
import { navItems, profile } from '../data/portfolio.js';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(navItems[0].href);

  useEffect(() => {
    const onScroll = () => {
      let current = navItems[0].href;
      navItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section && window.scrollY >= section.offsetTop - 140) {
          current = item.href;
        }
      });
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <nav className="wrap" aria-label="Navigasi utama">
        <div className="brand">
          {profile.brand}
          <span>{profile.brandAccent}</span>
        </div>
        <div className="navlinks">
          {navItems.map((item) => (
            <a
              href={item.href}
              className={`navlink${activeHref === item.href ? ' active' : ''}`}
              key={item.href}
            >
              {item.label} <span className="idx">{item.index}</span>
            </a>
          ))}
        </div>
        <div className="nav-cta">
          <a href={`mailto:${profile.email}`} className="btn ghost">
            Hubungi Saya
          </a>
          <button
            className={`burger${menuOpen ? ' open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobile-menu">
        {navItems.map((item) => (
          <a href={item.href} key={item.href} onClick={closeMenu}>
            {item.index} · {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
