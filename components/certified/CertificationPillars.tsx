"use client";

import React from "react";
import { CERTIFICATION_PILLARS } from "@/constants/certifiedData";
import { PillarShieldBadge, RevealSection } from "./CertifiedShared";

export default function CertificationPillars({ brandLabel = "GR" }: { brandLabel?: string }) {
  return (
    <RevealSection className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-20 lg:px-10">
        <div className="flex flex-col gap-8 md:gap-12">
          <h2 className="max-w-full font-sans text-[26px] leading-[30px] font-bold tracking-[-0.03em] text-[var(--cert-ink)] sm:max-w-[75%] md:text-[34px] md:leading-[38px] lg:max-w-[50%] lg:text-[38px] lg:leading-[42px]">
            Every {brandLabel} vehicle, certified
          </h2>

          <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {CERTIFICATION_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-row items-center gap-4 rounded-[var(--cert-radius-card)] bg-[var(--cert-card-inset)] p-5 sm:flex-col sm:items-start sm:gap-10 sm:p-6"
              >
                <PillarShieldBadge id={pillar.id} />

                <div className="flex flex-col gap-1 sm:mt-auto">
                  <h3 className="font-sans text-base leading-6 font-semibold tracking-[-0.1px] text-[var(--cert-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-sm leading-5 text-[var(--cert-muted)]">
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
