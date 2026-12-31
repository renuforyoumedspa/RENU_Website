import type { Metadata } from 'next';
import Image from 'next/image';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import Link from '@/components/Link';
import { relatedTreatmentSlugs } from '@/data/blog-related';
import { normalizePublicArticleLinks } from '@/data/public-blog-links';
import { treatmentLinkName } from '@/data/treatment-search-copy';
import { resolveBeforeAfter } from '@/lib/before-after';
import { SITE_NAME, abs, breadcrumbJsonLd, faqJsonLd, jsonLdScript } from '@/lib/seo';
import { imageSrc } from '@/sanity/lib/image';
import { getAllTreatments, type BeforeAfterEntry, type BlogPost } from '@/sanity/lib/queries';
import MedicalReview from '@/components/MedicalReview';
import { medicalReviewWebPageJsonLd } from '@/lib/medical-review';

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

const LASER_ARTICLE_SLUGS = new Set([
  'co2-laser-recovery-photos',
  'cool-peel-recovery-day-by-day',
  'cool-peel-before-after'
]);

const LASER_RESOURCES = [
  {
    href: '/treatments/coollaser/',
    title: 'RENU Cool Laser',
    text: 'Treatment information, provider details, treated areas and consultation options in Stuart and Tequesta.'
  },
  {
    href: '/cool-peel-before-after/',
    title: 'CoolPeel before and after',
    text: 'See existing RENU Cool Laser patient results and learn how to compare photographs responsibly.'
  },
  {
    href: '/cool-peel-recovery-day-by-day/',
    title: 'CoolPeel recovery day by day',
    text: 'A practical healing guide that supports—not replaces—the personalized plan from your technician.'
  },
  {
    href: '/co2-laser-recovery-photos/',
    title: 'CO2 laser recovery photos',
    text: 'Learn what recovery photographs can and cannot show when treatment depth, settings and healing differ.'
  }
] as const;

function publicResultLabel(entry: BeforeAfterEntry) {
  const recordedLabel = entry.patient
    ?.replace(/\bpackage of \d+\b/gi, '')
    .replace(/^\d+\s+laser\b/i, 'Laser')
    .replace(/\s*[—-]\s*$/, '')
    .trim();
  return [recordedLabel || 'RENU Cool Laser', entry.timeframe].filter(Boolean).join(' — ');
}

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: { alt?: string } }) => {
      const src = imageSrc(value);
      if (!src) return null;
      return (
        <figure className="blog-post__figure">
          <Image src={src} alt={value.alt || ''} width={1200} height={800} sizes="(min-width: 760px) 720px, 100vw" style={{ width: '100%', height: 'auto' }} />
        </figure>
      );
    }
  },
  marks: {
    link: ({ value, children }: { value?: { href?: string }; children: React.ReactNode }) => {
      const href = value?.href || '#';
      if (href.startsWith('tel:')) return <a href={href}>{children}</a>;
      return href.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
    }
  }
};

export function blogArticleMetadata(post: BlogPost, pagePath: string): Metadata {
  const image = imageSrc(post.heroImage);
  return {
    title: { absolute: `${post.title} | RENU` },
    description: post.description,
    alternates: { canonical: pagePath },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: pagePath,
      publishedTime: post.pubDate,
      modifiedTime: post._updatedAt,
      tags: post.tags,
      images: image ? [{ url: image, alt: post.title }] : undefined
    }
  };
}

export default async function BlogArticle({ post, pagePath }: { post: BlogPost; pagePath: string }) {
  const heroSrc = imageSrc(post.heroImage);
  const articleId = `${abs(pagePath)}#article`;
  const allTreatments = await getAllTreatments();
  const coolLaser = allTreatments.find((treatment) => treatment.slug === 'coollaser');
  const showCoolLaserResults = post.slug === 'cool-peel-before-after';
  const coolLaserResults = showCoolLaserResults
    ? (coolLaser?.beforeAfters || [])
        .map((entry) => ({ entry, resolved: resolveBeforeAfter(entry) }))
        .filter((result) => result.resolved.mode !== 'placeholder')
    : [];
  const related = relatedTreatmentSlugs(post)
    .map((slug) => allTreatments.find((treatment) => treatment.slug === slug))
    .filter((treatment): treatment is NonNullable<typeof treatment> => Boolean(treatment));
  const laserResources = LASER_ARTICLE_SLUGS.has(post.slug)
    ? LASER_RESOURCES.filter((resource) => resource.href !== pagePath)
    : [];
  const bodyBlocks = Array.isArray(post.body) ? normalizePublicArticleLinks(post.body) : [];
  const faqText = (key: string, style: string) => {
    const block = (Array.isArray(post.body) ? post.body : []).find((item) => item?._key === key && item._type === 'block' && item.style === style);
    return Array.isArray(block?.children)
      ? block.children.map((span: { text?: string }) => span.text || '').join('')
      : '';
  };
  const lipFaqs = post.slug === 'lip-filler-first-timers'
    ? [0, 1, 2].map((i) => ({
      q: faqText(`first-lip-faq-q${i}`, 'h3'),
      a: faqText(`first-lip-faq-a${i}`, 'normal'),
    })).filter(({ q, a }) => q && a)
    : [];

  const structuredImages = [
    ...(heroSrc ? [{
      '@type': 'ImageObject',
      contentUrl: abs(heroSrc),
      name: post.title,
      caption: post.title
    }] : []),
    ...coolLaserResults.flatMap(({ entry, resolved }, index) => {
      const label = publicResultLabel(entry);
      if (resolved.mode === 'paired') {
        return [{
          '@type': 'ImageObject',
          contentUrl: abs(resolved.src),
          name: `RENU Cool Laser before and after result ${index + 1}`,
          caption: label
        }];
      }
      if (resolved.mode === 'separate') {
        return [
          {
            '@type': 'ImageObject',
            contentUrl: abs(resolved.beforeSrc),
            name: `RENU Cool Laser before result ${index + 1}`,
            caption: `${label} — before`
          },
          {
            '@type': 'ImageObject',
            contentUrl: abs(resolved.afterSrc),
            name: `RENU Cool Laser after result ${index + 1}`,
            caption: `${label} — after`
          }
        ];
      }
      return [];
    })
  ];

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': articleId,
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate,
    dateModified: post._updatedAt || post.pubDate,
    image: structuredImages.length ? structuredImages : undefined,
    keywords: post.tags?.join(', '),
    url: abs(pagePath),
    mainEntityOfPage: abs(pagePath),
    author: { '@type': 'Organization', name: SITE_NAME, url: abs('/') },
    publisher: { '@id': abs('/#organization') }
  };
  const medicalReviewData = medicalReviewWebPageJsonLd({
    review: post.medicalReview,
    pagePath,
    name: post.title,
    description: post.description,
    mainEntityId: articleId
  });
  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: post.title, path: pagePath }
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(articleJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      {lipFaqs.length === 3 && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(lipFaqs))} />}
      {medicalReviewData && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(medicalReviewData)} />}

      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span className="detail-breadcrumb__sep">/</span>
        <Link href="/blog/">Blog</Link> <span className="detail-breadcrumb__sep">/</span>
        <span className="detail-breadcrumb__current">{post.title}</span>
      </nav>

      <article className="blog-post">
        <span className="blog-post__date">Updated {dateFmt.format(new Date(post._updatedAt || post.pubDate))}</span>
        <h1 className="blog-post__title">{post.slug === 'microneedling-vs-cool-laser' ? 'Microneedling or Cool Laser: which one fits your skin?' : post.title}</h1>
        <MedicalReview review={post.medicalReview} />
        {heroSrc && (
          <figure className="blog-post__figure blog-post__figure--hero">
            <Image src={heroSrc} alt={post.title} width={1200} height={675} priority sizes="(min-width: 760px) 720px, 100vw" style={{ width: '100%', height: 'auto' }} />
          </figure>
        )}
        <div className="detail-treats__prose blog-post__body">
          {coolLaserResults.length > 0 ? (
            <>
              <PortableText value={bodyBlocks.slice(0, 2) as never} components={components} />
              <section className="blog-results" aria-labelledby="cool-laser-results-heading">
                <span className="blog-results__eyebrow">Real RENU patient photography</span>
                <h2 id="cool-laser-results-heading">RENU Cool Laser before-and-after results</h2>
                <p className="blog-results__intro">
                  These are existing patient results from RENU&apos;s Cool Laser gallery. Captions include only the treatment details recorded by RENU. Individual results vary.
                </p>
                <div className="blog-results__grid">
                  {coolLaserResults.map(({ entry, resolved }, index) => {
                    const label = publicResultLabel(entry);
                    const altSuffix = entry.timeframe ? `, photographed ${entry.timeframe} later` : '';
                    return (
                      <figure className="blog-results__item" key={`${label}-${index}`}>
                        {resolved.mode === 'paired' ? (
                          <div className="blog-results__pair blog-results__pair--paired">
                            <Image
                              src={resolved.src}
                              alt={`RENU Cool Laser before and after result${altSuffix}`}
                              fill
                              sizes="(min-width: 680px) 340px, 92vw"
                            />
                          </div>
                        ) : resolved.mode === 'separate' ? (
                          <div className="blog-results__pair">
                            <div className="blog-results__half">
                              <Image src={resolved.beforeSrc} alt={`RENU Cool Laser before treatment${altSuffix}`} fill sizes="(min-width: 680px) 170px, 46vw" />
                            </div>
                            <div className="blog-results__half">
                              <Image src={resolved.afterSrc} alt={`RENU Cool Laser after treatment${altSuffix}`} fill sizes="(min-width: 680px) 170px, 46vw" />
                            </div>
                          </div>
                        ) : null}
                        <figcaption>{label}</figcaption>
                      </figure>
                    );
                  })}
                </div>
                <p className="blog-results__note">Photographs are not a guarantee of outcome. Treatment settings, baseline skin, aftercare and healing differ by patient.</p>
              </section>
              <PortableText value={bodyBlocks.slice(2) as never} components={components} />
            </>
          ) : post.body ? <PortableText value={bodyBlocks as never} components={components} /> : null}
        </div>
        {post.tags && post.tags.length > 0 && (
          <ul className="blog-post__tags" aria-label="Tags">
            {post.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
        {laserResources.length > 0 && (
          <aside className="blog-laser-guides" aria-labelledby="laser-guides-heading">
            <span className="blog-laser-guides__eyebrow">Choose the guide that matches your question</span>
            <h2 id="laser-guides-heading">CoolPeel and CO2 laser resources</h2>
            <div className="blog-laser-guides__grid">
              {laserResources.map((resource) => (
                <Link href={resource.href} key={resource.href}>
                  <strong>{resource.title}</strong>
                  <span>{resource.text}</span>
                </Link>
              ))}
            </div>
          </aside>
        )}
        {related.length > 0 && (
          <aside className="blog-post__related" aria-labelledby="blog-related-heading">
            <h2 id="blog-related-heading" className="blog-post__related-title">Related treatment information</h2>
            <ul>
              {related.map((treatment) => (
                <li key={treatment.slug}>
                  <Link href={`/treatments/${treatment.slug}/`}>
                    <strong>{treatmentLinkName(treatment)}</strong>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="blog-post__related-local">
              Offered at our <Link href="/locations/stuart/">Stuart</Link> and <Link href="/locations/tequesta/">Tequesta</Link> clinics, serving Jupiter, Palm Beach Gardens and Port St. Lucie.
            </p>
          </aside>
        )}
        <Link href="/blog/" className="blog-post__back">← Back to Blog</Link>
      </article>
    </>
  );
}
