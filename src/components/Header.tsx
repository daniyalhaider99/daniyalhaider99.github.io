import React, { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { navItems } from '../data/header';
import { site } from '../data/site';
import './Header.css';

const sectionId = (href: string) => href.split('#')[1] ?? '';
const SECTION_IDS = navItems.filter((i) => !i.isContact).map((i) => sectionId(i.href));

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  // Solidify the bar once the page leaves the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the nav link for whichever section is in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Escape closes the drawer.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container-x header-inner">
        <a href="/" className="brand" onClick={() => setMenuOpen(false)}>
          DANIYAL<span className="brand-accent">HAIDER</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav
          id="primary-nav"
          className={`site-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          <ul className="nav-list">
            {navItems.map((item) => {
              const id = sectionId(item.href);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`nav-link ${item.isContact ? 'is-cta' : ''} ${
                      active === id && !item.isContact ? 'is-active' : ''
                    }`}
                    aria-current={active === id && !item.isContact ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="nav-resume">
              <a
                className="nav-link"
                href={site.resume}
                download={site.resumeFilename}
                onClick={() => setMenuOpen(false)}
              >
                Résumé
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
