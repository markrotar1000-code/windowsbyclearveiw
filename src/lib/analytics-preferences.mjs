export const ANALYTICS_CHOICE_KEY = 'clearview:analytics-consent:v1';
export const ANALYTICS_REFERRER_KEY = 'clearview:analytics-referrer:v1';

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
