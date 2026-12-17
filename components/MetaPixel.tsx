"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import {
  isLiveProductionDomain,
  isTrackingEnabled,
  TRACKING_IDS,
} from "@/src/config/tracking";

/**
 * Meta Pixel Component
 * Integrates Facebook/Meta Pixel tracking for the website.
 *
 * - Loads the Meta Pixel script asynchronously only when tracking is enabled
 *   and the current hostname is a verified LIVE production domain.
 * - Initializes the pixel with the provided ID.
 * - Tracks PageView events automatically.
 * - Includes noscript fallback for users without JavaScript.
 */
export function MetaPixel() {
  const [canLoad, setCanLoad] = useState(false);

  useEffect(() => {
    if (!isTrackingEnabled) return;
    if (
      typeof window !== "undefined" &&
      isLiveProductionDomain(window.location.hostname)
    ) {
      setCanLoad(true);
    }
  }, []);

  if (!isTrackingEnabled || !canLoad) {
    return null;
  }

  const pixelId = TRACKING_IDS.metaPixelId;

  return (
    <>
      {/* Meta Pixel Script */}
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `,
        }}
      />

      {/* Noscript fallback */}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
