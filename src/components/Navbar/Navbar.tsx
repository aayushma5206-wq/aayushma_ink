import { useEffect, useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import styles from './Navbar.module.css';

const LinkAny = Link as unknown as React.ComponentType<any>;

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/articles', label: 'Articles' },
  { to: '/blog', label: 'Blog' },
  { to: '/bookshelf', label: 'Bookshelf' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <LinkAny to="/" className={styles.brand}>
        <span className={styles.avatar}>
          <img src="/aayushma.jpg" alt="Aayushma Bhattarai" onError={(e: any) => { e.currentTarget.style.display = 'none'; }} />
        </span>
        <span className={styles.wordmark}>aayushma_ink</span>
      </LinkAny>

      <nav className={styles.links}>
        {LINKS.map((l) => (
          <LinkAny
            key={l.to}
            to={l.to}
            className={styles.link}
            activeOptions={{ exact: l.to === '/' }}
            activeProps={{ className: `${styles.link} ${styles.active}` }}
          >
            {l.label}
          </LinkAny>
        ))}
      </nav>

      <button
        className={styles.burger}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? (
            <>
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </>
          )}
        </svg>
      </button>

      {open && (
        <div className={styles.drawer}>
          {LINKS.map((l) => (
            <LinkAny
              key={l.to}
              to={l.to}
              className={styles.drawerLink}
              activeOptions={{ exact: l.to === '/' }}
              activeProps={{ className: `${styles.drawerLink} ${styles.active}` }}
            >
              {l.label}
            </LinkAny>
          ))}
        </div>
      )}
    </header>
  );
}
