/**
 * Analytics and advertising configuration.
 * Tags load only after the visitor grants consent (see GoogleTag + CookieConsent).
 *
 * To enable (only after consent text in the privacy policy is accurate):
 *  1. Set googleTagId (e.g. "G-XXXXXXXXXX" or "AW-XXXXXXXXXX").
 *  2. Set googleAdsId ("AW-XXXXXXXXXX") and googleAdsCallConversionLabel
 *     to report click-to-call conversions (only fires when the phone is configured).
 *  3. Set googleAdsFormConversionLabel to report successful contact submissions.
 */
export const analyticsConfig = {
  /** Google Tag Manager container, e.g. "GTM-XXXXXXX". Loads only after consent. */
  googleTagManagerId: "GTM-NCBV9P4C",
  googleTagId: "",
  googleAdsId: "AW-18621226664",
  googleAdsCallConversionLabel: "JPlwCPGT1c4dEKi9pa9F",
  googleAdsFormConversionLabel: "LY5pCMa_18gdEKi9pa9F",
  /** localStorage key for the visitor's consent choice. */
  consentStorageKey: "ss_cookie_consent_v1",
} as const;

/** Search console ownership tokens (content value of the verification meta tag). Empty = tag omitted. */
export const siteVerification = { google: "", bing: "", yandex: "" } as const;

export const isAnalyticsEnabled: boolean = Boolean(
  analyticsConfig.googleTagManagerId ||
  analyticsConfig.googleTagId || analyticsConfig.googleAdsId,
);
