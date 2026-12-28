import type { BlogPost } from '@/sanity/lib/queries';

type CopyPart = string | { text: string; href: string };

function block(key: string, style: 'normal' | 'h2', parts: CopyPart[]) {
  const markDefs = parts.flatMap((part, index) => typeof part === 'string' ? [] : [{
    _key: `${key}-link-${index}`,
    _type: 'link',
    href: part.href
  }]);

  return {
    _key: key,
    _type: 'block',
    style,
    markDefs,
    children: parts.map((part, index) => ({
      _key: `${key}-span-${index}`,
      _type: 'span',
      text: typeof part === 'string' ? part : part.text,
      marks: typeof part === 'string' ? [] : [`${key}-link-${index}`]
    }))
  };
}

const p = (key: string, parts: CopyPart[]) => block(key, 'normal', parts);
const h2 = (key: string, text: string) => block(key, 'h2', [text]);

export const STATIC_BLOG_POSTS: BlogPost[] = [{
  _id: 'static-med-spa-treatments-before-season',
  slug: 'med-spa-treatments-before-season',
  title: 'Best Med Spa Treatments to Book Before Season in Palm Beach & Martin County',
  description: 'A practical, consultation-first guide to planning skin, injectable and facial treatments before a busy social season in Palm Beach and Martin County.',
  pubDate: '2026-12-21T18:45:00.000Z',
  _updatedAt: '2026-12-21T19:05:00.000Z',
  tags: ['Seasonal treatment planning', 'Palm Beach County', 'Martin County', 'Medical aesthetics'],
  draft: false,
  body: [
    p('intro-1', [
      'Season in Palm Beach and Martin County brings a fuller calendar: dinners, charity events, visiting family, professional gatherings and more time in photographs. The most useful way to prepare is not to chase a deadline or copy someone else’s treatment list. It is to start with the concerns you want to address, understand which options involve recovery or gradual change, and build a plan around your own event calendar.'
    ]),
    p('intro-2', [
      'At RENU, the consultation comes before the treatment choice. Your provider reviews your goals, treatment history, relevant health information and the areas you want to address. That conversation helps separate options that may fit your priorities from treatments that are unlikely to be useful for you. It also gives you a chance to discuss aftercare, sun exposure, travel and any important dates before you book.'
    ]),

    h2('timing-heading', 'How far ahead to book'),
    p('timing-1', [
      'Use RENU’s current treatment-page timing as a planning starting point: ',
      { text: 'Ultherapy', href: '/treatments/ultherapy/' },
      ' results build over about 4–12 weeks; ',
      { text: 'RENU Cool Laser', href: '/treatments/coollaser/' },
      ' involves about 3–5 days of downtime while results continue over 4–12 weeks; ',
      { text: 'lip filler', href: '/treatments/lips/' },
      ' settles over about 3–14 days; and the ',
      { text: 'Brow Lift', href: '/treatments/browlift/' },
      ' page lists about 2–3 days of downtime. For every other treatment—or if you are combining services—ask at your consultation. These are planning ranges, not guarantees; your provider should confirm timing for your health, treatment plan and event date.'
    ]),

    h2('goal-heading', 'Start with the result you want—not a treatment trend'),
    p('goal-1', [
      'A strong seasonal plan starts with a plain-language goal. You may be focused on loose-looking skin, facial volume, expression lines, rough texture, uneven tone, lip shape or a heavy-looking brow. Each concern points toward a different treatment category, and some patients are better served by a focused plan than by combining several services at once.'
    ]),
    p('goal-2', [
      'Bring photographs of how you normally look, not only inspiration images. Explain what bothers you in motion as well as at rest, and tell your provider which changes you do not want. Natural-looking treatment should be sized to your face and priorities. The purpose of the consultation is to make the plan more specific, not to add more procedures.'
    ]),

    h2('lifting-heading', 'For loose-looking skin and facial support'),
    p('lifting-1', [
      'Nonsurgical lifting and tightening options may be considered for concerns along the brow, jawline, neck or chest. These approaches do not replace surgery, and the right choice depends on the degree and location of the concern. RENU’s ',
      { text: 'focused-ultrasound skin-tightening overview', href: '/treatments/ultherapy/' },
      ' explains the areas evaluated during consultation, while the ',
      { text: 'nonsurgical treatment versus facelift guide', href: '/blog/ultherapy-vs-facelift/' },
      ' offers a practical framework for deciding when a surgical opinion may be more appropriate.'
    ]),
    p('lifting-2', [
      'Because changes from collagen-supporting treatments can develop gradually, your provider should help you set expectations without promising a calendar result. Ask what can reasonably change, what will not change, and how your baseline skin and anatomy affect the recommendation. If an important event is driving the consultation, share that date before choosing a plan.'
    ]),

    h2('volume-heading', 'For facial volume and contour'),
    p('volume-1', [
      'Injectable options can be used in different ways: some are selected for structure and definition, while others support gradual-looking volume changes. They are not interchangeable, and the appropriate product and placement depend on your facial assessment. RENU’s ',
      { text: 'collagen-supporting injectable overview', href: '/treatments/sculptra/' },
      ' explains the consultation focus without assuming a treatment schedule or a guaranteed outcome.'
    ]),
    p('volume-2', [
      'Injectable consultations and treatments at RENU are with Dr. Valerie Barrett. A conservative plan should account for facial balance, previous treatment and the areas you prefer to leave unchanged. If you have had injectable treatment elsewhere, bring any records you have so the assessment can begin with accurate information.'
    ]),

    h2('lines-heading', 'For expression lines'),
    p('lines-1', [
      'Prescription wrinkle-relaxing injectables are used for specific facial lines, but the options are measured differently and should not be compared unit for unit. The safest seasonal approach is an individualized assessment rather than choosing from a social-media result. RENU’s ',
      { text: 'wrinkle-relaxer comparison', href: '/blog/jupiter-and-stuart-residents-wonder-botox-vs-dysport-vs-xeomin/' },
      ' reviews the questions to discuss with Dr. Barrett, including treatment area, facial movement and the look you want to preserve.'
    ]),

    h2('surface-heading', 'For texture, tone and visible sun damage'),
    p('surface-1', [
      'Laser resurfacing may be considered for rough texture, uneven tone, fine lines, visible sun damage and the appearance of certain acne scars. Recovery and aftercare matter when you are planning around events, travel or outdoor activities, so review those details before scheduling. RENU’s ',
      { text: 'laser resurfacing overview', href: '/treatments/coollaser/' },
      ' and ',
      { text: 'patient results gallery', href: '/cool-peel-before-after/' },
      ' can help you prepare useful questions without treating photographs as a promise of outcome.'
    ]),
    p('surface-2', [
      'RENU’s laser services are performed by a laser technician with more than four years of experience who trained under Dr. Barrett. Your provider will review treatment-specific aftercare and sun protection based on the plan chosen for you. Follow those instructions rather than relying on a general online recovery schedule.'
    ]),

    h2('detail-heading', 'For lips or a heavy-looking brow'),
    p('detail-1', [
      'Lip treatment planning should begin with shape, proportion and definition—not a trend. Discuss the look you want, any prior filler and your event calendar during the consultation. The ',
      { text: 'lip-injection overview', href: '/treatments/lips/' },
      ' explains RENU’s conservative, face-specific approach.'
    ]),
    p('detail-2', [
      'A thread-based brow lift may be considered when a low or heavy-looking brow contributes to a tired appearance. It is a nonsurgical option and is not the same as a surgical brow lift. The ',
      { text: 'brow-lift consultation guide', href: '/treatments/browlift/' },
      ' outlines the concerns reviewed without assuming a thread brand, provider or combination treatment.'
    ]),

    h2('combine-heading', 'Build one coordinated plan'),
    p('combine-1', [
      'If more than one concern matters to you, ask which issue should be addressed first and whether the remaining concern should be reassessed afterward. A coordinated plan can reduce conflicting aftercare instructions and make it easier to understand what each treatment contributed. It also gives your provider a clearer view of how your skin and facial balance respond.'
    ]),
    p('combine-2', [
      'Use before-and-after photographs as conversation starters, not guarantees. Look for patients with a similar concern and viewing angle, and remember that lighting, expression and baseline anatomy affect comparisons. RENU’s ',
      { text: 'gallery', href: '/gallery/' },
      ' is most useful when paired with a consultation about your own starting point.'
    ]),

    h2('local-heading', 'Plan your consultation in Stuart or Tequesta'),
    p('local-1', [
      'RENU welcomes patients at its ',
      { text: 'Stuart location', href: '/locations/stuart/' },
      ' and ',
      { text: 'Tequesta location', href: '/locations/tequesta/' },
      ', including people visiting from Jupiter and nearby Palm Beach and Martin County communities. Bring your event calendar, treatment history and the questions that matter most to you.'
    ]),
    p('local-2', [
      'The best seasonal treatment is the one that fits your concern, health history, tolerance for recovery and desired level of change. ',
      { text: 'Book a RENU consultation', href: '/book' },
      ' to create a patient-specific plan before making treatment decisions.'
    ])
  ]
}, {
  _id: 'static-microneedling-vs-cool-laser',
  slug: 'microneedling-vs-cool-laser',
  title: 'Microneedling vs. Cool Laser in Stuart & Tequesta, FL',
  description: "Comparing microneedling and RENU Cool Laser resurfacing? Here's how they differ, what each focuses on, and how RENU helps you pick, in Stuart and Tequesta, FL.",
  pubDate: '2026-12-28T12:46:00.000Z',
  _updatedAt: '2026-12-28T12:46:00.000Z',
  tags: ['Microneedling', 'Cool Laser', 'Stuart', 'Tequesta'],
  draft: false,
  body: [
    p('compare-intro', [
      'Microneedling and RENU Cool Laser both address the appearance of skin texture, but they use different approaches. If you are comparing them for acne scars, enlarged-looking pores, uneven tone or fine lines, start by identifying the concern you most want to address. The name of a treatment alone does not determine whether it suits your skin. At a RENU consultation, your provider can compare the options against your individual goals and skin condition.'
    ]),
    h2('compare-approach', 'How are the two treatments different?'),
    p('compare-needling', [
      { text: 'Microneedling', href: '/treatments/microneedling/' },
      ' uses very fine needles to create controlled micro-injuries in the skin. This controlled response supports collagen rebuilding and may improve the appearance of texture concerns. The treatment plan is individualized to the area being treated, your skin condition and the goals you discuss during consultation.'
    ]),
    p('compare-laser', [
      { text: 'RENU Cool Laser', href: '/treatments/coollaser/' },
      ' is a laser resurfacing treatment. It delivers controlled laser energy to precise areas of the skin, encouraging cell turnover and the skin’s natural collagen response. The settings are customized to the patient’s skin, treatment area and goals. It is a different approach from microneedling, so the two should not be treated as interchangeable simply because both address texture.'
    ]),
    h2('compare-goals', 'Which skin concerns are you hoping to address?'),
    p('compare-needling-goals', [
      'RENU’s microneedling treatment information focuses on acne scars, enlarged-looking pores and uneven texture. If those concerns brought you to the site, look at which areas bother you most and how you would describe the changes you hope to see. A consultation helps determine whether microneedling is an appropriate option for the appearance of your skin. Individual results vary.'
    ]),
    p('compare-laser-goals', [
      'The Cool Laser treatment information focuses on uneven texture and tone, fine lines, wrinkles, visible sun damage and the appearance of certain acne scars. It lists the face, chest and décolleté, as well as selected areas of the body, as possible treatment areas. Your consultation determines which areas and settings may be appropriate for you. If uneven tone and texture are both priorities, explain which concern matters more to you.'
    ]),
    p('compare-overlap', [
      'There is an overlap in the concerns these treatments address. Acne scars or rough-looking texture alone do not tell you which one to choose. Bring a description of your main concern, any previous treatments you have had and the questions you want answered. Ask your provider what each option is intended to address and what it is not intended to change.'
    ]),
    h2('compare-recovery', 'What should you ask about recovery and aftercare?'),
    p('compare-recovery-1', [
      'Recovery considerations are part of choosing a treatment. Ask what to expect for your skin and what treatment-specific aftercare you would need to follow. RENU’s ',
      { text: 'laser resurfacing recovery guide', href: '/cool-peel-recovery-day-by-day/' },
      ' and ',
      { text: 'microneedling healing and warning-sign guide', href: '/microneedling-ruined-my-skin/' },
      ' offer context for the questions you can bring to your consultation. General reading does not replace the guidance given for your individual treatment.'
    ]),
    p('compare-recovery-2', [
      'RENU reviews active breakouts or a suspected skin infection before microneedling. Be open about your treatment history and relevant health information. Tell your provider if your skin has reacted unexpectedly to a previous treatment, and ask whom to contact with concerns afterward. Your provider can explain the proposed plan, expected benefits, alternatives and possible risks before you decide whether to proceed.'
    ]),
    h2('compare-provider', 'How does RENU help you choose?'),
    p('compare-provider-1', [
      'RENU Cool Laser is performed by a laser technician with over four years of experience who trained under Dr. Barrett. RENU compares your primary concern, your skin condition and recovery considerations before recommending an approach. Rather than selecting a procedure based on a photograph or a treatment trend, use the consultation to understand the options for your particular goals.'
    ]),
    p('compare-provider-2', [
      'Useful questions include: What concerns does this option address? How does the approach differ from the alternative? Is my skin an appropriate candidate? What risks and alternatives should I understand? Which aftercare instructions apply to my proposed plan? You do not have to make a treatment decision before your questions have been answered.'
    ]),
    h2('compare-local', 'Discuss your options in Stuart or Tequesta'),
    p('compare-local-1', [
      'RENU Medical Aesthetics offers consultations at its ',
      { text: 'Stuart clinic', href: '/locations/stuart/' },
      ' and ',
      { text: 'Tequesta clinic near Jupiter', href: '/locations/tequesta/' },
      '. Whether you are considering microneedling or laser resurfacing, you can bring the same list of concerns and questions to either location. Review the individual treatment pages to get familiar with the options, then discuss which approach fits your skin and goals.'
    ]),
    p('compare-local-2', [
      { text: 'Book a consultation at RENU', href: '/book' },
      ' to talk through your options, understand the proposed plan and make an informed choice about your skin.'
    ])
  ]
}];
