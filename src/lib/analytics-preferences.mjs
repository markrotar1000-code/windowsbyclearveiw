export const ANALYTICS_CHOICE_KEY = 'clearview:analytics-consent:v1';
export const ANALYTICS_REFERRER_KEY = 'clearview:analytics-referrer:v1';
// Separate, opt-in choice for Meta (Facebook/Instagram) ad measurement. It is only
// honored together with an analytics grant, and the Analytics choice never sets it.
export const ADS_CHOICE_KEY = 'clearview:ads-consent:v1';
export const VISITOR_ID_KEY = 'clearview:analytics:visitor';
export const FIRST_TOUCH_KEY = 'clearview:analytics:first-touch';
export const VISITS_KEY = 'clearview:analytics:visits';
export const INTENT_KEY = 'clearview:analytics:intent';
export const INTENT_LAST_KEY = 'clearview:analytics:last-active';

const stoppedAnalytics = new WeakSet();

export function readAnalyticsChoice(browser) {
  try {
    const choice = browser.localStorage.getItem(ANALYTICS_CHOICE_KEY);
    return choice === 'granted' || choice === 'denied' ? choice : null;
  } catch {
    return null;
  }
}

export function hasAnalyticsPrivacySignal(browser) {
  return browser.navigator.globalPrivacyControl === true ||
    ['1', 'yes'].includes(browser.navigator.doNotTrack) ||
    ['1', 'yes'].includes(browser.doNotTrack);
}

export function hasAnalyticsConsent(browser) {
  return !stoppedAnalytics.has(browser) && !hasAnalyticsPrivacySignal(browser)
    && readAnalyticsChoice(browser) === 'granted';
}

function removeKeys(browser, storage, keys) {
  try {
    for (const key of keys) browser[storage].removeItem(key);
  } catch { /* Storage may be disabled. */ }
}

export function clearLegacyAnalytics(browser) {
  // These keys were written before the visitor made an analytics choice.
  removeKeys(browser, 'localStorage', ['clearview:vid', 'clearview:first_touch', 'clearview:intent', 'clearview:intent_last']);
  removeKeys(browser, 'sessionStorage', ['clearview:visits']);
}

export function stopOptionalAnalytics(browser) {
  stoppedAnalytics.add(browser);
  removeKeys(browser, 'localStorage', [VISITOR_ID_KEY, FIRST_TOUCH_KEY, INTENT_KEY, INTENT_LAST_KEY]);
  removeKeys(browser, 'sessionStorage', [VISITS_KEY, ANALYTICS_REFERRER_KEY]);
}

export function readAdsChoice(browser) {
  try {
    return browser.localStorage.getItem(ADS_CHOICE_KEY) === 'granted' ? 'granted' : null;
  } catch {
    return null;
  }
}
