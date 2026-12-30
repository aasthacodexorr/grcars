"use client";

import { useEffect } from "react";
import { shouldEnableTracking } from "@/src/config/tracking";
import type { MetaPixelWindow } from "@/components/MetaPixelRouteTracker";

interface MetaPixelViewContentProps {
  vehicleId: string;
}

/**
 * Fires Meta Pixel ViewContent with dynamic catalogue Vehicle ID on client-side
 * navigation to a VDP. If the SSR inline <script id="meta-pixel-view-content">
 * already fired for this vehicleId on initial page load, it skips duplication.
 */
export function MetaPixelViewContent({ vehicleId }: MetaPixelViewContentProps) {
  useEffect(() => {
    if (!vehicleId || typeof window === "undefined") return;
    if (!shouldEnableTracking(window.location.hostname)) return;

    const win = window as MetaPixelWindow;
    if (win.__metaPixelLastViewContent === vehicleId) return;

    const fire = () => {
      if (typeof win.fbq === "function") {
        win.fbq("track", "ViewContent", {
          content_ids: [vehicleId],
          content_type: "vehicle",
        });
        win.__metaPixelLastViewContent = vehicleId;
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
  }, [vehicleId]);

  return null;
}
