import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getAllTreatments } from '@/sanity/lib/queries';
import TreatmentCards from '@/components/TreatmentCards';
import ClinicChoice from '@/components/ClinicChoice';
import TreatmentsGrid from '@/components/TreatmentsGrid';

export const metadata: Metadata = {
  title: { absolute: 'Med Spa Treatments in Stuart & Tequesta, FL | RENU' },
  description: 'Explore Botox®, dermal fillers, Ultherapy®, laser resurfacing and other nonsurgical treatments at RENU Medical Aesthetics in Stuart and Tequesta, FL.',
  alternates: { canonical: '/treatments/' }
};

export default async function TreatmentsIndexPage() {
  const treatments = await getAllTreatments();

  return (
    <>
      <section className="idx-header idx-header--dark">
        <div className="idx-header__inner">
          <span className="idx-header__eyebrow">All treatments</span>
          <h1 className="idx-header__title">Nonsurgical treatments in Stuart and Tequesta</h1>
          <p className="idx-header__lead">Explore {treatments.length} treatments for the face, skin, body and hair. Find out what each treatment is for and how to book a consultation.</p>
          <ClinicChoice />
        </div>
      </section>

      <Suspense fallback={
        <section className="idx-results" aria-label="All RENU treatments">
          <div className="idx-results__inner">
            <TreatmentCards treatments={treatments} />
          </div>
        </section>
      }>
        <TreatmentsGrid treatments={treatments} />
      </Suspense>
    </>
  );
}
