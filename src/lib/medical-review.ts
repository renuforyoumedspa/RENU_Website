import { abs } from '@/lib/seo';

export interface MedicalReviewRecord {
  status?: 'pending' | 'reviewed';
  reviewedAt?: string;
}

export interface VerifiedMedicalReview {
  reviewedAt: string;
}

const REVIEW_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function getVerifiedMedicalReview(review?: MedicalReviewRecord): VerifiedMedicalReview | null {
  if (review?.status !== 'reviewed' || !review.reviewedAt || !REVIEW_DATE_PATTERN.test(review.reviewedAt)) {
    return null;
  }

  const timestamp = Date.parse(`${review.reviewedAt}T00:00:00Z`);
  const today = new Date().toISOString().slice(0, 10);
  if (!Number.isFinite(timestamp) || review.reviewedAt > today) return null;

  return { reviewedAt: review.reviewedAt };
}

export function medicalReviewWebPageJsonLd({
  review,
  pagePath,
  name,
  description,
  mainEntityId
}: {
  review?: MedicalReviewRecord;
  pagePath: string;
  name: string;
  description: string;
  mainEntityId?: string;
}) {
  const verified = getVerifiedMedicalReview(review);
  if (!verified) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${abs(pagePath)}#webpage`,
    url: abs(pagePath),
    name,
    description,
    lastReviewed: verified.reviewedAt,
    reviewedBy: { '@id': `${abs('/')}#dr-valerie-barrett` },
    isPartOf: { '@id': `${abs('/')}#website` },
    publisher: { '@id': `${abs('/')}#organization` },
    mainEntity: mainEntityId ? { '@id': mainEntityId } : undefined
  };
}

