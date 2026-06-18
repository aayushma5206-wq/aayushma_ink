import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import data from '../data/data.json';
import TypeBadge from '../components/TypeBadge/TypeBadge';
import styles from './detail.module.css';

export const Route = createFileRoute('/blog/$id')({
  loader: ({ params }) => {
    const post = data.blogs.find(b => String(b.id) === params.id);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'Blog'} — aayushma_ink` },
      { name: 'description', content: loaderData?.excerpt ?? '' },
      { property: 'og:title', content: loaderData?.title ?? 'Blog' },
      { property: 'og:description', content: loaderData?.excerpt ?? '' },
      { property: 'og:type', content: 'article' },
    ],
  }),
  notFoundComponent: () => (
    <div className={styles.notfound}>
      <h1>Not found</h1>
      <Link to="/blog" className={styles.back}>← Back to Blog</Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className={styles.notfound}>
      <h1>Couldn't load this post</h1>
      <button onClick={reset} className={styles.back}>Try again</button>
    </div>
  ),
  component: BlogDetail,
});

function formatDate(d: string) {
  try { return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }); }
  catch { return d; }
}

function BlogDetail() {
  const post = Route.useLoaderData();
  return (
    <article>
      <header className={styles.header}>
        <Link to="/blog" className={styles.back}>← Back to Blog</Link>
        <div className={styles.meta}>
          <TypeBadge type="blog" />
          <span className={styles.date}>{formatDate(post.date)}</span>
        </div>
        <h1 className={styles.title}>{post.title}</h1>
      </header>
      <div className={styles.body}>
        <p className={styles.content}>{post.content}</p>
      </div>
    </article>
  );
}
