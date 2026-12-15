type AnalyticsParams = Record<string, string | number | boolean | undefined>;

type AnalyticsWindow = Window & {
  gtag?: (command: 'event', eventName: string, params?: AnalyticsParams) => void;
};

// Conversion events intentionally contain no patient contact information,
// treatment concerns, form text or other health-related data.
export function trackRenuEvent(eventName: string, params: AnalyticsParams = {}) {
  if (typeof window === 'undefined') return;
  (window as AnalyticsWindow).gtag?.('event', eventName, params);
}
