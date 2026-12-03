"use client";

import React, { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { INSPECTION_CATEGORIES } from "@/constants/certifiedData";
import { CheckBadge, RevealSection } from "./CertifiedShared";

export default function InspectionExplorer({ brandLabel = "GR" }: { brandLabel?: string }) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(INSPECTION_CATEGORIES[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(INSPECTION_CATEGORIES[0].id);
  const [sampleOpen, setSampleOpen] = useState(false);

  const activeCategory =
    INSPECTION_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? INSPECTION_CATEGORIES[0];

  const totalChecks = INSPECTION_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0);

  return (
    <>
      <RevealSection id="inspection" className="w-full">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-20 lg:px-10">
          <div className="flex flex-col gap-8 md:gap-12">
            {/* Header Row */}
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-full font-sans text-[26px] leading-[30px] font-bold tracking-[-0.03em] text-[var(--cert-ink)] sm:max-w-[75%] md:text-[34px] md:leading-[38px] lg:max-w-[50%] lg:text-[38px] lg:leading-[42px]">
                See all {totalChecks} checks
              </h2>

              <button
                type="button"
                onClick={() => setSampleOpen(true)}
                className="inline-flex h-11 w-fit shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#eaf5ff] px-5 text-sm font-semibold text-[#0066cc] transition-colors hover:bg-[#d8ecff]"
              >
                View sample report
              </button>
            </div>

            {/* Desktop Radiogroup Tabs + Checklist Card (lg+) */}
            <div className="hidden lg:flex lg:flex-col lg:gap-5">
              <div
                role="radiogroup"
                aria-label="Inspection categories"
                className="flex flex-wrap items-center gap-2"
              >
                {INSPECTION_CATEGORIES.map((category) => {
                  const isSelected = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setActiveCategoryId(category.id)}
                      className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-150 ${
                        isSelected
                          ? "bg-[#0066cc] text-white shadow-[0_6px_18px_rgba(0,102,204,0.28)]"
                          : "bg-[var(--cert-card-inset)] text-[var(--cert-ink)] hover:bg-black/[0.08]"
                      }`}
                    >
                      <span>{category.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          isSelected ? "bg-white/20 text-white" : "bg-black/[0.06] text-[var(--cert-muted)]"
                        }`}
                      >
                        {category.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label={`${activeCategory.label} inspection checks`}
                className="rounded-[var(--cert-radius-card)] bg-[var(--cert-card-inset)] p-8"
              >
                <ul className="grid grid-cols-2 gap-x-10 gap-y-4">
                  {activeCategory.items.map((item) => (
                    <li key={item} className="flex items-center gap-3.5">
                      <CheckBadge />
                      <span className="font-sans text-base leading-6 font-medium text-[var(--cert-ink)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Mobile / Tablet Vertical Accordion (< lg) */}
            <div className="flex flex-col gap-2.5 lg:hidden">
              {INSPECTION_CATEGORIES.map((category) => {
                const isOpen = mobileOpenId === category.id;
                return (
                  <div
                    key={category.id}
                    className="overflow-hidden rounded-[20px] bg-[var(--cert-card-inset)]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setMobileOpenId(isOpen ? null : category.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-sans text-base font-semibold text-[var(--cert-ink)]">
                          {category.label}
                        </span>
                        <span className="rounded-full bg-[#eaf5ff] px-2.5 py-0.5 text-xs font-semibold text-[#0066cc]">
                          {category.items.length}
                        </span>
                      </div>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--cert-muted)] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0066cc]" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-black/[0.06] px-5 pt-4 pb-5">
                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {category.items.map((item) => (
                            <li key={item} className="flex items-center gap-3">
                              <CheckBadge />
                              <span className="font-sans text-sm leading-5 font-medium text-[var(--cert-ink)]">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Sample 150-Point Inspection Report Modal */}
      {sampleOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Sample ${brandLabel} Certified 150-Point Inspection Report`}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setSampleOpen(false)}
        >
          <div
            className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f9f3] px-3 py-1 text-xs font-semibold text-[#007955]">
                  <span className="h-2 w-2 rounded-full bg-[#00af66]" />
                  {brandLabel} Certified · {totalChecks}/{totalChecks} Passed
                </span>
                <h3 className="mt-2 font-sans text-xl font-bold text-[var(--cert-ink)]">
                  Sample {totalChecks}-Point Inspection Report
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#eaf5ff] px-4 text-xs font-semibold text-[#0066cc] transition-colors hover:bg-[#d8ecff] sm:inline-flex"
                >
                  Print
                </button>
                <button
                  type="button"
                  aria-label="Close sample report"
                  onClick={() => setSampleOpen(false)}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/5 text-[var(--cert-ink)] transition-colors hover:bg-black/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto px-6 py-5 space-y-6">
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#f5f5f5] p-4 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-xs text-[var(--cert-muted)]">Status</p>
                  <p className="font-semibold text-[#007955]">Certified Passed</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--cert-muted)]">Warranty</p>
                  <p className="font-semibold text-[var(--cert-ink)]">6-Month Included</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--cert-muted)]">Exchange</p>
                  <p className="font-semibold text-[var(--cert-ink)]">10-Day Guarantee</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--cert-muted)]">History</p>
                  <p className="font-semibold text-[var(--cert-ink)]">Clean CARFAX</p>
                </div>
              </div>

              {INSPECTION_CATEGORIES.map((category) => (
                <div key={category.id} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-black/10 pb-2">
                    <h4 className="font-sans text-base font-bold text-[var(--cert-ink)]">
                      {category.label}
                    </h4>
                    <span className="text-xs font-semibold text-[#007955]">
                      {category.items.length}/{category.items.length} Passed
                    </span>
                  </div>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--cert-ink)]">
                        <CheckBadge className="h-5 w-5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
