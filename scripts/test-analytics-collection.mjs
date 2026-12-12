import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { stripTypeScriptTypes } from 'node:module';
import { safeAnalyticsReferrer } from '../src/scripts/analytics-page-context.ts';
import { ADS_CHOICE_KEY, ANALYTICS_CHOICE_KEY, ANALYTICS_REFERRER_KEY } from '../src/lib/analytics-preferences.mjs';

const read = path => fs.readFileSync(path, 'utf8');
const layout = read('src/layouts/BaseLayout.astro');
const loader = layout.match(/\(function \(w, d, s, l, i\)[\s\S]*?'GTM-WGCFVHQM'\);/)[0];
function loaderHarness(hostname, {
  pendingHero = false, loadingDocument = false, pathname = '/',
  choice = 'granted', ads = null, dnt = null, windowDnt = null, gpc = false, storageError = false, savedReferrer = null,
} = {}) {
  const loaded = [], frames = [], timers = new Map(), listeners = {}, heroListeners = {};
  const session = new Map();
  if (savedReferrer !== null) session.set(ANALYTICS_REFERRER_KEY, JSON.stringify(savedReferrer));
  const hero = { complete: !pendingHero, addEventListener: (n, f) => { heroListeners[n] = f; }, removeEventListener: n => { delete heroListeners[n]; } };
  const window = {
    location: { hostname, pathname },
    navigator: { doNotTrack: dnt, globalPrivacyControl: gpc },
    doNotTrack: windowDnt,
    localStorage: { getItem(key) {
      assert.ok(key === ANALYTICS_CHOICE_KEY || key === ADS_CHOICE_KEY, `unexpected storage key ${key}`);
      if (storageError) throw new Error('Storage access denied');
      return key === ADS_CHOICE_KEY ? ads : choice;
    } },
    sessionStorage: { getItem: key => session.get(key) ?? null, removeItem: key => session.delete(key) },
    requestAnimationFrame: fn => frames.push(fn),
    setTimeout: fn => { timers.set(1, fn); return 1; }, clearTimeout: id => timers.delete(id),
    addEventListener: (n, fn) => { listeners[n] = fn; }, removeEventListener: n => { delete listeners[n]; },
  };
  const document = {
    readyState: loadingDocument ? 'loading' : 'interactive', getElementById: () => hero,
    addEventListener: (n, fn) => { listeners[n] = fn; },
    createElement: () => ({}), getElementsByTagName: () => [{ parentNode: { insertBefore: tag => loaded.push(tag.src) } }],
  };
  vm.runInNewContext(loader, { window, document, URL, analyticsChoiceKey: ANALYTICS_CHOICE_KEY, analyticsReferrerKey: ANALYTICS_REFERRER_KEY, adsChoiceKey: ADS_CHOICE_KEY });
  return { loaded, frames, timers, listeners, heroListeners, window, session };
}
for (const hostname of ['windowsbyclearview.com', 'www.windowsbyclearview.com', 'localhost', '127.0.0.1', 'windowsbyclearveiw-416.pages.dev', 'abc.windowsbyclearveiw-416.pages.dev', 'windowsbyclearveiw.pages.dev', 'windowsbyclearview.com.example.org']) {
  const h = loaderHarness(hostname);
  assert.equal(h.loaded.length, 0, 'container never blocks the initial paint');
  if (!['windowsbyclearview.com', 'www.windowsbyclearview.com'].includes(hostname)) {
    assert.equal(h.frames.length, 0, hostname); assert.equal(h.timers.size, 0); continue;
  }
  h.window.dataLayer.push({ event: 'spa_page_view', page_path: '/' }, { event: 'generate_lead' });
  h.frames.shift()(); assert.equal(h.loaded.length, 0, 'allow a rendered frame');
  h.frames.shift()(); assert.equal(h.loaded.length, 1);
  assert.deepEqual(Array.from(h.window.dataLayer, e => e.event || Array.from(e).slice(0, 2).join(':')), ['consent:default', 'consent:update', 'gtm.js', 'spa_page_view', 'generate_lead'], 'consent and queued tracking remain ordered');
  assert.deepEqual({ ...h.window.dataLayer[0][2] }, { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  assert.deepEqual({ ...h.window.dataLayer[1][2] }, { analytics_storage: 'granted' });
  assert.equal(h.timers.size, 0, 'clear the fallback after loading');
}
for (const trigger of ['pointerdown', 'keydown', 'pagehide', 'fallback', 'image-load', 'image-error']) {
  const h = loaderHarness('windowsbyclearview.com', { pendingHero: true, loadingDocument: true });
  h.listeners.DOMContentLoaded();
  assert.equal(h.frames.length, 0, 'wait for the visible hero');
  const fallback = h.timers.get(1);
  if (trigger.startsWith('image-')) {
    h.heroListeners[trigger === 'image-load' ? 'load' : 'error']();
    h.frames.shift()(); h.frames.shift()();
  } else if (trigger === 'fallback') fallback();
  else h.listeners[trigger]();
  fallback();
  while (h.frames.length) h.frames.shift()();
  assert.equal(h.loaded.length, 1, `${trigger}: initialize once, including fallback races`);
  assert.ok(!h.listeners.pointerdown && !h.listeners.keydown && !h.listeners.pagehide);
}
for (const settings of [{ pathname: '/sign' }, { pathname: '/sign/' }, { choice: null }, { choice: 'denied' }, { choice: null, ads: 'granted' }, { choice: 'denied', ads: 'granted' }, { gpc: true, ads: 'granted' }, { dnt: '1', ads: 'granted' }, { storageError: true }, { gpc: true }, { dnt: '1' }, { dnt: 'yes' }, { windowDnt: 'yes' }]) {
  const h = loaderHarness('windowsbyclearview.com', settings);
  assert.equal(h.loaded.length, 0);
  assert.equal(h.timers.size, 0);
  assert.equal(h.window.dataLayer, undefined);
}
for (const [savedReferrer, expectedReferrer] of [
  [{ path: '/', referrer: 'https://www.google.com/search?q=private#secret' }, 'https://www.google.com/search'],
  [{ path: '/', referrer: '' }, ''],
  [{ path: '/', referrer: 'javascript:alert(1)' }, ''],
  [{ path: '/estimate', referrer: 'https://www.google.com/' }, undefined],
]) {
  const h = loaderHarness('windowsbyclearview.com', { savedReferrer });
  assert.equal(h.session.has(ANALYTICS_REFERRER_KEY), false, 'consume the one-reload referrer once');
  assert.equal(h.window.clearviewPageReferrer, expectedReferrer);
}
for (const [choice, ads] of [['denied', 'granted'], ['granted', null]]) {
  const h = loaderHarness('windowsbyclearview.com', { ads: 'granted' });
  h.window.localStorage.getItem = key => key === ADS_CHOICE_KEY ? ads : choice;
  h.frames.shift()(); h.frames.shift()();
  assert.equal(h.loaded.length, 0, 'a consent change before download prevents replaying old consent');
}
assert.match(layout, /!privateTransaction && <ClientRouter\s*\/>/);
assert.match(read('public/_headers'), /\/sign\r?\n\s+Cache-Control: public, no-transform\r?\n\s+! Referrer-Policy\r?\n\s+Referrer-Policy: no-referrer/);
assert.ok(!layout.includes('ns.html?id='), 'a noscript iframe must not bypass the hostname guard');
assert.ok(!read('src/pages/estimate/sent.astro').includes("event: 'generate_lead'"), 'direct/refresh confirmation-page views are not conversions');

// Execute the real SPA tracker through initial, duplicate, rapid and back visits.
const pageCode = layout.slice(layout.indexOf('      let trackedPage:'), layout.indexOf('      // Per-visitor journey'));
for (const [initialReferrer, savedReferrer, expectedReferrer] of [
  ['https://www.google.com/search?q=private#fragment', undefined, 'https://www.google.com/search'],
  ['', undefined, ''],
  ['not a URL', undefined, ''],
  ['https://windowsbyclearview.com/', 'https://www.google.com/search', 'https://www.google.com/search'],
  ['https://windowsbyclearview.com/', '', ''],
]) {
  let main = {};
  const listeners = {};
  const document = { title: 'Home', referrer: initialReferrer, querySelector: () => main, addEventListener: (event, fn) => { listeners[event] = fn; } };
  const window = { location: { origin: 'https://windowsbyclearview.com', pathname: '/', search: '?email=private@example.test', hash: '#secret' }, dataLayer: [], clearviewPageReferrer: savedReferrer };
  const routeOrder = [];
  const trackIntentPage = () => {
    const view = window.dataLayer.at(-1);
    assert.equal(view.event, 'spa_page_view', 'Google tag context is set before route intent');
    assert.equal(view.page_referrer, window.clearviewAnalyticsPage.page_referrer);
    routeOrder.push(view.page_path);
  };
  let consent = false;
  vm.runInNewContext(stripTypeScriptTypes(pageCode), { window, document, safeAnalyticsReferrer, trackIntentPage, trackPublicVisits: true, hasAnalyticsConsent: () => consent });
  const visit = path => { main = {}; window.location.pathname = path; document.title = path; listeners['astro:page-load'](); };
  listeners['astro:page-load']();
  assert.equal(window.dataLayer.length, 0, 'a page visit before consent never enters the queue');
  consent = true;
  listeners['astro:page-load'](); listeners['astro:page-load']();
  assert.equal(window.dataLayer.length, 1, 'same rendered page counts once');
  assert.equal(window.dataLayer[0].page_referrer, expectedReferrer);
  visit('/replacement'); visit('/estimate'); visit('/replacement');
  assert.deepEqual(Array.from(window.dataLayer, e => e.page_path), ['/', '/replacement', '/estimate', '/replacement']);
  assert.deepEqual(routeOrder, ['/', '/replacement', '/estimate', '/replacement']);
  assert.deepEqual(Array.from(window.dataLayer, e => e.page_referrer), [expectedReferrer, 'https://windowsbyclearview.com/', 'https://windowsbyclearview.com/replacement', 'https://windowsbyclearview.com/estimate']);
  assert.equal(window.clearviewPageReferrer, 'https://windowsbyclearview.com/estimate');
  assert.ok(!JSON.stringify(window.dataLayer).includes('private'), 'queries/fragments never enter page-view payloads');
}

// GTM's fallback still works before Astro initializes and strips URL secrets.
const referrerSource = read('docs/GTM-SPA-REFERRER.js').slice(read('docs/GTM-SPA-REFERRER.js').indexOf('function()'));
for (const [state, original, want] of [
  [undefined, 'https://www.google.com/search?q=secret', 'https://www.google.com/search'],
  ['https://windowsbyclearview.com/replacement?email=secret#token', 'https://www.google.com/', 'https://windowsbyclearview.com/replacement'],
  ['', 'https://www.google.com/', ''],
  [undefined, 'javascript:alert(1)', ''],
]) {
  const document = { referrer: original, createElement() { return { set href(value) { const u = new URL(value); this.protocol=u.protocol; this.host=u.host; this.pathname=u.pathname; } }; } };
  const result = vm.runInNewContext('(' + referrerSource + ')()', { window: { clearviewPageReferrer: state }, document });
  assert.equal(result, want);
}

class Element {
  dataset = {}; hidden = false; textContent = ''; listeners = {}; children = {};
  addEventListener(type, fn) { this.listeners[type] = fn; }
  querySelector(selector) { return this.children[selector] || null; }
  querySelectorAll() { return []; }
  setAttribute() {} removeAttribute() {} focus() {} scrollIntoView() {}
}
class Form extends Element {}
class Button extends Element {}
class Input extends Element {}
class Textarea extends Element {}

function harness(kind, hasConsent = true) {
  const form = new Form(), success = new Element(), status = new Element(), button = new Button(), dialog = new Element();
  form.children['[data-submit]'] = button;
  dialog.children = { '[data-callback-form]': form, '[data-callback-success]': success, '[data-callback-status]': status, '[data-callback-submit]': button, '[name="notes"]': new Textarea() };
  const document = { getElementById: () => form, addEventListener() {}, querySelector: s => ({ '[data-status]': status, '[data-success]': success, '[data-ask-callback]': dialog, '[data-ask-callback-open]': new Element() })[s] || null };
  const pending = [], window = { location: { search: '', pathname: '/estimate' }, history: {}, dataLayer: [] };
  const context = {
    window, document, URLSearchParams, HTMLElement: Element, HTMLFormElement: Form, HTMLButtonElement: Button, HTMLInputElement: Input, HTMLTextAreaElement: Textarea, Element,
    site: { phoneDisplay: '360 555 0100' }, keepPhoneTogether: s => s, visitorMessage: (_e, fallback) => fallback,
    hasAnalyticsConsent: () => hasConsent,
    appendVisitJourney() {},
    trackIntent() {}, retainedEstimateParams: () => new URLSearchParams(),
    isHandoffKind: () => false, buildLeadNotes: () => '',
    localStorage: { getItem: () => null }, sessionStorage: { getItem: () => null },
    FormData: class { set() {} },
    fetch: () => new Promise(resolve => pending.push(resolve)),
  };
  let code = kind === 'estimate' ? read('src/components/EstimateForm.astro').split('<script>')[1].split('</script>')[0] : read('src/scripts/ask-callback.ts');
  code = code.replace(/^[ \t]*import[\s\S]*?;[ \t]*\r?$/gm, '');
  // Execute the imported feedback helper too; this harness strips imports
  // because it runs the real Astro form script in an isolated VM.
  if (kind === 'estimate') code = read('src/lib/security-feedback.ts').replace('export function', 'function') + '\n' + code;
  vm.runInNewContext(stripTypeScriptTypes(code), context);
  return { form, window, pending, submit: () => form.listeners.submit({ preventDefault() {} }) };
}
const response = (accepted, ok = true) => ({ ok, headers: new Headers(accepted ? { 'x-clearview-lead-accepted': '1' } : {}), json: async () => ({ ok }) });
for (const kind of ['estimate', 'callback']) {
  const untracked = harness(kind, false), untrackedSubmit = untracked.submit();
  assert.equal(untracked.pending.length, 1, `${kind}: submitting does not require analytics`);
  untracked.pending[0](response(true)); await untrackedSubmit;
  assert.equal(untracked.window.dataLayer.length, 0, `${kind}: saved requests without consent emit no optional events`);
  const h = harness(kind);
  const first = h.submit();
  await h.submit();
  assert.equal(h.pending.length, 1, `${kind}: overlapping submit sends one request`);
  h.pending[0](response(true)); await first; await h.submit();
  assert.equal(h.pending.length, 1, `${kind}: completed form cannot resubmit`);
  assert.equal(h.window.dataLayer.filter(e => e.event === 'generate_lead').length, 1);
  assert.equal(h.window.dataLayer[0].method, kind === 'estimate' ? 'estimate_form_js' : 'ask_callback');
  const trap = harness(kind), trapSubmit = trap.submit();
  trap.pending[0](response(false)); await trapSubmit;
  assert.equal(trap.window.dataLayer.length, 0, `${kind}: honeypot/legacy success is not a conversion`);
  const retry = harness(kind), failed = retry.submit();
  retry.pending[0](response(false, false)); await failed;
  assert.equal(retry.window.dataLayer.length, 0, `${kind}: failure is not a conversion`);
  const second = retry.submit(); retry.pending[1](response(true)); await second;
  assert.equal(retry.window.dataLayer.length, 1, `${kind}: a successful retry counts once`);
}
// Meta ad measurement is its own opt-in. The Analytics choice never grants ad_storage, an ad
// grant is ignored without an analytics grant, and the ad grant only ever unlocks ad_storage.
for (const [ads, expected] of [
  [null, { analytics_storage: 'granted' }],
  ['denied', { analytics_storage: 'granted' }],
  ['granted', { analytics_storage: 'granted', ad_storage: 'granted' }],
]) {
  const h = loaderHarness('windowsbyclearview.com', { choice: 'granted', ads });
  h.window.dataLayer.push({ event: 'spa_page_view', page_path: '/' });
  h.frames.shift()(); h.frames.shift()();
  assert.equal(h.loaded.length, 1, `ads=${ads}: container loads once analytics is allowed`);
  assert.deepEqual({ ...h.window.dataLayer[0][2] }, { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }, `ads=${ads}: everything starts denied`);
  assert.deepEqual({ ...h.window.dataLayer[1][2] }, expected, `ads=${ads}: consent update`);
  assert.equal(h.window.dataLayer[1][2].ad_user_data, undefined, 'ad_user_data is never granted');
  assert.equal(h.window.dataLayer[1][2].ad_personalization, undefined, 'ad_personalization is never granted');
}

// The preference panel: three choices, "Allow analytics" cannot grant ads, and ads can be withdrawn.
const panel = read('src/components/TrackingPreferences.astro');
for (const action of ['denied', 'granted', 'granted-ads']) {
  assert.ok(panel.includes(`data-analytics-action="${action}"`), `panel offers ${action}`);
}
assert.ok(/const nextAds = choice === 'granted-ads' \? 'granted' : 'denied';/.test(panel), 'only the ad button grants ad measurement');
assert.ok(panel.includes("ad_storage: 'denied'") && panel.includes("'_fbp'") && panel.includes("'_fbc'"), 'withdrawing ad measurement denies ad_storage and clears the Meta cookies');
assert.ok(/'granted-ads'\]\)?[^\n]*hidden = browserOptOut|data-analytics-action="granted-ads"\]'\)!\.hidden = browserOptOut/.test(panel), 'the ad button is hidden under a browser privacy signal');
const controlHandler = panel.slice(panel.indexOf("window.addEventListener('click'"), panel.indexOf('</script>'));
assert.match(controlHandler, /\{ capture: true \}/, 'handle privacy controls before document click listeners');
assert.match(controlHandler, /if \(control\) \{\s+event\.stopImmediatePropagation\(\)/);
assert.match(controlHandler, /action\.dataset\.analyticsAction[\s\S]*?event\.stopImmediatePropagation\(\)[\s\S]*?hasAnalyticsPrivacySignal\(window\)/);

console.log('PASS: production hostname and signing isolation, prior analytics consent, separate Meta ad-measurement opt-in, SPA page/referrer sequence and deduplication, route-intent ordering, URL privacy, GTM referrer fallback, confirmation-page exclusion and both form conversions.');
