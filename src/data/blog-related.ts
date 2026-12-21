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

const FALLBACK = ['ultherapy', 'coollaser', 'botox'];

export function relatedTreatmentSlugs(post: { slug: string; title: string }, limit = 3): string[] {
  const text = `${post.slug} ${post.title}`.toLowerCase();
  const out: string[] = [];
  for (const [re, slugs] of RULES) {
    if (re.test(text)) for (const s of slugs) if (!out.includes(s)) out.push(s);
  }
  for (const s of FALLBACK) if (out.length < limit && !out.includes(s)) out.push(s);
  return out.slice(0, limit);
}
