import Link from '@/components/Link';
import Image from 'next/image';
import BookingLink from '@/components/BookingLink';
import { MOST_RECOMMENDED } from '@/data/recommended';
import { treatmentSummary } from '@/data/treatment-search-copy';
import { imageSrc } from '@/sanity/lib/image';
import type { Treatment } from '@/sanity/lib/queries';

const recommendedOrder = new Map(MOST_RECOMMENDED.map((slug, index) => [slug, index]));

export default function TreatmentCards({
  treatments,
  area = 'All',
  tech = 'All'
}: {
  treatments: readonly Treatment[];
  area?: string;
  tech?: string;
}) {
  const recommended = treatments
    .filter(treatment => recommendedOrder.has(treatment.slug))
    .sort((a, b) => recommendedOrder.get(a.slug)! - recommendedOrder.get(b.slug)!);
  const others = treatments.filter(treatment => !recommendedOrder.has(treatment.slug));

  function card(treatment: Treatment) {
    const image = imageSrc(treatment.image);
    return (
      <article className="idx-card" key={treatment._id}>
        <div className="idx-card__media">
          {image && (
            <Image src={image} alt={treatment.name} fill sizes="(min-width: 1080px) 33vw, (min-width: 620px) 50vw, 90vw" />
          )}
        </div>
        <div className="idx-card__body">
          <div className="idx-card__chips">
            <span className="idx-chip idx-chip--area">{area === 'All' ? treatment.areas[0] : area}</span>
            <span className="idx-chip idx-chip--tech">{tech === 'All' ? treatment.techs[0] : tech}</span>
          </div>
          <h3 className="idx-card__name">{treatment.name}</h3>
          <p className="idx-card__blurb">{treatmentSummary(treatment)}</p>
          <div className="idx-card__actions">
            <Link href={`/treatments/${treatment.slug}/`} className="btn btn--primary">
              View {treatment.name}
            </Link>
            <BookingLink className="btn btn--secondary">Book visit</BookingLink>
          </div>
        </div>
      </article>
    );
  }

  return (
    <>
      {recommended.length > 0 && (
        <section className="idx-group" aria-labelledby="idx-group-top">
          <h2 className="idx-group__title" id="idx-group-top">Most sought-after treatments</h2>
          <div className="idx-grid">{recommended.map(card)}</div>
        </section>
      )}
      {others.length > 0 && (
        <section className="idx-group" aria-labelledby="idx-group-rest">
          <h2 className="idx-group__title" id="idx-group-rest">
            {recommended.length > 0 ? 'More treatments' : 'Treatment options'}
          </h2>
          <div className="idx-grid">{others.map(card)}</div>
        </section>
      )}
    </>
  );
}
