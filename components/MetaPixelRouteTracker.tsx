"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { shouldEnableTracking } from "@/src/config/tracking";

export type MetaPixelWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  __metaPixelLastViewContent?: string;
  __metaPixelLeadFiredPath?: string;
};

/**
 * Fires Meta Pixel PageView on Next.js App Router client-side navigations.
 *
 * The initial PageView is fired synchronously by <script id="meta-pixel-base">
 * in app/layout.tsx <head>. This component skips the first mount so PageView
 * is never duplicated on hard page loads.
 */
export function MetaPixelRouteTracker() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!shouldEnableTracking(window.location.hostname)) return;

    const win = window as MetaPixelWindow;

    // First mount: initial PageView already fired by <head> script.
    if (prevPathnameRef.current === null) {
      prevPathnameRef.current = pathname;
      return;
    }

    if (prevPathnameRef.current !== pathname) {
      // Clear per-page dedup guards when leaving the previous route so
      // revisiting the same VDP or submitting a new form fires cleanly.
      win.__metaPixelLastViewContent = undefined;
      win.__metaPixelLeadFiredPath = undefined;
      prevPathnameRef.current = pathname;

      if (typeof win.fbq === "function") {
        win.fbq("track", "PageView");
      }
    }
  }, [pathname]);

  return null;
}
