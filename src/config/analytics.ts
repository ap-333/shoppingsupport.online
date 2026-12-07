/**
 * Analytics and advertising configuration.
 * All identifiers start empty, so NO tracking script loads and NO events fire.
 *
 * To enable (only after consent text in the privacy policy is accurate):
 *  1. Set googleTagId (e.g. "G-XXXXXXXXXX" or "AW-XXXXXXXXXX").
 *  2. Set googleAdsId ("AW-XXXXXXXXXX") and googleAdsCallConversionLabel
 *     to report click-to-call conversions (only fires when the phone is configured).
 *  3. Set googleAdsFormConversionLabel to report successful contact submissions.
 */
export const analyticsConfig = {
  googleTagId: "",
  googleAdsId: "",
  googleAdsCallConversionLabel: "",
  googleAdsFormConversionLabel: "",
  /** localStorage key for the visitor's consent choice. */
  consentStorageKey: "ss_cookie_consent_v1",
} as const;

/** Search console ownership tokens (content value of the verification meta tag). Empty = tag omitted. */
export const siteVerification = { google: "", bing: "", yandex: "" } as const;

export const isAnalyticsEnabled: boolean = Boolean(
  analyticsConfig.googleTagId || analyticsConfig.googleAdsId,
);
