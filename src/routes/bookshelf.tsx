import { createFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import data from '../data/data.json';
import BookCard from '../components/BookCard/BookCard';
import styles from './bookshelf.module.css';

export const Route = createFileRoute('/bookshelf')({
  head: () => ({
    meta: [
      { title: 'Bookshelf — aayushma_ink' },
      { name: 'description', content: 'Books that lived in me — a growing reading list with notes.' },
      { property: 'og:title', content: 'Bookshelf — aayushma_ink' },
      { property: 'og:description', content: 'Books that lived in me.' },
      { property: 'og:url', content: '/bookshelf' },
    ],
    links: [{ rel: 'canonical', href: '/bookshelf' }],
  }),
  component: Bookshelf,
});

const TABS = ['all', 'reading', 'read', 'want to read'];

function Bookshelf() {
  const [tab, setTab] = useState('all');
  const list = useMemo(() => {
    return tab === 'all' ? data.books : data.books.filter(b => b.status === tab);
  }, [tab]);

  return (
    <div>
      <section className={styles.hero}>
        <h1>My Bookshelf</h1>
        <p>Books that lived in me</p>
      </section>

      <section className={styles.body}>
        <div className={styles.tabs}>
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
            >
              {t === 'all' ? 'All' : t.replace(/\b\w/g, c => c.toUpperCase())}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {list.map(b => <BookCard key={b.id} {...b} />)}
        </div>
      </section>
    </div>
  );
}
