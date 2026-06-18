import { Link } from '@tanstack/react-router';
import TypeBadge from '../TypeBadge/TypeBadge';
import styles from './ArticleCard.module.css';

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch { return d; }
}

interface Props {
  id: number | string;
  title: string;
  type: string;
  date: string;
  excerpt: string;
  featured?: boolean;
  to?: string;
  wide?: boolean;
}

export default function ArticleCard({ id, title, type, date, excerpt, featured, to = '/articles/$id', wide = false }: Props) {
  const LinkAny = Link as unknown as React.ComponentType<any>;
  return (
    <LinkAny to={to} params={{ id: String(id) }} className={`${styles.card} ${wide ? styles.wide : ''}`}>
      <div className={styles.top}>
        <TypeBadge type={type} />
        {featured && (
          <svg className={styles.leaf} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ECDC4" strokeWidth="1.5">
            <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" />
            <path d="M5 19c4-4 8-6 14-14" />
          </svg>
        )}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.excerpt}>{excerpt}</p>
      <span className={styles.date}>{formatDate(date)}</span>
    </LinkAny>
  );
}
