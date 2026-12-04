"use client";

import React, { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { ShieldCheck, CarFront, Wrench } from "lucide-react";
import rotateCar from "@/assets/cars/rotate-car.png";
import { RevealSection } from "./CertifiedShared";

const GaugeIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </svg>
);

const WheelIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 3v6.5M4.2 16.5l5.6-3.2M19.8 16.5l-5.6-3.2" />
  </svg>
);

const SeatIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 4v10a2 2 0 0 0 2 2h8" />
    <path d="M17 16v4" />
    <path d="M7 16v4" />
    <path d="M7 10h6" />
  </svg>
);

const PowertrainIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M13 2 4 14h7l-1 8 10-12h-7z" />
  </svg>
);

interface OrbitNodeItem {
  id: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const ORBIT_ITEMS: OrbitNodeItem[] = [
  { id: "road-test", label: "Road test", Icon: GaugeIcon },
  { id: "safety", label: "Safety", Icon: ShieldCheck },
  { id: "wheels-tires", label: "Wheels & tires", Icon: WheelIcon },
  { id: "exterior", label: "Exterior", Icon: CarFront },
  { id: "interior", label: "Interior", Icon: SeatIcon },
  { id: "mechanical", label: "Mechanical", Icon: Wrench },
  { id: "powertrain", label: "Powertrain", Icon: PowertrainIcon },
];

const N = ORBIT_ITEMS.length;
const STAGE_W = 768;
const STAGE_H = 320;
const CX = 384;
const CY = 163.4;
const RX = 322.56;
const RY = 130.6;

// Step-and-dwell cycle timings (ms) per category:
// 0..750ms   : CCW transit by 1 slot (node arrives at 6 o'clock showing its icon)
// 750..1080ms: Expand horizontally into white labeled pill ([Icon] Label)
// 1080..2400ms: Dwell at 6 o'clock showing the labeled pill
// 2400..2800ms: Collapse pill & morph full circle into emerald checkmark before moving on
// 2800..3000ms: Brief settle as green checkmark before next CCW advance
const STEP_MS = 3000;
const TRANSIT_END = 750;
const EXPAND_END = 1080;
const DWELL_END = 2400;
const CHECK_END = 2800;

function easeInOutCubic(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutCubic(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - x, 3);
}

export default function CertificationOrbit({ brandLabel = "GR" }: { brandLabel?: string }) {
  const maskId = useId().replace(/:/g, "");
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelTextRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const maskCircleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const glintRef = useRef<SVGRectElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (elapsedMs: number) => {
      // Static fallback at step 6 (Powertrain active at 6 o'clock, 0..5 checked) if reduced motion
      const totalElapsed = prefersReduced ? 6 * STEP_MS + 1600 : elapsedMs;
      const cycleDuration = N * STEP_MS;
      const cycleElapsed = totalElapsed % cycleDuration;

      const stepIdx = Math.floor(cycleElapsed / STEP_MS); // 0..6 active category at 6 o'clock
      const stepTime = cycleElapsed - stepIdx * STEP_MS;

      // Advance CCW by 1 slot during [0 .. TRANSIT_END], then dwell at exact slot stepIdx
      const transitFraction =
        stepTime < TRANSIT_END ? easeInOutCubic(stepTime / TRANSIT_END) : 1;
      const continuousSlot = stepIdx - 1 + transitFraction;

      // Active node's label expand/collapse curve at 6 o'clock
      let activeExpand = 0;
      if (stepTime >= TRANSIT_END && stepTime < EXPAND_END) {
        activeExpand = easeOutCubic((stepTime - TRANSIT_END) / (EXPAND_END - TRANSIT_END));
      } else if (stepTime >= EXPAND_END && stepTime < DWELL_END) {
        activeExpand = 1;
      } else if (stepTime >= DWELL_END && stepTime < CHECK_END) {
        activeExpand = 1 - easeInOutCubic((stepTime - DWELL_END) / (CHECK_END - DWELL_END));
      }

      // Active node's checkmark wrap curve right before departing 6 o'clock
      const activeCheck =
        stepTime >= DWELL_END
          ? easeInOutCubic(Math.min(1, (stepTime - DWELL_END) / (CHECK_END - DWELL_END)))
          : 0;

      // When stepIdx === 0 is transiting into 6 o'clock, previously checked nodes (1..6) reset back to icons
      const resetFade =
        stepIdx === 0 && stepTime < TRANSIT_END
          ? 1 - easeInOutCubic(stepTime / TRANSIT_END)
          : 0;

      ORBIT_ITEMS.forEach((_, idx) => {
        const node = nodeRefs.current[idx];
        const inner = innerRefs.current[idx];
        const labelWrap = labelWrapRefs.current[idx];
        const labelText = labelTextRefs.current[idx];
        const maskCircle = maskCircleRefs.current[idx];
        if (!node || !inner || !labelWrap || !labelText) return;

        // Angle: when continuousSlot === idx, node sits at +PI/2 (6 o'clock).
        // As continuousSlot increases, (idx - continuousSlot) decreases -> theta decreases -> CCW motion!
        const theta = Math.PI / 2 + ((idx - continuousSlot) / N) * Math.PI * 2;
        const x = CX + RX * Math.cos(theta);
        const y = CY + RY * Math.sin(theta);

        // Depth perspective along Y: 1 at 6 o'clock (y = CY+RY), 0 at 12 o'clock (y = CY-RY)
        const depth = (Math.sin(theta) + 1) / 2;
        const scale = 0.704 + depth * 0.296;
        const opacity = 0.458 + depth * 0.542;
        const zIndex = depth >= 0.7 ? 30 : 12;

        // Node state in current lap:
        // - Already checked in this pass (idx < stepIdx): full green checkmark circle
        // - Currently active at 6 o'clock (idx === stepIdx): icon -> labeled pill -> green checkmark
        // - Not yet checked in this pass (idx > stepIdx): white icon circle (fading out from check during step 0 transit)
        let checkVal = 0;
        let expandVal = 0;

        if (idx < stepIdx) {
          checkVal = 1;
        } else if (idx === stepIdx) {
          checkVal = stepIdx === 0 && stepTime < TRANSIT_END ? resetFade : activeCheck;
          expandVal = activeExpand;
        } else {
          checkVal = resetFade;
        }

        const measuredWidth = labelText.offsetWidth || 72;
        const labelWidth = expandVal * measuredWidth;
        const paddingInline = 8 + expandVal * 8;

        node.style.left = `${(x / STAGE_W) * 100}%`;
        node.style.top = `${(y / STAGE_H) * 100}%`;
        node.style.transform = `translate3d(-50%, -50%, 0) scale(${scale.toFixed(4)})`;
        node.style.opacity = opacity.toFixed(4);
        node.style.zIndex = String(zIndex);

        inner.style.setProperty("--check", checkVal.toFixed(4));
        inner.style.setProperty("--uncheck", (1 - checkVal).toFixed(4));
        inner.style.paddingInline = `${paddingInline.toFixed(2)}px`;

        labelWrap.style.width = `${labelWidth.toFixed(2)}px`;
        labelWrap.style.opacity = expandVal.toFixed(4);

        if (maskCircle) {
          maskCircle.setAttribute("cx", x.toFixed(1));
          maskCircle.setAttribute("cy", y.toFixed(1));
          maskCircle.setAttribute("r", (24 + expandVal * (measuredWidth * 0.55)).toFixed(1));
        }
      });

      // 12 o'clock shield glint sweeps as the final category wraps up a pass
      if (glintRef.current && !prefersReduced) {
        const glintWindowStart = (N - 1) * STEP_MS + DWELL_END;
        const glintDuration = 900;
        const dt = cycleElapsed - glintWindowStart;
        if (dt >= 0 && dt <= glintDuration) {
          const p = dt / glintDuration;
          glintRef.current.setAttribute("x", (-160 + p * 580).toFixed(1));
        } else {
          glintRef.current.setAttribute("x", "420");
        }
      }
    };

    if (prefersReduced) {
      renderFrame(0);
      return;
    }

    const tick = (now: number) => {
      renderFrame(now - startTime);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <RevealSection className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-6 md:py-20 lg:px-10">
        <div className="flex min-h-[340px] flex-col items-center justify-between gap-8 overflow-hidden rounded-[var(--cert-radius-card)] bg-[var(--cert-card-inset)] px-6 py-10 text-center md:min-h-[420px] md:px-10 md:py-14 lg:min-h-[500px]">
          {/* Centered Heading */}
          <div className="flex max-w-xl flex-col items-center gap-3">
            <h2 className="font-sans text-[28px] leading-[32px] font-bold tracking-[-0.01em] text-[var(--cert-ink)] md:text-[34px] md:leading-[38px]">
              Only the best are {brandLabel} Certified
            </h2>
            <p className="font-sans text-[17px] leading-7 font-medium tracking-[0.01em] text-[var(--cert-muted)] md:text-[19px] md:leading-8">
              A 150-point inspection, 6-month warranty, and CARFAX on every car.
            </p>
          </div>

          {/* Orbital Graphic Stage */}
          <div
            data-slot="inspection-orbit"
            aria-hidden="true"
            className="relative aspect-[3/2] w-full max-w-3xl select-none md:aspect-[12/5]"
          >
            {/* Dashed Elliptical Ring + Dynamic Cutout Mask */}
            <svg
              viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <mask id={`orbit-mask-${maskId}`}>
                  <rect width={STAGE_W} height={STAGE_H} fill="white" />
                  {/* 12 o'clock shield cutout */}
                  <circle cx={CX} cy={CY - RY} r="32" fill="black" />
                  {/* Dynamic orbital node cutouts */}
                  {ORBIT_ITEMS.map((item, idx) => (
                    <circle
                      key={item.id}
                      ref={(el) => {
                        maskCircleRefs.current[idx] = el;
                      }}
                      cx={CX}
                      cy={CY}
                      r="24"
                      fill="black"
                    />
                  ))}
                </mask>
              </defs>

              <ellipse
                cx={CX}
                cy={CY}
                rx={RX}
                ry={RY}
                stroke="#0d0d0d"
                strokeOpacity="0.3"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="0 7"
                mask={`url(#orbit-mask-${maskId})`}
              />
            </svg>

            {/* Centered Studio Car Cutout */}
            <div className="pointer-events-none absolute inset-0 z-15 flex items-center justify-center">
              <div className="relative w-[220px] sm:w-[290px] md:w-[353px]">
                <Image
                  src={rotateCar}
                  alt=""
                  className="h-auto w-full object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.18)]"
                />
              </div>
            </div>

            {/* 12 O'Clock Certified Shield + Diagonal Glint */}
            <div
              data-slot="certified-reveal"
              className="pointer-events-none absolute top-[10%] left-1/2 z-20 h-10 w-10 -translate-x-1/2 -translate-y-1/2 md:top-[10.5%] md:h-12 md:w-12"
            >
              <svg viewBox="0 0 240 240" fill="none" className="h-full w-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.16)]">
                <defs>
                  <clipPath id={`shield-clip-${maskId}`}>
                    <path d="M120 18L206 50V116C206 168 169 208 120 224C71 208 34 168 34 116V50L120 18Z" />
                  </clipPath>
                  <linearGradient id={`shield-glint-${maskId}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="white" stopOpacity="0" />
                    <stop offset="50%" stopColor="white" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <g clipPath={`url(#shield-clip-${maskId})`}>
                  <rect width="240" height="240" fill="#0d0d0d" />
                  <path
                    d="M90 124L112 146L154 98"
                    stroke="#00af66"
                    strokeWidth="18"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    ref={glintRef}
                    x="420"
                    y="-40"
                    width="90"
                    height="340"
                    transform="skewX(-18)"
                    fill={`url(#shield-glint-${maskId})`}
                  />
                </g>
              </svg>
            </div>

            {/* 7 Orbiting Category Nodes */}
            {ORBIT_ITEMS.map(({ id, label, Icon }, idx) => (
              <div
                key={id}
                ref={(el) => {
                  nodeRefs.current[idx] = el;
                }}
                className="pointer-events-none absolute top-1/2 left-1/2"
              >
                <div
                  ref={(el) => {
                    innerRefs.current[idx] = el;
                  }}
                  style={
                    {
                      "--check": "0",
                      "--uncheck": "1",
                      paddingInline: "8px",
                    } as React.CSSProperties
                  }
                  className="cert-shadow-float relative flex h-10 items-center whitespace-nowrap rounded-full bg-white"
                >
                  {/* Full-circle emerald checkmark overlay (cross-fades over entire 40px pill) */}
                  <span
                    className="absolute inset-0 rounded-full bg-[#00af66]"
                    style={{ opacity: "var(--check)" }}
                  />

                  {/* Icon Slot (24px box centered inside 40px circle when collapsed) */}
                  <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center">
                    <span
                      className="flex items-center justify-center text-[#0d0d0d]"
                      style={{ opacity: "var(--uncheck)" }}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute h-4 w-4"
                      style={{ opacity: "var(--check)" }}
                    >
                      <path d="M3.5 8.5 6.5 11.5 12.5 4.8" />
                    </svg>
                  </div>

                  {/* Smooth Measured Pill Label Expansion at 6 o'clock */}
                  <div
                    ref={(el) => {
                      labelWrapRefs.current[idx] = el;
                    }}
                    className="relative z-10 overflow-hidden"
                    style={{ width: "0px", opacity: 0 }}
                  >
                    <span
                      ref={(el) => {
                        labelTextRefs.current[idx] = el;
                      }}
                      className="block w-max pl-2 font-sans text-[15px] font-semibold tracking-[0.01em] text-[#0d0d0d]"
                    >
                      {label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
