'use client';

export const ANALYTICS_CONSENT_KEY = 'renu_analytics_consent';
export const ANALYTICS_PREFERENCES_EVENT = 'renu:analytics-preferences';

export type RenuPageGroup =
  | 'home'
  | 'treatments'
  | 'locations'
  | 'blog'
  | 'practice'
  | 'gallery'
  | 'treatment_finder'
  | 'financing'
  | 'events'
  | 'contact'
  | 'other';

export type RenuPageStage =
  | 'home'
  | 'treatment_index'
  | 'treatment_detail'
  | 'location_index'
  | 'location_detail'
  | 'blog_index'
  | 'blog_article'
  | 'provider_trust'
  | 'results_gallery'
  | 'treatment_finder'
  | 'financing'
  | 'events'
  | 'contact'
  | 'other';

export type RenuClickArea = 'header' | 'main' | 'sticky_bar' | 'footer' | 'other';

export type RenuEventName =
  | 'booking_click'
  | 'phone_click'
  | 'generate_lead'
  | 'sign_up'
  | 'navigation_click'
  | 'scroll_depth';

type RenuEventParams = {
  method?: 'contact_form' | 'event_updates';
  click_area?: RenuClickArea;
  target_group?: RenuPageGroup;
  target_stage?: RenuPageStage;
  scroll_percent?: 25 | 50 | 75 | 90;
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
  if (pathname.startsWith('/about') || pathname.startsWith('/our-practice')) return 'practice';
  if (pathname.startsWith('/gallery')) return 'gallery';
  if (pathname.startsWith('/find-my-treatment')) return 'treatment_finder';
  if (pathname.startsWith('/financing')) return 'financing';
  if (pathname.startsWith('/events')) return 'events';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'other';
}

export function getRenuPageStage(pathname: string): RenuPageStage {
  if (pathname === '/') return 'home';
  if (pathname === '/treatments' || pathname === '/treatments/') return 'treatment_index';
  if (pathname.startsWith('/treatments/')) return 'treatment_detail';
  if (pathname === '/locations' || pathname === '/locations/') return 'location_index';
  if (pathname.startsWith('/locations/')) return 'location_detail';
  if (pathname === '/blog' || pathname === '/blog/') return 'blog_index';
  if (pathname.startsWith('/blog/') || pathname.includes('laser') || pathname.includes('microneedling')) return 'blog_article';
  if (pathname.startsWith('/about') || pathname.startsWith('/our-practice')) return 'provider_trust';
  if (pathname.startsWith('/gallery')) return 'results_gallery';
  if (pathname.startsWith('/find-my-treatment')) return 'treatment_finder';
  if (pathname.startsWith('/financing')) return 'financing';
  if (pathname.startsWith('/events')) return 'events';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'other';
}

function analyticsContext(pageGroup: RenuPageGroup, pageStage: RenuPageStage) {
  const origin = typeof window === 'undefined' ? 'https://renuforyou.com' : window.location.origin;
  return {
    page_group: pageGroup,
    page_stage: pageStage,
    // Deliberately use a synthetic group URL. Google Analytics never receives
    // the treatment, article or aftercare URL a visitor was viewing.
    page_location: `${origin}/analytics/${pageGroup}/`,
    page_title: `RENU ${pageStage.replaceAll('_', ' ')}`,
    page_referrer: ''
  };
}

export function trackRenuPageView(pageGroup: RenuPageGroup, pageStage: RenuPageStage) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'page_view', analyticsContext(pageGroup, pageStage));
}

// Conversion events intentionally contain no patient contact information,
// form text, treatment name, page slug, booking selection or health detail.
export function trackRenuEvent(eventName: RenuEventName, params: RenuEventParams = {}) {
  if (typeof window === 'undefined') return;
  const pageGroup = getRenuPageGroup(window.location.pathname);
  const pageStage = getRenuPageStage(window.location.pathname);
  window.gtag?.('event', eventName, {
    ...analyticsContext(pageGroup, pageStage),
    ...(params.method ? { method: params.method } : {}),
    ...(params.click_area ? { click_area: params.click_area } : {}),
    ...(params.target_group ? { target_group: params.target_group } : {}),
    ...(params.target_stage ? { target_stage: params.target_stage } : {}),
    ...(params.scroll_percent ? { scroll_percent: params.scroll_percent } : {})
  });
}
