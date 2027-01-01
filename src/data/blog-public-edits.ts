import type { BlogPost } from '@/sanity/lib/queries';

// Targeted public editorial edits for the legacy CMS articles. Preserve the
// original records, media, provider attribution and URL; a newer CMS edit
// supersedes this release so clinician-approved future edits are not masked.
const EDITED_AT = '2026-12-29T13:30:00Z';
const CONSULTATION_EDITS_AT = '2027-01-01T09:06:00Z';
const LASER_RESULTS_SLUG = 'cool-peel-before-after';
const ULTHERAPY_COMPARISON_SLUG = 'ultherapy-vs-facelift';
const JUPITER_CONTACT_EDITED_AT = '2026-12-31T13:45:00Z';
const JUPITER_ULTHERAPY_SLUG = 'jupiter-residents-ask-where-can-ultherapy-be-performed';
const BOTOX_PATH = '/treatments/botox/';
const DURATION_SLUG = 'how-long-does-botox-last';
const NECK_GUIDE_SLUG = 'best-non-surgical-treatment-sagging-neck-jowls';
const LINKED_POSTS: Record<string, string> = {
  'jupiter-residents-ask-is-botox-safe': 'kz6',
  'tequesta-residents-ask-does-botox-effectively-treat-migraines': 'k2aa',
  'baby-botox-is-popular-pre-juventation-among-millenials': 'k5b'
};

type Part = string | { text: string; href?: string; emphasis?: boolean };

function block(key: string, parts: Part[], style = 'normal') {
  return {
    _key: key, _type: 'block', style,
    markDefs: parts.flatMap((part, i) => typeof part !== 'string' && part.href
      ? [{ _type: 'link', _key: `${key}-link-${i}`, href: part.href }] : []),
    children: parts.map((part, i) => ({
      _type: 'span', _key: `${key}-span-${i}`,
      text: typeof part === 'string' ? part : part.text,
      marks: typeof part === 'string' ? [] : part.href ? [`${key}-link-${i}`] : part.emphasis ? ['em'] : []
    }))
  };
}

const durationReplacements: Record<string, ReturnType<typeof block>> = {
  ktj: block('ktj', [
    'Botox® is a prescription product derived from a toxin produced by the bacterium ',
    { text: 'Clostridium botulinum', emphasis: true },
    '. Related prescription products are not interchangeable and their units differ. ',
    { text: 'Compare the options', href: '/blog/jupiter-and-stuart-residents-wonder-botox-vs-dysport-vs-xeomin/' },
    ', or learn about ', { text: 'Botox in Stuart & Tequesta', href: BOTOX_PATH }, '.'
  ]),
  ktn: block('ktn', ['Botox interferes with nerve signals to the targeted muscles, reducing muscle activity and softening the appearance of certain expression lines.']),
  ktr: block('ktr', ['Botox is administered by injection into selected muscles. Dr. Barrett discusses the procedure and what to expect with you at your consultation.']),
  ktv: block('ktv', ['Ask Dr. Barrett what to expect from your individualized treatment plan and how to assess your results.']),
  ku0: block('ku0', ['Dr. Barrett can discuss what to expect for the areas you are considering and how your results will be evaluated.']),
  ku4: block('ku4', ['Bruising, headache and eyelid drooping can occur. Discuss possible risks and your personalized aftercare instructions with Dr. Barrett. Seek urgent medical help for difficulty swallowing or breathing.']),
  kua: block('kua', ['Dr. Barrett reviews your goals, facial movement, treatment history and the areas you want to address before recommending a follow-up plan.']),
  kue: block('kue', ['Aesthetic care is only one part of caring for your skin and wellbeing. Other aspects of self-care include:']),
  kuv: block('kuv', [
    'Questions? ', { text: 'Book a consult', href: '/book/' },
    ' in ', { text: 'Stuart', href: '/locations/stuart/' },
    ' or ', { text: 'Tequesta', href: '/locations/tequesta/' },
    ', or call (772) 266-4450 (Stuart) or (561) 406-6123 (Tequesta).'
  ])
};

export function applyBlogPublicEdits(post: BlogPost): BlogPost {
  // The medical discussion, images and attribution stay intact. Add a
  // location-specific next step to these existing patient guides.
  if (post.slug === LASER_RESULTS_SLUG || post.slug === ULTHERAPY_COMPARISON_SLUG) {
    if (post._updatedAt && Date.parse(post._updatedAt) > Date.parse(CONSULTATION_EDITS_AT)) return post;
    const body = Array.isArray(post.body) ? post.body : undefined;
    if (!body) return { ...post, _updatedAt: CONSULTATION_EDITS_AT };
    const isLaserResults = post.slug === LASER_RESULTS_SLUG;
    const anchor = isLaserResults ? 'restore48' : 'uvf-27';
    if (!body.some((item) => item?._key === anchor)) return post;
    const nextStep = isLaserResults ? [
      block('renu-laser-consult-heading', ['Considering laser resurfacing?'], 'h2'),
      block('renu-laser-consult', [
        'If you are looking at these photographs to decide what to ask about at your consultation, read our ',
        { text: 'laser skin resurfacing treatment page', href: '/treatments/coollaser/' },
        '. Coming from Jupiter? Our ', { text: 'Tequesta clinic', href: '/locations/tequesta/' },
        ' is on Tequesta Drive. ', { text: 'Call 561-406-6123', href: 'tel:+15614066123' },
        ' or ', { text: 'book a consultation', href: '/book/' },
        '. You can also visit our ', { text: 'Stuart clinic', href: '/locations/stuart/' }, '.'
      ])
    ] : [
      block('renu-ultherapy-consult-location', [
        'If you are visiting from Jupiter, see our ', { text: 'Tequesta clinic', href: '/locations/tequesta/' },
        ' for directions or ', { text: 'call 561-406-6123', href: 'tel:+15614066123' },
        '. Our ', { text: 'Stuart clinic', href: '/locations/stuart/' }, ' is also available.'
      ])
    ];
    return {
      ...post, _updatedAt: CONSULTATION_EDITS_AT,
      body: body.flatMap((item) => item?._key === anchor ? [item, ...nextStep] : [item])
    };
  }
  if (post.slug === JUPITER_ULTHERAPY_SLUG) {
    if (post._updatedAt && Date.parse(post._updatedAt) > Date.parse(JUPITER_CONTACT_EDITED_AT)) return post;
    const body = Array.isArray(post.body) ? post.body : undefined;
    // List projection has no body; keep the article and sitemap dates aligned.
    if (!body) return { ...post, _updatedAt: JUPITER_CONTACT_EDITED_AT };
    if (!body.some((item) => item?._key === 'jup26-18')) return post;
    const contact = block('renu-jupiter-contact', [
      'Call Tequesta at ', { text: '561-406-6123', href: 'tel:+15614066123' },
      ' or Stuart at ', { text: '772-266-4450', href: 'tel:+17722664450' }, '.'
    ]);
    return {
      ...post, _updatedAt: JUPITER_CONTACT_EDITED_AT,
      body: body.flatMap((item) => item?._key === 'jup26-18' ? [item, contact] : [item])
    };
  }
  const anchorAfter = LINKED_POSTS[post.slug];
  if (post.slug !== DURATION_SLUG && post.slug !== NECK_GUIDE_SLUG && !anchorAfter) return post;
  if (post._updatedAt && Date.parse(post._updatedAt) > Date.parse(EDITED_AT)) return post;

  // The list projection omits the body; keep metadata and sitemap in sync.
  const metadata = post.slug === DURATION_SLUG ? {
    title: post.title.replace('&reg;', '®'),
    description: 'How long does Botox last? Discuss treatment expectations and follow-up with Dr. Barrett at RENU Medical Aesthetics in Stuart and Tequesta, FL.'
  } : {};
  const body = Array.isArray(post.body) ? post.body : undefined;
  if (!body) return { ...post, ...metadata, _updatedAt: EDITED_AT };

  if (post.slug === DURATION_SLUG) {
    return {
      ...post, ...metadata, _updatedAt: EDITED_AT,
      body: body.map((item) => durationReplacements[item?._key] || item)
    };
  }

  // The neck/jowl guide drew qualified research traffic. Give readers who
  // are considering treatment a direct consultation path and a neutral link
  // to existing Neck Lift information without asserting a specific protocol.
  if (post.slug === NECK_GUIDE_SLUG) {
    const consultation = block('renu-neck-consultation', [
      'Considering your options? ', { text: 'Book a consultation', href: '/book/' },
      ' at our Stuart or Tequesta clinic.'
    ]);
    const neckLift = block('renu-neck-lift-resource', [
      'Read about ', { text: 'Neck Lift at RENU', href: '/treatments/necklift/' },
      ' and discuss whether it is appropriate for your concerns at your consultation.'
    ]);
    return {
      ...post, _updatedAt: EDITED_AT,
      body: body.flatMap((item) => item?._key === 'restore4e' ? [item, consultation]
        : item?._key === 'restore5p' ? [item, neckLift] : [item])
    };
  }

  // A neutral cosmetic-treatment resource, not a claim that RENU offers a
  // migraine treatment or a recommendation of dosage. Existing prose stays
  // intact, including its historical provider attribution.
  const link = block('renu-botox-resource', [
    'For cosmetic treatment information, see ', { text: 'Botox at RENU', href: BOTOX_PATH }, '.'
  ]);
  return {
    ...post, _updatedAt: EDITED_AT,
    body: body.flatMap((item) => {
      if (post.slug === 'jupiter-residents-ask-is-botox-safe' && item?._key === 'kzc') return [];
      return item?._key === anchorAfter ? [item, link] : [item];
    })
  };
}
