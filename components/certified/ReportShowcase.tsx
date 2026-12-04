"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { REPORT_CARDS, ReportCardItem } from "@/constants/certifiedData";
import { RevealSection } from "./CertifiedShared";

import pc2Img from "@/assets/cars/PC2.jpg";
import batteryImg from "@/assets/icons/Battery.jpg";
import pc1Img from "@/assets/cars/PC1.jpg";

const CARD_IMAGES: Record<ReportCardItem["imageKey"], StaticImageData> = {
  inspection: pc2Img,
  diagnostics: batteryImg,
  carfax: pc1Img,
};

export default function ReportShowcase() {
  return (
    <RevealSection id="reports" className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-20 lg:px-10">
        <div className="flex flex-col gap-8 md:gap-12">
          <h2 className="max-w-full font-sans text-[28px] leading-[32px] font-bold tracking-[-0.01em] text-[var(--cert-ink)] sm:max-w-[75%] md:text-[36px] md:leading-[40px] lg:max-w-[50%] lg:text-[40px] lg:leading-[44px]">
            Check the exact car
          </h2>

          {/* Mobile/Tablet horizontal swipe track -> Desktop 3 equal columns */}
          <div className="cert-scrollbar-hidden -mx-4 flex gap-3 overflow-x-auto px-4 md:-mx-6 md:px-6 lg:mx-0 lg:overflow-visible lg:px-0">
            {REPORT_CARDS.map((card) => (
              <div
                key={card.id}
                className="group relative aspect-2/3 w-[280px] shrink-0 overflow-hidden rounded-[var(--cert-radius-card)] bg-[#0f172a] sm:w-[320px] lg:w-auto lg:flex-1"
              >
                <Image
                  src={CARD_IMAGES[card.imageKey]}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 320px, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Bottom Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10"
                />

                {/* Top Subtle Badge */}
                <div className="absolute top-5 left-5 z-10">
                  <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[13px] font-semibold tracking-[0.01em] text-white backdrop-blur-md">
                    {card.badge}
                  </span>
                </div>

                {/* Bottom-Left Overlay Copy */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1 p-6">
                  <h3 className="font-sans text-[20px] leading-7 font-semibold tracking-[0.01em] text-white">
                    {card.title}
                  </h3>
                  <p className="font-sans text-[15px] leading-6 tracking-[0.01em] text-white/80">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
