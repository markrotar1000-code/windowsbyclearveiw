export interface AnalyticsPage {
  page_title: string;
  page_location: string;
  page_path: string;
  page_referrer: string;
}

export function safeAnalyticsReferrer(referrer: string) {
  if (!referrer) return '';
  try {
    const url = new URL(referrer);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.origin + url.pathname;
  } catch { /* Invalid referrers are ignored. */ }
  return '';
}
