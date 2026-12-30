export type UpcomingEvent = {
  name: string;
  dateLabel: string;
  startDate: string;
  endDate: string;
  location: 'tequesta' | 'stuart';
  summary: string;
  eventbriteUrl: string;
  image: string;
  attendanceMode?: 'offline' | 'mixed';
  streamUrl?: string;
  publishedDate: string;
};

export type PastEvent = {
  date: string;
  dateLabel: string;
  title: string;
  city: 'Tequesta' | 'Stuart' | 'Jupiter';
  summary: string;
  eventbriteUrl: string;
};

export type FeaturedEvent = {
  whenWhere: string;
  tag: string;
  title: string;
  summary: string;
  proof: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  accent: 'rose' | 'sage' | 'gold' | 'plum' | 'sky' | 'champagne';
  internalHref: string;
  internalLabel: string;
  eventbriteUrl: string;
};

// Add a new event here only after its public Eventbrite listing is live. The
// /events page builds the visible card and matching Event JSON-LD from the
// same record so visitors and search engines always receive identical facts.
export const UPCOMING_EVENTS: UpcomingEvent[] = [];

// A confirmed date is separate from an announced ticketed event. No Event
// structured data is emitted until the name, venue and ticket listing exist.
const SAVE_THE_DATE = {
  dateTime: '2027-02-03T17:30:00-05:00',
  dateLabel: 'Wednesday, February 3, 2027',
  shortLabel: 'February 3, 2027',
  timeLabel: '5:30 PM ET',
  announcementDate: '2027-01-20',
  announcementLabel: 'January 20',
  endOfDay: '2027-02-04T00:00:00-05:00'
};

export function getSaveTheDate(now = new Date()) {
  if (now >= new Date(SAVE_THE_DATE.endOfDay) ||
      UPCOMING_EVENTS.some((event) => event.startDate.slice(0, 10) === SAVE_THE_DATE.dateTime.slice(0, 10))) return null;
  return {
    ...SAVE_THE_DATE,
    announcementPending: now < new Date(`${SAVE_THE_DATE.announcementDate}T00:00:00-05:00`)
  };
}


// Selected from RENU's strongest Eventbrite seminars and community events.
// These describe the experience without publishing registration or revenue
// figures for an individual event.
export const FEATURED_EVENTS: FeaturedEvent[] = [
  {
    whenWhere: 'November 2026 · Tequesta, FL',
    tag: 'Menopause, weight loss and skin',
    title: 'Menopause, Weight Loss & Your Skin',
    summary: 'This Sip & Talk explored how skin can change during perimenopause, menopause and weight loss, along with the options RENU discusses with patients. The relaxed evening included light bites and time for questions.',
    proof: 'A popular event for treatment consultations.',
    image: '/images/events/menopause-weight-loss-skin.jpg',
    imageAlt: 'RENU Sip & Talk event artwork for menopause, weight loss and skin with Dr. Valerie Barrett',
    imageWidth: 940,
    imageHeight: 470,
    accent: 'rose',
    internalHref: '/find-my-treatment/',
    internalLabel: 'Find a treatment starting point',
    eventbriteUrl: 'https://www.eventbrite.com/e/menopause-weight-loss-your-skin-sip-talk-with-dr-barrett-tickets-2003666769244'
  },
  {
    whenWhere: 'October 2026 · Tequesta, FL',
    tag: 'Laser resurfacing',
    title: 'CoolPeel: What Your Laser Can Really Do',
    summary: 'Dr. Barrett explained how laser resurfacing is used for concerns such as texture, tone, fine lines and sun damage, what treatment can feel like and what to expect before and after. An online option was also offered.',
    proof: 'One of our best-attended laser education nights.',
    image: '/images/events/coolpeel-sip-talk.jpg',
    imageAlt: 'RENU CoolPeel laser resurfacing Sip & Talk event artwork',
    imageWidth: 940,
    imageHeight: 470,
    accent: 'sage',
    internalHref: '/treatments/coollaser/',
    internalLabel: 'Learn about RENU Cool Laser',
    eventbriteUrl: 'https://www.eventbrite.com/e/renu-sip-talk-coolpeel-what-your-laser-can-really-do-tickets-2002560110197'
  },
  {
    whenWhere: 'April 2026 · Tequesta, FL',
    tag: 'Ultherapy and collagen',
    title: 'Collagen Evolution: The Power of Ultherapy',
    summary: 'Dr. Valerie Barrett presented how collagen supports the skin, why laxity can become more visible with age and how Ultherapy uses focused ultrasound. Guests learned about candidacy and realistic expectations.',
    proof: 'A focused Ultherapy seminar with Dr. Barrett.',
    image: '/images/events/ultherapy-collagen-evolution.jpg',
    imageAlt: 'Dr. Valerie Barrett featured in the Collagen Evolution Ultherapy event artwork',
    imageWidth: 940,
    imageHeight: 1175,
    accent: 'gold',
    internalHref: '/treatments/ultherapy/',
    internalLabel: 'Learn about Ultherapy',
    eventbriteUrl: 'https://www.eventbrite.com/e/collagen-evolution-the-power-of-ultherapy-tickets-1986545321533'
  },
  {
    whenWhere: 'March 2026 · Tequesta, FL',
    tag: 'Annual charity fashion night',
    title: 'RENU Fashion Night: Grace in Motion',
    summary: 'RENU welcomed the community for a runway show, music, food, cocktails, a silent auction and raffles. The evening supported a local charity serving children and adults with disabilities.',
    proof: 'One of our biggest community nights of the year.',
    image: '/images/events/fashion-night-grace-in-motion.jpg',
    imageAlt: 'RENU Fashion Night Grace in Motion event artwork',
    imageWidth: 940,
    imageHeight: 1410,
    accent: 'plum',
    internalHref: '/treatments/',
    internalLabel: 'Explore RENU treatments',
    eventbriteUrl: 'https://www.eventbrite.com/e/renu-fashion-night-grace-in-motion-tickets-1981587817505'
  },
  {
    whenWhere: 'May 2025 · Tequesta, FL',
    tag: 'Skin tightening and brightening',
    title: "Sips & Insights: Love the Skin You're In",
    summary: 'Dr. Valerie Barrett led an evening about nonsurgical options for skin laxity, rough texture, sun damage and wrinkles. Guests enjoyed light refreshments, asked questions and could join the talk by livestream.',
    proof: 'One of our best-attended seminars.',
    image: '/images/events/love-the-skin-youre-in.jpg',
    imageAlt: "Love the Skin You're In RENU seminar artwork for skin tightening and brightening",
    imageWidth: 940,
    imageHeight: 1217,
    accent: 'champagne',
    internalHref: '/treatments/tightening/',
    internalLabel: 'Explore skin tightening',
    eventbriteUrl: 'https://www.eventbrite.com/e/sips-insights-love-the-skin-youre-in-skin-tightening-brightening-tickets-1320305010829'
  },
  {
    whenWhere: 'February 2025 · Stuart, FL',
    tag: 'Facial rejuvenation and wellness',
    title: 'Sips & Insights: Beautiful Faces & Healthy Hearts',
    summary: 'A Stuart evening that paired Dr. Barrett’s educational discussion of facial rejuvenation with heart-health awareness, light refreshments and a welcoming setting for questions.',
    proof: 'One of our most popular Stuart seminars.',
    image: '/images/events/beautiful-faces-healthy-hearts.jpg',
    imageAlt: 'Beautiful Faces and Healthy Hearts Stuart RENU seminar artwork',
    imageWidth: 940,
    imageHeight: 1217,
    accent: 'sky',
    internalHref: '/locations/stuart/',
    internalLabel: 'Visit RENU Stuart',
    eventbriteUrl: 'https://www.eventbrite.com/e/sips-insights-beautiful-faces-healthy-hearts-tickets-1244918527829'
  }
];

export const PAST_EVENTS: PastEvent[] = [
  {
    date: '2026-12-02',
    dateLabel: 'December 2, 2026',
    title: 'Party Ready: Lift, Refresh & Glow',
    city: 'Tequesta',
    summary: 'A holiday Sip & Talk about aesthetic options to lift, refresh and plan around the season.',
    eventbriteUrl: 'https://www.eventbrite.com/e/party-ready-lift-refresh-glow-renu-holiday-sip-talk-tickets-2004962498806'
  },
  {
    date: '2026-11-04',
    dateLabel: 'November 4, 2026',
    title: 'Menopause, Weight Loss & Your Skin',
    city: 'Tequesta',
    summary: 'Dr. Barrett discussed skin changes during perimenopause, menopause and weight loss, along with available options.',
    eventbriteUrl: 'https://www.eventbrite.com/e/menopause-weight-loss-your-skin-sip-talk-with-dr-barrett-tickets-2003666769244'
  },
  {
    date: '2026-10-14',
    dateLabel: 'October 14, 2026',
    title: 'RENU Sip & Talk: CoolPeel, What Your Laser Can Really Do',
    city: 'Tequesta',
    summary: 'An educational evening about laser resurfacing for texture, tone, fine lines and sun damage, including what to expect.',
    eventbriteUrl: 'https://www.eventbrite.com/e/renu-sip-talk-coolpeel-what-your-laser-can-really-do-tickets-2002560110197'
  },
  {
    date: '2026-07-22',
    dateLabel: 'July 22, 2026',
    title: 'Sip & Shop at a Local Boutique',
    city: 'Jupiter',
    summary: 'An afternoon of champagne, small bites and shopping, with event-only offers from RENU.',
    eventbriteUrl: 'https://www.eventbrite.com/e/1993554762961'
  },
  {
    date: '2026-06-25',
    dateLabel: 'June 25, 2026',
    title: 'Sip & Shop at a Local Boutique',
    city: 'Stuart',
    summary: 'An evening of shopping, light bites and raffles, with event-only offers from RENU.',
    eventbriteUrl: 'https://www.eventbrite.com/e/1991722570825'
  },
  {
    date: '2026-04-15',
    dateLabel: 'April 15, 2026',
    title: 'Collagen Evolution: The Power of Ultherapy',
    city: 'Tequesta',
    summary: 'A seminar about collagen and aging, how Ultherapy works and who may be a candidate.',
    eventbriteUrl: 'https://www.eventbrite.com/e/collagen-evolution-the-power-of-ultherapy-tickets-1986545321533'
  },
  {
    date: '2026-03-27',
    dateLabel: 'March 27, 2026',
    title: 'RENU Fashion Night: Grace in Motion',
    city: 'Tequesta',
    summary: 'A charity fashion evening with a runway show, silent auction and raffles.',
    eventbriteUrl: 'https://www.eventbrite.com/e/renu-fashion-night-grace-in-motion-tickets-1981587817505'
  },
  {
    date: '2026-02-04',
    dateLabel: 'February 4, 2026',
    title: 'Beyond the Face: Body Rejuvenation Seminar',
    city: 'Tequesta',
    summary: 'A physician-led seminar about crepey skin, laxity and sun damage on the body, from the neck to the knees.',
    eventbriteUrl: 'https://www.eventbrite.com/e/beyond-the-face-body-rejuvenation-seminar-at-renu-medical-aesthetics-tickets-1980896761538'
  },
  {
    date: '2025-12-03',
    dateLabel: 'December 3, 2025',
    title: 'Holiday Glow Event at RENU Medical Aesthetics',
    city: 'Tequesta',
    summary: 'Live demonstrations and educational insights about treatments used to refresh skin for the holidays.',
    eventbriteUrl: 'https://www.eventbrite.com/e/holiday-glow-event-at-renu-medical-aesthetics-tickets-1974824692817'
  },
  {
    date: '2025-11-05',
    dateLabel: 'November 5, 2025',
    title: 'Neck and Jawlines Masterclass',
    city: 'Tequesta',
    summary: 'An educational seminar about nonsurgical options for the neck and jawline.',
    eventbriteUrl: 'https://www.eventbrite.com/e/learn-how-to-make-your-neck-and-jawline-flawless-tickets-1857754085479'
  },
  {
    date: '2025-10-01',
    dateLabel: 'October 1, 2025',
    title: 'The Art & Science of Aging in Reverse',
    city: 'Tequesta',
    summary: 'Dr. Barrett discussed current aesthetic treatment options for addressing visible signs of aging.',
    eventbriteUrl: 'https://www.eventbrite.com/e/the-art-science-of-aging-in-reverse-tickets-1665282086549'
  },
  {
    date: '2025-05-07',
    dateLabel: 'May 7, 2025',
    title: "Sips & Insights: Love the Skin You're In",
    city: 'Tequesta',
    summary: 'A seminar about nonsurgical options for skin laxity, texture, sun damage and wrinkles.',
    eventbriteUrl: 'https://www.eventbrite.com/e/sips-insights-love-the-skin-youre-in-skin-tightening-brightening-tickets-1320305010829'
  },
  {
    date: '2025-04-02',
    dateLabel: 'April 2, 2025',
    title: 'Get Rid of Scarring',
    city: 'Tequesta',
    summary: 'A discussion about minimizing the appearance of acne and surgical scars and supporting firmer-looking skin.',
    eventbriteUrl: 'https://www.eventbrite.com/e/get-rid-of-scaring-tickets-1289822025399'
  },
  {
    date: '2025-03-05',
    dateLabel: 'March 5, 2025',
    title: 'Sips & Insights: Achieve Beauty in Every Decade',
    city: 'Tequesta',
    summary: 'An overview of aesthetic treatment options for different stages of adult life.',
    eventbriteUrl: 'https://www.eventbrite.com/e/sips-insights-achieve-beauty-in-every-decade-tickets-1255893785119'
  },
  {
    date: '2025-02-19',
    dateLabel: 'February 19, 2025',
    title: 'Sips & Insights: Beautiful Faces & Healthy Hearts',
    city: 'Stuart',
    summary: 'A community evening about facial rejuvenation and wellness, with a focus on heart health.',
    eventbriteUrl: 'https://www.eventbrite.com/e/sips-insights-beautiful-faces-healthy-hearts-tickets-1244918527829'
  },
  {
    date: '2025-02-05',
    dateLabel: 'February 5, 2025',
    title: "Sips & Insights: RENU's Signature Solutions",
    city: 'Tequesta',
    summary: "An overview of RENU's signature approaches for common aesthetic concerns.",
    eventbriteUrl: 'https://www.eventbrite.com/e/sips-insights-renus-signature-solutions-tickets-1217046782689'
  },
  {
    date: '2024-12-04',
    dateLabel: 'December 4, 2024',
    title: 'Jingle & Mingle Market',
    city: 'Tequesta',
    summary: 'A holiday seminar followed by community shopping.',
    eventbriteUrl: 'https://www.eventbrite.com/e/jingle-mingle-market-tickets-1082393300499'
  },
  {
    date: '2024-11-06',
    dateLabel: 'November 6, 2024',
    title: "Sip & Insights: Don't Forget Your Neck!",
    city: 'Tequesta',
    summary: 'A seminar about caring for the skin on the neck and the nonsurgical options that may help.',
    eventbriteUrl: 'https://www.eventbrite.com/e/sip-insights-dont-forget-your-neck-tickets-1055038952909'
  },
  {
    date: '2024-10-16',
    dateLabel: 'October 16, 2024',
    title: 'Sip & Shop at a Local Boutique',
    city: 'Tequesta',
    summary: 'An evening of shopping, wine and learning about aesthetic treatments from the RENU team.',
    eventbriteUrl: 'https://www.eventbrite.com/e/sip-and-shop-rescheduled-date-tickets-1005162717747'
  },
  {
    date: '2024-09-25',
    dateLabel: 'September 25, 2024',
    title: 'Sip, Learn & Shop',
    city: 'Tequesta',
    summary: 'A community evening of learning and shopping with local women in business.',
    eventbriteUrl: 'https://www.eventbrite.com/e/sip-learn-shop-tickets-999329550587'
  },
  {
    date: '2024-07-25',
    dateLabel: 'July 25, 2024',
    title: 'Sip & Shop at a Local Boutique',
    city: 'Stuart',
    summary: 'An evening of shopping, wine and learning about aesthetic treatments from the RENU team.',
    eventbriteUrl: 'https://www.eventbrite.com/e/948982410937'
  },
  {
    date: '2024-05-08',
    dateLabel: 'May 8, 2024',
    title: 'Regenerative Aesthetics',
    city: 'Tequesta',
    summary: 'An educational conversation about trends in regenerative aesthetics.',
    eventbriteUrl: 'https://www.eventbrite.com/e/regenerative-aesthetics-tickets-887873873657'
  },
  {
    date: '2024-04-03',
    dateLabel: 'April 3, 2024',
    title: 'RENU Sip and Learn',
    city: 'Tequesta',
    summary: 'A seminar about nonsurgical approaches to lifting, rejuvenating and resurfacing the face.',
    eventbriteUrl: 'https://www.eventbrite.com/e/renu-sip-and-learn-tickets-871012871947'
  },
  {
    date: '2024-03-01',
    dateLabel: 'March 1, 2024',
    title: 'Fashion Night RENU',
    city: 'Tequesta',
    summary: 'An annual charity runway fashion evening.',
    eventbriteUrl: 'https://www.eventbrite.com/e/fashion-night-renu-tickets-795493130367'
  },
  {
    date: '2023-12-07',
    dateLabel: 'December 7, 2023',
    title: 'Season Kick Off',
    city: 'Stuart',
    summary: 'An open house celebrating the start of the season and welcoming a new team member.',
    eventbriteUrl: 'https://www.eventbrite.com/e/season-kick-off-tickets-759130097557'
  },
  {
    date: '2023-11-29',
    dateLabel: 'November 29, 2023',
    title: 'RENU Medical Aesthetics Sip N Learn',
    city: 'Tequesta',
    summary: "A relaxed evening to learn about RENU's treatments and meet the team.",
    eventbriteUrl: 'https://www.eventbrite.com/e/renu-medical-aesthetics-sip-n-learn-tickets-760793823807'
  }
];

export const EVENT_FAQS = [
  {
    q: 'How do I register for a RENU event?',
    a: 'Each announced event includes registration or ticket details. Join the invitation list to hear when the next event opens for registration.'
  },
  {
    q: 'Where are the seminars held?',
    a: 'Most seminars are held at the RENU Tequesta Theater, 304 Tequesta Drive, Suite 300, Tequesta, FL 33469, near Jupiter. We also hold events at RENU Stuart, 845 SE Osceola Street, Stuart, FL 34994. Each event listing shows its location.'
  },
  {
    q: 'Who leads the seminars?',
    a: 'Dr. Valerie Barrett, MD, who leads RENU Medical Aesthetics, hosts our educational seminars.'
  },
  {
    q: 'Do RENU events feature treatment packages?',
    a: 'Some events introduce curated treatment packages built around a shared goal. Package details are announced with the individual event, and treatment recommendations remain subject to consultation and candidacy.'
  },
  {
    q: 'How do I hear about the next seminar?',
    a: 'Join the event invitation list on this page, check back for new dates or call the Tequesta office at 561-406-6123.'
  }
];
