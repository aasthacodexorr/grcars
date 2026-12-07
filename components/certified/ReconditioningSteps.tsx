"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { RECONDITIONING_STEPS, ReconditioningStep } from "@/constants/certifiedData";
import { RevealSection } from "./CertifiedShared";

import whyImgBreak from "@/assets/icons/whyImg-break.jpg";
import tireImg from "@/assets/icons/tire.jpg";
import sellImg2 from "@/assets/cars/sell-image2.jpg";

const STEP_IMAGES: Record<ReconditioningStep["imageKey"], StaticImageData> = {
  inspect: whyImgBreak,
  address: tireImg,
  review: sellImg2,
};

export default function ReconditioningSteps() {
  return (
    <RevealSection className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-20 lg:px-10">
        <div className="flex flex-col gap-8 md:gap-12">
          <h2 className="max-w-full font-sans text-[28px] leading-[32px] font-bold tracking-[-0.01em] text-[var(--cert-ink)]  md:text-[36px] md:leading-[40px]  lg:text-[40px] lg:leading-[44px]">
            Checked. Addressed. Ready to enjoy.
          </h2>

          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            {RECONDITIONING_STEPS.map((step) => (
              <li key={step.title} className="flex flex-col gap-5">
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-[var(--cert-radius-card)] bg-[var(--cert-card-inset)]">
                  <Image
                    src={STEP_IMAGES[step.imageKey]}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-sans text-[20px] leading-7 font-semibold tracking-[0.01em] text-[var(--cert-ink)]">
                    {step.title}
                  </h3>
                  <p className="font-sans text-[15px] leading-6 tracking-[0.01em] text-[var(--cert-muted)] md:text-[17px] md:leading-7">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </RevealSection>
  );
}
