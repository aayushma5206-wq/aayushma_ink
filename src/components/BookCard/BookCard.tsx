import styles from './BookCard.module.css';

interface Props {
  title: string;
  author: string;
  note: string;
  status: string;
  genre: string;
  spineColor: string;
}

export default function BookCard({ title, author, note, status, genre, spineColor }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.spine} style={{ background: spineColor }} />
      <div className={styles.body}>
        <div className={styles.head}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.status} data-status={status}>{status}</span>
        </div>
        <p className={styles.author}>by {author}</p>
        <p className={styles.genre}>{genre}</p>
        <p className={styles.note}>“{note}”</p>
      </div>
    </article>
  );
}
