// src/utils/consent.js
// Analytics consent. The inline script in index.html owns the actual gating
// (it must run before first paint) and exposes it as window.glimmerConsent; this
// module is the first-party wrapper React components use, plus the storage
// helpers so nothing else has to know the key name.
//
//   "granted"  analytics may load
//   "denied"   it may not, and the banner stays closed
//   absent     the visitor has not answered yet, so the banner shows
export const CONSENT_KEY = "analytics-consent";

// Fired when something outside the banner (the footer link) asks it to reopen.
export const CONSENT_EVENT = "glimmer:consent-open";

const gtagConsent = () => (typeof window === "undefined" ? null : (window.glimmerConsent ?? null));

export const readConsent = () => {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
};

export const acceptAnalytics = () => {
  gtagConsent()?.accept();
};

export const denyAnalytics = () => {
  gtagConsent()?.deny();
};

// "Analytics settings": forget the answer and show the banner again, which is
// what a visitor needs in order to change their mind.
export const reopenConsent = () => {
  gtagConsent()?.reset();
  window.dispatchEvent(new Event(CONSENT_EVENT));
};
