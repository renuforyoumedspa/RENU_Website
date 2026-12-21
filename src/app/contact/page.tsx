import type { Metadata } from 'next';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import { REVIEWS } from '@/data/site-data';
import BookingLink from '@/components/BookingLink';
import Link from '@/components/Link';
import { LOCATIONS } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Contact RENU: Stuart & Tequesta, FL' },
  description: 'Contact RENU in Stuart or Tequesta, FL. Find clinic addresses, phone numbers, directions and online booking.',
  alternates: { canonical: '/contact/' }
};

function formatReviewLine(review: { count: number; rating: number }) {
  return review.rating >= 5 ? `${review.count} Reviews · 5.0★ Average` : `${review.count} Reviews · ${review.rating.toFixed(1)}★ Average`;
}

export default function ContactPage() {
  const stuart = LOCATIONS.find((location) => location.id === 'stuart')!;
  const tequesta = LOCATIONS.find((location) => location.id === 'tequesta')!;

  return (
    <>
      <section className="page-header page-header--dark">
        <div className="page-header__inner">
          <span className="page-header__eyebrow">Contact Us</span>
          <h1 className="page-header__title">Visit RENU in Stuart or Tequesta.</h1>
          <p className="page-header__lead">Choose the South Florida clinic that is most convenient for you. Call or text <a href="tel:5614066123">561-406-6123</a>, or send a message below.</p>
        </div>
      </section>

      <div className="location-card-grid">
        <article className="location-card">
          <div className="location-card__media">
            <Image src="/assets/location-stuart.jpg" alt="RENU Medical Aesthetics — Stuart location" fill sizes="(min-width: 640px) 50vw, 100vw" />
          </div>
          <div className="location-card__body">
            <h2 className="location-card__city"><Link href="/locations/stuart/">Stuart</Link></h2>
            <p className="location-card__reviews">{formatReviewLine(REVIEWS.stuart)}</p>
            <p className="location-card__address">845 Southeast Osceola Street<br />Stuart, FL 34994</p>
            <p className="location-card__meta">Mon–Fri 9:00–5:00 · <a href="tel:7722664450">772-266-4450</a></p>
            <div className="location-card__actions">
              <BookingLink className="btn btn--primary">Book Online</BookingLink>
              <Link href="/locations/stuart/" className="btn btn--secondary">Stuart Clinic</Link>
              <a href={stuart.mapUrl} target="_blank" rel="noopener" className="btn btn--secondary">Directions</a>
            </div>
          </div>
        </article>

        <article className="location-card">
          <div className="location-card__media">
            <Image src="/assets/location-tequesta.jpg" alt="RENU Medical Aesthetics — Tequesta location" fill sizes="(min-width: 640px) 50vw, 100vw" />
          </div>
          <div className="location-card__body">
            <h2 className="location-card__city"><Link href="/locations/tequesta/">Tequesta</Link></h2>
            <p className="location-card__reviews">{formatReviewLine(REVIEWS.tequesta)}</p>
            <p className="location-card__address">304 Tequesta Drive, Suite 300<br />Tequesta, FL 33469</p>
            <p className="location-card__meta">Mon–Fri 9:00–5:00 · <a href="tel:5614066123">561-406-6123</a></p>
            <div className="location-card__actions">
              <BookingLink className="btn btn--primary">Book Online</BookingLink>
              <Link href="/locations/tequesta/" className="btn btn--secondary">Tequesta Clinic</Link>
              <a href={tequesta.mapUrl} target="_blank" rel="noopener" className="btn btn--secondary">Directions</a>
            </div>
          </div>
        </article>
      </div>

      <div className="split-body">
        <div className="split-body__main">
          <ContactForm />
        </div>
        <div className="split-body__aside">
          <div className="contact-panel">
            <h3>Both clinics</h3>
            <div className="contact-panel__row"><strong>Phone &amp; Text</strong><a href="tel:5614066123">561-406-6123</a></div>
            <div className="contact-panel__row"><strong>Email</strong><a href="mailto:info@renuforyou.com">info@renuforyou.com</a></div>
            <div className="contact-panel__row"><strong>Hours</strong><span>Mon–Fri 9:00–5:00, weekends by appointment</span></div>
            <div className="contact-panel__row"><BookingLink className="contact-panel__link">Ready to book? →</BookingLink></div>
          </div>
        </div>
      </div>
    </>
  );
}
