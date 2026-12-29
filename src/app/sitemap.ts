import type { MetadataRoute } from 'next';
import { blogPostPath, getAllTreatments, getAllBlogPosts } from '@/sanity/lib/queries';
import { SITE_URL } from '@/lib/seo';

// Every URL here ends in "/" — the form the site serves (trailingSlash in
// next.config.ts) and the form each page's canonical tag names. A sitemap
// URL that redirects is treated by Google as a mistake.
const STATIC_ROUTES: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly'; lastModified: string }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly', lastModified: '2026-12-28' },
  { path: '/treatments/', priority: 0.9, changeFrequency: 'weekly', lastModified: '2026-12-27' },
  { path: '/about/', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-15' },
  { path: '/contact/', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-21' },
  { path: '/locations/', priority: 0.8, changeFrequency: 'monthly', lastModified: '2026-12-21' },
  { path: '/locations/stuart/', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-29' },
  { path: '/locations/tequesta/', priority: 0.9, changeFrequency: 'monthly', lastModified: '2026-12-29' },
  { path: '/events/', priority: 0.8, changeFrequency: 'weekly', lastModified: '2026-12-20' },
  { path: '/gallery/', priority: 0.6, changeFrequency: 'monthly', lastModified: '2026-09-30' },
  { path: '/find-my-treatment/', priority: 0.6, changeFrequency: 'monthly', lastModified: '2026-09-30' },
  { path: '/financing/', priority: 0.5, changeFrequency: 'monthly', lastModified: '2026-12-21' }
];
// Static dates reflect the last verified page-file content changes in Git,
// or this release for the two updated location pages.
// /privacy/ deliberately omitted — still draft legal text, marked noindex.

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [treatments, posts] = await Promise.all([getAllTreatments(), getAllBlogPosts()]);

  // Index pages reflect their newest underlying published content as well.
  const latestDate = (dates: (string | undefined)[]) => new Date(Math.max(...dates.filter((date): date is string => Boolean(date)).map((date) => new Date(date).getTime()).filter(Number.isFinite)));
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: r.path === '/treatments/' ? latestDate([r.lastModified, ...treatments.map((t) => t._updatedAt)]) : r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority
  }));

  const treatmentEntries: MetadataRoute.Sitemap = treatments.map((t) => ({
    url: `${SITE_URL}/treatments/${t.slug}/`,
    lastModified: t.slug === 'necklift' ? latestDate(['2026-12-29', t._updatedAt]) : ['microneedling', 'coollaser', 'kybella', 'dysport', 'xeomin', 'sculptra', 'radiesse', 'browlift', 'renulift', 'restylane', 'lyft', 'hair', 'plasmapen', 'tightening', 'buttlift'].includes(t.slug) ? latestDate(['2026-12-28', t._updatedAt]) : ['ultherapy', 'lips'].includes(t.slug) ? latestDate(['2026-12-27', t._updatedAt]) : t.slug === 'botox' ? latestDate(['2026-12-23', t._updatedAt]) : t._updatedAt ? new Date(t._updatedAt) : undefined,
    changeFrequency: 'monthly',
    priority: 0.8
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE_URL}${blogPostPath(p.slug)}`,
    lastModified: new Date(p._updatedAt || p.pubDate),
    changeFrequency: 'monthly',
    priority: 0.5
  }));

  // The blog index only goes in once there's something on it.
  const blogIndexEntry: MetadataRoute.Sitemap = posts.length ? [{ url: `${SITE_URL}/blog/`, lastModified: latestDate(['2026-12-27', ...posts.map((p) => p._updatedAt || p.pubDate)]), changeFrequency: 'weekly', priority: 0.6 }] : [];

  return [...staticEntries, ...treatmentEntries, ...blogIndexEntry, ...blogEntries];
}
