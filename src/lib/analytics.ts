declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'select_scenario'
  | 'copy_summary'
  | 'toggle_advanced_housing'
  | 'share_line_result'
  | 'print_pdf'
  | 'click_line_consult'
  | 'click_phone_call';

/**
 * Send a privacy-safe interaction event to GA4 (never includes user salary or tax figures).
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  try {
    window.gtag('event', eventName, params);
  } catch {
    // Ignore analytics errors so calculator UX is never disrupted
  }
}
