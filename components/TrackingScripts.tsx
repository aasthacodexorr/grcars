"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import {
  isLiveProductionDomain,
  isTrackingEnabled,
  TRACKING_IDS,
} from "@/src/config/tracking";

/**
 * Centralized TrackingScripts Component
 *
 * Renders GTM and GA4 ONLY when:
 * 1. NEXT_PUBLIC_ENABLE_TRACKING === "true" at build time, AND
 * 2. The client's window.location.hostname matches the LIVE_DOMAINS allowlist.
 *
 * Meta Pixel is rendered server-side in app/layout.tsx so it appears in <head>
 * and View Source HTML.
 */
export function TrackingScripts() {
  const [isVerifiedLiveDomain, setIsVerifiedLiveDomain] = useState(false);

  useEffect(() => {
    if (!isTrackingEnabled) return;
    if (
      typeof window !== "undefined" &&
      isLiveProductionDomain(window.location.hostname)
    ) {
      setIsVerifiedLiveDomain(true);
    }
  }, []);

  if (!isTrackingEnabled || !isVerifiedLiveDomain) {
    return null;
  }

  return (
    <>
      <GoogleTagManager gtmId={TRACKING_IDS.gtmId} />
      <GoogleAnalytics gaId={TRACKING_IDS.gaId} />
    </>
  );
}
