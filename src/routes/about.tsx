import { createFileRoute } from '@tanstack/react-router';
import styles from './about.module.css';

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: 'About — aayushma_ink' },
      { name: 'description', content: 'About Aayushma Bhattarai — writer, poet, public health student.' },
      { property: 'og:title', content: 'About — aayushma_ink' },
      { property: 'og:description', content: 'About Aayushma Bhattarai — writer, poet, public health student.' },
      { property: 'og:url', content: '/about' },
    ],
    links: [{ rel: 'canonical', href: '/about' }],
  }),
  component: About,
});

const SKILLS = ['Poetry','Essay Writing','Health Journalism','Nepali Literature','Personal Narrative','Reflective Writing','Short Articles','Public Health Advocacy'];

function About() {
  return (
    <div>
      <section className={styles.hero}>
        <h1>About</h1>
      </section>

      <section className={styles.bio}>
        <div className={styles.portrait}>
          <img src="/aayushma.jpg" alt="Aayushma Bhattarai" />
        </div>
        <div className={styles.bioText}>
          <h2>Hi, I'm Aayushma.</h2>
          <p>
            Words are my craft and my calling. I write to express what stirs within, to impress with clarity and depth,
            and to leave behind something the literary world can call its own.
          </p>
          <p>
            I am a writer, poet, and a public health student. My work moves between English and Nepali, between essays
            on health and quiet poems about the seasons, between what hurts and what heals.
          </p>
        </div>
      </section>

      <section className={styles.philosophy}>
        <span className={styles.qL}>“</span>
        <p>
          We don't read and write poetry because it's cute. We read and write poetry because we are members of the human race.
          And the human race is filled with passion.
        </p>
        <span className={styles.qR}>”</span>
        <footer>— Dead Poets Society</footer>
      </section>

      <section className={styles.education}>
        <h2 className={styles.h2}>Education</h2>
        <article className={styles.eduCard}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4ECDC4" strokeWidth="1.6">
            <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" />
            <path d="M5 19c4-4 8-6 14-14" />
          </svg>
          <div>
            <h3>B.S. Public Health</h3>
            <p className={styles.eduSub}>Expected May 2027</p>
            <p>Manmohan Memorial Institute of Health Sciences (MMIHS)</p>
          </div>
        </article>
      </section>

      <section className={styles.skills}>
        <h2 className={styles.h2}>What I Write</h2>
        <div className={styles.skillRow}>
          {SKILLS.map(s => <span key={s} className={styles.skill}>{s}</span>)}
        </div>
      </section>

      <section className={styles.cvSection}>
        <a href="/aayushma-cv.pdf" download className={styles.cvBtn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download CV
        </a>
      </section>
    </div>
  );
}
