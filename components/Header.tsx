'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import content from '@/data/content.json';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    // The script in app/layout.tsx has already applied the theme class.
    setDark(document.documentElement.classList.contains('dark'));
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      /* private mode: the theme still applies for this visit */
    }
  };

  return (
    <header className={`site-header${solid || open ? ' is-solid' : ''}`}>
      <div className="container header-row">
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>{content.site.name}</Link>

        <nav id="site-nav" className={open ? 'is-open' : undefined} aria-label="Main">
          {content.nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              {dark ? (
                <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="4.5" fill="currentColor" />
                  <path d="M12 1.5v2.5M12 20v2.5M1.5 12h2.5M20 12h2.5M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7" />
                </g>
              ) : (
                <path d="M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7z" fill="currentColor" />
              )}
            </svg>
          </button>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
