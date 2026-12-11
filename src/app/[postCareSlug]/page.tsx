import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import { getPostCarePage, POST_CARE_PAGES } from '@/data/post-care';
import styles from './post-care.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return POST_CARE_PAGES.map((page) => ({ postCareSlug: page.slug }));
}

export async function generateMetadata({ params }: PageProps<'/[postCareSlug]'>): Promise<Metadata> {
  const { postCareSlug } = await params;
  const page = getPostCarePage(postCareSlug);

  if (!page) notFound();

  return {
    title: page.shortTitle,
    description: page.description,
    alternates: { canonical: `/${page.slug}/` },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/${page.slug}/`
    }
  };
}

export default async function PostCarePage({ params }: PageProps<'/[postCareSlug]'>) {
  const { postCareSlug } = await params;
  const page = getPostCarePage(postCareSlug);

  if (!page) notFound();

  return (
    <>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Post-Care Instructions</span>
          </nav>
          <span className={styles.eyebrow}>Patient Aftercare</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </div>
      </header>

      <div className={styles.layout}>
        <article className={styles.article}>
          <div className={styles.personalizedNote}>
            <strong>Follow your personalized care plan.</strong>
            <p>If your RENU provider gave you instructions that differ from this page, follow the personalized instructions provided to you.</p>
          </div>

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

          {page.contactNote && (
            <aside className={styles.urgentCard} aria-label="When to contact Dr. Barrett">
              <span>Questions or concerns?</span>
              <p>{page.contactNote}</p>
              <a className="btn btn--primary" href="tel:7729191370">Call Dr. Barrett: 772-919-1370</a>
            </aside>
          )}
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
