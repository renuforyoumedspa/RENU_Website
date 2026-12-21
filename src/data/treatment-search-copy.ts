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
    summary: 'Learn about RENU’s thread-based brow lift and what to ask during a consultation.'
  },
  buttlift: {
    searchName: 'Nonsurgical Butt Lift',
    summary: 'Discuss your shape and contour goals at a nonsurgical butt lift consultation.'
  },
  coollaser: {
    searchName: 'Cool Laser Skin Resurfacing',
    summary: 'RENU Cool Laser is a laser resurfacing treatment for uneven texture and tone, fine lines and sun damage, with about 3–5 days of downtime. Offered in Stuart and Tequesta, FL.',
    metaDescription: 'Cool Laser resurfacing in Stuart and Tequesta, performed by a laser technician with over four years of experience who trained under Dr. Barrett.',
    technician: true
  },
  dysport: {
    searchName: 'Dysport® Injections',
    summary: 'Explore Dysport® for expression lines and see what to expect at a RENU visit.'
  },
  hair: {
    searchName: 'Hair Restoration',
    summary: 'Discuss hair restoration options for thinning at the part or temples.'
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
    summary: 'Learn about Restylane® Lyft for cheek volume and definition.'
  },
  microneedling: {
    searchName: 'Microneedling',
    summary: 'Explore microneedling for uneven skin texture and the appearance of acne scars.'
  },
  necklift: {
    searchName: 'Nonsurgical Neck Lift',
    summary: 'Learn about RENU’s nonsurgical options for neck banding and loose skin.'
  },
  plasmapen: {
    searchName: 'Plasma Pen',
    summary: 'Learn what to discuss at a Plasma Pen consultation, including skin concerns and recovery.',
    metaDescription: 'Explore Plasma Pen for thin, crepey skin and learn what to expect during consultation and recovery at RENU in Stuart and Tequesta, FL.'
  },
  radiesse: {
    searchName: 'Radiesse® Filler',
    summary: 'Learn about Radiesse®, a calcium-based filler used for facial contouring.'
  },
  renulift: {
    searchName: 'RENUlift™ Nonsurgical Lift',
    summary: 'Explore RENU’s signature nonsurgical lift for midface concerns.'
  },
  restylane: {
    searchName: 'Restylane® Dermal Fillers',
    summary: 'Compare Restylane® filler options for facial volume and definition.'
  },
  sculptra: {
    searchName: 'Sculptra®',
    summary: 'Explore Sculptra®, a biostimulating filler, and discuss your goals at a consultation.'
  },
  tightening: {
    searchName: 'Body Skin Tightening',
    summary: 'Explore energy-based skin tightening for loose skin after weight changes.',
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
    summary: 'Learn about Xeomin®, an injectable treatment for upper facial lines.'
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
