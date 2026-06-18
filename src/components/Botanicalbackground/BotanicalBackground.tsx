import styles from './BotanicalBackground.module.css';

export default function BotanicalBackground() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg className={`${styles.leaf} ${styles.l1}`} viewBox="0 0 60 60">
        <path d="M5 55c0-30 25-50 50-50C55 35 30 55 5 55z" fill="#4ECDC4" />
        <path d="M5 55C20 40 35 30 55 5" stroke="#1A535C" strokeWidth="1" fill="none" />
      </svg>
      <svg className={`${styles.leaf} ${styles.l2}`} viewBox="0 0 60 60">
        <path d="M5 55c0-30 25-50 50-50C55 35 30 55 5 55z" fill="#FFE66D" />
      </svg>
      <svg className={`${styles.leaf} ${styles.l3}`} viewBox="0 0 60 60">
        <path d="M5 55c0-30 25-50 50-50C55 35 30 55 5 55z" fill="#4ECDC4" />
      </svg>
      <svg className={`${styles.leaf} ${styles.l4}`} viewBox="0 0 60 60">
        <path d="M5 55c0-30 25-50 50-50C55 35 30 55 5 55z" fill="#1A535C" />
      </svg>

      <svg className={`${styles.petals} ${styles.p1}`} viewBox="0 0 40 40">
        <circle cx="10" cy="20" r="6" fill="#FFE66D" />
        <circle cx="22" cy="14" r="5" fill="#4ECDC4" />
        <circle cx="28" cy="26" r="4" fill="#FFE66D" />
      </svg>
      <svg className={`${styles.petals} ${styles.p2}`} viewBox="0 0 40 40">
        <circle cx="14" cy="14" r="5" fill="#4ECDC4" />
        <circle cx="26" cy="22" r="6" fill="#FFE66D" />
      </svg>

      <svg className={styles.butterfly} viewBox="0 0 80 60">
        <ellipse cx="25" cy="25" rx="20" ry="14" fill="#4ECDC4" />
        <ellipse cx="55" cy="25" rx="20" ry="14" fill="#4ECDC4" />
        <ellipse cx="25" cy="42" rx="14" ry="10" fill="#FFE66D" />
        <ellipse cx="55" cy="42" rx="14" ry="10" fill="#FFE66D" />
        <rect x="39" y="18" width="2" height="32" rx="1" fill="#1A535C" />
      </svg>
    </div>
  );
}
