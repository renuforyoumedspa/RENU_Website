import Link from '@/components/Link';
import styles from './EventPromo.module.css';
import { getSaveTheDate } from '@/data/events';

type EventPromoProps = {
  heading?: string;
  onlyWhenSaveTheDate?: boolean;
  copy?: string;
};

export default function EventPromo({
  heading = 'Explore RENU seminars',
  onlyWhenSaveTheDate = false,
  copy = 'See when our next physician-led Sip & Talk is scheduled in Tequesta or Stuart, and explore highlights from earlier educational events.'
}: EventPromoProps) {
  const save = getSaveTheDate();
  if (onlyWhenSaveTheDate && !save) return null;
  const announcementCopy = save?.announcementPending
    ? `The topic will be announced and tickets go on sale ${save.announcementLabel}. Join the invitation list to hear the details.`
    : 'Join the invitation list for the topic and ticket details.';
  return (
    <section className={styles.promo} aria-labelledby="event-promo-title">
      <div className={styles.inner}>
        <div>
          <span className={styles.eyebrow}>{save ? 'RENU Event · Save the Date' : 'RENU Seminars & Events'}</span>
          <h2 className={styles.title} id="event-promo-title">{save ? <time dateTime={save.dateTime}>{save.shortLabel} · {save.timeLabel}</time> : heading}</h2>
          <p className={styles.copy}>{save ? announcementCopy : copy}</p>
        </div>
        <Link href={save ? "/events/#event-notifications" : "/events/"} className={save ? "btn btn--primary" : "btn btn--secondary"}>{save ? "Join the Invitation List" : "View Events"}</Link>
      </div>
    </section>
  );
}
