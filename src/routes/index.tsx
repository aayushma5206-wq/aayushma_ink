import { createFileRoute, Link } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import data from '../data/data.json';
import ArticleCard from '../components/ArticleCard/ArticleCard';
import BotanicalBackground from '../components/BotanicalBackground/BotanicalBackground';
import styles from './index.module.css';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'aayushma_ink — Writing by Aayushma Bhattarai' },
      { name: 'description', content: 'Essays, poems and reflections by Aayushma Bhattarai — writer, poet, public health student.' },
      { property: 'og:title', content: 'aayushma_ink' },
      { property: 'og:description', content: 'Essays, poems and reflections.' },
    ],
  }),
  component: Home,
});

const FILTERS = ['all', 'essay', 'poem', 'article', 'story'];
const SKILLS = ['Poetry','Essay Writing','Health Journalism','Nepali Literature','Personal Narrative','Reflective Writing','Short Articles','Public Health Advocacy'];

function Home() {
  const [filter, setFilter] = useState('all');

  const recent = useMemo(() => {
    const sorted = [...data.works].sort((a, b) => (a.date < b.date ? 1 : -1));
    const filtered = filter === 'all'
      ? sorted
      : sorted.filter(w => w.type.includes(filter));
    return filtered.slice(0, 6);
  }, [filter]);

  return (
    <div>
      {/* Hero */}
      <section className={styles.hero}>
        <BotanicalBackground />
        <div className={styles.heroInner}>
          <p className={styles.tagline}>“You gotta stop and smell the roses.”</p>
          <h1 className={styles.name}>Aayushma Bhattarai</h1>
          <p className={styles.bio}>
            Words are my craft and my calling. I write to express what stirs within, to impress with clarity and depth, and to leave behind something the literary world can call its own.
          </p>
          <div className={styles.ctas}>
            <Link to="/articles" className={styles.btnPrimary}>Read My Work</Link>
            <a href="/aayushma-cv.pdf" download className={styles.btnOutline}>
              Download CV
            </a>
          </div>
        </div>
        <div className={styles.scrollHint} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4ECDC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* Thompson quote */}
      <section className={styles.quoteBlock}>
        <span className={styles.qMarkL}>“</span>
        <blockquote className={styles.bigQuote}>
          Life should not be a journey to the grave with the intention of arriving safely in a pretty and well preserved body, but rather to skid in broadside in a cloud of smoke, thoroughly used up, totally worn out, and loudly proclaiming "Wow! What a Ride!"
          <footer className={styles.qFooter}>— Hunter S. Thompson</footer>
        </blockquote>
        <span className={styles.qMarkR}>”</span>
      </section>

      {/* Recent works */}
      <section className={styles.recent}>
        <h2 className={styles.sectionHeading}>Recent Works</h2>
        <div className={styles.filters}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`${styles.pill} ${filter === f ? styles.pillActive : ''}`}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {recent.map(w => (
            <ArticleCard key={w.id} {...w} />
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className={styles.skills}>
        <h2 className={styles.sectionHeading} style={{ fontSize: 28 }}>What I Write</h2>
        <div className={styles.skillRow}>
          {SKILLS.map(s => (
            <span key={s} className={styles.skill}>{s}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
