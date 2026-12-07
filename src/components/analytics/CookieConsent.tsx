"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { analyticsConfig, isAnalyticsEnabled } from "@/config/analytics";
import { readConsent } from "@/lib/analytics";

function setConsent(v: "granted" | "denied") {
  try {
    window.localStorage.setItem(analyticsConfig.consentStorageKey, v);
  } catch {}
  window.dispatchEvent(new Event("ss-consent-change"));
}

/** Footer control: reopens the choice. Renders only when analytics is configured. */
export function CookiePreferencesButton({ className }: { className?: string }) {
  if (!isAnalyticsEnabled) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        try { window.localStorage.removeItem(analyticsConfig.consentStorageKey); } catch {}
        window.dispatchEvent(new Event("ss-consent-reset"));
      }}
    >
      Cookie Preferences
    </button>
  );
}

/** Small, non-blocking bar. Renders only when analytics is configured and no choice is stored. */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isAnalyticsEnabled) return;
    setOpen(readConsent() === null);
    const reset = () => setOpen(true);
    window.addEventListener("ss-consent-reset", reset);
    return () => window.removeEventListener("ss-consent-reset", reset);
  }, []);

  if (!isAnalyticsEnabled || !open) return null;

  return (
    <div role="region" aria-label="Cookie preferences" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-elevated pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-wrap flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-fg-2">
          We use optional analytics and advertising measurement cookies only with your permission. See our{" "}
          <Link href="/privacy-policy#cookies" className="text-fg underline underline-offset-4">Privacy Policy</Link>.
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => { setConsent("denied"); setOpen(false); }}
            className="min-h-11 rounded-md border border-line px-4 text-sm font-medium text-fg hover:border-accent-2 hover:bg-card">
            Decline
          </button>
          <button type="button" onClick={() => { setConsent("granted"); setOpen(false); }}
            className="min-h-11 rounded-md bg-cta px-4 text-sm font-semibold text-cta-fg hover:bg-cta-hover">
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
