import Link from '@/components/Link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PortableText } from '@portabletext/react';
import { getAllTreatments, getTreatmentBySlug, getRelatedTreatments } from '@/sanity/lib/queries';
import { imageSrc } from '@/sanity/lib/image';
import { resolveBeforeAfter } from '@/lib/before-after';
import { DEFAULT_VISIT_STEPS, getDefaultAccordions, getDefaultFaqs } from '@/data/shared-content';
import { treatmentSearchCopy, treatmentSummary } from '@/data/treatment-search-copy';
import { EXOSOME_ADDON } from '@/data/add-ons';
import BookingLink from '@/components/BookingLink';
import ClinicChoice from '@/components/ClinicChoice';
import EventPromo from '@/components/EventPromo';
import MedicalReview from '@/components/MedicalReview';
import { abs, breadcrumbJsonLd, faqJsonLd, jsonLdScript } from '@/lib/seo';
import { medicalReviewWebPageJsonLd } from '@/lib/medical-review';

const COOL_LASER_GUIDES = [
  {
    href: '/blog/laser-resurfacing-season-south-florida/',
    title: 'Planning laser resurfacing in South Florida',
    text: 'Prepare questions for your consultation in Stuart or Tequesta, near Jupiter.'
  },
  {
    href: '/cool-peel-before-after/',
    title: 'CoolPeel before and after',
    text: 'See existing RENU Cool Laser patient results and learn what makes a useful comparison.'
  },
  {
    href: '/cool-peel-recovery-day-by-day/',
    title: 'CoolPeel recovery day by day',
    text: 'Review a practical healing timeline while keeping your technician’s personalized instructions first.'
  },
  {
    href: '/co2-laser-recovery-photos/',
    title: 'CO2 laser recovery photos',
    text: 'Understand what recovery photographs can show and why settings, treatment depth and healing matter.'
  }
] as const;


// Existing patient aftercare pages, not new clinical guidance. Only map
// treatments whose procedure matches the documented instructions; do not
// infer a device, product, or protocol from a similar treatment name.
const TREATMENT_AFTERCARE = {
  botox: { href: '/botox-xeomin-dysport-post-care-instructions/', label: 'Wrinkle-relaxing injectable aftercare instructions' },
  dysport: { href: '/botox-xeomin-dysport-post-care-instructions/', label: 'Wrinkle-relaxing injectable aftercare instructions' },
  xeomin: { href: '/botox-xeomin-dysport-post-care-instructions/', label: 'Wrinkle-relaxing injectable aftercare instructions' },
  lips: { href: '/dermal-filler-post-care-instructions/', label: 'Dermal filler aftercare instructions' },
  restylane: { href: '/dermal-filler-post-care-instructions/', label: 'Dermal filler aftercare instructions' },
  lyft: { href: '/dermal-filler-post-care-instructions/', label: 'Dermal filler aftercare instructions' },
  sculptra: { href: '/sculptra-post-care-instructions/', label: 'Collagen-stimulating injectable aftercare instructions' },
  microneedling: { href: '/microneedling-post-care-instructions/', label: 'Microneedling aftercare instructions' }
} as const satisfies Record<string, { href: string; label: string }>;

const BROW_LIFT_COMPARISON_FAQ = {
  q: 'Is a thread brow lift the same as a wrinkle-relaxing injectable?',
  a: 'No. A thread brow lift uses threads to support the brow, while wrinkle-relaxing injectables act on muscles. They are different approaches. A consultation with RENU helps you discuss which, if either, fits your goals.'
};

const CONSERVATIVE_FACT_OVERRIDES: Partial<Record<string, { resultsShow: string; lasts: string }>> = {
  renulift: { resultsShow: 'Discussed at consult', lasts: 'Varies by patient' },
  tightening: { resultsShow: 'Discussed at consult', lasts: 'Varies by patient' }
};

const RENU_LIFT_FAQS = [
  {
    q: 'What is a thread lift?',
    a: 'A thread lift uses threads placed beneath the skin to create physical lift and support without incisions. A consultation determines whether this approach fits your anatomy and goals.'
  },
  {
    q: 'What concerns does RENUlift address?',
    a: 'RENUlift is listed at RENU for sagging skin, jowls and midface concerns. Your consultation determines whether it is appropriate for the areas you want to address.'
  },
  {
    q: 'Is RENUlift the same as a surgical facelift?',
    a: 'No. RENUlift is a non-surgical thread lift and does not replace a surgical facelift. Your consultation helps determine which type of evaluation fits your concerns.'
  },
  {
    q: 'Where can I book a thread lift consultation?',
    a: 'RENU offers consultations at its Stuart and Tequesta, Florida locations.'
  }
] as const;

const FILLER_OPTIONS_FAQ = {
  q: 'How do RENU’s filler options differ?',
  a: 'Different fillers are selected for different areas and goals. RENU’s current treatment information describes a flexible option for facial volume and folds and a firmer option used higher on the cheekbone for projection. Dr. Barrett confirms the appropriate product and placement after an individualized facial assessment.'
};

export async function generateStaticParams() {
  const treatments = await getAllTreatments();
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await getTreatmentBySlug(slug);
  if (!treatment) return {};
  const { title, description } = treatmentSearchCopy(treatment);
  const image = imageSrc(treatment.image);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/treatments/${treatment.slug}/` },
    openGraph: {
      title,
      description,
      url: `/treatments/${treatment.slug}/`,
      images: image ? [{ url: image, width: 1536, height: 1024, alt: treatment.slug === 'kybella' ? 'Kybella®' : treatment.name }] : undefined
    }
  };
}

// schema.org only accepts these two for a cosmetic procedure's type.
const procedureType = (techs: string[]) =>
  techs.some((t) => t === 'Injectable' || t === 'Thread' || t === 'Microneedling')
    ? 'https://schema.org/PercutaneousProcedure'
    : 'https://schema.org/NoninvasiveProcedure';

const isPriceQuestion = (question: string) =>
  /\b(?:cost|price|pricing)\b/i.test(question) ||
  /\bhow much\s+(?:is|are|does|do|will|would|can)\b/i.test(question);

export default async function TreatmentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const treatment = await getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const visitSteps = treatment.visitSteps?.length ? treatment.visitSteps.map((s) => s.text) : DEFAULT_VISIT_STEPS.map((s) => s.text);
  const displayName = treatment.slug === 'kybella' ? 'Kybella®' : treatment.name;
  const isUltherapy = treatment.slug === 'ultherapy';
  const localHeadings: Record<string, string> = {
    botox: 'Botox® in Stuart & Tequesta, FL',
    lips: 'Lip Filler in Stuart & Tequesta, FL',
    coollaser: 'Cool Laser Skin Resurfacing in Stuart & Tequesta, FL',
    ultherapy: 'Ultherapy® Skin Tightening in Stuart & Tequesta, FL',
    microneedling: 'Microneedling for Acne Scars & Texture in Stuart & Tequesta, FL',
    kybella: 'Kybella® for Under-Chin Fullness in Stuart & Tequesta, FL',
    dysport: 'Dysport® Injections in Stuart & Tequesta, FL',
    xeomin: 'Xeomin® for Facial Lines in Stuart & Tequesta, FL',
    sculptra: 'Sculptra® Collagen Stimulator in Stuart & Tequesta, FL',
    radiesse: 'Radiesse® for Jawline, Lower Face & Hands in Stuart & Tequesta, FL',
    necklift: 'Non-Surgical Neck Lift in Stuart & Tequesta, FL',
    browlift: 'Non-Surgical Thread Brow Lift in Stuart & Tequesta, FL',
    renulift: 'RENUlift™ Thread Lift in Stuart & Tequesta, FL',
    restylane: 'Restylane® Dermal Fillers in Stuart & Tequesta, FL',
    lyft: 'Restylane® Lyft Filler in Stuart & Tequesta, FL',
    hair: 'Hair Restoration in Stuart & Tequesta, FL',
    plasmapen: 'Plasma Pen in Stuart & Tequesta, FL',
    tightening: 'Body Skin Tightening in Stuart & Tequesta, FL',
    buttlift: 'Nonsurgical Butt Lift in Stuart & Tequesta, FL',
  };
  const sourceFaqs = treatment.faqs || [];
  const authoredFaqs = treatment.slug === 'renulift'
    ? [...RENU_LIFT_FAQS]
    : treatment.slug === 'restylane'
      ? [...sourceFaqs.filter((faq) => !/^What concerns can Restylane/i.test(faq.q)), FILLER_OPTIONS_FAQ]
      : sourceFaqs;
  const baseFaqs = authoredFaqs.length >= 4
    ? authoredFaqs
    : [...authoredFaqs, ...getDefaultFaqs(treatment).slice(0, 5 - authoredFaqs.length)];
  // RENU does not publish treatment pricing or cost guidance online. Keep
  // price questions out of both the visible FAQ and FAQPage structured data.
  const faqs = baseFaqs.filter((faq) => !isPriceQuestion(faq.q)).map((faq) => {
    if (treatment.slug === 'browlift' && /^What concerns does RENU[’']s Brow Lift page address\?$/i.test(faq.q)) {
      return BROW_LIFT_COMPARISON_FAQ;
    }
    if (treatment.slug === 'ultherapy' && faq.q === 'What happens at a Ultherapy® consultation?') {
      return { ...faq, q: 'What happens at an Ultherapy® consultation?' };
    }
    // Use patient questions, not descriptions of the website. Retain the
    // concerns and individual assessment already documented for these options.
    if (treatment.slug === 'lyft' && faq.q === 'What concerns does the RENU Restylane Lyft page address?') {
      return {
        q: 'What can Restylane Lyft help with?',
        a: 'RENU considers this firmer filler for selected cheek-volume and facial-definition goals, including projection higher on the cheekbone. Dr. Barrett determines whether this option, another option or no treatment is appropriate at your consultation.'
      };
    }
    if (treatment.slug === 'radiesse' && faq.q === 'What areas does the RENU Radiesse page address?') {
      return {
        q: 'What can Radiesse help with?',
        a: 'Jawline and lower-face contour are among the concerns discussed at RENU; the treatment information also includes a hand rejuvenation patient example. Dr. Barrett confirms the appropriate treatment area during consultation.'
      };
    }
    return faq;
  });
  const aftercare = TREATMENT_AFTERCARE[treatment.slug as keyof typeof TREATMENT_AFTERCARE];
  // Before & after photos from Sanity (treatment → "Before & after photos").
  const realBeforeAfters = (treatment.beforeAfters || [])
    .map((entry) => ({ entry, resolved: resolveBeforeAfter(entry) }))
    .filter((b) => b.resolved.mode !== 'placeholder');
  const accordions = getDefaultAccordions(treatment);
  const relatedOverrides: Partial<Record<string, string[]>> = {
    botox: ['xeomin', 'dysport', 'lips'],
    browlift: ['renulift', 'botox', 'ultherapy'],
    buttlift: ['sculptra', 'radiesse', 'tightening'],
    ultherapy: ['coollaser', 'necklift', 'sculptra'],
    coollaser: ['microneedling', 'ultherapy', 'sculptra'],
    dysport: ['botox', 'xeomin', 'lips'],
    kybella: ['necklift', 'ultherapy', 'radiesse'],
    lips: ['restylane', 'lyft', 'botox'],
    lyft: ['restylane', 'lips', 'sculptra'],
    microneedling: ['coollaser', 'plasmapen', 'ultherapy'],
    necklift: ['ultherapy', 'kybella', 'radiesse'],
    plasmapen: ['coollaser', 'ultherapy', 'microneedling'],
    radiesse: ['sculptra', 'necklift', 'kybella'],
    renulift: ['browlift', 'necklift', 'ultherapy'],
    restylane: ['lyft', 'lips', 'radiesse'],
    sculptra: ['radiesse', 'ultherapy', 'coollaser'],
    tightening: ['ultherapy', 'coollaser', 'sculptra'],
    xeomin: ['botox', 'dysport', 'lips']
  };
  const relatedSlugs = relatedOverrides[treatment.slug];
  const related = relatedSlugs
    ? (await Promise.all(relatedSlugs.map((relatedSlug) => getTreatmentBySlug(relatedSlug))))
        .filter((candidate): candidate is NonNullable<typeof candidate> => candidate !== null)
    : await getRelatedTreatments(treatment, 3);
  const heroImageSrc = imageSrc(treatment.image);
  const contentImageSrc = imageSrc(treatment.contentImage);
  const summary = treatmentSummary(treatment);
  const pagePath = `/treatments/${treatment.slug}/`;
  const procedureId = `${abs(pagePath)}#procedure`;
  const facts = { ...treatment.facts, ...CONSERVATIVE_FACT_OVERRIDES[treatment.slug] };
  const procedureDescription = isUltherapy
    ? 'Ultherapy® is a non-invasive ultrasound treatment that lifts and tightens skin on the brow, jawline, neck and chest. Offered at RENU in Stuart and Tequesta, FL.'
    : summary;
  const isInjectable = treatment.techs.includes('Injectable');
  const isLaserTechnicianTreatment = ['coollaser', 'tightening', 'ultherapy'].includes(treatment.slug);
  const hasRelatedSeminars = ['coollaser', 'tightening', 'ultherapy'].includes(treatment.slug);
  const signatureTextParts = isUltherapy && treatment.signature?.text?.includes('RENU Cool Peel Laser')
    ? treatment.signature.text.split('RENU Cool Peel Laser')
    : null;
  const procedureImages = [
    ...(heroImageSrc ? [{
      '@type': 'ImageObject',
      contentUrl: abs(heroImageSrc),
      name: displayName,
      caption: displayName
    }] : []),
    ...realBeforeAfters.flatMap(({ entry, resolved }, index) => {
      const timeframe = entry.timeframe ? ` — ${entry.timeframe}` : '';
      if (resolved.mode === 'paired') {
        return [{
          '@type': 'ImageObject',
          contentUrl: abs(resolved.src),
          name: `${displayName} before and after result ${index + 1}`,
          caption: `${displayName} patient result${timeframe}`
        }];
      }
      if (resolved.mode === 'separate') {
        return [
          {
            '@type': 'ImageObject',
            contentUrl: abs(resolved.beforeSrc),
            name: `${displayName} before result ${index + 1}`,
            caption: `${displayName} patient before${timeframe}`
          },
          {
            '@type': 'ImageObject',
            contentUrl: abs(resolved.afterSrc),
            name: `${displayName} after result ${index + 1}`,
            caption: `${displayName} patient after${timeframe}`
          }
        ];
      }
      return [];
    })
  ];

  // Structured data: the procedure itself, the breadcrumb trail, and the
  // Q&A that's visible in the dedicated FAQ section. The explanatory
  // "What it is / How it works" content is page copy, not FAQ content, so
  // it must not be duplicated as questions in FAQPage structured data.
  const procedureJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': procedureId,
    name: displayName,
    description: procedureDescription,
    url: abs(pagePath),
    image: procedureImages.length ? procedureImages : undefined,
    procedureType: procedureType(treatment.techs),
    bodyLocation: treatment.slug === 'kybella' ? 'Under the chin' : treatment.areas.join(', ')
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: '/treatments/' },
    { name: displayName, path: `/treatments/${treatment.slug}/` }
  ]);
  const faqData = faqJsonLd(faqs);
  const medicalReviewData = medicalReviewWebPageJsonLd({
    review: treatment.medicalReview,
    pagePath,
    name: displayName,
    description: procedureDescription,
    mainEntityId: procedureId
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(procedureJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbs)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqData)} />
      {medicalReviewData && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(medicalReviewData)} />}

      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span className="detail-breadcrumb__sep">/</span>
        <Link href="/treatments/">Treatments</Link> <span className="detail-breadcrumb__sep">/</span>
        <span className="detail-breadcrumb__current">{displayName}</span>
      </nav>

      <section className="detail-hero">
        <div className="detail-hero__content">
          <span className="detail-hero__eyebrow">{treatment.slug === 'kybella' ? 'Face' : treatment.areas.join(' / ')} · {treatment.techs.join(' / ')}</span>
          <h1 className="detail-hero__title">{localHeadings[treatment.slug] || displayName}</h1>
          <p className="detail-hero__blurb">{treatment.slug === 'kybella' ? 'A prescription injectable for moderate to severe fullness under the chin in adults, personally performed by Dr. Valerie Barrett in Stuart and Tequesta, FL.' : treatment.blurb}</p>
          <div className="detail-hero__actions">
            <BookingLink className="btn btn--on-band">{treatment.slug === 'dysport' ? 'Book a Dysport consult' : treatment.cta}</BookingLink>
            <Link href="/find-my-treatment/" className="btn btn--ghost-on-band">Is this right for me?</Link>
          </div>
          <ClinicChoice />
        </div>
        <div className="detail-hero__media">
          {heroImageSrc ? (
            <Image src={heroImageSrc} alt={displayName} fill sizes="(min-width: 780px) 50vw, 100vw" priority />
          ) : (
            <span className="detail-placeholder-caption">treatment hero image</span>
          )}
        </div>
      </section>

      <MedicalReview review={treatment.medicalReview} />

      <section className="detail-facts">
        <div className="detail-facts__cell"><div className="detail-facts__key">Visit length</div><div className="detail-facts__value">{facts?.visitLength}</div></div>
        <div className="detail-facts__cell"><div className="detail-facts__key">Downtime</div><div className="detail-facts__value">{facts?.downtime}</div></div>
        <div className="detail-facts__cell"><div className="detail-facts__key">Results show</div><div className="detail-facts__value">{facts?.resultsShow}</div></div>
        <div className="detail-facts__cell"><div className="detail-facts__key">Lasts</div><div className="detail-facts__value">{facts?.lasts}</div></div>
      </section>

      <section className="detail-body">
        <div className="detail-body__inner">
          <div className="detail-body__main">
            <h2 className="detail-h2">What it treats</h2>
            <div className="detail-treats">
              {/* With a photo, the box takes the photo's own shape so nothing
                  is cropped (often a side-by-side before & after). */}
              {contentImageSrc && (
                <div className="detail-treats__visual">
                  <div
                    className={`detail-treats__media${realBeforeAfters.length > 0 ? ' detail-treats__media--has-results' : ''}`}
                    style={treatment.contentImageDims ? { aspectRatio: `${treatment.contentImageDims.width} / ${treatment.contentImageDims.height}` } : undefined}
                  >
                    <Image src={contentImageSrc} alt={treatment.slug === 'kybella' ? 'Kybella® under-chin area, before and after' : treatment.contentImageAlt || displayName} fill sizes="(min-width: 780px) 480px, 90vw" />
                  </div>
                  {realBeforeAfters.length > 0 && (
                    <Link className="detail-results-card" href="#before-after-results">
                      <span className="detail-results-card__eyebrow">More Before &amp; After Photos</span>
                      <span className="detail-results-card__title">
                        See {realBeforeAfters.length} more {displayName} {realBeforeAfters.length === 1 ? 'result' : 'results'}
                      </span>
                      <span className="detail-results-card__note">Tap to jump to the full gallery, or keep scrolling.</span>
                      <span className="detail-results-card__button">View Results <span aria-hidden="true">↓</span></span>
                    </Link>
                  )}
                </div>
              )}
              <div className="detail-treats__info">
                <div className="detail-treats__prose">
                  {treatment.slug === 'renulift' ? (
                    <>
                      <section>
                        <h3>What a thread lift is</h3>
                        <p>A thread lift places threads beneath the skin to create physical lift and support without incisions. The plan is individualized during consultation rather than based on a standard placement pattern.</p>
                      </section>
                      <section>
                        <h3>What RENUlift addresses</h3>
                        <p>RENUlift is intended for sagging skin, jowls and midface concerns. Your anatomy, goals and treatment history are reviewed before any recommendation is made.</p>
                      </section>
                      <section>
                        <h3>Thread lift or surgery?</h3>
                        <p>A non-surgical thread lift is not the same as a surgical facelift. If your concerns fall outside what a thread lift can reasonably address, the appropriate next step may be an evaluation with a qualified surgeon.</p>
                      </section>
                      <section>
                        <h3>Plan a consultation</h3>
                        <p>RENU offers thread lift consultations at its <Link href="/locations/stuart/">Stuart</Link> and <Link href="/locations/tequesta/">Tequesta</Link> locations. The consultation confirms the appropriate plan before any treatment decision.</p>
                      </section>
                    </>
                  ) : treatment.body
                    ? <PortableText value={treatment.body as never} components={{
                        block: {
                          normal: ({ children, value }) => (
                            <p>
                              {children}
                              {treatment.slug === 'microneedling' && value.children?.some((span) => typeof span.text === 'string' && span.text.startsWith('Microneedling creates controlled micro-injuries')) && (
                                <> Read our <Link href="/blog/microneedling-vs-cool-laser/">microneedling vs. Cool Laser comparison</Link> to prepare for your consultation.</>
                              )}
                            </p>
                          )
                        }
                      }} />
                    : !isUltherapy && <p>{summary}</p>}
                  {isUltherapy && (
                    <section>
                      <h3>Explore treatment and location guides</h3>
                      <p>Read our <Link href="/blog/ultherapy-vs-facelift/">comparison of ultrasound skin tightening and surgical facelift</Link> or our <Link href="/blog/jupiter-residents-ask-where-can-ultherapy-be-performed/">guide for patients near Jupiter</Link>.</p>
                      <p>Visiting from Jupiter? See the <Link href="/locations/tequesta/">Tequesta clinic</Link> for directions and contact details before you book.</p>
                    </section>
                  )}
                  {treatment.slug === 'restylane' && (
                    <section>
                      <h3>Fillers for the jawline and jowls</h3>
                      <p>
                        RENU uses different fillers for different areas and goals. Review the <Link href="/treatments/radiesse/">jawline and lower-face option</Link> and the <Link href="/treatments/lyft/">firmer cheek-volume option</Link>, then let Dr. Barrett confirm the appropriate product and placement after your facial assessment.
                      </p>
                    </section>
                  )}
                </div>
                {/* A complete treatment-specific body replaces the four short
                    template explainers so patients do not have to read the same
                    information twice. */}
                {treatment.slug !== 'renulift' && !treatment.body && (
                  <div className="detail-accordion">
                    {accordions.map((a, i) => (
                      <div className="detail-accordion__item" key={i}>
                        <h3 className="detail-accordion__title">{a.q}</h3>
                        <p>{a.a}</p>
                      </div>
                    ))}
                  </div>
                )}
                {treatment.signature?.text && (
                  <div className="detail-addon detail-addon--signature">
                    <span className="detail-addon__eyebrow">RENU signature</span>
                    {treatment.signature.title && <h3 className="detail-addon__title">{treatment.signature.title}</h3>}
                    <p>
                      {signatureTextParts ? (
                        <>{signatureTextParts[0]}<Link href="/treatments/coollaser/">RENU Cool Peel Laser</Link>{signatureTextParts[1]}</>
                      ) : treatment.signature.text}
                    </p>
                  </div>
                )}
                {EXOSOME_ADDON.slugs.includes(treatment.slug) && (
                  <div className="detail-addon">
                    <span className="detail-addon__eyebrow">Optional add-on</span>
                    <h3 className="detail-addon__title">{EXOSOME_ADDON.title}</h3>
                    <p>{EXOSOME_ADDON.text}</p>
                  </div>
                )}
                {['dysport', 'xeomin'].includes(treatment.slug) && (
                  <div className="detail-addon">
                    <span className="detail-addon__eyebrow">Compare options</span>
                    <h3 className="detail-addon__title">Botox®, Dysport® or Xeomin®?</h3>
                    <p>
                      Read RENU&apos;s <Link href="/blog/jupiter-and-stuart-residents-wonder-botox-vs-dysport-vs-xeomin/">plain-language comparison of the three prescription injectables</Link>, then discuss the best fit for your facial assessment with Dr. Barrett.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <aside className="detail-aside">
            <span className="detail-aside__eyebrow">Book {displayName}</span>
            <h2 className="detail-aside__title">Pick a time online</h2>
            <div className="detail-aside__actions">
              <BookingLink>Book Online</BookingLink>
            </div>
            <ClinicChoice variant="aside" />
            <p className="detail-aside__note">
              {isInjectable ? (
                <>Injectable consultations and treatments are with <Link href="/about/#dr-barrett">Dr. Barrett</Link> and include an individualized facial assessment.</>
              ) : isLaserTechnicianTreatment ? (
                <>This service is performed by a laser technician with over four years of experience who trained under <Link href="/about/#dr-barrett">Dr. Barrett</Link>. Your consultation includes a personalized assessment for this treatment.</>
              ) : (
                <>Your consultation includes a personalized assessment. The appropriate RENU provider depends on the service and treatment plan.</>
              )}
              {' '}There&apos;s no obligation to treat that day.
            </p>
            {isUltherapy && <p className="detail-aside__note">Our Tequesta and Stuart clinics serve Jupiter, Palm Beach Gardens, Hobe Sound, Palm City and Jensen Beach.</p>}
          </aside>
        </div>
      </section>

      <section className="detail-visit">
        <div className="detail-visit__inner">
          <div className="detail-visit__header">
            <span className="eyebrow">What To Expect</span>
            <h2 className="detail-visit__title">How the visit goes</h2>
          </div>
          <div className="detail-visit__grid">
            {visitSteps.map((text, i) => (
              <div className="detail-visit__step" key={i}>
                <span className="detail-visit__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="detail-visit__text">{text}</span>
              </div>
            ))}
          </div>
          {aftercare && (
            <div className="detail-treats__prose" style={{ marginTop: 24 }}>
              <p><strong>Already had your treatment?</strong> If your provider gave you these instructions, you can revisit the <Link href={aftercare.href}>{aftercare.label}</Link>. Follow the personalized guidance from your visit, and contact your RENU clinic with questions.</p>
            </div>
          )}
        </div>
      </section>

      {/* Only real photos: entries without uploaded images are skipped, and
          the section is hidden when a treatment has none (it used to fall
          back to placeholder tiles with made-up captions). */}
      {realBeforeAfters.length > 0 && (
      <section className="detail-ba" id="before-after-results">
        <div className="detail-ba__inner">
          <div className="detail-ba__header">
            <h2 className="detail-ba__title">{displayName} before &amp; after</h2>
          </div>
          <div className="detail-ba__grid">
            {realBeforeAfters.map(({ entry, resolved }, i) => {
              const caption = [entry.patient, entry.timeframe].filter(Boolean).join(' — ');
              const altSuffix = entry.timeframe ? ` (${entry.timeframe})` : '';
              return (
                <figure className="detail-ba__item" key={i}>
                  {resolved.mode === 'paired' ? (
                    <div className="detail-ba__pair detail-ba__pair--paired">
                      <Image src={resolved.src} alt={`${displayName} before and after${altSuffix}`} fill sizes="(min-width: 1080px) 33vw, (min-width: 700px) 50vw, 100vw" />
                    </div>
                  ) : resolved.mode === 'separate' ? (
                    <div className="detail-ba__pair">
                      <div className="detail-ba__half detail-ba__half--before">
                        <Image src={resolved.beforeSrc} alt={`${displayName} before${altSuffix}`} fill sizes="(min-width: 1080px) 17vw, (min-width: 700px) 25vw, 50vw" />
                      </div>
                      <div className="detail-ba__half detail-ba__half--after">
                        <Image src={resolved.afterSrc} alt={`${displayName} after${altSuffix}`} fill sizes="(min-width: 1080px) 17vw, (min-width: 700px) 25vw, 50vw" />
                      </div>
                    </div>
                  ) : null}
                  {caption && <figcaption className="detail-ba__caption">{caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {treatment.slug === 'coollaser' && (
        <section className="detail-guides" aria-labelledby="cool-laser-guides-heading">
          <div className="detail-guides__inner">
            <span className="eyebrow">Results and recovery</span>
            <h2 id="cool-laser-guides-heading" className="detail-guides__title">See real results and plan with clearer information</h2>
            <p className="detail-guides__lead">
              Review RENU patient photography, understand a general recovery timeline and learn what CO2 laser photos can—and cannot—tell you before a consultation.
            </p>
            <div className="detail-guides__grid">
              {COOL_LASER_GUIDES.map((guide) => (
                <Link className="detail-guides__card" href={guide.href} key={guide.href}>
                  <strong>{guide.title}</strong>
                  <span>{guide.text}</span>
                  <span className="detail-guides__action">Read the guide <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="detail-related">
          <div className="detail-related__inner">
            <h2 className="detail-related__title">Related treatments</h2>
            <div className="detail-related__grid">
              {related.map((r) => (
                <Link className="detail-related__card" href={`/treatments/${r.slug}/`} key={r._id}>
                  <div className="detail-related__area">{r.areas[0]}</div>
                  <div className="detail-related__name">{r.name}</div>
                  <div className="detail-related__blurb">{treatmentSummary(r)}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {hasRelatedSeminars && (
        <EventPromo
          heading={`Learn about ${displayName} at a RENU seminar`}
          copy="See when our next physician-led Sip & Talk is scheduled in Tequesta or Stuart, and bring your questions for the RENU team."
        />
      )}

      <section className="detail-faq">
        <div className="detail-faq__inner">
          <h2 className="detail-h2">Questions we get asked</h2>
          <div className="detail-faqs">
            {faqs.map((f, i) => (
              <details key={i}>
                <summary>{f.q}</summary>
                <p>
                  {treatment.slug === 'coollaser' && f.q === 'Can I combine it with Ultherapy?' && f.a.includes('Ultherapy') ? (
                    <>{f.a.split('Ultherapy')[0]}<Link href="/treatments/ultherapy/">Ultherapy</Link>{f.a.split('Ultherapy')[1]}</>
                  ) : f.a}
                </p>
                {treatment.slug === 'coollaser' && f.q === 'What can Cool Laser treat?' && (
                  <p>Compare the two options in our <Link href="/blog/microneedling-vs-cool-laser/">microneedling vs. Cool Laser guide</Link>.</p>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
