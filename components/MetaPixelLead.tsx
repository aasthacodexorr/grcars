"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { shouldEnableTracking } from "@/src/config/tracking";
import type { MetaPixelWindow } from "@/components/MetaPixelRouteTracker";

/**
 * Fires Meta Pixel Lead event once per thank-you page visit.
 * Coordinates with any SSR <script id="meta-pixel-lead"> via
 * window.__metaPixelLeadFiredPath so Lead never fires twice on hard loads,
 * while still firing reliably on Next.js client-side navigations.
 */
export function MetaPixelLead() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!shouldEnableTracking(window.location.hostname)) return;

    const win = window as MetaPixelWindow;
    if (win.__metaPixelLeadFiredPath === pathname) return;

    const fire = () => {
      if (typeof win.fbq === "function") {
        win.fbq("track", "Lead");
        win.__metaPixelLeadFiredPath = pathname;
        return true;
      }
      return false;
    };

    if (fire()) return;

    let attempts = 0;
    const intervalId = window.setInterval(() => {
      attempts += 1;
      if (fire() || attempts >= 50) {
        window.clearInterval(intervalId);
      }
    }, 100);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [pathname]);

  return null;
}
