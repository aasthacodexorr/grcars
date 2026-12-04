"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function FloatingCertifiedDock({ brandLabel = "GR" }: { brandLabel?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 360);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 flex h-[72px] items-center justify-center px-4 transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      <div className="cert-shadow-float pointer-events-auto flex items-center gap-4 rounded-full border border-black/[0.07] bg-white/85 py-2 pr-2 pl-5 backdrop-blur-md">
        <span className="font-sans text-[15px] font-medium tracking-[0.01em] text-[var(--cert-muted)]">
          Find your next car
        </span>
        <Link
          href="/inventory"
          tabIndex={visible ? 0 : -1}
          className="inline-flex h-10 items-center justify-center rounded-full bg-[#0066cc] px-5 text-[15px] font-semibold tracking-[0.01em] text-white transition-colors hover:bg-[#0052a3]"
        >
          Shop {brandLabel} Certified
        </Link>
      </div>
    </div>
  );
}
