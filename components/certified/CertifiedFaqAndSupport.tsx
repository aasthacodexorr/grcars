"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { CERTIFIED_FAQS } from "@/constants/certifiedData";
import { RevealSection } from "./CertifiedShared";
import CertifiedContactDrawer from "./CertifiedContactDrawer";

export default function CertifiedFaqAndSupport() {
  // Strict single-open accordion across both columns; Q1 open by default
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const leftFaqs = CERTIFIED_FAQS.slice(0, 3);
  const rightFaqs = CERTIFIED_FAQS.slice(3, 6);

  const renderFaqColumn = (items: typeof CERTIFIED_FAQS, offset: number) => (
    <div className="flex flex-col divide-y divide-black/[0.07]">
      {items.map((faq, idx) => {
        const globalIdx = offset + idx;
        const isOpen = openIndex === globalIdx;
        return (
          <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left"
            >
              <span className="font-sans text-[17px] leading-7 font-semibold tracking-[0.01em] text-[var(--cert-ink)]">
                {faq.question}
              </span>
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-[var(--cert-ink)]">
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            {isOpen && (
              <p className="mt-2.5 pr-10 font-sans text-[15px] leading-6 tracking-[0.01em] text-[var(--cert-body)]">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <RevealSection id="faqs" className="w-full">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-20 lg:px-10">
          <div className="flex flex-col gap-8 md:gap-12">
            <h2 className="max-w-full font-sans text-[28px] leading-[32px] font-bold tracking-[-0.01em] text-[var(--cert-ink)] sm:max-w-[75%] md:text-[36px] md:leading-[40px] lg:max-w-[50%] lg:text-[40px] lg:leading-[44px]">
              FAQs
            </h2>

            <div className="flex flex-col gap-4">
              {/* 2-Column Single-Open FAQ Card */}
              <div className="rounded-[var(--cert-radius-card)] bg-[var(--cert-card-inset)] p-6 md:p-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12">
                  {renderFaqColumn(leftFaqs, 0)}
                  {renderFaqColumn(rightFaqs, 3)}
                </div>
              </div>

              {/* "Still have a question?" Support CTA Banner */}
              <div className="cert-support-glow relative flex flex-col justify-between gap-5 overflow-hidden rounded-[var(--cert-radius-card)] p-6 md:flex-row md:items-center md:p-8">
                <div className="relative z-10 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0d0d0d] font-sans text-[21px] font-bold tracking-[0.01em] text-white shadow-sm">
                    ?
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-sans text-[17px] leading-7 font-semibold tracking-[0.01em] text-[var(--cert-ink)]">
                      Still have a question?
                    </h3>
                    <p className="font-sans text-[15px] leading-6 tracking-[0.01em] text-[var(--cert-muted)]">
                      One of our experts will get back to you.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="relative z-10 inline-flex h-11 w-fit shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0066cc] px-6 text-[15px] font-semibold tracking-[0.01em] text-white shadow-[0_8px_20px_rgba(0,102,204,0.28)] transition-colors hover:bg-[#0052a3]"
                >
                  Ask a question
                </button>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <CertifiedContactDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
