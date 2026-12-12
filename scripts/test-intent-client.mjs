import assert from 'node:assert/strict';
import {
  ANALYTICS_CHOICE_KEY, clearLegacyAnalytics, stopOptionalAnalytics,
  VISITOR_ID_KEY, FIRST_TOUCH_KEY, VISITS_KEY, INTENT_KEY, INTENT_LAST_KEY,
} from '../src/lib/analytics-preferences.mjs';
const values = new Map();
const sessionValues = new Map();
const storage = map => ({ getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value), removeItem: key => map.delete(key) });
globalThis.localStorage = storage(values);
globalThis.sessionStorage = storage(sessionValues);
Object.defineProperty(globalThis, 'navigator', { value: { doNotTrack: '0', globalPrivacyControl: false }, configurable: true });
globalThis.window = { dataLayer: [], navigator, localStorage, sessionStorage };
globalThis.location = { pathname: '/reviews', origin: 'https://example.com', href: 'https://example.com/reviews?email=private@example.com' };
const events = new EventTarget();
const htmlAttributes = new Set();
globalThis.document = Object.assign(events, {
  querySelector: () => ({}), visibilityState: 'visible', hasFocus: () => false,
  title: 'Customer reviews', referrer: 'https://example.net/search?q=private@example.com#secret',
  documentElement: { hasAttribute: name => htmlAttributes.has(name) },
});
const { trackIntent, readIntent, trackIntentPage } = await import('../src/scripts/intent-tracking.ts');
const { trackVisitJourney, appendVisitJourney } = await import('../src/scripts/lead-journey.ts');
function leadData() {
  const data = new FormData();
  appendVisitJourney(data);
  return data;
}
values.set('clearview:vid', 'before-consent');
sessionValues.set('clearview:visits', JSON.stringify([{ path: '/prior' }]));
sessionValues.set('clearview:scope', 'customer-work');
trackVisitJourney();
trackIntentPage();
trackIntent('calculator_start');
assert.deepEqual([...leadData()], []);
assert.equal(readIntent(), null);
assert.equal(values.has(INTENT_KEY), false);
assert.equal(values.has(VISITOR_ID_KEY), false);
assert.equal(window.dataLayer.length, 0);
clearLegacyAnalytics(window);
assert.equal(values.has('clearview:vid'), false);
assert.equal(sessionValues.has('clearview:visits'), false);
values.set(ANALYTICS_CHOICE_KEY, 'granted');
trackVisitJourney();
const submittedJourney = leadData();
assert.ok(submittedJourney.get('visitor_id'));
assert.equal(submittedJourney.get('analytics_consent'), 'granted');
assert.deepEqual(JSON.parse(submittedJourney.get('visit_journey')).visits.map(visit => visit.path), ['/reviews']);
assert.equal(JSON.parse(submittedJourney.get('visit_journey')).firstTouch.referrer, 'https://example.net/search');
trackIntentPage();
trackIntent('calculator_start'); trackIntent('calculator_start'); trackIntent('calculator_result'); trackIntent('email_address');
assert.equal(readIntent().counts.calculator_start, 1);
assert.equal(window.dataLayer.filter(e=>e.cv_event_name==='calculator_start').length, 1);
assert.ok(!JSON.stringify(window.dataLayer).includes('private@example.com'));
assert.ok(!JSON.stringify(window.dataLayer).includes('clearview:vid'));
const review = window.dataLayer.find(event => event.cv_event_name === 'reviews_view');
assert.equal(review.cv_page_title, 'Customer reviews');
assert.equal(review.cv_page_referrer, 'https://example.net/search');
window.clearviewAnalyticsPage = { page_location: 'https://example.com/reviews', page_referrer: 'https://example.net/search' };
location.pathname = '/replacement';
document.title = 'Window replacement';
trackIntentPage();
const service = window.dataLayer.find(event => event.cv_event_name === 'service_view');
assert.equal(service.cv_page_location, 'https://example.com/replacement');
assert.equal(service.cv_page_title, 'Window replacement');
assert.equal(service.cv_page_referrer, 'https://example.com/reviews');
const size = window.dataLayer.length;
navigator.doNotTrack = '1'; trackIntent('phone_interest'); assert.equal(readIntent(), null);
navigator.doNotTrack = 'yes'; trackIntent('phone_interest'); assert.equal(readIntent(), null);
navigator.doNotTrack = '0'; navigator.globalPrivacyControl = true; trackIntent('phone_interest'); assert.equal(readIntent(), null);
navigator.globalPrivacyControl = false; htmlAttributes.add('data-private-transaction');
trackIntent('phone_interest'); assert.equal(readIntent(), null);
assert.equal(window.dataLayer.length, size);
document.dispatchEvent(new Event('astro:before-swap'));
htmlAttributes.delete('data-private-transaction');
stopOptionalAnalytics(window);
for (const key of [VISITOR_ID_KEY, FIRST_TOUCH_KEY, INTENT_KEY, INTENT_LAST_KEY]) {
  assert.equal(values.has(key), false, `${key} is cleared on withdrawal`);
}
assert.equal(sessionValues.has(VISITS_KEY), false);
assert.equal(sessionValues.get('clearview:scope'), 'customer-work');
trackVisitJourney();
trackIntent('phone_interest');
appendVisitJourney(submittedJourney);
assert.deepEqual([...submittedJourney], []);
assert.equal(window.dataLayer.length, size);
console.log('PASS: client counters deduplicate actions, exclude arbitrary fields and query values, and suppress events under DNT/GPC.');
