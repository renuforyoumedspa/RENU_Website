import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/Link';
import BookingLink from '@/components/BookingLink';
import { LOCATIONS, breadcrumbJsonLd, jsonLdScript } from '@/lib/seo';
import { REVIEWS } from '@/data/site-data';

export const metadata: Metadata = {
  title: { absolute: 'Med Spa Locations: Stuart & Tequesta, FL | RENU' },
  description: 'Visit physician-led RENU Medical Aesthetics in Stuart or Tequesta, FL. Compare clinic details, directions, treatment links and online booking.',
  alternates: { canonical: '/locations/' }
};

const breadcrumbs = breadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Locations', path: '/locations/' }
]);

export default function LocationsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />

      <section className="page-header page-header--dark">
        <div className="page-header__inner">
          <span className="page-header__eyebrow">RENU Locations</span>
          <h1 className="page-header__title">Med spa locations in Stuart and Tequesta, FL.</h1>
          <p className="page-header__lead">Two physician-led South Florida clinics, one experienced team and personalized nonsurgical treatment plans under the leadership of Dr. Valerie Barrett, MD.</p>
        </div>
      </section>

      <section className="section section--bg-surface">
        <div className="container">
          <div className="location-card-grid">
            {LOCATIONS.map((location) => {
              const review = REVIEWS[location.id];
              return (
                <article className="location-card" key={location.id}>
                  <div className="location-card__media">
                    <Image src={location.image} alt={`${location.name} clinic`} fill sizes="(min-width: 640px) 50vw, 100vw" />
                  </div>
                  <div className="location-card__body">
                    <h2 className="location-card__city"><Link href={location.path}>{location.city}</Link></h2>
                    <p className="location-card__reviews">{review.count} Google reviews · {review.rating.toFixed(1)}★ average</p>
                    <p className="location-card__address">{location.street}<br />{location.city}, FL {location.zip}</p>
                    <p className="location-card__meta">Mon–Fri 9:00–5:00 · <a href={`tel:${location.phone}`}>{location.phone.replace('+1-', '')}</a></p>
                    <p>Serving patients in {location.serviceAreas.join(', ')} and nearby communities.</p>
                    <div className="location-card__actions">
                      <Link href={location.path} className="btn btn--primary">View {location.city} Clinic</Link>
                      <a href={location.mapUrl} target="_blank" rel="noopener" className="btn btn--secondary">Directions</a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="ba-footer">
            <BookingLink className="btn btn--primary">Book a Consultation</BookingLink>
            <Link href="/contact/" className="btn btn--secondary">Contact RENU</Link>
          </div>
        </div>
      </section>
    </>
  );
}
