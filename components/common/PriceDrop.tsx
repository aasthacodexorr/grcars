import Image from "next/image";
import priceDropIcon from "@/assets/icons/price-drop.png";
import { getEffectivePrice, isValidPriceDrop, type PriceValue } from "@/utils/pricing";

export type PriceDropProps = {
  price: PriceValue;
  specialPrice?: PriceValue;
  adjustment?: number;
  className?: string;
  formatPrice?: (price: number) => string;
  showArrow?: boolean;
  callForPrice?: boolean;
};

const defaultFormatPrice = (price: number) =>
  `$${price.toLocaleString("en-CA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const PriceDrop = ({
  price,
  specialPrice,
  adjustment = 0,
  className,
  formatPrice = defaultFormatPrice,
  showArrow = true,
  callForPrice = false,
}: PriceDropProps) => {
  const originalPrice = getEffectivePrice(price);

  if (callForPrice || originalPrice === null || originalPrice <= 0) {
    return (
      <span className={`inline-flex h-[28px] items-center gap-1 text-price-green -mt-2 ${className || ""}`}>
        <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
        <span className="text-[20px] font-extrabold leading-none text-price-green">
          Call for price
        </span>
      </span>
    );
  }

  const hasPriceDrop = isValidPriceDrop(price, specialPrice);
  const currentPrice = (hasPriceDrop
    ? getEffectivePrice(specialPrice)
    : originalPrice) ?? originalPrice;
  const safeAdjustment = Number.isFinite(adjustment) ? adjustment : 0;

  if (!hasPriceDrop) {
    return (
      <span className={className}>
        {formatPrice(currentPrice + safeAdjustment)}
      </span>
    );
  }

  return (
    <span className="inline-flex flex-nowrap items-center justify-end gap-1">
      {showArrow && (
        <span
          aria-hidden="true"
          className="relative inline-flex items-center h-4 w-4 shrink-0"
        >
          <Image
            src={priceDropIcon}
            alt=""
            width={29}
            height={28}
            unoptimized
            className="absolute left-1/2 top-1/2 min-w-[40px] -translate-x-1/2 -translate-y-1/2"
          />
        </span>
      )}

      <span className={className}>
        {formatPrice(currentPrice + safeAdjustment)}
      </span>

      <span className="text-[12px] mt-1 lg:text-[12px] font-normal text-gray-500 line-through">
        {formatPrice(originalPrice + safeAdjustment)}
      </span>
    </span>
  );
};
