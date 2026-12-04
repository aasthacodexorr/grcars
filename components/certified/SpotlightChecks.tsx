"use client";

import React from "react";
import Link from "next/link";
import { SPOTLIGHT_CHECKS } from "@/constants/certifiedData";
import { CheckBadge, RevealSection } from "./CertifiedShared";

export default function SpotlightChecks() {
  return (
    <RevealSection id="core-checks" className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-20 lg:px-10">
        <div className="flex flex-col gap-8 md:gap-12">
          {/* Split Header */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-full font-sans text-[28px] leading-[32px] font-bold tracking-[-0.01em] text-[var(--cert-ink)] sm:max-w-[75%] md:text-[36px] md:leading-[40px] lg:max-w-[50%] lg:text-[40px] lg:leading-[44px]">
              Start with the essentials
            </h2>

          </div>

          {/* 2-Column 7-Check Inset Card */}
          <div className="rounded-[var(--cert-radius-card)] bg-[var(--cert-card-inset)] p-6 md:p-8">
            <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4">
              {SPOTLIGHT_CHECKS.map((check) => (
                <li key={check} className="flex items-center gap-3.5">
                  <CheckBadge />
                  <span className="font-sans text-[17px] leading-7 font-medium tracking-[0.01em] text-[var(--cert-ink)]">
                    {check}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
