import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import data from '../data/data.json';
import TypeBadge from '../components/TypeBadge/TypeBadge';
import styles from './detail.module.css';

export const Route = createFileRoute('/articles/$id')({
  loader: ({ params }) => {
    const work = data.works.find(w => String(w.id) === params.id);
    if (!work) throw notFound();
    return work;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'Article'} — aayushma_ink` },
      { name: 'description', content: loaderData?.excerpt ?? '' },
      { property: 'og:title', content: loaderData?.title ?? 'Article' },
      { property: 'og:description', content: loaderData?.excerpt ?? '' },
      { property: 'og:type', content: 'article' },
    ],
  }),
  notFoundComponent: () => (
    <div className={styles.notfound}>
      <h1>Not found</h1>
      <Link to="/articles" className={styles.back}>← Back to Articles</Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className={styles.notfound}>
      <h1>Couldn't load this piece</h1>
      <button onClick={reset} className={styles.back}>Try again</button>
    </div>
  ),
  component: Detail,
});

function formatDate(d: string) {
  try { return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }); }
  catch { return d; }
}

function Detail() {
  const work = Route.useLoaderData();
  return (
    <article>
      <header className={styles.header}>
        <Link to="/articles" className={styles.back}>← Back to Articles</Link>
        <div className={styles.meta}>
          <TypeBadge type={work.type} />
          <span className={styles.date}>{formatDate(work.date)}</span>
        </div>
        <h1 className={styles.title}>{work.title}</h1>
      </header>
      <div className={styles.body}>
        <p className={styles.content}>{work.content}</p>
      </div>
    </article>
  );
}
