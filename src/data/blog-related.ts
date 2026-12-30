// Which treatment pages a blog post links to in its "Related treatments"
// box. Matched on keywords in the post's slug and title, so new posts pick
// up links automatically. These contextual links are the main way search
// engines pass the blog's ranking strength to the treatment pages.
// Order matters: rules naming a specific treatment come before the broad
// concern rules, so a post about e.g. microneedling leads with microneedling.
const RULES: [RegExp, string[]][] = [
  [/med-spa-treatments-before-season/, ['microneedling', 'lips', 'browlift']],
  [/benefits-of-a-non-surgical-facelift-in-stuart-fl/, ['browlift', 'renulift', 'ultherapy']],
  [/kybella/, ['kybella']],
  [/microneedling/, ['microneedling']],
  [/ultherapy/, ['ultherapy']],
  [/botox/, ['botox', 'dysport', 'xeomin']],
  [/dysport/, ['dysport']],
  [/xeomin/, ['xeomin']],
  [/\blips?\b|kysse|pout/, ['lips', 'restylane']],
  [/filler/, ['restylane', 'radiesse', 'sculptra']],
  [/\bneck\b/, ['necklift', 'ultherapy']],
  [/face-?lift|non-?surgical/, ['renulift', 'ultherapy']],
  [/cool-peel|laser|resurfacing|chemical-peel|co2/, ['coollaser']],
  [/\bhair\b|\bprp\b|exosome/, ['hair']],
  [/\bacne\b/, ['microneedling', 'coollaser']],
  [/tighten/, ['ultherapy']],
  [/wrinkle|migraine/, ['botox']],
  [/\bfat\b/, ['kybella']],
  [/skin-care|facial|aging|life-stages|trends/, ['coollaser', 'ultherapy', 'botox']]
];

// These restored guides are attracting the bulk of search traffic. Prioritize
// the treatment actually discussed; on recovery guides avoid unrelated
// promotional options rather than filling every slot with a fallback.
const GUIDE_TREATMENTS: Record<string, string[]> = {
  // The planning guide has its own contextual links; avoid unrelated generic cards.
  'laser-resurfacing-season-south-florida': [],
  'microneedling-ruined-my-skin': ['microneedling'],
  'treat-cystic-acne-after-microneedling': ['microneedling'],
  'ultherapy-ruined-my-face': ['ultherapy'],
  'cool-peel-recovery-day-by-day': ['coollaser'],
  'co2-laser-recovery-photos': ['coollaser'],
  'cool-peel-before-after': ['coollaser'],
  'best-non-surgical-treatment-sagging-neck-jowls': ['necklift', 'renulift', 'ultherapy'],
  'botox-double-chin-guide': ['botox', 'kybella', 'ultherapy']
};

const FALLBACK = ['ultherapy', 'coollaser', 'botox'];

export function relatedTreatmentSlugs(post: { slug: string; title: string }, limit = 3): string[] {
  if (GUIDE_TREATMENTS[post.slug]) return GUIDE_TREATMENTS[post.slug].slice(0, limit);
  const text = `${post.slug} ${post.title}`.toLowerCase();
  const out: string[] = [];
  for (const [re, slugs] of RULES) {
    if (re.test(text)) for (const s of slugs) if (!out.includes(s)) out.push(s);
  }
  for (const s of FALLBACK) if (out.length < limit && !out.includes(s)) out.push(s);
  return out.slice(0, limit);
}
