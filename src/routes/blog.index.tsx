import { createFileRoute } from '@tanstack/react-router';
import data from '../data/data.json';
import ArticleCard from '../components/ArticleCard/ArticleCard';
import styles from './articles.module.css';

export const Route = createFileRoute('/blog/')({
  head: () => ({
    meta: [
      { title: 'Blog — aayushma_ink' },
      { name: 'description', content: 'Personal blog posts and reflections by Aayushma Bhattarai.' },
      { property: 'og:title', content: 'Blog — aayushma_ink' },
      { property: 'og:description', content: 'Personal blog posts and reflections.' },
      { property: 'og:url', content: '/blog' },
    ],
    links: [{ rel: 'canonical', href: '/blog' }],
  }),
  component: Blog,
});

function Blog() {
  const list = [...data.blogs].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div>
      <section className={styles.hero}>
        <h1>Blog</h1>
        <p>Letters from the desk.</p>
      </section>
      <section className={styles.body} style={{ maxWidth: 820 }}>
        <div style={{ display: 'grid', gap: 20 }}>
          {list.map(b => (
            <ArticleCard
              key={b.id}
              id={b.id}
              title={b.title}
              type="blog"
              date={b.date}
              excerpt={b.excerpt}
              to="/blog/$id"
              wide
            />
          ))}
        </div>
      </section>
    </div>
  );
}
