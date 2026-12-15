'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { BOOKING_URL } from '@/data/site-data';
import { trackRenuEvent } from '@/lib/analytics';

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export default function SiteAnalytics() {
  useEffect(() => {
    if (!measurementId) return;

    function recordConversion(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a');
      if (!link) return;

      if (link.href.startsWith('tel:')) {
        trackRenuEvent('phone_click', { page_path: window.location.pathname });
      } else if (link.href.startsWith(BOOKING_URL)) {
        trackRenuEvent('booking_click', { page_path: window.location.pathname });
      }
    }

    document.addEventListener('click', recordConversion, { capture: true });
    return () => document.removeEventListener('click', recordConversion, { capture: true });
  }, []);

  if (!measurementId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="renu-google-analytics" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${measurementId}');`}
      </Script>
    </>
  );
}
