/* =========================
   Inventory Ad Cards
   Three value-proposition cards shown in inventory:
   1. Why GR CARS        (info only, no button)
   2. Essential Package  (info only, no button)
   3. Trade and Sell     (CTA → /trade-in-my-car)
========================= */

"use client";

import Image from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { motion } from "framer-motion";
import rav4Img from "@/assets/cars/rogue.webp";
import truckImg from "@/assets/cars/card-car.png";

/* ---------- Icons (inline SVG, inherit currentColor) ---------- */
const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "w-full h-full",
};

// Price tag, tilted so the hole sits top-right
const TagIcon = () => (
  <svg {...svgProps}>
    <g transform="rotate(90 12 12)">
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      <circle cx="7.5" cy="7.5" r="1.2" />
    </g>
  </svg>
);
// Wallet with clasp on the right edge
const WalletIcon = () => (
  <svg {...svgProps}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M21.5 10H18a2 2 0 0 0 0 4h3.5" />
  </svg>
);
const ShieldCheckIcon = () => (
  <svg {...svgProps}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
// Clipboard checklist: check, check, dash rows
const ClipboardIcon = () => (
  <svg {...svgProps}>
    <rect x="8.5" y="2" width="7" height="3.5" rx="1" />
    <path d="M15.5 4H18a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 18 22H6a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 6 4h2.5" />
    <path d="m7.5 10 1 1 1.8-1.8" />
    <path d="M12.5 10.2h4" />
    <path d="m7.5 14.2 1 1 1.8-1.8" />
    <path d="M12.5 14.4h4" />
    <path d="M7.8 18.4h1.8" />
    <path d="M12.5 18.4h4" />
  </svg>
);
const CircleCheckIcon = () => (
  <svg {...svgProps}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="m8 12.3 2.8 2.8 5.2-5.4" />
  </svg>
);
// Oil can: spout top-left, body, cap on the right
const OilIcon = () => (
  <svg {...svgProps}>
    <path d="M2.5 6.2 4 5.2l6 4.3h4.5l1.6-1.6h1.4v9.6H9.5A2.5 2.5 0 0 1 7 15V11.2z" />
    <rect x="17.5" y="10" width="3.5" height="5.5" rx="1.2" />
  </svg>
);
// Two four-point sparkles: large bottom-left, small top-right
const SparkleIcon = () => (
  <svg {...svgProps}>
    <path d="M8.5 9.5c.45 2.7 1.8 4.05 4.5 4.5-2.7.45-4.05 1.8-4.5 4.5-.45-2.7-1.8-4.05-4.5-4.5 2.7-.45 4.05-1.8 4.5-4.5z" />
    <path d="M16.5 2.5c.35 2.1 1.4 3.15 3.5 3.5-2.1.35-3.15 1.4-3.5 3.5-.35-2.1-1.4-3.15-3.5-3.5 2.1-.35 3.15-1.4 3.5-3.5z" />
  </svg>
);
const CheckBadge = () => (
  <span className="flex-none grid place-items-center w-[20px] h-[20px] rounded-full bg-[#2176d8] text-white shadow-[0_4px_12px_rgba(33,118,216,0.35)]">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  </span>
);

/* ---------- Data (line breaks mirror the design) ---------- */
const WHY_ITEMS: { icon: ReactNode; title: string; body: string }[] = [
  { icon: <TagIcon />, title: "One Price.", body: "The price you see is the price you pay." },
  { icon: <WalletIcon />, title: "Cash or Finance.", body: "Same great price, your way." },
  { icon: <ShieldCheckIcon />, title: "No Hidden Dealer Fees.", body: "No admin, doc, or finance fees." },
];

const PACKAGE_ITEMS: { icon: ReactNode; lines: string[]; note?: string }[] = [
  { icon: <ShieldCheckIcon />, lines: ["6-Month / 10,000 KM", "Powertrain Warranty"] },
  { icon: <ClipboardIcon />, lines: ["150+ Point", "Vehicle Inspection"] },
  { icon: <CircleCheckIcon />, lines: ["Optimum Safety Certification"], note: "(Enhanced Safety Standard)" },
  { icon: <OilIcon />, lines: ["Fresh Oil & Filter Change"] },
  { icon: <SparkleIcon />, lines: ["Complete Interior &", "Exterior Detailing"] },
];

const TRADE_ITEMS = ["Trade In.", "Sell to Us.", "Get an Offer Fast."];

/* ---------- Animation ---------- */
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 110, damping: 16 } },
};

/* Card sizes measured from the design: widths 283 : 260 : 269, height ≈ 1.44 × width */
const CARD_BASE =
  "relative h-full rounded-[20px] overflow-hidden flex flex-col min-h-[420px] shadow-[0_6px_20px_rgba(15,41,66,0.07)]";
const TITLE = "font-extrabold leading-[1.05] tracking-[-0.025em]";

const AdCardShell = ({ className, children }: { className: string; children: ReactNode }) => (
  <motion.article
    variants={item}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-80px" }}
    className={`${CARD_BASE} ${className}`}
  >
    {children}
  </motion.article>
);

export const WhyGrCarsAdCard = () => {
  return (
    <AdCardShell className="bg-[#d0e5fa] px-[30px] sm:px-[15px] pt-[20px] pb-[20px] lg:pb-0">
      <div className="pointer-events-none  -top-24 -right-16 w-80 rounded-full bg-white/45 blur-3xl" />
      <h2 className={`relative text-[#0e3f9d] text-[44px] sm:text-[32px] ${TITLE}`}>Why GR CARS</h2>
      <p className="relative mt-[6px] text-[#0b1b3a] text-[19px] sm:text-[15px] leading-[1.4]">
        A simpler, more transparent
        <br />
        way to buy a car.
      </p>
      <div className="flex items-start justify-center -mx-[10px]">
        <Image
          src={rav4Img}
          alt="SUV available at GR Cars"
          className="w-[112%] scale-180 h-full -mb-10 max-h-44 object-contain translate-x-[6px]"
        />
      </div>
      <ul className=" flex flex-col gap-[15px] mt-4 2xl:mt-10">
        {WHY_ITEMS.map((w) => (
          <li key={w.title} className="flex items-start gap-[10px]">
            <span className="flex-none w-[35px] h-[35px] text-[#1f56b0]">{w.icon}</span>
            <div>
              <p className="text-[#0b1b3a] text-[16px] 2xl:text-[20px] font-bold leading-[1.2]">{w.title}</p>
              <p className="text-[#1d2b40] text-[11px] 2xl:text-[16px] leading-[1.35] mt-[3px]">{w.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </AdCardShell>
  );
};

export const EssentialPackageAdCard = () => (
  <AdCardShell className="bg-gradient-to-b from-[#dde4f0] to-[#e2ebf4] px-[20px] pt-[15px] pb-[15px]">
    <span className="self-start rounded-full bg-[#0e48ae] text-white text-[13px] font-semibold leading-none px-[14px] py-[7px]">
      Optional
    </span>
    <h2 className={`mt-[5px] text-[#0b1b3a] text-[36px] sm:text-[24px] 2xl:text-[30px] ${TITLE}`}>
      Essential Package
    </h2>
    <p className="mt-[6px] text-[#0b1b3a] text-[20px] lg:text-[15px] 2xl:text-[18px] leading-[1.4]">
      Added protection, reliability
      <br />
      and peace of mind.
    </p>
    <ul className="mt-[12px] flex-1 flex flex-col justify-between">
      {PACKAGE_ITEMS.map((p, i) => (
        <li key={p.lines[0]} className="flex items-start gap-[18px]">
          <span className="flex-none self-center grid place-items-center  w-[45px] h-[45px] sm:w-[35px] sm:h-[35px]  2xl:w-[45px] 2xl:h-[45px] -ml-[4px] rounded-full bg-[#eef3f9] shadow-[0_1px_6px_rgba(15,41,66,0.06)] text-[#1f56b0]">
            <span className="  w-[32px] h-[32px] sm:w-[24px] sm:h-[24px]  2xl:w-[32px] 2xl:h-[32px]">{p.icon}</span>
          </span>
          <div
            className={`flex-1 flex flex-col justify-start py-[10px] ${
              i < PACKAGE_ITEMS.length - 1 ? "border-b border-[#c5d1e0]" : ""
            }`}
          >
            {p.lines.map((l) => (
              <p key={l} className="text-[#0b1b3a] text-[19px] lg:text-[13px] 2xl:text-[16px] font-bold tracking-[-0.005em]">
                {l}
              </p>
            ))}
            {p.note && <p className="text-[#1d2b40] text-[12px] lg:text-[9px] 2xl:text-[12px] leading-[1.35] mt-[2px]">{p.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  </AdCardShell>
);

export const TradeAndSellAdCard = () => (
  <AdCardShell className="relative flex flex-col overflow-hidden rounded-[24px] bg-gradient-to-b from-[#031d3d] via-[#031730] to-[#021124] px-[24px] pt-[20px] pb-[24px]">
    {/* Ambient Blue Glow behind the truck */}
    <div className="pointer-events-none absolute right-[-20px] top-[115px] z-[0] h-[230px] w-[260px] rounded-full bg-[#1565c0]/40 blur-[65px]" />

    {/* Header Copy */}
    <h2
      className={`relative z-[2] text-[34px] font-extrabold tracking-[-0.02em] leading-[1.1] text-white ${TITLE}`}
    >
      Trade and Sell
    </h2>
    <p className="relative z-[2] mt-[8px] text-[15px] leading-[1.35] text-[#cbd5e1]">
      Get a real offer for your vehicle
      <br />
      in under 2 minutes.
    </p>

    {/* Cropped Black Truck Image (No Tire, Faded Bottom) */}
    <div
      className="pointer-events-none absolute right-[-55px] top-[52px] z-[1] w-[290px]"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, black 58%, transparent 94%)",
        maskImage: "linear-gradient(to bottom, black 58%, transparent 94%)",
      }}
    >
      <Image
        src={truckImg}
        alt="Black pickup truck front view"
        className="h-auto w-full object-contain scale-[1.4] sm:scale-[1.005] 2xl:scale-[1.4] translate-x-[6px]"
        priority
      />
    </div>

    {/* Checklist */}
    <ul className="relative z-[2] mt-auto flex flex-col gap-[14px] pt-[125px]">
      {TRADE_ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-[14px]">
          <CheckBadge />
          <span className="text-[23px] lg:text-[19px] 2xl:text-[24px] font-bold leading-none tracking-[-0.01em] text-white">
            {item}
          </span>
        </li>
      ))}
    </ul>

    {/* CTA Button */}
    <Link
      href="/trade-in-my-car"
      className="relative z-[2] mt-[16px] flex h-[50px] w-full items-center justify-center rounded-full bg-white text-[18px] font-bold text-[#0e42a3] shadow-sm transition-colors hover:bg-[#eaf3ff]"
    >
      Get Your Offer
    </Link>
  </AdCardShell>
);

/* -------------------------------------------------------------------------
   Ordered list used by the inventory grid interleaving logic.
------------------------------------------------------------------------- */
export const AD_CARDS: ComponentType[] = [
  WhyGrCarsAdCard,
  EssentialPackageAdCard,
  TradeAndSellAdCard,
];
