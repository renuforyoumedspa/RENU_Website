import Link from '@/components/Link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getAboutPageMedia } from '@/sanity/lib/queries';
import { imageSrc } from '@/sanity/lib/image';
import BookingLink from '@/components/BookingLink';

export const metadata: Metadata = {
  title: 'About Dr. Valerie Barrett, MD',
  description: 'Meet Dr. Valerie Barrett, MD, founder of RENU with 25+ years of medical aesthetics experience and clinics in Stuart and Tequesta, Florida.',
  alternates: { canonical: '/about/' }
};

export default async function AboutPage() {
  // Portrait and team photos are managed in Sanity: "Dr. Barrett & Team".
  // The Dr. Barrett photos on this page are fixed files; the Sanity
  // portrait is used on the homepage.
  const { teamPhotos } = await getAboutPageMedia();
  return (
    <>
      <section className="split-hero">
        <div className="split-hero__content">
          <span className="split-hero__eyebrow">About the Practice</span>
          <h1 className="split-hero__title">Dr. Valerie Barrett, MD</h1>
          <p className="split-hero__lead">Founder of RENU Medical Aesthetics, with more than 25 years of experience creating personalized, natural-looking nonsurgical treatment plans.</p>
        </div>
        <div className="split-hero__media">
          <Image
            src="/assets/dr-barrett-about-header.jpg"
            alt="Dr. Valerie Barrett holding a skincare product at RENU Medical Aesthetics"
            fill
            priority
            sizes="(min-width: 760px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="section section--bg-surface" id="dr-barrett" aria-labelledby="dr-barrett-heading">
        <div className="container provider">
          <div className="provider__media">
            {/* Fixed photo for this page (the homepage uses the Sanity portrait). */}
            <Image
              src="/assets/dr-barrett-about-portrait.jpg"
              alt="Dr. Valerie Barrett, MD, beside an Ultherapy® display at RENU Medical Aesthetics"
              fill
              sizes="(min-width: 960px) 40vw, 90vw"
            />
          </div>
          <div className="provider__content">
            <span className="eyebrow">25+ Years of Medical Aesthetics Experience</span>
            <h2 className="section-title" id="dr-barrett-heading">Meet Dr. Barrett</h2>
            <div className="provider__credentials">
              <span className="provider__credential"><span className="icon-dot" aria-hidden="true"></span>Board-Certified MD</span>
              <span className="provider__credential"><span className="icon-dot" aria-hidden="true"></span>25+ Years of Expertise</span>
              <span className="provider__credential"><span className="icon-dot" aria-hidden="true"></span>10,000+ Procedures Performed</span>
              <span className="provider__credential"><span className="icon-dot" aria-hidden="true"></span>Founder, RENU Medical Aesthetics</span>
            </div>
            <p className="provider__quote">
              &quot;My goal is never to change how you look — it&apos;s to help you look like the most
              rested, confident version of yourself.&quot;
            </p>
            <p className="section-sub" style={{ marginBottom: 'var(--space-md)' }}>
              For more than 25 years and across 10,000+ procedures, Dr. Barrett has practiced medical aesthetics with
              one guiding philosophy: the best results should look refreshed and natural,
              never overdone. She founded RENU Medical Aesthetics in 2002 and leads both
              the Stuart and Tequesta clinics.
            </p>
            <p className="section-sub" style={{ marginBottom: 'var(--space-md)' }}>
              Dr. Barrett personally performs injectable treatments such
              as <Link href="/treatments/botox/" className="text-link">Botox®</Link>, <Link href="/treatments/sculptra/" className="text-link">Sculptra®</Link> and{' '}
              <Link href="/treatments/restylane/" className="text-link">Restylane®</Link>, along with the <Link href="/treatments/renulift/" className="text-link">RENUlift™</Link> thread lift, and designs each
              patient&apos;s plan around anatomy, goals, timing and comfort. RENU&apos;s clinical
              team provides other services under her leadership. <Link href="/treatments/coollaser/" className="text-link">RENU Cool Laser</Link>,{' '}
              <Link href="/treatments/ultherapy/" className="text-link">Ultherapy®</Link> and <Link href="/treatments/tightening/" className="text-link">Body Sculpting &amp; Tightening</Link> are performed by a laser
              technician with over four years of experience who trained under Dr. Barrett.
            </p>
            <p className="section-sub" style={{ marginBottom: 'var(--space-lg)' }}>
              Patients come to RENU from <Link href="/locations/stuart/" className="text-link">Stuart</Link>, <Link href="/locations/tequesta/" className="text-link">Tequesta</Link>, Jupiter, Palm Beach Gardens,
              Port St. Lucie, Hobe Sound, Palm City, Jensen Beach and throughout Martin
              County for honest guidance and treatment plans built for lasting,
              natural-looking results.
            </p>
            <div className="btn-group">
              <BookingLink className="btn btn--primary">Book a Consultation</BookingLink>
              <Link href="/treatments/" className="btn btn--secondary">Explore RENU Treatments</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="split-body">
        <div className="split-body__main">
          <h2 className="detail-h2">Our mission</h2>
          <p className="detail-treats__p">Our mission at RENU Medical Aesthetics is to provide quality, honest and meaningful care to our clients.</p>
          <p className="detail-treats__p" style={{ fontSize: '13.5px', color: 'var(--renu-meta-faint)' }}>— quoted verbatim from renuforyou.com</p>
        </div>
        <div className="split-body__aside">
          <div className="credential-grid">
            <div className="credential-grid__cell"><div className="credential-grid__key">Credential</div><div className="credential-grid__value">Board-certified MD</div></div>
            <div className="credential-grid__cell"><div className="credential-grid__key">Experience</div><div className="credential-grid__value">25+ years</div></div>
            <div className="credential-grid__cell"><div className="credential-grid__key">Focus</div><div className="credential-grid__value">Non-surgical only</div></div>
            <div className="credential-grid__cell"><div className="credential-grid__key">Injectables</div><div className="credential-grid__value">Done by Dr. Barrett</div></div>
            <div className="credential-grid__cell"><div className="credential-grid__key">Plans</div><div className="credential-grid__value">Designed by Dr. Barrett</div></div>
          </div>
        </div>
      </div>

      <section className="page-header" id="team">
        <div className="page-header__inner">
          <span className="page-header__eyebrow">Our Team</span>
          <h2 className="page-header__title" style={{ fontSize: 'var(--text-xl)' }}>The team behind every visit.</h2>
          <p className="page-header__lead">Small by design. You&apos;ll see the same faces at every visit — supporting Dr. Barrett at both the Stuart and Tequesta clinics.</p>
        </div>
      </section>

      {/* General team photos — no per-person name cards (client request). */}
      {teamPhotos.length > 0 && (
        <div className="team-photos">
          {teamPhotos.map((photo, i) => {
            const src = imageSrc(photo.image);
            return src ? (
              <div className="team-photos__item" key={i}>
                <Image src={src} alt={photo.alt || 'The RENU Medical Aesthetics team'} fill sizes="(min-width: 980px) 25vw, 50vw" />
              </div>
            ) : null;
          })}
        </div>
      )}
    </>
  );
}
