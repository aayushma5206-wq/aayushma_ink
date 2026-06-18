import { createFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import data from '../data/data.json';
import ArticleCard from '../components/ArticleCard/ArticleCard';
import styles from './articles.module.css';

export const Route = createFileRoute('/articles/')({
  head: () => ({
    meta: [
      { title: 'Articles — aayushma_ink' },
      { name: 'description', content: 'Essays, poems and short articles by Aayushma Bhattarai.' },
      { property: 'og:title', content: 'Articles — aayushma_ink' },
      { property: 'og:description', content: 'Essays, poems and short articles.' },
      { property: 'og:url', content: '/articles' },
    ],
    links: [{ rel: 'canonical', href: '/articles' }],
  }),
  component: Articles,
});

const FILTERS = ['all', 'essay', 'poem', 'nepali poem', 'story', 'short article'];

function Articles() {
  const [filter, setFilter] = useState('all');
  const list = useMemo(() => {
    const sorted = [...data.works].sort((a, b) => (a.date < b.date ? 1 : -1));
    return filter === 'all' ? sorted : sorted.filter(w => w.type === filter);
  }, [filter]);

  return (
    <div>
      <section className={styles.hero}>
        <h1>Articles</h1>
        <p>Essays, poems and reflections.</p>
      </section>

      <section className={styles.body}>
        <div className={styles.filters}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`${styles.pill} ${filter === f ? styles.pillActive : ''}`}
            >
              {f === 'all' ? 'All' : f.replace(/\b\w/g, c => c.toUpperCase())}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {list.map(w => <ArticleCard key={w.id} {...w} />)}
        </div>
      </section>
    </div>
  );
}
