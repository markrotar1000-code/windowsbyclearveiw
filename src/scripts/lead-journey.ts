import { FIRST_TOUCH_KEY, hasAnalyticsConsent, VISITOR_ID_KEY, VISITS_KEY } from '../lib/analytics-preferences.mjs';
import { safeAnalyticsReferrer } from './analytics-page-context.ts';
import { readIntent } from './intent-tracking.ts';

const MAX_VISITS = 25;

function readJson(storage: Storage, key: string, fallback: unknown) {
  try { return JSON.parse(storage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}

export function trackVisitJourney() {
  if (!hasAnalyticsConsent(window)) return;
  try {
    const path = location.pathname;
    const now = Date.now();
    if (!localStorage.getItem(VISITOR_ID_KEY)) {
      const id = crypto.randomUUID ? crypto.randomUUID() : `${now}-${Math.random().toString(16).slice(2)}`;
      localStorage.setItem(VISITOR_ID_KEY, id);
    }
    if (!localStorage.getItem(FIRST_TOUCH_KEY)) {
      const params = new URLSearchParams(location.search);
      const pageReferrer = (window as Window & { clearviewPageReferrer?: string }).clearviewPageReferrer;
      localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify({
        path,
        referrer: pageReferrer ?? safeAnalyticsReferrer(document.referrer),
        utm_source: params.get('utm_source'),
        utm_medium: params.get('utm_medium'),
        utm_campaign: params.get('utm_campaign'),
        ts: now,
      }));
    }

    const storedVisits = readJson(sessionStorage, VISITS_KEY, []);
    const visits = Array.isArray(storedVisits) ? storedVisits : [];
    if (visits.at(-1)?.path !== path) {
      visits.push({ path, title: document.title, ts: now });
      sessionStorage.setItem(VISITS_KEY, JSON.stringify(visits.slice(-MAX_VISITS)));
    }
  } catch { /* Tracking must never interrupt navigation. */ }
}

export function appendVisitJourney(data: FormData) {
  for (const name of ['analytics_consent', 'visitor_id', 'visit_journey']) data.delete(name);
  if (!hasAnalyticsConsent(window)) return;
  try {
    const visitorId = localStorage.getItem(VISITOR_ID_KEY) || '';
    const journey = JSON.stringify({
      visits: readJson(sessionStorage, VISITS_KEY, []),
      firstTouch: readJson(localStorage, FIRST_TOUCH_KEY, null),
      intent: readIntent(),
    });
    data.set('visitor_id', visitorId);
    data.set('visit_journey', journey);
    data.set('analytics_consent', 'granted');
  } catch { /* The form can still be submitted without the optional history. */ }
}
