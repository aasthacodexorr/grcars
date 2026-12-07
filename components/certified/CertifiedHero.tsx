"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { CERTIFIED_IMAGES } from "@/constants/certifiedImages";

interface CertifiedHeroProps {
  /** Optional custom MP4 URL if you add a video file under /public later. */
  videoSrc?: string;
  /** Dealership display name (defaults to GR). */
  brandLabel?: string;
}

const HEADLINE_TEXT = "Know the Cars before you buy it";

/**
 * Splits headline text into per-character sweep spans (32ms per char, 64ms per space)
 * matching evercars.com/certified's animated headline reveal.
 */
function useSweepTokens(text: string) {
  return useMemo(() => {
    let delay = 120;
    const lines = text.split("\n");
    const renderedLines = lines.map((line, lineIdx) => {
      const tokens: { char: string; delay: number; isSpace: boolean; key: string }[] = [];
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        const isSpace = ch === " ";
        tokens.push({
          char: ch,
          delay,
          isSpace,
          key: `${lineIdx}-${i}`,
        });
        delay += isSpace ? 64 : 32;
      }
      return tokens;
    });

    // Total delay of the final animated character
    const headlineEndMs = Math.max(120, delay - 32);
    return { renderedLines, headlineEndMs };
  }, [text]);
}

const COLLAGE_COLUMNS = [
  {
    className: "cert-col-1",
    tiles: [
      { src: CERTIFIED_IMAGES.heroCollage[0][0], alt: "Alloy wheel and tire tread inspection" },
      { src: CERTIFIED_IMAGES.heroCollage[0][1], alt: "Inspected pickup truck" },
      { src: CERTIFIED_IMAGES.heroCollage[0][2], alt: "Road test inspection" },
    ],
  },
  {
    className: "cert-col-2",
    tiles: [
      { src: CERTIFIED_IMAGES.heroCollage[1][0], alt: "OBD2 diagnostics check" },
      { src: CERTIFIED_IMAGES.heroCollage[1][1], alt: "Brake rotor and caliper check" },
      { src: CERTIFIED_IMAGES.heroCollage[1][2], alt: "Sports coupe exterior inspection" },
    ],
  },
  {
    className: "cert-col-3",
    // Center tile (index 1) is the focal zoom-out / zoom-in hero frame
    tiles: [
      { src: CERTIFIED_IMAGES.heroCollage[2][0], alt: "Highway performance road test" },
      { src: CERTIFIED_IMAGES.heroCollage[2][1], alt: "Under-hood mechanical & battery inspection" },
      { src: CERTIFIED_IMAGES.heroCollage[2][2], alt: "Certified key handoff" },
    ],
  },
  {
    className: "cert-col-4",
    tiles: [
      { src: CERTIFIED_IMAGES.heroCollage[3][0], alt: "Certified SUV inspection" },
      { src: CERTIFIED_IMAGES.heroCollage[3][1], alt: "Tire sidewall & pressure check" },
      { src: CERTIFIED_IMAGES.heroCollage[3][2], alt: "Digital vehicle diagnostic scan" },
    ],
  },
  {
    className: "cert-col-5",
    tiles: [
      { src: CERTIFIED_IMAGES.heroCollage[4][0], alt: "Brake pad measurement" },
      { src: CERTIFIED_IMAGES.heroCollage[4][1], alt: "Suspension and handling test" },
      { src: CERTIFIED_IMAGES.heroCollage[4][2], alt: "Powertrain & charging check" },
    ],
  },
];

export default function CertifiedHero({ videoSrc, brandLabel = "GR" }: CertifiedHeroProps) {
  const { renderedLines, headlineEndMs } = useSweepTokens(HEADLINE_TEXT);
  const [focusImageIndex, setFocusImageIndex] = useState(0);

  useEffect(() => {
    if (videoSrc) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      setFocusImageIndex((index) => (index + 1) % CERTIFIED_IMAGES.heroFocusSequence.length);
      intervalId = setInterval(() => {
        setFocusImageIndex((index) => (index + 1) % CERTIFIED_IMAGES.heroFocusSequence.length);
      }, 8500);
    }, 2200);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [videoSrc]);

  return (
    <section id="certified-hero" className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-4 pb-12 md:px-6 md:pt-6 md:pb-20 lg:px-10">
        <div className="relative grid w-full grid-cols-1">
          {/* Media Layer */}
          <div className="relative col-start-1 row-start-1 row-end-2 aspect-square min-h-0 self-start lg:aspect-4/3 xl:aspect-16/9">
            {/* Dark fallback surface */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--cert-radius-hero)] bg-[var(--cert-hero-surface)]"
            />

            {/* Clipped Media Container */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--cert-radius-hero)] bg-[#060c14]"
              style={{ clipPath: "inset(0 round var(--cert-radius-hero))" }}
            >
              {videoSrc ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                >
                  <source src={videoSrc} type="video/mp4" />
                </video>
              ) : (
                /* 5-Column Staggered Inspection Collage Zoom Sequence */
                <div className="cert-collage-stage absolute inset-0 flex items-center justify-center">
                  <div className="grid h-[155%] w-[138%] shrink-0 grid-cols-3 gap-2.5 px-2 sm:grid-cols-5 sm:gap-3.5 md:gap-4">
                    {COLLAGE_COLUMNS.map((col, colIdx) => (
                      <div
                        key={colIdx}
                        className={`${col.className} flex flex-col gap-2.5 sm:gap-3.5 md:gap-4 ${
                          colIdx >= 3 ? "hidden sm:flex" : "flex"
                        }`}
                      >
                        {col.tiles.map((tile, tileIdx) => (
                          <div
                            key={`${colIdx}-${tileIdx}`}
                            className="relative w-full flex-1 overflow-hidden rounded-[14px] bg-[#0e1724] md:rounded-[20px]"
                          >
                            <Image
                              src={
                                colIdx === 2 && tileIdx === 1
                                  ? CERTIFIED_IMAGES.heroFocusSequence[focusImageIndex]
                                  : tile.src
                              }
                              alt={tile.alt}
                              fill
                              priority={colIdx === 2 && tileIdx === 1}
                              sizes="(max-width: 640px) 45vw, 28vw"
                              className="object-cover object-center"
                            />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contrast Scrim so white headline & blue CTA stay razor sharp across all frames */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/40 to-black/55" />
            </div>
          </div>

          {/* Foreground Copy Layer */}
          <div className="relative z-10 col-start-1 row-start-1 flex aspect-square min-h-0 flex-col items-center justify-center self-start p-6 text-center md:p-10 lg:aspect-4/3 xl:aspect-16/9">
            <div className="flex max-w-3xl flex-col items-center gap-5 md:gap-7 lg:gap-9">
              <h1
                className="whitespace-nowrap font-sans text-[clamp(22px,5.4vw,38px)] leading-[40px] font-semibold tracking-[-0.02em] text-white md:text-[56px] md:leading-[60px] lg:text-[62px] lg:leading-[66px]"
                style={{
                  filter: "drop-shadow(0 1px 16px rgba(0,0,0,0.42)) drop-shadow(0 3px 56px rgba(0,0,0,0.28))",
                }}
                aria-label="Know the car before you buy it"
              >
                {renderedLines.map((tokens, lineIdx) => (
                  <React.Fragment key={lineIdx}>
                    {lineIdx > 0 && <br />}
                    <span className="inline-block">
                      {tokens.map((t) =>
                        t.isSpace ? (
                          <span key={t.key} className="inline-block w-[0.26em]">
                            {" "}
                          </span>
                        ) : (
                          <span
                            key={t.key}
                            className="cert-sweep-char"
                            style={{ "--text-sweep-at": `${t.delay}ms` } as React.CSSProperties}
                          >
                            {t.char}
                          </span>
                        )
                      )}
                    </span>
                  </React.Fragment>
                ))}
              </h1>

              <div
                className="cert-hero-cta"
                style={{ "--hero-headline-end": `${headlineEndMs}ms` } as React.CSSProperties}
              >
                <Link
                  href="/inventory"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#0066cc] px-6 text-[15px] font-medium tracking-[0.01em] text-white shadow-[0_10px_28px_rgba(0,102,204,0.38)] transition-all duration-200 hover:bg-[#0052a3] hover:shadow-[0_14px_32px_rgba(0,102,204,0.45)] active:scale-[0.98]"
                >
                  Shop {brandLabel} Certified
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
