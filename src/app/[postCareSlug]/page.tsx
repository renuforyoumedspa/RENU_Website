import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogArticle, { blogArticleMetadata } from '@/components/BlogArticle';
import Link from '@/components/Link';
import { getPostCarePage, POST_CARE_PAGES } from '@/data/post-care';
import { abs, breadcrumbJsonLd, jsonLdScript } from '@/lib/seo';
import { getRootBlogPostBySlug, ROOT_BLOG_SLUGS } from '@/sanity/lib/queries';
import styles from './post-care.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...POST_CARE_PAGES.map((page) => ({ postCareSlug: page.slug })),
    ...ROOT_BLOG_SLUGS.map((postCareSlug) => ({ postCareSlug }))
  ];
}

export async function generateMetadata({ params }: PageProps<'/[postCareSlug]'>): Promise<Metadata> {
  const { postCareSlug } = await params;
  const page = getPostCarePage(postCareSlug);

  if (!page) {
    const post = await getRootBlogPostBySlug(postCareSlug);
    if (!post) notFound();
    return blogArticleMetadata(post, `/${post.slug}/`);
  }

  return {
    title: page.shortTitle,
    description: page.description,
    alternates: { canonical: `/${page.slug}/` },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/${page.slug}/`,
      type: 'article'
    }
  };
}

export default async function PostCarePage({ params }: PageProps<'/[postCareSlug]'>) {
  const { postCareSlug } = await params;
  const page = getPostCarePage(postCareSlug);

  if (!page) {
    const post = await getRootBlogPostBySlug(postCareSlug);
    if (!post) notFound();
    return <BlogArticle post={post} pagePath={`/${post.slug}/`} />;
  }

  const pagePath = `/${page.slug}/`;
  const medicalPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${abs(pagePath)}#webpage`,
    url: abs(pagePath),
    name: page.title,
    headline: page.title,
    description: page.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${abs('/')}#website` },
    publisher: { '@id': `${abs('/')}#organization` },
    about: {
      '@type': 'MedicalProcedure',
      name: page.treatmentName
    },
    audience: {
      '@type': 'PeopleAudience',
      audienceType: 'RENU Medical Aesthetics patients'
    }
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: page.title, path: pagePath }
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(medicalPageJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{page.title}</span>
          </nav>
          <span className={styles.eyebrow}>Patient Aftercare</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </div>
      </header>

      <div className={styles.layout}>
        <article className={styles.article}>
          {page.slug === 'coolpeel-laser-post-care-instructions' && (
            <div className={styles.personalizedNote}>
              <strong>Your personalized plan comes first.</strong>
              <p>Please refer to the personalized post-care instructions provided by your technician for more detail.</p>
            </div>
          )}

          {page.intro && <p className={styles.intro}>{page.intro}</p>}

          {page.sections.map((section, index) => {
            const sectionId = `post-care-section-${index + 1}`;
            return (
              <section className={styles.section} aria-labelledby={sectionId} key={section.title}>
                <h2 id={sectionId}>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items && (
                  <ul>
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </section>
            );
          })}

          {page.showRedLight && (
            <aside className={styles.supportCard}>
              <h2>Red Light Treatment</h2>
              <p>You may come into the office for the “Red Light Treatment,” which helps reduce redness, swelling, and bruising, resulting in a shorter healing time. Please call the office first to make sure the light is available.</p>
            </aside>
          )}

          <aside className={styles.urgentCard} aria-label="After-hours physician support and emergency guidance">
            <span>After-Hours Physician Support</span>
            <h2>Physician-led care continues after your visit.</h2>
            {page.contactNote && <p className={styles.treatmentAlert}>{page.contactNote}</p>}
            <p>Dr. Valerie Barrett, MD provides an after-hours physician line for urgent concerns related to a recent RENU treatment. Outside normal office hours, call <strong>772-919-1370</strong>.</p>
            <a className="btn btn--primary" href="tel:7729191370">Call the After-Hours Physician Line</a>

            <div className={styles.emergencyCallout}>
              <strong>Medical emergency? Call 911 immediately.</strong>
              <p>If you believe you are experiencing a medical emergency, call 911 or go to the nearest emergency department. Do not wait for a return call from RENU or use the after-hours physician line in place of emergency services.</p>
            </div>

            <p className={styles.routineNote}>The after-hours line is for urgent post-treatment concerns. For routine questions or scheduling, contact the Stuart or Tequesta office during normal business hours.</p>
          </aside>

        </article>

        <aside className={styles.contactCard} aria-label="RENU office contact information">
          <span className={styles.contactEyebrow}>Need help?</span>
          <h2>Call your RENU office</h2>
          <div className={styles.office}>
            <strong>Stuart</strong>
            <a href="tel:7722664450">772-266-4450</a>
          </div>
          <div className={styles.office}>
            <strong>Tequesta</strong>
            <a href="tel:5614066123">561-406-6123</a>
          </div>
          <p>Our team can answer questions about the instructions provided after your treatment.</p>
        </aside>
      </div>
    </>
  );
}
