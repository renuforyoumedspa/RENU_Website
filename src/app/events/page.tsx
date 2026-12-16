import type { Metadata } from 'next';
import Image from 'next/image';
import BookingLink from '@/components/BookingLink';
import EventSignupForm from '@/components/EventSignupForm';
import Link from '@/components/Link';
import { EVENT_FAQS, FEATURED_EVENTS, PAST_EVENTS, UPCOMING_EVENTS, type PastEvent, type UpcomingEvent } from '@/data/events';
import { LOCATIONS, SITE_NAME, SITE_URL, abs, breadcrumbJsonLd, faqJsonLd, jsonLdScript } from '@/lib/seo';
import styles from './page.module.css';

const META_TITLE = 'Med Spa Events & Seminars in Stuart & Tequesta, FL | RENU';
const META_DESCRIPTION = 'Free physician-led med spa seminars with Dr. Valerie Barrett, MD, on Ultherapy, laser treatments and skin tightening in Stuart and Tequesta, FL.';

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESCRIPTION,
  alternates: { canonical: '/events/' },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: '/events/',
    siteName: SITE_NAME,
    type: 'website',
    images: [{
      url: '/images/events/menopause-weight-loss-skin.jpg',
      width: 940,
      height: 470,
      alt: 'RENU Medical Aesthetics Sip & Talk event'
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: ['/images/events/menopause-weight-loss-skin.jpg']
  }
};

const EXPECTATIONS = [
  {
    title: 'Physician-led education',
    text: 'Dr. Barrett explains how each featured treatment works, who it may suit and what to expect.'
  },
  {
    title: 'Time for your questions',
    text: 'The small-group format leaves room for live questions about skin, timing and treatment options.'
  },
  {
    title: 'A relaxed evening',
    text: 'Most Sip & Talk seminars last about an hour and include light bites and conversation with the RENU team.'
  },
  {
    title: 'Event-only offers',
    text: 'Some seminars include special guest pricing. The terms are explained on that event’s listing.'
  },
  {
    title: 'Virtual option when offered',
    text: 'Some seminars are livestreamed. The public event listing will clearly say when you can join from home.'
  }
];

const FEATURED_TREATMENTS = [
  {
    name: 'Ultherapy®',
    href: '/treatments/ultherapy/',
    text: 'Learn how focused ultrasound is used for nonsurgical lifting and tightening of appropriate treatment areas.'
  },
  {
    name: 'RENU Cool Laser',
    href: '/treatments/coollaser/',
    text: 'Explore laser resurfacing for concerns such as texture, tone, fine lines and visible sun damage.'
  },
  {
    name: 'Body Sculpting & Tightening',
    href: '/treatments/tightening/',
    text: 'Understand how RENU evaluates nonsurgical options for laxity, contour and skin-quality concerns.'
  }
];

const PAST_EVENTS_BY_YEAR = PAST_EVENTS.reduce<Record<string, PastEvent[]>>((years, event) => {
  const year = event.date.slice(0, 4);
  years[year] ??= [];
  years[year].push(event);
  return years;
}, {});

const TEQUESTA = LOCATIONS.find((location) => location.id === 'tequesta')!;
const STUART = LOCATIONS.find((location) => location.id === 'stuart')!;

function calendarDate(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.000/, '');
}

function googleCalendarUrl(event: UpcomingEvent) {
  const location = event.location === 'tequesta' ? TEQUESTA : STUART;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.name,
    dates: `${calendarDate(event.startDate)}/${calendarDate(event.endDate)}`,
    details: `${event.summary}\n\nFree RSVP: ${event.eventbriteUrl}`,
    location: `${location.street}, ${location.city}, FL ${location.zip}`
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function eventJsonLd(event: UpcomingEvent) {
  const location = event.location === 'tequesta' ? TEQUESTA : STUART;
  const places: object[] = [
    {
      '@type': 'Place',
      name: event.location === 'tequesta' ? 'RENU Medical Aesthetics, Tequesta Theater' : 'RENU Medical Aesthetics Stuart',
      address: {
        '@type': 'PostalAddress',
        streetAddress: location.street,
        addressLocality: location.city,
        addressRegion: 'FL',
        postalCode: location.zip,
        addressCountry: 'US'
      }
    }
  ];

  if (event.attendanceMode === 'mixed' && event.streamUrl) {
    places.push({ '@type': 'VirtualLocation', url: event.streamUrl });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: `${event.summary} Results vary. Consultation required.`,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: event.attendanceMode === 'mixed'
      ? 'https://schema.org/MixedEventAttendanceMode'
      : 'https://schema.org/OfflineEventAttendanceMode',
    image: [abs(event.image)],
    url: abs('/events/'),
    location: places.length === 1 ? places[0] : places,
    offers: {
      '@type': 'Offer',
      name: 'Free RSVP',
      url: event.eventbriteUrl,
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      validFrom: event.publishedDate
    },
    organizer: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    performer: { '@type': 'Person', name: 'Dr. Valerie Barrett, MD', jobTitle: 'Physician' },
    isAccessibleForFree: true
  };
}

function PastEventListItem({ event }: { event: PastEvent }) {
  return (
    <li className={styles.archiveItem}>
      <div className={styles.archiveDate}>
        <time dateTime={event.date}>{event.dateLabel}</time>
        <span>{event.city}</span>
      </div>
      <h3 className={styles.archiveTitle}>{event.title}</h3>
      <a className={styles.archiveLink} href={event.eventbriteUrl} target="_blank" rel="noopener noreferrer">
        Original event <span aria-hidden="true">↗</span>
      </a>
    </li>
  );
}

export default function EventsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events/' }
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(EVENT_FAQS))} />
      {UPCOMING_EVENTS.map((event) => (
        <script key={event.eventbriteUrl} type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(eventJsonLd(event))} />
      ))}

      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span className="detail-breadcrumb__sep">/</span>
        <span className="detail-breadcrumb__current">Events</span>
      </nav>

      <section className="page-header page-header--dark">
        <div className="page-header__inner">
          <span className="page-header__eyebrow">RENU Seminars &amp; Events</span>
          <h1 className="page-header__title">Med Spa Events &amp; Seminars in Stuart &amp; Tequesta, FL</h1>
          <p className="page-header__lead">
            Join Dr. Valerie Barrett, MD, for free, physician-led seminars at RENU Medical Aesthetics. At our Sip &amp; Talk evenings, you can learn how featured treatments work, ask questions and enjoy light bites with our team. A virtual option is available when the individual event listing says so.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.heroPrimary} href="#upcoming">See Upcoming Events</Link>
            <Link className={styles.heroSecondary} href="#event-notifications">Get Event Invitations</Link>
          </div>
        </div>
      </section>

      <section className={styles.upcomingSection} id="upcoming" aria-labelledby="upcoming-events-heading">
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Upcoming Events</span>
            <h2 className={styles.sectionTitle} id="upcoming-events-heading">Learn, ask and meet the RENU team.</h2>
          </div>

          {UPCOMING_EVENTS.length > 0 ? (
            <div className={styles.eventGrid}>
              {UPCOMING_EVENTS.map((event) => {
                const location = event.location === 'tequesta' ? TEQUESTA : STUART;
                return (
                  <article className={styles.upcomingCard} key={event.eventbriteUrl}>
                    <div className={styles.eventMeta}>{event.dateLabel} · {location.city}</div>
                    <h3 className={styles.eventTitle}>{event.name}</h3>
                    <p className={styles.eventCopy}>{event.summary}</p>
                    <p className={styles.eventCopy}>{location.street}, {location.city}, FL {location.zip}</p>
                    <div className={styles.eventActions}>
                      <a className="btn btn--primary" href={event.eventbriteUrl} target="_blank" rel="noopener noreferrer">Reserve Your Free Seat</a>
                      <a className="btn btn--secondary" href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer">Add to Calendar</a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={styles.emptyCard}>
              <div>
                <span className={styles.emptyLabel}>New Date Coming Soon</span>
                <h3 className={styles.emptyTitle}>Our next seminar is being planned.</h3>
                <p className={styles.emptyCopy}>Call the Tequesta office or send us a message to hear about the next Sip &amp; Talk. We will add the date, topic and free Eventbrite RSVP here as soon as the event is announced.</p>
              </div>
              <div className={styles.emptyActions}>
                <a href="tel:5614066123" className="btn btn--primary">Call 561-406-6123</a>
                <Link href="/contact/" className="btn btn--secondary">Contact RENU</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={styles.notifySection} id="event-notifications" aria-labelledby="event-notifications-heading">
        <div className={styles.notifyInner}>
          <div className={styles.notifyCopy}>
            <span className={styles.notifyEyebrow}>Be First to Know</span>
            <h2 id="event-notifications-heading">Get the next RENU invitation in your inbox.</h2>
            <p>Join the event list for new Sip &amp; Talk dates, featured topics and free RSVP links for our <Link href="/locations/tequesta/">Tequesta</Link> and <Link href="/locations/stuart/">Stuart</Link> clinics.</p>
            <ul>
              <li>Free physician-led treatment education</li>
              <li>New-event and virtual-access announcements</li>
              <li>Easy Eventbrite RSVP links when registration opens</li>
            </ul>
          </div>
          <EventSignupForm />
        </div>
      </section>

      <section className={styles.expectSection} aria-labelledby="what-to-expect-heading">
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>What to Expect</span>
            <h2 className={styles.sectionTitle} id="what-to-expect-heading">A useful hour, built around real questions.</h2>
            <p className={styles.sectionLead}>RENU seminars are educational, small-group evenings. You can listen, ask questions and decide whether a consultation would be helpful—there is no obligation to purchase a treatment.</p>
          </div>
          <div className={styles.expectGrid}>
            {EXPECTATIONS.map((item, index) => (
              <article className={styles.expectItem} key={item.title}>
                <span className={styles.expectNumber}>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className={styles.disclaimer}>Every treatment plan starts with a consultation. Results vary. Consultation required.</p>
        </div>
      </section>

      <section className={styles.treatmentsSection} aria-labelledby="featured-treatments-heading">
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Featured Topics</span>
            <h2 className={styles.sectionTitle} id="featured-treatments-heading">Treatments our seminars often cover</h2>
            <p className={styles.sectionLead}>Explore the treatment pages before the next event, then bring your questions for the RENU team.</p>
          </div>
          <div className={styles.treatmentGrid}>
            {FEATURED_TREATMENTS.map((treatment) => (
              <Link className={styles.treatmentCard} href={treatment.href} key={treatment.href}>
                <h3 className={styles.treatmentTitle}>{treatment.name}</h3>
                <p className={styles.treatmentCopy}>{treatment.text}</p>
                <span className={styles.cardLink}>Learn about {treatment.name} <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
          <p className={styles.disclaimer}>Results vary. Consultation required.</p>
        </div>
      </section>

      <section className={styles.pastSection} id="featured-events" aria-labelledby="past-events-heading">
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Featured Events</span>
            <h2 className={styles.sectionTitle} id="past-events-heading">See what a RENU event is like</h2>
            <p className={styles.sectionLead}>These seminars and community evenings represent some of RENU’s most popular event formats—from treatment education with Dr. Barrett to annual community gatherings.</p>
          </div>
          <div className={styles.featuredGrid}>
            {FEATURED_EVENTS.map((event) => (
              <article className={`${styles.featuredCard} ${styles[`featuredCard_${event.accent}`]}`} key={event.title}>
                <div className={styles.featuredMedia}>
                  <Image
                    className={styles.featuredImage}
                    src={event.image}
                    alt={event.imageAlt}
                    width={event.imageWidth}
                    height={event.imageHeight}
                    sizes="(min-width: 1100px) 360px, (min-width: 720px) 45vw, 92vw"
                  />
                </div>
                <div className={styles.featuredBody}>
                  <div className={styles.featuredTopline}>{event.whenWhere}</div>
                  <span className={styles.featuredTag}>{event.tag}</span>
                  <h3 className={styles.featuredTitle}>{event.title}</h3>
                  <p className={styles.featuredCopy}>{event.summary}</p>
                  <p className={styles.featuredProof}>{event.proof}</p>
                  <div className={styles.featuredLinks}>
                    <Link href={event.internalHref}>{event.internalLabel} <span aria-hidden="true">→</span></Link>
                    <a href={event.eventbriteUrl} target="_blank" rel="noopener noreferrer">View Original Event <span aria-hidden="true">↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.joinNext}>
            <Link href="#upcoming" className="btn btn--primary">Join the Next One</Link>
          </div>
          <p className={styles.disclaimer}>Results vary. Consultation required.</p>

          <div className={styles.archiveHeader}>
            <span className={styles.eyebrow}>Past Event List</span>
            <h2 className={styles.sectionTitle}>Earlier RENU seminars and community events</h2>
            <p className={styles.sectionLead}>A simple archive of completed RENU events in Tequesta, Stuart and Jupiter. The featured stories above show what our most popular event formats are like.</p>
          </div>
          <div className={styles.archiveYears}>
            {Object.entries(PAST_EVENTS_BY_YEAR)
              .sort(([yearA], [yearB]) => Number(yearB) - Number(yearA))
              .map(([year, events]) => (
                <section className={styles.archiveYear} key={year} aria-labelledby={`events-${year}`}>
                  <h3 id={`events-${year}`}>{year}</h3>
                  <ul>
                    {events.map((event) => <PastEventListItem event={event} key={`${event.date}-${event.title}`} />)}
                  </ul>
                </section>
              ))}
          </div>
          <p className={styles.disclaimer}>Results vary. Consultation required.</p>
        </div>
      </section>

      <section className={`detail-faq ${styles.faqSection}`} aria-labelledby="event-faq-heading">
        <div className="detail-faq__inner">
          <span className={styles.eyebrow}>Event FAQs</span>
          <h2 className="detail-h2" id="event-faq-heading">Questions about RENU seminars</h2>
          <div className="detail-faqs">
            {EVENT_FAQS.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection} aria-labelledby="events-cta-heading">
        <div className={styles.ctaInner}>
          <div>
            <h2 className={styles.ctaTitle} id="events-cta-heading">Have a treatment question now?</h2>
            <p className={styles.ctaCopy}>Book a consultation online, call Stuart at 772-266-4450 or call Tequesta at 561-406-6123. Results vary. Consultation required.</p>
          </div>
          <div className={styles.ctaActions}>
            <BookingLink className="btn btn--on-band">Book a Consultation</BookingLink>
            <a className={styles.ctaPhone} href="tel:7722664450">Stuart</a>
            <a className={styles.ctaPhone} href="tel:5614066123">Tequesta</a>
          </div>
        </div>
      </section>
    </>
  );
}
