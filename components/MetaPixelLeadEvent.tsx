"use client";

import { useEffect, useRef } from "react";
import { shouldEnableTracking } from "@/src/config/tracking";

type FbqWindow = Window & {
  fbq?: (...args: unknown[]) => void;
};

/**
 * Fires Meta Pixel 'Lead' event once on mount after the base Meta Pixel
 * script (window.fbq) has been initialized.
 *
 * Respects the same environment and LIVE domain guards as TrackingScripts.
 */
export function MetaPixelLeadEvent() {
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    if (hasTrackedRef.current || typeof window === "undefined") return;
    if (!shouldEnableTracking(window.location.hostname)) return;

    const trackLead = () => {
      const fbq = (window as FbqWindow).fbq;
      if (typeof fbq === "function") {
        fbq("track", "Lead");
        hasTrackedRef.current = true;
        return true;
      }
      return false;
    };

    if (trackLead()) return;

    let attempts = 0;
    const maxAttempts = 50; // 5 seconds at 100ms intervals
    const intervalId = window.setInterval(() => {
      attempts += 1;
      if (trackLead() || attempts >= maxAttempts) {
        window.clearInterval(intervalId);
      }
    }, 100);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return null;
}
