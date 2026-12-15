import { listToSentence } from './taxonomy';

// Shared defaults for treatment detail pages — used when a treatment's own
// Markdown frontmatter doesn't override visitSteps/faqs/beforeAfters. Kept
// as code (not CMS-editable) for now since these apply site-wide; could
// become a Decap "settings" singleton later if the client wants to edit
// this copy without a developer.

export const DEFAULT_VISIT_STEPS = [
  { text: "Your consultation begins with a review of your goals, treatment history, relevant health information and the areas you want to address." },
  { text: "Your RENU provider explains the proposed plan, expected benefits, alternatives and possible risks before treatment." },
  { text: "If you choose to proceed, the team prepares you and performs the treatment according to your personalized plan." },
  { text: "You receive treatment-specific aftercare and follow-up guidance before you leave." }
];

export const DEFAULT_FAQS = [
  { q: "Will my results look natural?", a: "RENU plans treatments around your anatomy, goals and comfort level. The aim is a balanced, natural-looking change, although individual results vary." },
  { q: "Does treatment hurt?", a: "Comfort varies by treatment and by patient. Your provider will explain what the treatment typically feels like and which comfort measures may be appropriate." },
  { q: "How soon can I go back to work?", a: "Downtime depends on the treatment and your individual response. Review the downtime estimate above and discuss your schedule during the consultation." },
  { q: "What does it cost?", a: "Pricing depends on units, syringes or sessions, so it's quoted at consultation. Financing is available." }
];

export const DEFAULT_BEFORE_AFTERS = [
  { patient: "Patient A", timeframe: "6 weeks apart" },
  { patient: "Patient B", timeframe: "3 months apart" },
  { patient: "Patient C", timeframe: "8 months apart" },
  { patient: "Patient D", timeframe: "1 year apart" }
];

// Generated from the treatment's own fields rather than hand-written per
// treatment — same "usable default, not a labeled placeholder" approach as
// DEFAULT_FAQS/DEFAULT_VISIT_STEPS above. Real, treatment-specific copy for
// these four sections is Sanity content to be authored later; this keeps
// every treatment page functional and non-generic-looking until then.
//
// Any section written for the treatment in Sanity (whatItIs, howItWorks,
// howItHelps, treatableAreas) replaces its generated default.
export function getDefaultAccordions(treatment: {
  name: string; slug?: string; areas: readonly string[]; techs: readonly string[]; concerns: readonly string[]; blurb: string;
  whatItIs?: string; howItWorks?: string; howItHelps?: string; treatableAreas?: string;
}) {
  const areaLower = listToSentence(treatment.areas).toLowerCase();
  const concernLower = listToSentence(treatment.concerns).toLowerCase();
  const tech = treatment.techs[0].toLowerCase();
  const laserTechnicianSlugs = new Set(['coollaser', 'tightening', 'ultherapy']);
  const providerCopy = treatment.slug && laserTechnicianSlugs.has(treatment.slug)
    ? ' Each treatment is performed by a laser technician with over four years of experience who trained under Dr. Barrett.'
    : '';
  return [
    { q: "What it is", a: treatment.whatItIs || `${treatment.name} is a ${tech}-based option used to address ${concernLower}. It is offered at RENU in Stuart and Tequesta, and a consultation determines whether it fits your goals.${providerCopy}` },
    { q: "How it works", a: treatment.howItWorks || treatment.blurb },
    { q: "How it helps", a: treatment.howItHelps || `${treatment.name} may be considered for ${concernLower}. The plan is tailored to your anatomy and goals, and individual results vary.` },
    { q: "Treatable areas", a: treatment.treatableAreas || `Most commonly used for ${areaLower} concerns. Your RENU provider will confirm which areas and approach are appropriate at your consultation.` }
  ];
}
