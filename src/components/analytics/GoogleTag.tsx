"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { analyticsConfig, isAnalyticsEnabled } from "@/config/analytics";
import { readConsent } from "@/lib/analytics";

/**
 * Loads the Google tag ONLY when ids are configured AND the visitor has granted consent.
 * Renders nothing (and loads nothing) in the default, unconfigured state.
 */
export default function GoogleTag() {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    if (!isAnalyticsEnabled) return;
    setGranted(readConsent() === "granted");
    const onChange = () => setGranted(readConsent() === "granted");
    window.addEventListener("ss-consent-change", onChange);
    return () => window.removeEventListener("ss-consent-change", onChange);
  }, []);

  if (!isAnalyticsEnabled || !granted) return null;
  const gtmId = analyticsConfig.googleTagManagerId;
  const primary = analyticsConfig.googleTagId || analyticsConfig.googleAdsId;
  const configIds = [analyticsConfig.googleTagId, analyticsConfig.googleAdsId].filter(Boolean);

  if (gtmId) {
    return (
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';document.head.appendChild(s);`}
      </Script>
    );
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${primary}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${configIds
          .map((id) => `gtag('config','${id}');`)
          .join("")}`}
      </Script>
    </>
  );
}
