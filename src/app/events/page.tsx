import type { Metadata } from 'next';
import Image from 'next/image';
import BookingLink from '@/components/BookingLink';
import EventSignupForm from '@/components/EventSignupForm';
import Link from '@/components/Link';
import { EVENT_FAQS, FEATURED_EVENTS, PAST_EVENTS, UPCOMING_EVENTS, getSaveTheDate, type PastEvent, type UpcomingEvent } from '@/data/events';
import { LOCATIONS, SITE_NAME, SITE_URL, abs, breadcrumbJsonLd, faqJsonLd, jsonLdScript } from '@/lib/seo';
import styles from './page.module.css';

const META_TITLE = 'Med Spa Events in Stuart & Tequesta, FL | RENU';
const META_DESCRIPTION = 'Discover upcoming RENU Medical Aesthetics events, join the invitation list and see past physician-led seminars in Stuart and Tequesta, Florida.';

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

const FEATURED_TREATMENTS = [
  {
    name: 'Ultherapy®',
    href: '/treatments/ultherapy/',
    text: 'Focused ultrasound for nonsurgical lifting and tightening in appropriate treatment areas.'
  },
  {
    name: 'RENU Cool Laser',
    href: '/treatments/coollaser/',
    text: 'Laser resurfacing for concerns such as texture, tone, fine lines and visible sun damage.'
  },
  {
    name: 'Skin Tightening',
    href: '/treatments/tightening/',
    text: 'Nonsurgical options for laxity, contour and skin-quality concerns.'
  }
];

const HIGHLIGHT_EVENTS = FEATURED_EVENTS.slice(0, 4);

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
  const save = getSaveTheDate();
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

      <section className={styles.hero} aria-labelledby="events-page-title">
        <div className={styles.heroMedia}>
          <Image
            className={styles.heroImage}
            src="/assets/dr-barrett-about-portrait.jpg"
            alt="Dr. Valerie Barrett, MD, at RENU Medical Aesthetics"
            fill
            priority
            sizes="(min-width: 900px) 48vw, 100vw"
          />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>RENU Events &amp; Sip + Talks</span>
          <h1 id="events-page-title">Medical Spa Events in Stuart &amp; Tequesta</h1>
          <p>{save ? <>Save the date for our next RENU event: <strong><time dateTime={save.dateTime}>{save.dateLabel} at {save.timeLabel}</time></strong>. {save.announcementPending ? `The topic will be announced and tickets go on sale ${save.announcementLabel}.` : 'Join the invitation list for the topic and ticket details.'}</> : 'Meet Dr. Valerie Barrett, MD, learn about featured treatments and ask questions in a relaxed setting. Every confirmed event will appear here with its date, location and RSVP link.'}</p>
          <div className={styles.heroActions}>
            <Link className={styles.heroPrimary} href={save ? "#event-notifications" : "#upcoming"}>{save ? "Join the Invitation List" : "Upcoming Events"}</Link>
            <Link className={styles.heroSecondary} href={save ? "#upcoming" : "#event-notifications"}>{save ? "Event Details" : "Get Event Invitations"}</Link>
          </div>
          <p className={styles.heroTrust}>Physician-led education · Stuart &amp; Tequesta, Florida</p>
        </div>
      </section>

      <section className={styles.upcomingSection} id="upcoming" aria-labelledby="upcoming-events-heading">
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Upcoming</span>
            <h2 className={styles.sectionTitle} id="upcoming-events-heading">The next RENU event</h2>
          </div>

          {UPCOMING_EVENTS.length > 0 ? (
            <div className={styles.eventGrid}>
              {UPCOMING_EVENTS.map((event) => {
                const location = event.location === 'tequesta' ? TEQUESTA : STUART;
                return (
                  <article className={styles.upcomingCard} key={event.eventbriteUrl}>
                    <div className={styles.upcomingMedia}>
                      <Image src={event.image} alt="" fill sizes="(min-width: 900px) 42vw, 100vw" />
                    </div>
                    <div className={styles.upcomingBody}>
                      <div className={styles.eventMeta}>{event.dateLabel} · {location.city}</div>
                      <h3 className={styles.eventTitle}>{event.name}</h3>
                      <p className={styles.eventCopy}>{event.summary}</p>
                      <p className={styles.eventAddress}>{location.street}, {location.city}, FL {location.zip}</p>
                      <p className={styles.packageNote}>When an event includes a curated treatment package, its focus and included services will be explained with the event.</p>
                      <div className={styles.eventActions}>
                        <a className="btn btn--primary" href={event.eventbriteUrl} target="_blank" rel="noopener noreferrer">Reserve Your Free Seat</a>
                        <a className="btn btn--secondary" href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer">Add to Calendar</a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : save ? (
            <article className={styles.emptyCard}>
              <div>
                <span className={styles.emptyLabel}>Save the Date</span>
                <h3 className={styles.emptyTitle}><time dateTime={save.dateTime}>{save.dateLabel} · {save.timeLabel}</time></h3>
                <p className={styles.emptyCopy}>{save.announcementPending ? `The event topic will be announced and tickets go on sale ${save.announcementLabel}. Join the invitation list for the announcement and ticket link.` : 'Join the invitation list for the event topic and ticket details.'}</p>
              </div>
              <div className={styles.emptyActions}>
                <Link href="#event-notifications" className="btn btn--primary">Join the Invitation List</Link>
                <p className={styles.emptyCopy}>Signing up is for event updates; it does not reserve a ticket.</p>
              </div>
            </article>
          ) : (
            <div className={styles.emptyCard}>
              <div>
                <span className={styles.emptyLabel}>New Date Coming Soon</span>
                <h3 className={styles.emptyTitle}>Our next event is being planned.</h3>
                <p className={styles.emptyCopy}>Join the invitation list and we will send you the topic, date, location and RSVP link when registration opens.</p>
                <p className={styles.packageNote}>Select events may introduce curated treatment packages built around a shared goal. Package details are announced with the event and reviewed individually.</p>
              </div>
              <div className={styles.emptyActions}>
                <Link href="#event-notifications" className="btn btn--primary">Get Event Invitations</Link>
                <Link href="/contact/" className={styles.textLink}>Ask RENU a Question <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={styles.notifySection} id="event-notifications" aria-labelledby="event-notifications-heading">
        <div className={styles.notifyInner}>
          <div className={styles.notifyCopy}>
            <span className={styles.notifyEyebrow}>Be First to Know</span>
            <h2 id="event-notifications-heading">{save ? 'Be in the know for February 3.' : 'Get the next invitation.'}</h2>
            {save ? <p>Join the RENU event invitation list to hear the topic and get the ticket link when registration opens. {save.announcementPending && <>Save <time dateTime={save.announcementDate}>{save.announcementLabel}</time> for the announcement.</>}</p> : <p>Receive new RENU event dates, featured topics and RSVP links for our <Link href="/locations/tequesta/">Tequesta</Link> and <Link href="/locations/stuart/">Stuart</Link> clinics.</p>}
          </div>
          <EventSignupForm buttonLabel={save ? "Join the Event Invitation List" : undefined} />
        </div>
      </section>

      <section className={styles.pastSection} id="past-events" aria-labelledby="past-events-heading">
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Past Events</span>
            <h2 className={styles.sectionTitle} id="past-events-heading">A look inside RENU events</h2>
            <p className={styles.sectionLead}>A few of our favorite physician-led seminars and community evenings in Tequesta and Stuart.</p>
          </div>

          <div className={styles.photoGrid}>
            {HIGHLIGHT_EVENTS.map((event) => (
              <article className={styles.photoCard} data-accent={event.accent} key={event.title}>
                <div className={styles.photoMedia}>
                  <Image
                    className={styles.photoImage}
                    src={event.image}
                    alt={event.imageAlt}
                    width={event.imageWidth}
                    height={event.imageHeight}
                    sizes="(min-width: 1100px) 260px, (min-width: 720px) 44vw, 92vw"
                  />
                </div>
                <div className={styles.photoBody}>
                  <span className={styles.photoMeta}>{event.whenWhere}</span>
                  <h3>{event.title}</h3>
                  <div className={styles.photoLinks}>
                    <Link href={event.internalHref}>{event.internalLabel} <span aria-hidden="true">→</span></Link>
                    <a href={event.eventbriteUrl} target="_blank" rel="noopener noreferrer">Original event <span aria-hidden="true">↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <details className={styles.archive}>
            <summary>View the complete past-event list</summary>
            <div className={styles.archiveContent}>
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
          </details>
        </div>
      </section>

      <section className={styles.packagesSection} aria-labelledby="event-topics-heading">
        <div className={styles.inner}>
          <div className={styles.packagesIntro}>
            <span className={styles.eyebrow}>Treatment Topics &amp; Packages</span>
            <h2 className={styles.sectionTitle} id="event-topics-heading">Explore before the next event</h2>
            <p className={styles.sectionLead}>RENU events often focus on one treatment or shared goal. Some may also introduce curated packages that bring together complementary options. Details are announced with the event and reviewed based on each patient’s goals and candidacy.</p>
          </div>
          <div className={styles.treatmentGrid}>
            {FEATURED_TREATMENTS.map((treatment) => (
              <Link className={styles.treatmentCard} href={treatment.href} key={treatment.href}>
                <h3>{treatment.name}</h3>
                <p>{treatment.text}</p>
                <span>Explore treatment <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
          <p className={styles.disclaimer}>Results vary. Consultation required.</p>
        </div>
      </section>

      <section className={`detail-faq ${styles.faqSection}`} aria-labelledby="event-faq-heading">
        <div className="detail-faq__inner">
          <span className={styles.eyebrow}>Event FAQs</span>
          <h2 className="detail-h2" id="event-faq-heading">Questions about RENU events</h2>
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
            <p className={styles.ctaCopy}>Book a consultation online, call Stuart at 772-266-4450 or call Tequesta at 561-406-6123.</p>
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
