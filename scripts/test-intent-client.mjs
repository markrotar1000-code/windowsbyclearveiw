import assert from 'node:assert/strict';
const values = new Map();
globalThis.localStorage = { getItem: k => values.get(k) ?? null, setItem: (k,v) => values.set(k,v) };
Object.defineProperty(globalThis, 'navigator', { value: { doNotTrack: '0', globalPrivacyControl: false }, configurable: true });
globalThis.window = { dataLayer: [], navigator };
globalThis.location = { pathname: '/reviews', origin: 'https://example.com', href: 'https://example.com/reviews?email=private@example.com' };
const events = new EventTarget();
const htmlAttributes = new Set();
globalThis.document = Object.assign(events, {
  querySelector: () => ({}), visibilityState: 'visible', hasFocus: () => false,
  title: 'Customer reviews', referrer: 'https://example.net/search?q=private@example.com#secret',
  documentElement: { hasAttribute: name => htmlAttributes.has(name) },
});
const { trackIntent, readIntent, trackIntentPage } = await import('../src/scripts/intent-tracking.ts');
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
console.log('PASS: client counters deduplicate actions, exclude arbitrary fields and query values, and suppress events under DNT/GPC.');
