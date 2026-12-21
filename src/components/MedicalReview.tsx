import Link from '@/components/Link';
import { getVerifiedMedicalReview, type MedicalReviewRecord } from '@/lib/medical-review';

const reviewDateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC'
});

export default function MedicalReview({ review }: { review?: MedicalReviewRecord }) {
  const verified = getVerifiedMedicalReview(review);
  if (!verified) return null;

  return (
    <aside className="medical-review" aria-label="Medical review information">
      <span className="medical-review__eyebrow">Medical content review</span>
      <strong>Reviewed for accuracy by <Link href="/about/#dr-barrett">Dr. Valerie Barrett, MD</Link></strong>
      <span>Last reviewed {reviewDateFormat.format(new Date(`${verified.reviewedAt}T00:00:00Z`))}</span>
    </aside>
  );
}

