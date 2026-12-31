import { client } from './client';
import type { Area, Tech } from '@/data/taxonomy';
import { isSanityConfigured } from '../env';
import { MOCK_TREATMENTS, MOCK_BLOG_POSTS, MOCK_PRODUCTS, MOCK_TEAM_MEMBERS, MOCK_GALLERY_TILES, MOCK_HOMEPAGE_FEATURED_BEFORE_AFTERS } from './mock-data';
import { STATIC_BLOG_POSTS } from '@/data/static-blog-posts';
import { applyBlogPublicEdits } from '@/data/blog-public-edits';
import type { MedicalReviewRecord } from '@/lib/medical-review';

// Shared by treatment.beforeAfters and the homepage's featured picks — see
// beforeAfterEntry.ts in renu-studio for why `layout` exists: some of
// RENU's real photography is a single side-by-side composite, some is two
// separate photos, and editors pick which per entry rather than the site
// forcing one shape.
export interface BeforeAfterEntry {
  patient?: string;
  timeframe?: string;
  layout?: 'separate' | 'sideBySide';
  beforeImage?: unknown;
  afterImage?: unknown;
  pairedImage?: unknown;
}

export interface Treatment {
  _id: string;
  _updatedAt?: string; // set by Sanity; feeds the sitemap's <lastmod>

  name: string;
  slug: string;
  legacyUrls?: string[];
  // Multi-valued: a treatment can sit in several areas/concerns/techs.
  // The first entry is the "primary" one shown on cards and chips.
  areas: Area[];
  concerns: string[];
  techs: Tech[];
  cta: string;
  blurb: string;
  image?: unknown;
  contentImage?: unknown;
  contentImageDims?: { width: number; height: number };
  contentImageAlt?: string;
  whatItIs?: string;
  howItWorks?: string;
  howItHelps?: string;
  treatableAreas?: string;
  signature?: { title?: string; text?: string };
  facts?: { visitLength?: string; downtime?: string; resultsShow?: string; lasts?: string };
  beforeAfters?: BeforeAfterEntry[];
  visitSteps?: { text: string }[];
  faqs?: { q: string; a: string }[];
  body?: unknown;
  medicalReview?: MedicalReviewRecord;
}

export interface TeamMember {
  _id: string;
  name: string;
  role?: string;
  bio?: string;
  photo?: unknown;
  order: number;
}

export type GalleryTile =
  | { _id: string; kind: 'photo'; order: number; image: unknown; alt: string; shape: 'wide' | 'tall' | 'square' | 'full'; dims?: { width: number; height: number } }
  | { _id: string; kind: 'review'; order: number; quote: string; reviewerName: string; source?: string };

// Homepage "Age in Reverse" tile. Only `entry` (photos + timeframe) is shown
// today; label/treatment are optional in the Studio and not displayed yet.
export interface FeaturedBeforeAfter {
  key: string;
  label?: string;
  treatmentSlug?: string;
  entry: BeforeAfterEntry;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  description: string;
  pubDate: string;
  heroImage?: unknown;
  tags?: string[];
  _updatedAt?: string;
  draft: boolean;
  body?: unknown;
  medicalReview?: MedicalReviewRecord;
}

export interface Product {
  _id: string;
  brand: string;
  name: string;
  slug?: string;
  note?: string;
  image?: unknown;
  buyUrl?: string;
}

// Flattening `slug.current` -> `slug` in the projection keeps every
// consuming component from having to know Sanity's slug-is-an-object
// shape — same flat shape the old treatments-data.js array had.
const TREATMENT_PROJECTION = `{
  _id, _updatedAt, name, "slug": slug.current, legacyUrls, areas, concerns, techs, cta, blurb, image, contentImage,
  "contentImageDims": contentImage.asset->metadata.dimensions{ width, height }, "contentImageAlt": contentImage.alt,
  whatItIs, howItWorks, howItHelps, treatableAreas, signature,
  facts, beforeAfters, visitSteps, faqs, body, medicalReview
}`;

// Every function below checks isSanityConfigured first and serves
// src/sanity/lib/mock-data.ts instead of calling out to a Sanity project
// that doesn't exist yet — lets `npm run dev` / `npm run build` work with
// real-looking content before Sanity is actually connected. Once a real
// NEXT_PUBLIC_SANITY_PROJECT_ID is set (.env.local), this branch is never
// taken again; nothing needs to be undone by hand.

// Normalize public treatment labels at the data boundary, including related
// cards, alt fallback and structured data. Leave the original CMS record and
// unrelated medical/aftercare terminology intact.
function publicTreatment(treatment: Treatment): Treatment {
  if (treatment.slug === 'lyft' && Array.isArray(treatment.body)) {
    // Retain the clinic links and all other authored CMS copy.
    return {
      ...treatment,
      body: treatment.body.map((block) => block?._type === 'block' && Array.isArray(block.children)
        ? { ...block, children: block.children.map((span: { text?: string }) =>
            typeof span.text === 'string'
              ? { ...span, text: span.text.replace('Patients also visit from nearby Treasure Coast and Palm Beach County communities.', 'Patients also come from Jupiter, Palm Beach Gardens, Hobe Sound and Palm City.') }
              : span) }
        : block)
    };
  }
  if (treatment.slug !== 'kybella') return treatment;
  const contentImage = treatment.contentImage;
  const normalizedAlt = treatment.contentImageAlt?.replace('Kybella / DCA', 'Kybella®');
  return {
    ...treatment,
    name: 'Kybella®',
    contentImageAlt: normalizedAlt,
    contentImage: normalizedAlt && contentImage && typeof contentImage === 'object'
      ? { ...contentImage, alt: normalizedAlt } : contentImage,
    blurb: 'A prescription injectable for moderate to severe fullness under the chin in adults.'
  };
}

export async function getAllTreatments(): Promise<Treatment[]> {
  const treatments = isSanityConfigured
    ? await client.fetch<Treatment[]>(`*[_type == "treatment"] | order(name asc) ${TREATMENT_PROJECTION}`)
    : [...MOCK_TREATMENTS].sort((a, b) => a.name.localeCompare(b.name));
  return treatments.map(publicTreatment);
}

export async function getTreatmentBySlug(slug: string): Promise<Treatment | null> {
  const treatment = isSanityConfigured
    ? await client.fetch<Treatment | null>(`*[_type == "treatment" && slug.current == $slug][0] ${TREATMENT_PROJECTION}`, { slug })
    : MOCK_TREATMENTS.find((t) => t.slug === slug) || null;
  return treatment ? publicTreatment(treatment) : null;
}

export async function getRelatedTreatments(treatment: Treatment, limit = 3): Promise<Treatment[]> {
  const related = isSanityConfigured
    ? await client.fetch<Treatment[]>(
        `*[_type == "treatment" && count(areas[@ in $areas]) > 0 && _id != $id] | order(name asc) [0...$limit] ${TREATMENT_PROJECTION}`,
        { areas: treatment.areas, id: treatment._id, limit }
      )
    : MOCK_TREATMENTS.filter((t) => t._id !== treatment._id && t.areas.some((a) => treatment.areas.includes(a)))
      .sort((a, b) => a.name.localeCompare(b.name)).slice(0, limit);
  return related.map(publicTreatment);
}

export async function getQuizRecommendations(concern: string, noDowntime: boolean, limit = 3): Promise<Treatment[]> {
  const all = isSanityConfigured
    ? await client.fetch<Treatment[]>(`*[_type == "treatment" && $concern in concerns] ${TREATMENT_PROJECTION}`, { concern })
    : MOCK_TREATMENTS.filter((t) => t.concerns.includes(concern));
  const ordered = noDowntime ? [...all.filter((t) => !t.techs.includes('Laser')), ...all.filter((t) => t.techs.includes('Laser'))] : all;
  return ordered.slice(0, limit).map(publicTreatment);
}

// List view skips `body` — the blog index, sitemap and static params only
// need card fields, and bodies are the heavy part.
const BLOG_LIST_PROJECTION = `{ _id, _updatedAt, title, "slug": slug.current, description, pubDate, heroImage, tags, draft, medicalReview }`;
const BLOG_PROJECTION = `{ _id, _updatedAt, title, "slug": slug.current, description, pubDate, heroImage, tags, draft, body, medicalReview }`;
export const ROOT_BLOG_SLUGS = [
  'ultherapy-ruined-my-face',
  'microneedling-ruined-my-skin',
  'co2-laser-recovery-photos',
  'cool-peel-recovery-day-by-day',
  'treat-cystic-acne-after-microneedling',
  'cool-peel-before-after',
  'best-non-surgical-treatment-sagging-neck-jowls',
  'botox-double-chin-guide'
] as const;

const ROOT_BLOG_SLUG_SET = new Set<string>(ROOT_BLOG_SLUGS);

export function isRootBlogSlug(slug: string): boolean {
  return ROOT_BLOG_SLUG_SET.has(slug);
}

export function blogPostPath(slug: string): string {
  return isRootBlogSlug(slug) ? `/${slug}/` : `/blog/${slug}/`;
}

const REDIRECTED_BLOG_SLUGS = new Set([
  'best-botox',
  'why-should-i-get-botox',
  'discover-botox-in-stuart',
  'jupiter-millennials-over-doing-it-botox',
  'jupiter-millennials-using-botox-for-anti-aging',
  '6-surprising-facts-about-botox-in-jupiter-and-stuart',
  '5-surprising-long-term-effects-of-botox-jupiter-and-stuart-need-to-know',
  'jupiteresidents-wonder-botox-vs-dysport',
  'lip-filler-how-it-creats-perfict-pout',
  'choosing-an-aesthetic-practitioner-key-considerations',
  'cool-peel-laser-slow-down-aging',
  'the-science-behind-ultherapy-tighten-your-skin'
]);

const STATIC_BLOG_POST_BY_SLUG = new Map(STATIC_BLOG_POSTS.map((post) => [post.slug, post]));

function withStaticBlogPosts(posts: BlogPost[]): BlogPost[] {
  return [
    ...STATIC_BLOG_POSTS,
    ...posts.filter((post) => !STATIC_BLOG_POST_BY_SLUG.has(post.slug)).map(applyBlogPublicEdits)
  ].sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (!isSanityConfigured) {
    return withStaticBlogPosts(MOCK_BLOG_POSTS
      .filter((p) => !p.draft && !REDIRECTED_BLOG_SLUGS.has(p.slug))
    );
  }
  const posts = await client.fetch<BlogPost[]>(`*[_type == "blogPost" && draft != true] | order(pubDate desc) ${BLOG_LIST_PROJECTION}`);
  return withStaticBlogPosts(posts.filter((post) => !REDIRECTED_BLOG_SLUGS.has(post.slug)));
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (REDIRECTED_BLOG_SLUGS.has(slug) || isRootBlogSlug(slug)) return null;
  const staticPost = STATIC_BLOG_POST_BY_SLUG.get(slug);
  if (staticPost) return staticPost;
  const post = isSanityConfigured
    ? await client.fetch<BlogPost | null>(`*[_type == "blogPost" && slug.current == $slug && draft != true][0] ${BLOG_PROJECTION}`, { slug })
    : MOCK_BLOG_POSTS.find((p) => p.slug === slug && !p.draft) || null;
  return post ? applyBlogPublicEdits(post) : null;
}

export async function getRootBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!isRootBlogSlug(slug)) return null;
  const post = isSanityConfigured
    ? await client.fetch<BlogPost | null>(`*[_type == "blogPost" && slug.current == $slug && draft != true][0] ${BLOG_PROJECTION}`, { slug })
    : MOCK_BLOG_POSTS.find((p) => p.slug === slug && !p.draft) || null;
  return post ? applyBlogPublicEdits(post) : null;
}

const PRODUCT_PROJECTION = `{ _id, brand, name, "slug": slug.current, note, image, buyUrl }`;

export async function getAllProducts(): Promise<Product[]> {
  if (!isSanityConfigured) {
    return [...MOCK_PRODUCTS].sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
  }
  return client.fetch(`*[_type == "product"] | order(brand asc, name asc) ${PRODUCT_PROJECTION}`);
}

// Every legacy URL, across every treatment, flattened for next.config's
// redirects() — see that file for how this gets consumed at build time.
export async function getAllLegacyRedirects(): Promise<{ source: string; destination: string }[]> {
  if (!isSanityConfigured) {
    return MOCK_TREATMENTS.flatMap((t) => (t.legacyUrls || []).map((source) => ({ source, destination: `/treatments/${t.slug}` })));
  }
  const treatments = await client.fetch<{ slug: string; legacyUrls?: string[] }[]>(
    `*[_type == "treatment" && count(legacyUrls) > 0]{ "slug": slug.current, legacyUrls }`
  );
  return treatments.flatMap((t) => (t.legacyUrls || []).map((source) => ({ source, destination: `/treatments/${t.slug}` })));
}

// "Dr. Barrett & Team" singleton (_id "aboutPage"): the portrait used on
// the homepage + About page, and the About page's team photo grid. Empty
// fields fall back to the local files that were there before.
export interface SanityPhoto { image: unknown; alt?: string }
export interface AboutPageMedia { drBarrettPortrait: SanityPhoto; teamPhotos: SanityPhoto[] }

const FALLBACK_PORTRAIT: SanityPhoto = { image: '/assets/dr-valerie-barrett.jpg', alt: 'Dr. Valerie Barrett, MD, founder of RENU Medical Aesthetics' };

export async function getAboutPageMedia(): Promise<AboutPageMedia> {
  if (!isSanityConfigured) return { drBarrettPortrait: FALLBACK_PORTRAIT, teamPhotos: [{ image: '/assets/renu-team-group.jpg', alt: 'The RENU Medical Aesthetics team' }] };
  const doc = await client.fetch<{ portrait?: { asset?: unknown; alt?: string }; team?: { asset?: unknown; alt?: string }[] } | null>(
    `*[_id == "aboutPage"][0]{ "portrait": drBarrettPortrait, "team": teamPhotos }`
  );
  const portrait = doc?.portrait?.asset ? { image: doc.portrait, alt: doc.portrait.alt || FALLBACK_PORTRAIT.alt } : FALLBACK_PORTRAIT;
  return {
    drBarrettPortrait: portrait,
    teamPhotos: (doc?.team || []).filter((p) => p.asset).map((p) => ({ image: p, alt: p.alt || 'The RENU Medical Aesthetics team' }))
  };
}

// No longer used on the site (the About page shows team photos instead of
// per-person cards); kept so the old teamMember documents stay readable.
export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!isSanityConfigured) return [...MOCK_TEAM_MEMBERS].sort((a, b) => a.order - b.order);
  return client.fetch(`*[_type == "teamMember"] | order(order asc) { _id, name, role, bio, photo, order }`);
}

export async function getGalleryTiles(): Promise<GalleryTile[]> {
  if (!isSanityConfigured) return [...MOCK_GALLERY_TILES].sort((a, b) => a.order - b.order);
  return client.fetch(
    `*[_type == "galleryTile"] | order(order asc) { _id, kind, order, image, alt, shape, "dims": image.asset->metadata.dimensions{ width, height }, quote, reviewerName, source }`
  );
}

// Homepage "Age in Reverse" carousel — Homepage → "Age in Reverse slides".
// Treatments are references, so their names/links/blurbs stay in sync with
// the treatment pages (and a deleted treatment simply drops off the slide).
export interface AgeInReverseSlide {
  key: string;
  photo: unknown;
  alt?: string;
  timeframe?: string;
  treatments: { name: string; slug: string; blurb?: string }[];
}

export async function getAgeInReverseSlides(): Promise<AgeInReverseSlide[]> {
  if (!isSanityConfigured) return [];
  const slides = await client.fetch<{ _key: string; photo?: { asset?: unknown; alt?: string }; timeframe?: string; treatments?: ({ name: string; slug: string; blurb?: string } | null)[] }[] | null>(
    `*[_id == "homepage"][0].ageInReverseSlides[]{ _key, photo, timeframe, "treatments": treatments[]->{ name, "slug": slug.current, blurb } }`
  );
  return (slides || [])
    .filter((s) => s.photo?.asset)
    .map((s) => ({
      key: s._key,
      photo: s.photo,
      alt: s.photo?.alt,
      timeframe: s.timeframe,
      treatments: (s.treatments || []).filter((t): t is { name: string; slug: string; blurb?: string } => Boolean(t?.slug))
        .map((t) => t.slug === 'kybella' ? { ...t, name: 'Kybella®', blurb: 'A prescription injectable for moderate to severe fullness under the chin in adults.' } : t)
    }));
}

// Previous "Age in Reverse" tiles (Homepage → featuredBeforeAfters, now
// hidden in the Studio). No longer shown on the site; kept for reference.
export async function getHomepageFeaturedBeforeAfters(): Promise<FeaturedBeforeAfter[]> {
  if (!isSanityConfigured) return MOCK_HOMEPAGE_FEATURED_BEFORE_AFTERS;
  const doc = await client.fetch<{ featuredBeforeAfters?: { _key: string; label?: string; treatment?: { name: string; slug: string }; entry?: BeforeAfterEntry }[] }>(
    `*[_type == "homepage"][0]{
      featuredBeforeAfters[]{ _key, label, "treatment": treatment->{ name, "slug": slug.current }, entry }
    }`
  );
  return (doc?.featuredBeforeAfters || [])
    .filter((f): f is typeof f & { entry: BeforeAfterEntry } => Boolean(f.entry))
    .map((f) => ({
      key: f._key,
      label: f.treatment?.slug === 'kybella' ? 'Kybella®' : f.label || f.treatment?.name,
      treatmentSlug: f.treatment?.slug,
      entry: f.entry
    }));
}
