export type TreatmentCopyPart = {
  text: string;
  href?: string;
};

export type TreatmentBodySection = {
  heading: string;
  paragraphs: TreatmentCopyPart[][];
};

type TreatmentPageOverride = {
  facts?: {
    resultsShow?: string;
    lasts?: string;
  };
  body?: TreatmentBodySection[];
  faqs?: { q: string; a: string }[];
};

const UNCONFIRMED_RESULT_FACTS = {
  resultsShow: 'Discussed at consult',
  lasts: 'Varies by patient'
} as const;

// These overrides replace template-derived claims with conservative copy.
// They intentionally avoid unconfirmed treatment combinations, brands,
// provider assignments, timing, longevity and session counts.
export const TREATMENT_PAGE_OVERRIDES: Partial<Record<string, TreatmentPageOverride>> = {
  microneedling: {
    facts: UNCONFIRMED_RESULT_FACTS
  },
  sculptra: {
    facts: UNCONFIRMED_RESULT_FACTS
  },
  radiesse: {
    facts: UNCONFIRMED_RESULT_FACTS
  },
  necklift: {
    facts: UNCONFIRMED_RESULT_FACTS,
    body: [
      {
        heading: 'A nonsurgical plan for the neck and jawline',
        paragraphs: [[
          { text: 'RENU’s neck lift is a combined, nonsurgical approach for the visible changes that can develop along the neck and lower face. The exact plan is selected during a consultation, so no single treatment combination is assumed for every patient.' }
        ]]
      },
      {
        heading: 'Concerns reviewed during consultation',
        paragraphs: [[
          { text: 'The consultation focuses on loose-looking neck skin, visible neck banding and the beginnings of a jowl. Your anatomy, goals and treatment history are reviewed before any recommendation is made.' }
        ]]
      },
      {
        heading: 'Nonsurgical treatment or surgery?',
        paragraphs: [[
          { text: 'A nonsurgical neck lift is not the same as a surgical neck lift. If your concerns fall outside what a nonsurgical plan can reasonably address, the appropriate next step may be an evaluation with a qualified surgeon. Read RENU’s guide to ', },
          { text: 'nonsurgical treatment versus a facelift', href: '/blog/ultherapy-vs-facelift/' },
          { text: ' for a practical overview of that decision.' }
        ]]
      },
      {
        heading: 'See RENU patient results',
        paragraphs: [[
          { text: 'Review the ', },
          { text: 'neck-treatment before-and-after gallery', href: '#before-after-results' },
          { text: ' and use a consultation to discuss which concerns are most relevant to you. RENU welcomes patients at its ', },
          { text: 'Stuart location', href: '/locations/stuart/' },
          { text: ' and ', },
          { text: 'Tequesta location', href: '/locations/tequesta/' },
          { text: '.' }
        ]]
      }
    ],
    faqs: [
      {
        q: 'What is RENU’s nonsurgical neck lift?',
        a: 'It is a personalized, nonsurgical plan for neck banding, loose-looking skin and early jowls. The specific approach is selected during consultation rather than assumed in advance.'
      },
      {
        q: 'What concerns are reviewed at a neck lift consultation?',
        a: 'RENU reviews neck banding, skin laxity and early jowls along with your anatomy, goals and treatment history.'
      },
      {
        q: 'Is a nonsurgical neck lift the same as surgery?',
        a: 'No. A nonsurgical plan does not replace a surgical neck lift. Your consultation helps determine whether a nonsurgical approach fits your concerns or whether a surgical evaluation would be more appropriate.'
      },
      {
        q: 'Where can I book a neck lift consultation?',
        a: 'RENU offers consultations at its Stuart and Tequesta, Florida locations.'
      }
    ]
  },
  browlift: {
    facts: UNCONFIRMED_RESULT_FACTS,
    body: [
      {
        heading: 'What a thread-based brow lift is',
        paragraphs: [[
          { text: 'RENU’s brow lift is a thread-based, nonsurgical approach intended to create a subtle lift for a low or heavy-looking brow. The goal is a more rested appearance while keeping the plan proportionate to your facial features.' }
        ]]
      },
      {
        heading: 'What it can address',
        paragraphs: [[
          { text: 'A consultation looks at brow position, facial balance and the areas contributing to a tired or heavy appearance. The recommended approach is individualized instead of based on a trend or a standard template.' }
        ]]
      },
      {
        heading: 'A personalized consultation comes first',
        paragraphs: [[
          { text: 'Thread placement, treatment suitability and alternatives are reviewed before you decide whether to proceed. RENU does not assume a particular thread brand, provider or combination treatment without confirming the plan for you.' }
        ]]
      },
      {
        heading: 'Book in Stuart or Tequesta',
        paragraphs: [[
          { text: 'Brow lift consultations are available at RENU’s ', },
          { text: 'Stuart location', href: '/locations/stuart/' },
          { text: ' and ', },
          { text: 'Tequesta location', href: '/locations/tequesta/' },
          { text: '. Patients also visit RENU from Jupiter, Palm Beach Gardens, Port St. Lucie, Hobe Sound, Palm City and Jensen Beach.' }
        ]]
      }
    ],
    faqs: [
      {
        q: 'What is a thread-based brow lift?',
        a: 'It is a nonsurgical approach that uses threads to create a subtle physical lift for a low or heavy-looking brow. A consultation determines whether it fits your anatomy and goals.'
      },
      {
        q: 'What concerns can a brow lift consultation address?',
        a: 'The consultation reviews brow position, facial balance and a tired or heavy-looking appearance.'
      },
      {
        q: 'Is a thread brow lift the same as a surgical brow lift?',
        a: 'No. It is a nonsurgical option and does not replace a surgical brow lift. Your consultation helps determine which type of evaluation is appropriate for your concerns.'
      },
      {
        q: 'Where can I book a brow lift consultation?',
        a: 'RENU offers brow lift consultations at its Stuart and Tequesta, Florida locations.'
      }
    ]
  }
};
