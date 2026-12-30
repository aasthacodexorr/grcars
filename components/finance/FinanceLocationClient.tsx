"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import finImg from "@/assets/cars/finImg1.png";
import { getConstants } from "@/constants";
import { useAppConfig } from "@/app/providers";
import { Reviews } from "@/components/home";
import FaqAccordion from "@/components/common/FaqAccordion";
import GrCarsLogo from "@/components/common/GrCarsLogo";
import { useIframeUrl } from "@/utils/urlHelpers";
import type { FinanceLocationPageConfig } from "@/lib/financeLocationPages";

const MIN_HEIGHT = 1000;

export default function FinanceLocationClient({
  data,
}: {
  data: FinanceLocationPageConfig;
}) {
  const appConfig = useAppConfig();
  const { SITE_CONFIG } = getConstants(appConfig);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>(MIN_HEIGHT);

  const iframeSrc = useIframeUrl(SITE_CONFIG.urls.financeRenderApiUrl);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const payload = event.data;

      if (
        payload &&
        payload.type === "css" &&
        payload.element_id === "finance_form" &&
        typeof payload.value === "number"
      ) {
        const newHeight = Math.max(MIN_HEIGHT, Math.ceil(payload.value));

        setHeight((previousHeight) =>
          previousHeight === newHeight ? previousHeight : newHeight
        );
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Simple Logo-Only Header */}
      <header className="w-full bg-black px-4 shadow-[0_2px_10px_rgba(0,0,0,0.05)] md:px-8">
        <div className="mx-auto flex max-w-[1320px] items-center justify-center py-[18px] [&_div]:ml-0 [&_img]:h-auto [&_img]:w-full [&_img]:max-w-[165px]">
          <Link href="/" aria-label="GrCars home">
            <GrCarsLogo />
          </Link>
        </div>
      </header>

      <section className="py-6 md:py-10 pb-16">
        <div className="mx-auto max-w-[1100px] px-4 md:px-6">
          <h1 className="text-3xl font-bold text-center">{data.heading}</h1>

          <div
            className="w-full overflow-hidden"
            style={{
              minHeight: `${MIN_HEIGHT}px`,
            }}
          >
            <iframe
              ref={iframeRef}
              id="financing_form"
              key={iframeSrc}
              src={iframeSrc}
              name="iframe_a"
              title={`GR Cars financing application for ${data.cityDisplay}`}
              scrolling="no"
              className="block w-full border-0"
              style={{
                width: "100%",
                height: `${height}px`,
                minHeight: `${MIN_HEIGHT}px`,
                border: "none",
                display: "block",
              }}
            />
          </div>
        </div>

        {/* Welcome Banner */}
        <div className="relative left-1/2 right-1/2 w-full max-w-screen -ml-[50vw] -mr-[50vw] overflow-hidden text-white">
          <div className="relative min-h-[400px] w-full md:min-h-[70vh]">
            <Image
              src={finImg}
              alt="GR Cars Dealership"
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/40" />

            <div className="absolute inset-0 z-10 mx-auto flex max-w-[1280px] flex-col items-start justify-center px-8 text-left md:px-0">
              <h2 className="mb-4 text-3xl font-extrabold uppercase leading-tight tracking-tight md:text-5xl">
                {data.welcomeHeading}
              </h2>

              <p className="max-w-2xl text-base font-bold leading-relaxed text-white">
                {data.welcomeBody}
              </p>
            </div>
          </div>
        </div>

        <Reviews />

        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-center px-8 py-10 md:px-0">
          <h2 className="mb-5 text-start text-2xl font-bold lg:text-5xl">
            {data.faqHeading}
          </h2>

          <FaqAccordion faqs={data.faqs} />
        </div>
      </section>
    </div>
  );
}
