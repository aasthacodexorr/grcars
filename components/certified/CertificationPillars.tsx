"use client";

import React from "react";
import { CERTIFICATION_PILLARS } from "@/constants/certifiedData";
import { PillarShieldBadge, RevealSection } from "./CertifiedShared";

export default function CertificationPillars({ brandLabel = "GR" }: { brandLabel?: string }) {
  return (
    <RevealSection className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-20 lg:px-10">
        <div className="flex flex-col gap-8 md:gap-12">
          <h2 className="max-w-full font-sans text-[28px] leading-[32px] font-bold tracking-[-0.01em] text-[var(--cert-ink)] sm:max-w-[75%] md:text-[36px] md:leading-[40px] lg:max-w-[50%] lg:text-[40px] lg:leading-[44px]">
            Every {brandLabel} vehicle, certified
          </h2>

          <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {CERTIFICATION_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-row items-center gap-4 rounded-[var(--cert-radius-card)] bg-[var(--cert-card-inset)] p-5 sm:flex-col sm:items-start sm:gap-10 sm:p-6"
              >
                <PillarShieldBadge id={pillar.id} />

                <div className="flex flex-col gap-1">
                  <h3 className="font-sans text-[17px] leading-7 font-semibold tracking-[0.01em] text-[var(--cert-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-[15px] leading-6 tracking-[0.01em] text-[var(--cert-muted)]">
                    {pillar.subtitle}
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
