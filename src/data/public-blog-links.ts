import { BOOKING_URL } from '@/data/site-data';

// Internal migration targets verified on the live site. Keep the historical
// redirects themselves for inbound links, but render a direct canonical link
// when an existing article refers to a current page. Do not turn an article's
// mention of a discontinued product or a broad concern into a recommendation
// for a different treatment.
const DIRECT_DESTINATIONS: Record<string, string> = {
  // Direct booking links use the existing Decoda destination, avoiding a
  // redirect and allowing the existing opt-in booking_click listener to
  // recognize the action without collecting any additional user data.
  '/book': BOOKING_URL,
  '/book/': BOOKING_URL,
  '/blog/lip-filler-how-it-creats-perfict-pout/': '/treatments/lips/',
  '/treatments/templelift/': '/treatments/renulift/',
  '/blog/pdo-threads-the-latest-trends/': '/treatments/renulift/',
  '/blog/cool-peel-laser-slow-down-aging/': '/blog/cool-peel-laser-skin-rejuvenation/'
};

const UNLINKED_DESTINATIONS = new Set([
  '/treatments/belotero/',
  '/treatments/acnescar/'
]);

type Span = { text?: string; marks?: string[] };
type Mark = { _key?: string; _type?: string; href?: string };

export function normalizePublicArticleLinks(body: unknown[]): unknown[] {
  return body.map((item) => {
    if (!item || typeof item !== 'object' || !('_type' in item) || item._type !== 'block') return item;
    const block = item as { markDefs?: Mark[]; children?: Span[] };
    if (!Array.isArray(block.markDefs) || !Array.isArray(block.children)) return item;
    const spans = block.children;
    const unlinked = new Set<string>();
    const updated = new Map<string, string>();
    const markDefs = block.markDefs.flatMap((mark) => {
      if (mark._type !== 'link' || !mark.href || !mark._key) return [mark];
      const href = mark.href;
      const key = mark._key;
      const anchor = spans.filter((span) => span.marks?.includes(key)).map((span) => span.text || '').join('').trim();
      if (UNLINKED_DESTINATIONS.has(href) ||
          (href === '/treatments/templelift/' && /^dermal fillers$/i.test(anchor))) {
        unlinked.add(key);
        return [];
      }
      if (!DIRECT_DESTINATIONS[href]) return [mark];
      updated.set(key, href);
      return [{ ...mark, href: DIRECT_DESTINATIONS[href] }];
    });
    if (!unlinked.size && !updated.size) return item;
    return {
      ...item, markDefs,
      children: spans.map((span) => {
        const marks = (span.marks || []).filter((mark) => !unlinked.has(mark));
        // The old article now leads to a treatment page, not that article.
        // Change only the obsolete link label, preserving all surrounding text.
        const text = marks.some((mark) => updated.get(mark) === '/blog/lip-filler-how-it-creats-perfict-pout/') &&
            span.text?.trim() === 'Finding the Perfect Pout: A Guide to Choosing the Right Lip Filler'
          ? 'lip filler treatment information' : span.text;
        return { ...span, marks, text };
      })
    };
  });
}
