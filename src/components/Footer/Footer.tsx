import { Link } from '@tanstack/react-router';
import styles from './Footer.module.css';

const LinkAny = Link as unknown as React.ComponentType<any>;

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/articles', label: 'Articles' },
  { to: '/blog', label: 'Blog' },
  { to: '/bookshelf', label: 'Bookshelf' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.quote}>
        “We don't read and write poetry because it's cute. We read and write poetry because we are members of the human race. And the human race is filled with passion.”
        <span className={styles.cite}> — Dead Poets Society</span>
      </p>

      <nav className={styles.links}>
        {LINKS.map((l) => (
          <LinkAny key={l.to} to={l.to} className={styles.link}>{l.label}</LinkAny>
        ))}
      </nav>

      <div className={styles.meta}>
        <a href="mailto:aayushma5206@gmail.com" className={styles.metaLink}>aayushma5206@gmail.com</a>
        <a href="https://www.instagram.com/aayushma_.inc/" target="_blank" rel="noreferrer" aria-label="Instagram" className={styles.icon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
          </svg>
        </a>
        <a href="https://www.facebook.com/aayushma.bhattarai.5036" target="_blank" rel="noreferrer" aria-label="Facebook" className={styles.icon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.5-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z" />
          </svg>
        </a>
        <span className={styles.copy}>© 2025 aayushma_ink</span>
      </div>
    </footer>
  );
}
