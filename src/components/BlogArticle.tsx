import type { Metadata } from 'next';
import Image from 'next/image';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import Link from '@/components/Link';
import { relatedTreatmentSlugs } from '@/data/blog-related';
import { SITE_NAME, abs, breadcrumbJsonLd, jsonLdScript } from '@/lib/seo';
import { imageSrc } from '@/sanity/lib/image';
import { getAllTreatments, type BlogPost } from '@/sanity/lib/queries';

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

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
      return href.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
    }
  }
};

export function blogArticleMetadata(post: BlogPost, pagePath: string): Metadata {
  const image = imageSrc(post.heroImage);
  return {
    title: post.title,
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
  const allTreatments = await getAllTreatments();
  const related = relatedTreatmentSlugs(post)
    .map((slug) => allTreatments.find((treatment) => treatment.slug === slug))
    .filter((treatment): treatment is NonNullable<typeof treatment> => Boolean(treatment));

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate,
    dateModified: post._updatedAt || post.pubDate,
    image: heroSrc ? abs(heroSrc) : undefined,
    keywords: post.tags?.join(', '),
    url: abs(pagePath),
    mainEntityOfPage: abs(pagePath),
    author: { '@type': 'Organization', name: SITE_NAME, url: abs('/') },
    publisher: { '@id': abs('/#organization') }
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: post.title, path: pagePath }
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(articleJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />

      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span className="detail-breadcrumb__sep">/</span>
        <Link href="/blog/">Blog</Link> <span className="detail-breadcrumb__sep">/</span>
        <span className="detail-breadcrumb__current">{post.title}</span>
      </nav>

      <article className="blog-post">
        <span className="blog-post__date">Updated {dateFmt.format(new Date(post.pubDate))}</span>
        <h1 className="blog-post__title">{post.title}</h1>
        {heroSrc && (
          <figure className="blog-post__figure blog-post__figure--hero">
            <Image src={heroSrc} alt={post.title} width={1200} height={675} priority sizes="(min-width: 760px) 720px, 100vw" style={{ width: '100%', height: 'auto' }} />
          </figure>
        )}
        <div className="detail-treats__prose blog-post__body">
          {post.body ? <PortableText value={post.body as never} components={components} /> : null}
        </div>
        {post.tags && post.tags.length > 0 && (
          <ul className="blog-post__tags" aria-label="Tags">
            {post.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
        {related.length > 0 && (
          <aside className="blog-post__related" aria-labelledby="blog-related-heading">
            <h2 id="blog-related-heading" className="blog-post__related-title">Related treatments at RENU</h2>
            <ul>
              {related.map((treatment) => (
                <li key={treatment.slug}>
                  <Link href={`/treatments/${treatment.slug}/`}>
                    <strong>{treatment.name}</strong>
                    <span>{treatment.blurb}</span>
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
