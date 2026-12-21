'use client';

export const ANALYTICS_CONSENT_KEY = 'renu_analytics_consent';
export const ANALYTICS_PREFERENCES_EVENT = 'renu:analytics-preferences';

export type RenuPageGroup =
  | 'home'
  | 'treatments'
  | 'locations'
  | 'blog'
  | 'events'
  | 'contact'
  | 'other';

export type RenuEventName = 'booking_click' | 'phone_click' | 'generate_lead' | 'sign_up';

type RenuEventParams = {
  method?: 'contact_form' | 'event_updates';
};

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: 'config' | 'consent' | 'event' | 'js', target: string | Date, params?: AnalyticsParams) => void;
  }
}

export function getRenuPageGroup(pathname: string): RenuPageGroup {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/treatments')) return 'treatments';
  if (pathname.startsWith('/locations')) return 'locations';
  if (pathname.startsWith('/blog') || pathname.includes('laser') || pathname.includes('microneedling')) return 'blog';
  if (pathname.startsWith('/events')) return 'events';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'other';
}

function analyticsContext(pageGroup: RenuPageGroup) {
  const origin = typeof window === 'undefined' ? 'https://renuforyou.com' : window.location.origin;
  return {
    page_group: pageGroup,
    // Deliberately use a synthetic group URL. Google Analytics never receives
    // the treatment, article or aftercare URL a visitor was viewing.
    page_location: `${origin}/analytics/${pageGroup}/`,
    page_title: `RENU ${pageGroup}`,
    page_referrer: ''
  };
}

export function trackRenuPageView(pageGroup: RenuPageGroup) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'page_view', analyticsContext(pageGroup));
}

// Conversion events intentionally contain no patient contact information,
// form text, treatment name, page slug, booking selection or health detail.
export function trackRenuEvent(eventName: RenuEventName, params: RenuEventParams = {}) {
  if (typeof window === 'undefined') return;
  const pageGroup = getRenuPageGroup(window.location.pathname);
  window.gtag?.('event', eventName, {
    ...analyticsContext(pageGroup),
    ...(params.method ? { method: params.method } : {})
  });
}

