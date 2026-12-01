"use client";

import type { ReactNode } from "react";

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "h-full w-full",
};

const TagIcon = () => (
  <svg {...svgProps}>
    <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V4h9l8.6 6.6a2 2 0 0 1 0 2.8Z" />
    <circle cx="7.5" cy="8" r="1" />
  </svg>
);

const WalletIcon = () => (
  <svg {...svgProps}>
    <path d="M3 6.5h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2v-10Z" />
    <path d="M3 8V5a2 2 0 0 1 2-2h13" />
    <path d="M21 11h-4a2 2 0 0 0 0 4h4" />
    <circle cx="17" cy="13" r=".4" fill="currentColor" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg {...svgProps}>
    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const WHY_ITEMS: { icon: ReactNode; title: string; body: string }[] = [
  { icon: <TagIcon />, title: "One Price.", body: "The price you see is the price you pay." },
  { icon: <WalletIcon />, title: "Cash or Finance.", body: "Same great price, your way." },
  { icon: <ShieldCheckIcon />, title: "No Hidden Dealer Fees.", body: "No surprise admin, doc, or finance fees." },
];

const WhyGrCars = () => (
  <section className="w-full px-3 pt-8 md:px-[6%]">
    <div className="mx-auto max-w-[1280px]">
      <div className="relative overflow-hidden rounded-[14px] bg-gradient-to-r from-[#f7f8fb] via-[#f2f6fb] to-[#e9f1fb] px-5 py-4 lg:py-6 shadow-[0_3px_14px_rgba(15,41,66,0.04)] sm:px-6 lg:px-[22px] lg:py-3">
        <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-[#dceaff]/70 blur-2xl" />
        <div className="relative flex flex-col items-start gap-5 lg:flex-row lg:gap-6">
          <div className="shrink-0 border-l-[3px] border-[#1976ed] py-1 pl-3">
            <h2 className="whitespace-nowrap text-[40px] font-bold leading-tight tracking-tight text-[#122b49] sm:text-[28px] lg:text-[35px] lg:font-extrabold">
              Why <span className="text-[#1764d5]">GR CARS</span>
            </h2>
            <p className="mt-1 whitespace-nowrap text-[14px] leading-[1.25] tracking-[-0.02em] text-[#40516a]">
              A simpler, more transparent way to buy a car.
            </p>
          </div>

          <div className="hidden h-[95px] w-px shrink-0 bg-gray-200 lg:block" />

          <div className="grid w-full flex-1 grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-3 lg:gap-2 mt-4 lg:mt-0">
            {WHY_ITEMS.map(({ icon, title, body }, index) => (
              <div
                key={title}
                className={`flex w-full min-w-0 items-start justify-start gap-3 ${
                  index !== 0 ? "border-t border-[#dbe3ed] pt-3 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0 lg:pl-5" : ""
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[#1675f3] sm:h-11 sm:w-11 lg:h-[50px] lg:w-[50px]">
                  {icon}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[20px] font-extrabold leading-tight text-[#10213a] sm:text-[15px] lg:text-[18px] xl:text-[19px]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[16px] leading-snug text-[#526071] sm:text-[11px] lg:text-[12px] xl:text-[14px]">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WhyGrCars;
