import type { Treatment } from '@/sanity/lib/queries';

type TreatmentInfo = Pick<Treatment, 'slug' | 'name' | 'blurb'>;

// Short summaries for treatment cards and search results. The clinical
// details on each treatment page are managed separately in Sanity.
const COPY: Partial<Record<string, { searchName: string; summary: string; metaDescription?: string; technician?: true }>> = {
  botox: {
    searchName: 'Botox® for Facial Lines',
    summary: 'Botox® is a prescription injectable that softens forehead lines, frown lines and crow’s feet. Offered by Dr. Valerie Barrett, MD at RENU in Stuart and Tequesta, FL.',
    metaDescription: 'Botox® for forehead lines, frown lines and crow’s feet, personally performed by Dr. Valerie Barrett in Stuart and Tequesta, FL.'
  },
  browlift: {
    searchName: 'Nonsurgical Brow Lift',
    summary: 'Learn about RENU’s thread-based brow lift and what to ask during a consultation.',
    metaDescription: 'Explore a thread-based brow lift at RENU in Stuart and Tequesta, FL, with a personalized consultation for brow position and facial balance.'
  },
  buttlift: {
    searchName: 'Nonsurgical Butt Lift',
    summary: 'Discuss your shape and contour goals at a nonsurgical butt lift consultation.',
    metaDescription: 'Explore a nonsurgical butt lift consultation at RENU in Stuart and Tequesta, FL, with a plan tailored to your shape and contour goals.'
  },
  coollaser: {
    searchName: 'Cool Laser Skin Resurfacing',
    summary: 'RENU Cool Laser is a laser resurfacing treatment for uneven texture and tone, fine lines and sun damage, with about 3–5 days of downtime. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Cool Laser resurfacing in Stuart and Tequesta, performed by a laser technician with over four years of experience who trained under Dr. Barrett.',
    technician: true
  },
  dysport: {
    searchName: 'Dysport® Injections',
    summary: 'Explore Dysport® for expression lines and see what to expect at a RENU visit.',
    metaDescription: 'Dysport® for glabellar frown lines, personally performed by Dr. Valerie Barrett in Stuart and Tequesta, FL.'
  },
  hair: {
    searchName: 'Hair Restoration',
    summary: 'Discuss hair restoration options for thinning at the part or temples.',
    metaDescription: 'Explore hair restoration options for thinning at the part or temples at RENU in Stuart and Tequesta, FL. Start with a personalized consultation.'
  },
  kybella: {
    searchName: 'Kybella® for Under-Chin Fat',
    summary: 'Learn about Kybella® for fullness under the chin and what to discuss with your provider.',
    metaDescription: 'Kybella® for under-chin fullness, personally performed by Dr. Valerie Barrett at RENU in Stuart and Tequesta, FL.'
  },
  lips: {
    searchName: 'Lip Filler & Injections',
    summary: 'Lip filler at RENU adds shape, volume and definition with a natural-looking result. Results show in 3–14 days and last about 3–12 months. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Natural-looking lip filler for shape, volume and definition, personally performed by Dr. Valerie Barrett in Stuart and Tequesta, FL.'
  },
  lyft: {
    searchName: 'Restylane® Lyft Filler',
    summary: 'Learn about Restylane® Lyft for cheek volume and definition.',
    metaDescription: 'Restylane® Lyft consultations for cheek volume and facial definition, personally performed by Dr. Barrett in Stuart and Tequesta, FL.'
  },
  microneedling: {
    searchName: 'Microneedling for Acne Scars & Texture',
    summary: 'Microneedling supports collagen rebuilding to improve the appearance of acne scars, pores and uneven texture. Optional exosomes. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Microneedling at RENU to improve the appearance of acne scars, enlarged pores and uneven texture, with optional exosomes. Stuart and Tequesta, FL.'
  },
  necklift: {
    searchName: 'Nonsurgical Neck Lift',
    summary: 'Learn about RENU’s nonsurgical options for neck banding and loose skin.',
    metaDescription: 'Explore nonsurgical neck lift options for banding, laxity and early jowls at RENU in Stuart and Tequesta, FL.'
  },
  plasmapen: {
    searchName: 'Plasma Pen',
    summary: 'Learn what to discuss at a Plasma Pen consultation, including skin concerns and recovery.',
    metaDescription: 'Explore Plasma Pen for thin, crepey skin and learn what to expect during consultation and recovery at RENU in Stuart and Tequesta, FL.'
  },
  radiesse: {
    searchName: 'Radiesse® for Jawline, Lower Face & Hands',
    summary: 'Learn about Radiesse®, a calcium-based filler used for facial contouring.',
    metaDescription: 'Radiesse® is a calcium-based biostimulating filler for jawline, lower-face contour and hand rejuvenation, performed by Dr. Barrett in Stuart and Tequesta, FL.'
  },
  renulift: {
    searchName: 'RENUlift™ Nonsurgical Lift',
    summary: 'Explore RENU’s signature nonsurgical lift for midface concerns.',
    metaDescription: 'Explore RENUlift™, RENU’s signature thread-based nonsurgical lift, with personalized consultations in Stuart and Tequesta, FL.'
  },
  restylane: {
    searchName: 'Restylane® Dermal Fillers',
    summary: 'Compare Restylane® filler options for facial volume and definition.',
    metaDescription: 'Restylane® dermal filler consultations for facial volume and definition, personally performed by Dr. Barrett in Stuart and Tequesta, FL.'
  },
  sculptra: {
    searchName: 'Sculptra® Collagen Stimulator',
    summary: 'Sculptra® supports collagen rebuilding for gradual, natural-looking volume in the face and body. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Sculptra® is a biostimulating injectable for gradual, natural-looking volume, performed by Dr. Barrett in Stuart and Tequesta, FL.'
  },
  tightening: {
    searchName: 'Body Skin Tightening',
    summary: 'Explore energy-based skin tightening for loose skin after weight changes.',
    metaDescription: 'Body skin tightening in Stuart and Tequesta, performed by a laser technician with over four years of experience who trained under Dr. Barrett.',
    technician: true
  },
  ultherapy: {
    searchName: 'Ultherapy® Skin Tightening',
    summary: 'Learn about Ultherapy®, which uses focused ultrasound for skin tightening.',
    metaDescription: 'Ultherapy® in Stuart and Tequesta, performed by a laser technician with over four years of experience who trained under Dr. Barrett.',
    technician: true
  },
  xeomin: {
    searchName: 'Xeomin® for Facial Lines',
    summary: 'Learn about Xeomin®, an injectable treatment for upper facial lines.',
    metaDescription: 'Xeomin® for upper facial lines, personally performed by Dr. Valerie Barrett in Stuart and Tequesta, FL.'
  }
};

const TECHNICIAN_CREDIT = 'performed by a laser technician with over four years of experience who trained under Dr. Barrett';

export function treatmentSummary(treatment: TreatmentInfo) {
  return COPY[treatment.slug]?.summary ?? treatment.blurb;
}

export function treatmentSearchCopy(treatment: TreatmentInfo) {
  const copy = COPY[treatment.slug];
  const name = copy?.searchName ?? treatment.name;
  return {
    title: `${name} in Stuart & Tequesta, FL | RENU`,
    description: copy?.metaDescription ?? (copy?.technician
      ? `${name} in Stuart and Tequesta, near Jupiter, FL, ${TECHNICIAN_CREDIT}.`
      : `${treatmentSummary(treatment)} Visit RENU in Stuart or Tequesta, FL, near Jupiter and Palm Beach Gardens.`)
  };
}
