import Link from '@/components/Link';
import styles from './EventPromo.module.css';

type EventPromoProps = {
  heading?: string;
  copy?: string;
};

export default function EventPromo({
  heading = 'Join a free RENU seminar',
  copy = 'See when our next physician-led Sip & Talk is scheduled in Tequesta or Stuart, and explore highlights from earlier educational events.'
}: EventPromoProps) {
  return (
    <section className={styles.promo} aria-labelledby="event-promo-title">
      <div className={styles.inner}>
        <div>
          <span className={styles.eyebrow}>RENU Seminars &amp; Events</span>
          <h2 className={styles.title} id="event-promo-title">{heading}</h2>
          <p className={styles.copy}>{copy}</p>
        </div>
        <Link href="/events/" className="btn btn--secondary">View Events</Link>
      </div>
    </section>
  );
}
