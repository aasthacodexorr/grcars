"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { MetaPixel } from "@/components/MetaPixel";
import {
  isLiveProductionDomain,
  isTrackingEnabled,
  TRACKING_IDS,
} from "@/src/config/tracking";

/**
 * Centralized TrackingScripts Component
 *
 * Renders GTM, GA4, and Meta Pixel ONLY when:
 * 1. NEXT_PUBLIC_ENABLE_TRACKING === "true" at build time, AND
 * 2. The client's window.location.hostname matches the LIVE_DOMAINS allowlist.
 *
 * Rendering begins in useEffect after hydration so SSR/client HTML always match
 * and tracking never initializes on Vercel previews, localhost, or unverified hosts.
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
      <MetaPixel />
    </>
  );
}
