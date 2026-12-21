'use client';

import { ANALYTICS_PREFERENCES_EVENT } from '@/lib/analytics';

const rawMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const hasMeasurementId = Boolean(rawMeasurementId && /^G-[A-Z0-9]+$/.test(rawMeasurementId));

export default function AnalyticsPreferencesButton() {
  if (!hasMeasurementId) return null;

  return (
    <button
      type="button"
      className="chrome-footer__analytics"
      onClick={() => window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT))}
    >
      Analytics choices
    </button>
  );
}

