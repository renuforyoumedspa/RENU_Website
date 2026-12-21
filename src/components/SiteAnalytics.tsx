'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from '@/components/Link';
import { BOOKING_URL } from '@/data/site-data';
import {
  ANALYTICS_CONSENT_KEY,
  ANALYTICS_PREFERENCES_EVENT,
  getRenuPageGroup,
  getRenuPageStage,
  trackRenuEvent,
  trackRenuPageView,
  type RenuClickArea
} from '@/lib/analytics';

type Consent = 'unknown' | 'granted' | 'denied';

const rawMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const measurementId = rawMeasurementId && /^G-[A-Z0-9]+$/.test(rawMeasurementId)
  ? rawMeasurementId
  : undefined;

function isSensitiveAftercarePath(pathname: string) {
  return pathname.includes('post-care-instructions');
}
function getClickArea(element: Element): RenuClickArea {
  if (element.closest('.chrome-header')) return 'header';
  if (element.closest('.chrome-sticky-bar')) return 'sticky_bar';
  if (element.closest('.chrome-footer')) return 'footer';
  if (element.closest('main')) return 'main';
  return 'other';
}

export default function SiteAnalytics() {
  const pathname = usePathname();
  const pageGroup = useMemo(() => getRenuPageGroup(pathname), [pathname]);
  const pageStage = useMemo(() => getRenuPageStage(pathname), [pathname]);
  const [consent, setConsent] = useState<Consent>('unknown');
  const analyticsReady = useRef(false);

  useEffect(() => {
    if (!measurementId) return;
    const saved = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    const restoreTimer = saved === 'granted' || saved === 'denied'
      ? window.setTimeout(() => setConsent(saved), 0)
      : undefined;

    const reopenPreferences = () => setConsent('unknown');
    window.addEventListener(ANALYTICS_PREFERENCES_EVENT, reopenPreferences);
    return () => {
      if (restoreTimer !== undefined) window.clearTimeout(restoreTimer);
      window.removeEventListener(ANALYTICS_PREFERENCES_EVENT, reopenPreferences);
    };
  }, []);

  useEffect(() => {
    if (!measurementId || consent !== 'granted' || !analyticsReady.current || isSensitiveAftercarePath(pathname)) return;
    trackRenuPageView(pageGroup, pageStage);
  }, [consent, pageGroup, pageStage, pathname]);

  useEffect(() => {
    if (!measurementId || consent !== 'granted') {
      analyticsReady.current = false;
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag(...args: Parameters<NonNullable<Window['gtag']>>) {
      window.dataLayer?.push(args);
    };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      anonymize_ip: true
    });
    analyticsReady.current = true;
    if (!isSensitiveAftercarePath(window.location.pathname)) {
      trackRenuPageView(
        getRenuPageGroup(window.location.pathname),
        getRenuPageStage(window.location.pathname)
      );
    }
  }, [consent]);

  useEffect(() => {
    if (!measurementId || consent !== 'granted' || isSensitiveAftercarePath(pathname)) return;

    function recordConversion(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a');
      if (!link) return;

      const clickArea = getClickArea(link);

      if (link.href.startsWith('tel:')) {
        if (link.href.includes('7729191370')) return;
        trackRenuEvent('phone_click', { click_area: clickArea });
      } else if (link.href.startsWith(BOOKING_URL)) {
        trackRenuEvent('booking_click', { click_area: clickArea });
      } else {
        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin || isSensitiveAftercarePath(destination.pathname)) return;
        trackRenuEvent('navigation_click', {
          click_area: clickArea,
          target_group: getRenuPageGroup(destination.pathname),
          target_stage: getRenuPageStage(destination.pathname)
        });
      }
    }

    document.addEventListener('click', recordConversion, { capture: true });
    return () => document.removeEventListener('click', recordConversion, { capture: true });
  }, [consent, pathname]);

  useEffect(() => {
    if (!measurementId || consent !== 'granted' || isSensitiveAftercarePath(pathname)) return;

    const reached = new Set<number>();
    const thresholds = [25, 50, 75, 90] as const;
    const recordScrollDepth = () => {
      const total = document.documentElement.scrollHeight;
      if (total <= 0) return;
      const percent = Math.min(100, Math.round(((window.scrollY + window.innerHeight) / total) * 100));
      thresholds.forEach((threshold) => {
        if (percent >= threshold && !reached.has(threshold)) {
          reached.add(threshold);
          trackRenuEvent('scroll_depth', { scroll_percent: threshold });
        }
      });
    };

    window.addEventListener('scroll', recordScrollDepth, { passive: true });
    recordScrollDepth();
    return () => window.removeEventListener('scroll', recordScrollDepth);
  }, [consent, pathname]);

  function chooseConsent(nextConsent: Exclude<Consent, 'unknown'>) {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, nextConsent);
    setConsent(nextConsent);
    if (nextConsent === 'denied') {
      window.gtag?.('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  }

  if (!measurementId) return null;

  return (
    <>
      {consent === 'granted' && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
          strategy="afterInteractive"
        />
      )}

      {consent === 'unknown' && (
        <aside className="analytics-consent" aria-label="Analytics choices">
          <div>
            <strong>Help us improve the RENU website</strong>
            <p>
              With your permission, privacy-limited analytics count broad page groups and booking or call clicks.
              Treatment page names, aftercare pages and form entries are not sent. <Link href="/privacy/">Privacy details</Link>
            </p>
          </div>
          <div className="analytics-consent__actions">
            <button type="button" className="btn btn--primary" onClick={() => chooseConsent('granted')}>Allow analytics</button>
            <button type="button" className="btn btn--secondary" onClick={() => chooseConsent('denied')}>No thanks</button>
          </div>
        </aside>
      )}
    </>
  );
}
