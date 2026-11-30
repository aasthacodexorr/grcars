/* =========================
   WhyGrCars Component (Home)
   Three value-proposition cards on the homepage:
   1. Why GR CARS        (info only, no button)
   2. Essential Package  (info only, no button)
   3. Trade and Sell     (CTA → /trade-in-my-car)
========================= */

"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { motion } from "framer-motion";
import rav4Img from "@/assets/cars/toyota-rav4.png";
import truckImg from "@/assets/cars/ford-f150.webp";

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
  <span className="flex-none grid place-items-center w-[34px] h-[34px] rounded-full bg-[#2176d8] text-white shadow-[0_4px_12px_rgba(33,118,216,0.35)]">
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
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 110, damping: 16 } },
};

/* Card sizes measured from the design: widths 283 : 260 : 269, height ≈ 1.44 × width */
const CARD_BASE =
  "relative rounded-[20px] overflow-hidden flex flex-col min-h-[560px] lg:h-[600px] shadow-[0_6px_20px_rgba(15,41,66,0.07)]";
const TITLE = "font-extrabold leading-[1.05] tracking-[-0.025em]";

const WhyGrCars = () => {
  return (
    <section className="w-full py-10 md:py-14 px-5 md:px-12">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[283fr_260fr_269fr] gap-[22px]"
      >
        {/* ===== Card 1: Why GR CARS ===== */}
        <motion.article
          variants={item}
          className={`${CARD_BASE} bg-[#d0e5fa] px-[30px] pt-[30px] pb-[36px]`}
        >
          {/* soft highlight */}
          <div className="pointer-events-none absolute -top-24 -right-16 w-80 h-80 rounded-full bg-white/45 blur-3xl" />

          <h2 className={`relative text-[#0e3f9d] text-[34px] sm:text-[40px] ${TITLE}`}>
            Why GR CARS
          </h2>
          <p className="relative mt-[12px] text-[#0b1b3a] text-[19px] sm:text-[20px] leading-[1.4]">
            A simpler, more transparent
            <br />
            way to buy a car.
          </p>

          <div className="relative flex-1 flex items-center justify-center -mx-[10px]">
            <Image
              src={rav4Img}
              alt="SUV available at GR Cars"
              className="w-[112%] max-w-[420px] h-auto object-contain translate-x-[6px]"
            />
          </div>

          <ul className="relative flex flex-col gap-[22px] pl-[14px]">
            {WHY_ITEMS.map((w) => (
              <li key={w.title} className="flex items-center gap-[24px]">
                <span className="flex-none w-[40px] h-[40px] text-[#1f56b0]">{w.icon}</span>
                <div>
                  <p className="text-[#0b1b3a] text-[18px] font-bold leading-[1.2]">{w.title}</p>
                  <p className="text-[#1d2b40] text-[14px] leading-[1.35] mt-[3px]">{w.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.article>

        {/* ===== Card 2: Essential Package ===== */}
        <motion.article
          variants={item}
          className={`${CARD_BASE} bg-gradient-to-b from-[#dde4f0] to-[#e2ebf4] px-[32px] pt-[24px] pb-[36px]`}
        >
          <span className="self-start rounded-full bg-[#0e48ae] text-white text-[13px] font-semibold leading-none px-[14px] py-[7px]">
            Optional
          </span>
          <h2 className={`mt-[12px] text-[#0b1b3a] text-[32px] sm:text-[36px] ${TITLE}`}>
            Essential Package
          </h2>
          <p className="mt-[10px] text-[#0b1b3a] text-[18px] leading-[1.4]">
            Added protection, reliability
            <br />
            and peace of mind.
          </p>

          <ul className="mt-[18px] flex-1 flex flex-col justify-between">
            {PACKAGE_ITEMS.map((p, i) => (
              <li key={p.lines[0]} className="flex items-stretch gap-[18px]">
                <span className="flex-none self-center grid place-items-center w-[58px] h-[58px] -ml-[4px] rounded-full bg-[#eef3f9] shadow-[0_1px_6px_rgba(15,41,66,0.06)] text-[#1f56b0]">
                  <span className="w-[34px] h-[34px]">{p.icon}</span>
                </span>
                <div
                  className={`flex-1 flex flex-col justify-center py-[10px] ${
                    i < PACKAGE_ITEMS.length - 1 ? "border-b border-[#c5d1e0]" : ""
                  }`}
                >
                  {p.lines.map((l) => (
                    <p key={l} className="text-[#0b1b3a] text-[16px] font-bold leading-[1.35] tracking-[-0.005em]">
                      {l}
                    </p>
                  ))}
                  {p.note && <p className="text-[#1d2b40] text-[13px] leading-[1.35] mt-[2px]">{p.note}</p>}
                </div>
              </li>
            ))}
          </ul>
        </motion.article>

        {/* ===== Card 3: Trade and Sell ===== */}
        <motion.article
          variants={item}
          className={`${CARD_BASE} md:col-span-2 lg:col-span-1 bg-gradient-to-b from-[#04172e] to-[#051427] px-[28px] pt-[32px] pb-[28px]`}
        >
          {/* blue glow behind the truck */}
          <div className="pointer-events-none absolute right-[-60px] top-[120px] w-[320px] h-[260px] rounded-full bg-[#1a5fc4]/30 blur-[70px]" />

          <h2 className={`relative z-[2] text-white text-[34px] sm:text-[38px] ${TITLE}`}>
            Trade and Sell
          </h2>
          <p className="relative z-[2] mt-[12px] text-[#c4cfdc] text-[18px] leading-[1.4]">
            Get a real offer for your vehicle
            <br />
            in under 2 minutes.
          </p>

          <Image
            src={truckImg}
            alt="Truck for trade-in"
            className="pointer-events-none absolute z-[1] left-[100px] top-[95px] w-[480px] max-w-none h-auto object-contain"
          />

          <ul className="relative z-[2] mt-auto flex flex-col gap-[15px] pl-[6px]">
            {TRADE_ITEMS.map((t) => (
              <li key={t} className="flex items-center gap-[17px]">
                <CheckBadge />
                <span className="text-white text-[19px] font-bold leading-none">{t}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/trade-in-my-car"
            className="relative z-[2] mt-[34px] block w-full h-[50px] leading-[50px] rounded-full bg-white hover:bg-[#eaf3ff] text-[#0e42a3] text-[17px] font-bold text-center transition-colors"
          >
            Get Your Offer
          </Link>
        </motion.article>
      </motion.div>
    </section>
  );
};

export default WhyGrCars;
