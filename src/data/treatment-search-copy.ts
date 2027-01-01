import type { Treatment } from '@/sanity/lib/queries';

type TreatmentInfo = Pick<Treatment, 'slug' | 'name' | 'blurb'>;

// Short summaries for treatment cards and search results. The clinical
// details on each treatment page are managed separately in Sanity.
const COPY: Partial<Record<string, { searchName: string; summary: string; metaDescription?: string; technician?: true }>> = {
  botox: {
    searchName: 'Botox®',
    summary: 'Botox® is a prescription injectable that softens forehead lines, frown lines and crow’s feet. Offered by Dr. Valerie Barrett, MD at RENU in Stuart and Tequesta, FL.',
    metaDescription: 'Botox® for forehead lines, frown lines and crow’s feet, personally performed by Dr. Valerie Barrett in Stuart and Tequesta, FL.'
  },
  browlift: {
    searchName: 'Non-Surgical Thread Brow Lift',
    summary: 'A few millimetres of brow lift changes how awake your whole face reads.',
    metaDescription: 'A thread-based, non-surgical brow lift at RENU to lift a heavy or low brow for a more rested look. Stuart and Tequesta, FL.'
  },
  buttlift: {
    searchName: 'Nonsurgical Butt Lift',
    summary: 'Discuss your shape and contour goals at a nonsurgical butt lift consultation.',
    metaDescription: 'Explore a nonsurgical butt lift consultation at RENU in Stuart and Tequesta, FL, with a plan tailored to your shape and contour goals.'
  },
  coollaser: {
    searchName: 'Cool Laser Skin Resurfacing',
    summary: 'RENU Cool Laser is a laser resurfacing treatment for uneven texture and tone, fine lines and sun damage, with about 3–5 days of downtime. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Explore laser skin resurfacing in Stuart and at our Tequesta clinic near Jupiter. Treatments are performed by a laser technician trained under Dr. Barrett.',
    technician: true
  },
  dysport: {
    searchName: 'Dysport® Injections',
    summary: 'Dysport® is a prescription injectable for frown lines between the brows. Offered by Dr. Valerie Barrett, MD at RENU in Stuart and Tequesta, FL.',
    metaDescription: 'Dysport® for frown lines between the brows, personally performed by Dr. Valerie Barrett at RENU in Stuart and Tequesta, FL.'
  },
  hair: {
    searchName: 'Hair Restoration',
    summary: 'Discuss hair restoration options for thinning at the part or temples.',
    metaDescription: 'Explore hair restoration options for thinning at the part or temples at RENU in Stuart and Tequesta, FL. Start with a personalized consultation.'
  },
  kybella: {
    searchName: 'Kybella® for Under-Chin Fullness',
    summary: 'A prescription injectable for moderate to severe fullness under the chin in adults, personally performed by Dr. Valerie Barrett in Stuart and Tequesta, FL.',
    metaDescription: 'Kybella® for under-chin fullness, personally performed by Dr. Valerie Barrett at RENU in Stuart and Tequesta, FL.'
  },
  lips: {
    searchName: 'Lip Filler & Injections',
    summary: 'Lip filler at RENU adds shape, volume and definition with a natural-looking result. Results show in 3–14 days and last about 3–12 months. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Natural-looking lip filler for shape, volume and definition, personally performed by Dr. Valerie Barrett in Stuart and Tequesta, FL.'
  },
  lyft: {
    searchName: 'Restylane® Lyft Filler',
    summary: 'A firmer hyaluronic acid filler option for selected cheek-volume and definition goals. Consultations with Dr. Valerie Barrett in Stuart and Tequesta, FL.',
    metaDescription: 'Restylane® Lyft consultations for cheek volume and facial definition, personally performed by Dr. Barrett in Stuart and Tequesta, FL.'
  },
  microneedling: {
    searchName: 'Microneedling for Acne Scars & Texture',
    summary: 'Microneedling supports collagen rebuilding to improve the appearance of acne scars, pores and uneven texture. Optional exosomes. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Microneedling at RENU to improve the appearance of acne scars, enlarged pores and uneven texture, with optional exosomes. Stuart and Tequesta, FL.'
  },
  necklift: {
    searchName: 'Non-Surgical Neck Lift',
    summary: 'A combined protocol for banding, laxity and the beginnings of a jowl.',
    metaDescription: 'RENU’s non-surgical neck lift consultation addresses loose skin, neck bands and early jowls in Stuart and Tequesta, FL.'
  },
  plasmapen: {
    searchName: 'Plasma Pen',
    summary: 'Plasma energy is used to address thin, crepey skin on areas such as the eyelids, upper lip and neck. Consultations in Stuart and Tequesta, FL.',
    metaDescription: 'Explore Plasma Pen for thin, crepey skin and learn what to expect during consultation and recovery at RENU in Stuart and Tequesta, FL.'
  },
  radiesse: {
    searchName: 'Radiesse® for Jawline, Lower Face & Hands',
    summary: 'Calcium-based biostimulator that tightens as it fills — jawline and lower face.',
    metaDescription: 'Radiesse® is a calcium-based biostimulating filler for jawline, lower-face contour and hand rejuvenation, performed by Dr. Barrett in Stuart and Tequesta, FL.'
  },
  renulift: {
    searchName: 'RENUlift™ Thread Lift',
    summary: 'A non-surgical thread lift that repositions the midface, with no incisions.',
    metaDescription: 'RENUlift™ is RENU’s non-surgical thread lift for sagging skin and jowls, with no incisions. Consultations in Stuart and Tequesta, FL.'
  },
  restylane: {
    searchName: 'Restylane® Dermal Fillers',
    summary: 'Hyaluronic acid filler options for facial volume, folds and definition. Consultations with Dr. Valerie Barrett in Stuart and Tequesta, FL.',
    metaDescription: 'Restylane® dermal filler consultations for facial volume and definition, personally performed by Dr. Barrett in Stuart and Tequesta, FL.'
  },
  sculptra: {
    searchName: 'Sculptra® Collagen Stimulator',
    summary: 'Sculptra® supports collagen rebuilding for gradual, natural-looking volume in the face and body. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Sculptra® is a biostimulating injectable for gradual, natural-looking volume, performed by Dr. Barrett in Stuart and Tequesta, FL.'
  },
  tightening: {
    searchName: 'Body Skin Tightening',
    summary: 'Energy-based skin tightening consultations for loose skin after weight changes in Stuart and Tequesta, FL.',
    metaDescription: 'Body skin tightening in Stuart and Tequesta, performed by a laser technician with over four years of experience who trained under Dr. Barrett.',
    technician: true
  },
  ultherapy: {
    searchName: 'Ultherapy® Skin Tightening',
    summary: 'Focused ultrasound skin tightening for the face, chest and décolleté. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Ultherapy® skin tightening in Stuart and Tequesta, near Jupiter, by a laser technician trained under Dr. Barrett. Explore treatment and book a consultation.',
    technician: true
  },
  xeomin: {
    searchName: 'Xeomin® for Facial Lines',
    summary: 'Xeomin® is a prescription injectable for frown lines, forehead lines and crow’s feet. Offered by Dr. Valerie Barrett, MD at RENU in Stuart and Tequesta, FL.',
    metaDescription: 'Xeomin® for frown lines, forehead lines and crow’s feet, personally performed by Dr. Valerie Barrett at RENU in Stuart and Tequesta, FL.'
  }
};

const TECHNICIAN_CREDIT = 'performed by a laser technician with over four years of experience who trained under Dr. Barrett';

export function treatmentSummary(treatment: TreatmentInfo) {
  return COPY[treatment.slug]?.summary ?? treatment.blurb;
}

export function treatmentLinkName(treatment: TreatmentInfo) {
  return COPY[treatment.slug]?.searchName ?? treatment.name;
}

export function treatmentSearchCopy(treatment: TreatmentInfo) {
  const copy = COPY[treatment.slug];
  const name = treatmentLinkName(treatment);
  return {
    title: treatment.slug === 'ultherapy'
      ? 'Ultherapy® in Stuart & Tequesta, FL, near Jupiter | RENU'
      : treatment.slug === 'coollaser'
        ? 'Cool Laser Resurfacing in Stuart & Tequesta, near Jupiter | RENU'
        : `${name} in Stuart & Tequesta, FL | RENU`,
    description: copy?.metaDescription ?? (copy?.technician
      ? `${name} in Stuart and Tequesta, near Jupiter, FL, ${TECHNICIAN_CREDIT}.`
      : `${treatmentSummary(treatment)} Visit RENU in Stuart or Tequesta, FL, near Jupiter and Palm Beach Gardens.`)
  };
}
