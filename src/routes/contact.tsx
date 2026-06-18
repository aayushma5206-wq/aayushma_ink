import { createFileRoute } from '@tanstack/react-router';
import styles from './contact.module.css';

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact — aayushma_ink' },
      { name: 'description', content: 'Get in touch with Aayushma Bhattarai.' },
      { property: 'og:title', content: 'Contact — aayushma_ink' },
      { property: 'og:description', content: 'Get in touch with Aayushma Bhattarai.' },
      { property: 'og:url', content: '/contact' },
    ],
    links: [{ rel: 'canonical', href: '/contact' }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1>Get in Touch</h1>
        <p>I'd love to hear from you — a thought, a poem, a collaboration.</p>
      </section>

      <section className={styles.body}>
        <div className={styles.card}>
          <a href="mailto:aayushma5206@gmail.com" className={styles.contactRow}>
            <span className={styles.iconBubble}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <polyline points="3 7 12 13 21 7" />
              </svg>
            </span>
            <div>
              <strong>Email</strong>
              <span>aayushma5206@gmail.com</span>
            </div>
          </a>
          <a href="https://www.instagram.com/aayushma_.inc/" target="_blank" rel="noreferrer" className={styles.contactRow}>
            <span className={styles.iconBubble}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </span>
            <div>
              <strong>Instagram</strong>
              <span>@aayushma_.inc</span>
            </div>
          </a>
          <a href="https://www.facebook.com/aayushma.bhattarai.5036" target="_blank" rel="noreferrer" className={styles.contactRow}>
            <span className={styles.iconBubble}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.5-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z" />
              </svg>
            </span>
            <div>
              <strong>Facebook</strong>
              <span>Aayushma Bhattarai</span>
            </div>
          </a>
        </div>

        <form action="mailto:aayushma5206@gmail.com" method="post" encType="text/plain" className={styles.form}>
          <h2>Send a message</h2>
          <label>
            <span>Name</span>
            <input type="text" name="name" required placeholder="Your name" />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" required placeholder="you@example.com" />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows={6} required placeholder="What's on your mind?" />
          </label>
          <button type="submit" className={styles.sendBtn}>Send</button>
        </form>
      </section>
    </div>
  );
}
