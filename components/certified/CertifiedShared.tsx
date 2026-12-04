"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";
import type { CertifiedPillar } from "@/constants/certifiedData";

import pillar150Point from "@/assets/certified/pillar-150-point.png";
import pillar10Day from "@/assets/certified/pillar-10-day.png";
import pillar6Month from "@/assets/certified/pillar-6-month.png";
import pillarCarfax from "@/assets/certified/pillar-carfax.png";

const PILLAR_SHIELD_IMAGES: Record<CertifiedPillar["id"], { src: StaticImageData; alt: string }> = {
  inspection: { src: pillar150Point, alt: "150-point inspection shield" },
  exchange: { src: pillar10Day, alt: "10-day exchange guarantee shield" },
  warranty: { src: pillar6Month, alt: "6-month warranty shield" },
  carfax: { src: pillarCarfax, alt: "CARFAX history report shield" },
};

/**
 * 24px solid emerald-green circular checkmark emblem (matches Ever's 24px check
 * using GrCars semantic success green #00af66).
 */
export function CheckBadge({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00af66] text-white ${className}`}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="h-3.5 w-3.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 8.5 6.5 11.5 12.5 4.8" />
      </svg>
    </span>
  );
}

/**
 * Custom 3D dark-metallic shield badges for the 4 certification pillars.
 */
export function PillarShieldBadge({ id }: { id: CertifiedPillar["id"] }) {
  const badge = PILLAR_SHIELD_IMAGES[id];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14"
    >
      <Image
        src={badge.src}
        alt={badge.alt}
        width={56}
        height={56}
        className="h-full w-full scale-140 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.12)]"
      />
    </div>
  );
}

/**
 * Scroll-reveal container matching the 16px rise + 700ms cubic-bezier fade.
 */
export function RevealSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
