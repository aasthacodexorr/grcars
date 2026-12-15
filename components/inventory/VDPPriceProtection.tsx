import type { ComponentProps, ReactNode } from "react";
import WarrantyStatus from "@/components/inventory/WarrantyStatus";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

const WhyIcon = ({ children }: { children: ReactNode }) => (
  <svg {...iconProps} className="h-12 w-12 shrink-0 text-brand sm:h-5 sm:w-5 lg:h-8 lg:w-8">
    {children}
  </svg>
);

const ProtectionIcon = ({ children }: { children: ReactNode }) => (
  <svg {...iconProps} className="h-9 w-9 lg:w-16 lg:h-16 text-brand max-sm:h-12 max-sm:w-12">
    {children}
  </svg>
);

const priceReasons = [
  {
    title: "One Price.",
    description: "The price you see is the price you pay.",
    icon: (
      <>
        <path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3H4a1 1 0 0 0-1 1v5.59A2 2 0 0 0 3.59 11l9.58 9.59a2 2 0 0 0 2.83 0l4.59-4.59a2 2 0 0 0 0-2.59Z" />
        <circle cx="7.5" cy="7.5" r=".75" />
      </>
    ),
  },
  {
    title: "Cash or Finance.",
    description: "Same great price, your way.",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 9h18M16 14h2" />
      </>
    ),
  },
  {
    title: "No Hidden Dealer Fees.",
    description: "No admin, doc, or finance fees.",
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

const packageBenefits = [
  {
    title: "6-Month / 10,000 KM",
    detail: "Powertrain Warranty",
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "150+ Point",
    detail: "Vehicle Inspection",
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 8h6m-6 4h6m-6 4h3" />
      </>
    ),
  },
  {
    title: "Optimum Safety",
    detail: "Certification",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),
  },
  {
    title: "Fresh Oil & Filter",
    detail: "Change",
    icon: (
      <>
        <path d="m3 7 3-2 5 4h5l2-2h3v10h-8a4 4 0 0 1-4-4v-2Z" />
        <path d="M18 10h3" />
      </>
    ),
  },
  {
    title: "Complete Interior &",
    detail: "Exterior Detailing",
    icon: (
      <>
        <path d="m12 3 1.3 5.7L19 10l-5.7 1.3L12 17l-1.3-5.7L5 10l5.7-1.3L12 3Z" />
        <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
      </>
    ),
  },
];

function OptionalBadge() {
  return (
    <span className="inline-flex w-fit rounded-full bg-[#e6f1ff] px-2 py-1 text-[11px] font-semibold leading-none text-brand max-sm:px-2.5 max-sm:py-1.5 max-sm:text-[12px]">
      Optional
    </span>
  );
}

function ProtectionCard({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col sm:flex-row items-center sm:items-stretch gap-3 rounded-xl border border-[#dce5ef] bg-white px-3 py-3 shadow-[0_3px_10px_rgba(27,62,99,0.06)] sm:gap-4 sm:px-4 sm:py-3.5 max-sm:mx-auto max-sm:w-[calc(100%+1rem)] max-sm:gap-4 max-sm:px-4 max-sm:py-4">
      <div className="grid w-12 shrink-0 place-items-center   sm:border-r sm:border-[#dce5ef] pr-3 sm:w-18 sm:pr-7 max-sm:w-14 max-sm:pr-3">
        {icon}
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </article>
  );
}

export function VDPPriceDetails({
  price,
  callForPrice = false,
}: {
  price: number;
  callForPrice?: boolean;
}) {
  const shouldCallForPrice = callForPrice || Number(price) <= 0;
  return (
    <section
      id="vehicle-pricing-section"
      className="w-full max-w-[925px] scroll-mt-44"
      aria-labelledby="vehicle-price-heading"
    >
      <h2
        id="vehicle-price-heading"
        className="mb-5 text-center text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#111827]"
      >
        Price Details
      </h2>

      <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#d8e3f0] bg-gradient-to-br from-[#f7faff] via-[#f2f7ff] to-[#eaf4ff] px-5 py-5 shadow-[0_3px_12px_rgba(37,76,122,0.08)] sm:grid-cols-[minmax(0,0.82fr)_minmax(0,1.35fr)] sm:px-5 sm:py-4">
        <div className="flex flex-col items-center justify-center border-b border-[#d8e3f0] pb-4 text-center sm:items-start sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5 sm:text-left">
          <h3 className="text-[16px] font-medium uppercase tracking-[0.06em] text-[#64748b] sm:text-[14px]">
            Vehicle Price
          </h3>
          {shouldCallForPrice ? (
            <p className="mt-0.5 flex h-[38px] items-center gap-1 text-[24px] font-extrabold leading-none text-price-green sm:h-[40px] sm:text-[20px]">
              <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>Call for price</span>
            </p>
          ) : (
            <p className="mt-0.5 flex h-[38px] items-center text-[38px] font-extrabold leading-none tracking-[-0.045em] text-[#111827] sm:h-[40px] sm:text-[40px]">
              ${price.toLocaleString("en-CA")}
            </p>
          )}
          {!shouldCallForPrice && (
            <p className="mt-1.5 text-[14px] leading-snug text-[#4b5563] sm:text-[12px]">
              Price does not include taxes and licensing fees.
            </p>
          )}
        </div>

        <div className="pt-4 sm:pl-5 sm:pt-0">
          <div className="mb-2 border-l-2 border-brand pl-2 sm:mb-0 sm:border-0 sm:pl-0">
            <h3 className="text-[35px] font-bold leading-tight tracking-[-0.025em] text-[#111827] sm:text-[25px]">
              Why <span className="text-brand">GR CARS</span>
            </h3>
            <p className="mt-1 text-[13px]  leading-snug text-[#4b5563] sm:hidden">
              A simpler, more transparent way to buy a car.
            </p>
          </div>
          <ul className="mt-3 grid grid-cols-1 divide-y divide-[#d8e3f0] gap-3 sm:mt-2 sm:grid-cols-3 sm:gap-2 sm:divide-y-0">
            {priceReasons.map((reason) => (
              <li
                key={reason.title}
                className="flex items-center justify-start gap-3 py-4 text-left sm:items-start sm:border-r sm:border-[#d8e3f0] sm:py-0 sm:pr-2 last:border-r-0 last:pr-0"
              >
                <WhyIcon>{reason.icon}</WhyIcon>
                <div className="min-w-0">
                  <p className="text-[20px] font-bold leading-tight text-[#111827] sm:text-[15px]">
                    {reason.title}
                  </p>
                  <p className="mt-0.5 text-[15px] leading-[1.25] text-[#526071] sm:text-[12px]">
                    {reason.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function VDPProtection({
  vehicle,
}: {
  vehicle: ComponentProps<typeof WarrantyStatus>["vehicle"];
}) {
  return (
    <section
      id="vehicle-protection-section"
      className="w-full max-w-[925px] scroll-mt-44 -mt-4"
      aria-labelledby="vehicle-protection-heading"
    >
      <header className="mb-4 mt-3 lg:mt-10 text-center">
        <h2
          id="vehicle-protection-heading"
          className="text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#111827]"
        >
          Added Protection
        </h2>
        <p className="mt-1 text-[12px] leading-relaxed text-[#4b5563] sm:text-[13px] max-sm:text-[14px]">
          Optional products for extra coverage and peace of mind.
        </p>
      </header>

      <div className="space-y-2.5">
        <ProtectionCard
          icon={
            <ProtectionIcon>
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
              <path d="m9 12 2 2 4-4" />
            </ProtectionIcon>
          }
        >
          <OptionalBadge />
          <h3 className="mt-0.5 text-[25px] font-bold leading-tight tracking-[-0.015em] text-[#111827] sm:text-[24px]">
            Essential Package
          </h3>
          <p className="mt-0.5 text-[14px] leading-snug text-[#374151] sm:text-[14px]">
            Added protection, reliability and peace of mind.
          </p>
          <ul className="mt-3 mb-3 grid grid-cols-2 gap-y-2 sm:grid-cols-5">
            {packageBenefits.map((benefit) => (
              <li
                key={benefit.title}
                className="flex min-w-0 items-start gap-1.5 border-[#dce5ef] pr-2 sm:border-r sm:px-2 first:pl-0 last:border-r-0"
              >
                <span className="shrink-0 text-brand">
                  <svg
                    {...iconProps}
                    className="h-10 w-10  sm:h-5 sm:w-5 lg:h-8 lg:w-8 "
                  >
                    {benefit.icon}
                  </svg>
                </span>
                <div className="flex min-w-0 flex-col text-[10px] leading-snug text-[#374151]">
                  <span className="min-w-0 text-[14px] sm:text-[14px] font-semibold leading-[1.2] text-[#111827]">
                    {benefit.title}
                  </span>
                  <span className="min-w-0 text-[11px] font-normal leading-[1.2] text-gray-400 max-sm:text-[12px]">
                    {benefit.detail}
                  </span>
                </div>
                
                
              </li>
            ))}
          </ul>
        </ProtectionCard>

        <ProtectionCard
          icon={
            <ProtectionIcon>
              <path d="M3 11a9 9 0 0 1 18 0" />
              <path d="M3 11h18M12 11v9" />
              <path d="M9 20a3 3 0 0 0 6 0" />
            </ProtectionIcon>
          }
        >
          <OptionalBadge />
          <h3 className="mt-0.5 text-[24px] font-bold leading-tight tracking-[-0.015em] text-[#111827] sm:text-[24px]">
            GAP Coverage
          </h3>
          <p className="mt-0.5 text-[14px] leading-snug text-[#374151] sm:text-[14px]">
            Protects your wallet in the event of total loss or theft.
          </p>
          <ul className="mt-1.5 space-y-1">
            <li className="flex items-start gap-1.5 text-[14px] leading-snug text-[#374151] sm:text-[14px]">
              <span className="font-bold text-brand max-sm:text-[18px]" aria-hidden="true">✓</span>
              <span>
                Helps cover the remaining amount owed on your vehicle after an insurance payout.
              </span>
            </li>
            <li className="flex items-start gap-1.5 text-[14px] leading-snug text-[#374151] sm:text-[14px]">
              <span className="font-bold text-brand max-sm:text-[18px]" aria-hidden="true">✓</span>
              <span>Available when you finance with GR Cars.</span>
            </li>
          </ul>
        </ProtectionCard>
      </div>

      <WarrantyStatus vehicle={vehicle} />
    </section>
  );
}
