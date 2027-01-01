import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import BookingLink from '@/components/BookingLink';
import EventPromo from '@/components/EventPromo';
import { REVIEWS } from '@/data/site-data';
import { LOCATIONS, breadcrumbJsonLd, faqJsonLd, jsonLdScript, locationJsonLd } from '@/lib/seo';

type LocationId = (typeof LOCATIONS)[number]['id'];

const LOCATION_CONTENT: Record<LocationId, {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  localHeading: string;
  paragraphs: string[];
  directions: string;
}> = {
  stuart: {
    metaTitle: 'Med Spa in Stuart, FL',
    metaDescription: 'Visit physician-led RENU Medical Aesthetics in Stuart, FL for personalized injectables, skin rejuvenation and nonsurgical treatments. Book online.',
    eyebrow: 'Stuart Medical Spa',
    heading: 'Med spa in Stuart, FL, with physician-led care.',
    lead: 'Personalized, nonsurgical care for Stuart, Palm City, Jensen Beach, Port St. Lucie, Hobe Sound and communities throughout Martin County.',
    localHeading: 'A long-standing Stuart med spa led by Dr. Valerie Barrett',
    paragraphs: [
      'RENU Medical Aesthetics provides personalized facial, skin and body treatments from its Stuart clinic on SE Osceola Street. Dr. Valerie Barrett, MD leads the practice with a conservative approach focused on natural-looking results and treatment plans built around each patient’s goals.',
      'Patients visit the Stuart office for injectables, fillers, Ultherapy®, RENU Cool Laser, microneedling, hair restoration and other nonsurgical options. The appropriate provider depends on the service: RENU Cool Laser, Ultherapy® and Body Sculpting & Tightening are performed by a laser technician with over four years of experience who trained under Dr. Barrett.',
      'The Stuart location is convenient for patients traveling from Palm City, Jensen Beach, Port St. Lucie, Hobe Sound and elsewhere in Martin County. Start with a consultation if you are unsure which treatment best matches your skin, facial or body concerns.'
    ],
    directions: 'The Stuart clinic is located at 845 SE Osceola Street, Stuart, FL 34994. Use the directions link for the current route from your location.'
  },
  tequesta: {
    metaTitle: 'Med Spa in Tequesta, FL, Near Jupiter',
    metaDescription: 'Visit physician-led RENU Medical Aesthetics in Tequesta, FL for personalized injectables, skin rejuvenation and nonsurgical treatments near Jupiter.',
    eyebrow: 'Tequesta Medical Spa',
    heading: 'Med spa in Tequesta, FL, with physician-led care.',
    lead: 'Personalized, nonsurgical care for Tequesta, Jupiter, Palm Beach Gardens, Hobe Sound and surrounding northern Palm Beach County communities.',
    localHeading: 'Natural-looking aesthetic care near Jupiter',
    paragraphs: [
      'RENU Medical Aesthetics welcomes patients at its Tequesta clinic on Tequesta Drive. The practice is led by Dr. Valerie Barrett, MD and takes a conservative, patient-first approach to facial rejuvenation, skin health and body treatments.',
      'The Tequesta office offers injectables, fillers, Ultherapy®, RENU Cool Laser, microneedling, hair restoration and other nonsurgical options. The appropriate provider depends on the service: RENU Cool Laser, Ultherapy® and Body Sculpting & Tightening are performed by a laser technician with over four years of experience who trained under Dr. Barrett.',
      'This clinic is convenient for patients from Tequesta, Jupiter, Palm Beach Gardens and Hobe Sound. A consultation can help you compare options, understand expected downtime and build a plan that fits your goals and schedule.'
    ],
    directions: 'The Tequesta clinic is located at 304 Tequesta Drive, Suite 300, Tequesta, FL 33469. Use the directions link for the current route from your location.'
  }
};

const FEATURED_TREATMENTS = [
  { name: 'Botox®', href: '/treatments/botox/', text: 'A personalized neurotoxin plan for expression lines and a refreshed, natural-looking result.' },
  { name: 'Sculptra®', href: '/treatments/sculptra/', text: 'A biostimulating injectable used to support gradual, natural-looking volume in the face and body.' },
  { name: 'Restylane®', href: '/treatments/restylane/', text: 'A family of injectable fillers used in individualized plans for facial volume, contour and definition.' },
  { name: 'Ultherapy®', href: '/treatments/ultherapy/', text: 'Noninvasive focused ultrasound treatment designed to support gradual lifting and tightening.' },
  { name: 'RENU Cool Laser', href: '/treatments/coollaser/', text: 'Laser skin resurfacing for texture, tone, fine lines and visible sun damage with limited downtime.' },
  { name: 'Microneedling', href: '/treatments/microneedling/', text: 'A collagen-supporting treatment for smoother-looking texture, pores and acne scarring.' },
  { name: 'Nonsurgical Thread Lift', href: '/treatments/renulift/', text: 'Explore the thread lift treatment information and discuss your facial goals at a consultation.' },
  { name: 'Lip Filler', href: '/treatments/lips/', text: 'Consultation for lip shape, volume and definition.' },
  { name: 'Nonsurgical Neck Lift', href: '/treatments/necklift/', text: 'Explore consultation options for the neck and jawline.' },
  { name: 'Body Tightening', href: '/treatments/tightening/', text: 'Personalized body sculpting and skin-tightening options reviewed during consultation.' }
];

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({ slug: location.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const location = LOCATIONS.find((item) => item.id === slug);
  const content = LOCATION_CONTENT[slug as LocationId];
  if (!location || !content) return {};

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: { canonical: location.path },
    openGraph: {
      title: `${content.metaTitle} | RENU Medical Aesthetics`,
      description: content.metaDescription,
      url: location.path,
      images: [{ url: location.image, alt: `${location.name} clinic` }]
    }
  };
}

export default async function LocationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = LOCATIONS.find((item) => item.id === slug);
  const content = LOCATION_CONTENT[slug as LocationId];
  if (!location || !content) notFound();

  const review = REVIEWS[location.id];
  const faqs = [
    { q: `Does RENU offer the same treatments in ${location.city}?`, a: 'RENU offers its nonsurgical treatment menu at both clinics. Appointment availability and provider schedules can vary, so confirm your preferred location when booking.' },
    { q: 'Who performs laser and skin-tightening treatments?', a: 'RENU Cool Laser, Ultherapy® and Body Sculpting & Tightening are performed by a laser technician with over four years of experience who trained under Dr. Barrett.' },
    { q: `Which communities does the ${location.city} clinic serve?`, a: `Patients commonly visit this clinic from ${location.serviceAreas.join(', ')} and nearby South Florida communities.` },
    { q: `How do I book the ${location.city} location?`, a: `Book online at any time or call the ${location.city} clinic at ${location.phone.replace('+1-', '')}.` }
  ];
  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations/' },
    { name: location.city, path: location.path }
  ]);
  const clinicJsonLd = locationJsonLd(location.id);

  return (
    <>
      {clinicJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(clinicJsonLd)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(faqs))} />

      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span className="detail-breadcrumb__sep">/</span>
        <Link href="/locations/">Locations</Link> <span className="detail-breadcrumb__sep">/</span>
        <span className="detail-breadcrumb__current">{location.city}</span>
      </nav>

      <section className="page-header page-header--dark">
        <div className="page-header__inner">
          <span className="page-header__eyebrow">{content.eyebrow}</span>
          <h1 className="page-header__title">{content.heading}</h1>
          <p className="page-header__lead">{content.lead}</p>
          <div className="btn-group">
            <BookingLink className="btn btn--on-band">Book a Consultation</BookingLink>
            <a href={`tel:${location.phone}`} className="btn btn--ghost-on-band">Call {location.phone.replace('+1-', '')}</a>
          </div>
        </div>
      </section>

      <section className="detail-facts" aria-label={`${location.city} clinic details`}>
        <div className="detail-facts__cell"><div className="detail-facts__key">Address</div><div className="detail-facts__value">{location.street}<br />{location.city}, FL {location.zip}</div></div>
        <div className="detail-facts__cell"><div className="detail-facts__key">Phone</div><div className="detail-facts__value"><a href={`tel:${location.phone}`}>{location.phone.replace('+1-', '')}</a></div></div>
        <div className="detail-facts__cell"><div className="detail-facts__key">Hours</div><div className="detail-facts__value">Mon–Fri<br />9:00–5:00</div></div>
        <div className="detail-facts__cell"><div className="detail-facts__key">Google reviews</div><div className="detail-facts__value">{review.count}<br />{review.rating.toFixed(1)}★ average<br /><a href={location.mapUrl} target="_blank" rel="noopener" aria-label={`Read Google reviews for RENU ${location.city}`}>Read Google reviews</a></div></div>
      </section>

      <section className="section section--bg-surface">
        <div className="container provider">
          <div className="provider__media">
            <Image src={location.image} alt={`${location.name} clinic`} fill sizes="(min-width: 960px) 40vw, 90vw" priority />
          </div>
          <div className="provider__content">
            <span className="eyebrow">RENU {location.city}</span>
            <h2 className="section-title">{content.localHeading}</h2>
            {content.paragraphs.map((paragraph) => <p className="section-sub" key={paragraph}>{paragraph}</p>)}
            <div className="btn-group">
              <a href={location.mapUrl} target="_blank" rel="noopener" className="btn btn--primary">Get Directions</a>
              <Link href="/find-my-treatment/" className="btn btn--secondary">Find My Treatment</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-related">
        <div className="detail-related__inner">
          <span className="eyebrow">Explore Your Options</span>
          <h2 className="detail-related__title">Popular treatments at our {location.city} med spa</h2>
          <p className="location-treatment-intro">Start with the concern or treatment you are researching. A consultation is used to review candidacy and determine which option, if any, fits your goals.</p>
          <p className="location-treatment-intro">Looking for <Link href="/treatments/botox/">Botox in {location.city}, FL</Link>? Dr. Barrett does injectable consults at this clinic.</p>
          {location.id === 'tequesta' && (
            <p className="location-treatment-intro">Coming from Jupiter? If you are exploring skin tightening, read about <Link href="/treatments/ultherapy/">focused ultrasound skin tightening</Link>. For questions about texture and tone, our <Link href="/treatments/coollaser/">laser skin resurfacing</Link> page includes patient examples and guides to help you prepare for a consultation.</p>
          )}
          <div className="detail-related__grid">
            {FEATURED_TREATMENTS.map((treatment) => (
              <Link className="detail-related__card" href={treatment.href} key={treatment.href}>
                <div className="detail-related__name">{treatment.name}</div>
                <div className="detail-related__blurb">{treatment.text}</div>
              </Link>
            ))}
          </div>
          <div className="ba-footer"><Link href="/treatments/" className="btn btn--secondary">Explore All Treatments</Link></div>
        </div>
      </section>

      <section className="split-body">
        <div className="split-body__main">
          <span className="eyebrow">Plan Your Visit</span>
          <h2 className="section-title">Visit RENU in {location.city}</h2>
          <p className="section-sub">{content.directions}</p>
          <p className="section-sub">This location commonly serves patients from {location.serviceAreas.join(', ')} and nearby South Florida communities.</p>
          <div className="location-map">
            <iframe
              title={`Map to RENU Medical Aesthetics in ${location.city}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(`${location.street}, ${location.city}, FL ${location.zip}`)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <aside className="split-body__aside">
          <div className="contact-panel">
            <h3>{location.city} clinic</h3>
            <div className="contact-panel__row"><strong>Address</strong><span>{location.street}<br />{location.city}, FL {location.zip}</span></div>
            <div className="contact-panel__row"><strong>Phone</strong><a href={`tel:${location.phone}`}>{location.phone.replace('+1-', '')}</a></div>
            <div className="contact-panel__row"><strong>Hours</strong><span>Mon–Fri 9:00–5:00</span></div>
            <div className="contact-panel__row contact-panel__row--links">
              <a href={location.mapUrl} target="_blank" rel="noopener" className="contact-panel__link">Open this clinic in Google Maps →</a>
              <Link href="/gallery/" className="contact-panel__link">See RENU patient reviews →</Link>
            </div>
          </div>
        </aside>
      </section>

      <section className="detail-faq">
        <div className="detail-faq__inner">
          <h2 className="detail-h2">Questions about the {location.city} clinic</h2>
          <div className="detail-faqs">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <EventPromo
        heading={`Free seminars near the ${location.city} clinic`}
        copy={`See when RENU's next physician-led Sip & Talk is scheduled in ${location.city} or at our other South Florida clinic.`}
      />
    </>
  );
}
