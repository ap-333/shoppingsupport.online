import { analyticsConfig } from "@/config/analytics";

export type ConsentState = "granted" | "denied" | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readConsent(): ConsentState {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(analyticsConfig.consentStorageKey);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function fireConversion(label: string) {
  const { googleAdsId } = analyticsConfig;
  if (!googleAdsId || !label) return;
  if (readConsent() !== "granted" || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", { send_to: `${googleAdsId}/${label}` });
}

/** Call only from a real tel: link click. Never fires when no tel: link exists. */
export function trackCallClick() {
  fireConversion(analyticsConfig.googleAdsCallConversionLabel);
}

/** Call only after the server confirms the submission was accepted. */
export function trackFormSuccess() {
  fireConversion(analyticsConfig.googleAdsFormConversionLabel);
}
