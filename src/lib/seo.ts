// One source of truth for the business details search engines read:
// canonical site URL, name, locations, phone, service area, and the
// structured data (schema.org JSON-LD) built from them. Keep the phone and
// addresses identical to the footer/contact page — Google cross-checks
// name/address/phone consistency against the Google Business Profiles.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://renuforyou.com').replace(/\/+$/, '');
export const SITE_NAME = 'RENU Medical Aesthetics';
// Main line (Tequesta) — the one in the header and set up for texting.
export const PHONE = '+1-561-406-6123';
export const EMAIL = 'info@renuforyou.com';
export const DEFAULT_OG_IMAGE = '/assets/renu-hero.jpg';

// Cities the old site ranked for and the practice serves. The clinics are
// in Stuart and Tequesta; Jupiter, Port St. Lucie, Palm Beach Gardens and
// Hobe Sound are served from them (never claimed as office locations).
export const SERVICE_AREA = ['Stuart', 'Tequesta', 'Jupiter', 'Palm Beach Gardens', 'Port St. Lucie', 'Hobe Sound', 'Palm City', 'Jensen Beach', 'Martin County'];
export const SERVICE_AREA_TEXT = 'Stuart, Tequesta, Jupiter, Palm Beach Gardens, Port St. Lucie, Hobe Sound, Palm City, Jensen Beach and Martin County';

export const LOCATIONS = [
  {
    id: 'stuart',
    name: `${SITE_NAME} — Stuart`,
    street: '845 SE Osceola Street',
    city: 'Stuart',
    zip: '34994',
    phone: '+1-772-266-4450',
    path: '/locations/stuart/',
    image: '/assets/location-stuart.jpg',
    mapUrl: 'https://www.google.com/maps?cid=18323830145247005799',
    reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ62jOpd3n3ogRZ8wK7G5SS_4',
    placeId: 'ChIJ62jOpd3n3ogRZ8wK7G5SS_4',
    cid: '18323830145247005799',
    latitude: 27.1986882,
    longitude: -80.2387252,
    socialProfiles: [
      'https://www.facebook.com/RENUMedicalAestheticsStuart/',
      'https://www.instagram.com/renumedicalaesthetics/',
      'https://x.com/renumedical1'
    ],
    serviceAreas: ['Stuart', 'Palm City', 'Jensen Beach', 'Port St. Lucie', 'Hobe Sound', 'Martin County']
  },
  {
    id: 'tequesta',
    name: `${SITE_NAME} — Tequesta`,
    street: '304 Tequesta Drive, Suite 300',
    city: 'Tequesta',
    zip: '33469',
    phone: '+1-561-406-6123',
    path: '/locations/tequesta/',
    image: '/assets/location-tequesta.jpg',
    mapUrl: 'https://www.google.com/maps?cid=221544828306673121',
    reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJR8lUl9Ep34gR4U0L-dgVEwM',
    placeId: 'ChIJR8lUl9Ep34gR4U0L-dgVEwM',
    cid: '221544828306673121',
    latitude: 26.9581652,
    longitude: -80.089033,
    socialProfiles: [
      'https://www.facebook.com/RENUMedicalAestheticsTequesta/',
      'https://www.instagram.com/renumedicalaesthetics/',
      'https://www.linkedin.com/company/renu-medical-aesthetics',
      'https://www.tiktok.com/@renumedicalaesthetics',
      'https://x.com/renumedical1'
    ],
    serviceAreas: ['Tequesta', 'Jupiter', 'Palm Beach Gardens', 'Hobe Sound']
  }
] as const;

const OPENING_HOURS = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  opens: '09:00',
  closes: '17:00'
};

export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

const PHYSICIAN_ID = `${SITE_URL}/#dr-valerie-barrett`;
const ORG_ID = `${SITE_URL}/#organization`;

const areaServedJsonLd = (areas: readonly string[]) => areas.map((area) => ({
  '@type': area === 'Martin County' ? 'AdministrativeArea' : 'City',
  name: area === 'Martin County' ? `${area}, FL` : `${area}, Florida`
}));

export function physicianJsonLd() {
  return {
    '@type': 'Physician',
    '@id': PHYSICIAN_ID,
    name: 'Dr. Valerie Barrett, MD',
    honorificSuffix: 'MD',
    description: 'Board-certified physician and founder of RENU Medical Aesthetics with more than 25 years of experience in personalized, non-surgical medical aesthetics.',
    url: abs('/about/'),
    worksFor: { '@id': ORG_ID }
  };
}

// Site-wide graph: the practice, its two clinics, and its physician.
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MedicalBusiness', 'MedicalClinic'],
        '@id': ORG_ID,
        name: SITE_NAME,
        alternateName: 'RENU',
        url: abs('/'),
        logo: abs('/assets/renu-logo.png'),
        image: abs(DEFAULT_OG_IMAGE),
        telephone: PHONE,
        email: EMAIL,
        slogan: 'RENU the beauty within you.',
        foundingDate: '2002',
        founder: { '@id': PHYSICIAN_ID },
        areaServed: areaServedJsonLd(SERVICE_AREA),
        department: LOCATIONS.map((l) => ({ '@id': `${SITE_URL}/#${l.id}` })),
        sameAs: [
          'https://www.facebook.com/RENUMedicalAestheticsStuart/',
          'https://www.facebook.com/RENUMedicalAestheticsTequesta/',
          'https://www.instagram.com/renumedicalaesthetics/',
          'https://www.linkedin.com/company/renu-medical-aesthetics',
          'https://www.tiktok.com/@renumedicalaesthetics',
          'https://x.com/renumedical1',
          'https://www.yelp.com/biz/renu-medical-aesthetics-stuart',
          'https://www.threads.com/@renutequesta'
        ]
      },
      ...LOCATIONS.map((l) => ({
        '@type': 'MedicalClinic',
        '@id': `${SITE_URL}/#${l.id}`,
        name: l.name,
        url: abs(l.path),
        hasMap: l.mapUrl,
        sameAs: [l.mapUrl, ...l.socialProfiles],
        telephone: l.phone,
        image: abs(DEFAULT_OG_IMAGE),
        parentOrganization: { '@id': ORG_ID },
        address: {
          '@type': 'PostalAddress',
          streetAddress: l.street,
          addressLocality: l.city,
          addressRegion: 'FL',
          postalCode: l.zip,
          addressCountry: 'US'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: l.latitude,
          longitude: l.longitude
        },
        openingHoursSpecification: OPENING_HOURS,
        areaServed: areaServedJsonLd(l.serviceAreas),
        employee: { '@id': PHYSICIAN_ID }
      })),
      physicianJsonLd(),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: abs('/'),
        name: SITE_NAME,
        publisher: { '@id': ORG_ID }
      }
    ]
  };
}

export function locationJsonLd(locationId: (typeof LOCATIONS)[number]['id']) {
  const location = LOCATIONS.find((item) => item.id === locationId);
  if (!location) return null;

  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'MedicalClinic'],
    '@id': `${SITE_URL}/#${location.id}`,
    name: location.name,
    url: abs(location.path),
    image: abs(location.image),
    telephone: location.phone,
    email: EMAIL,
    hasMap: location.mapUrl,
    sameAs: [location.mapUrl, ...location.socialProfiles],
    parentOrganization: { '@id': ORG_ID },
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.street,
      addressLocality: location.city,
      addressRegion: 'FL',
      postalCode: location.zip,
      addressCountry: 'US'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: location.latitude,
      longitude: location.longitude
    },
    areaServed: areaServedJsonLd(location.serviceAreas),
    openingHoursSpecification: OPENING_HOURS,
    employee: { '@id': PHYSICIAN_ID }
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: abs(item.path) }))
  };
}

// Only questions actually visible on the page go in here (Google requires
// FAQ markup to match on-page content).
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
  };
}

// Renders a JSON-LD block. `<` is escaped so content can never close the tag.
export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
