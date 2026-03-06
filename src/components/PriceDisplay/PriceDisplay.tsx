import { cn } from "@/lib/utils";
import { DiscountedPrice } from "./DiscountedPrice";
import { StrikethroughPrice } from "./StrikethroughPrice";
import { FullPriceAfterTimer } from "./FullPriceAfterTimer";
import type { PriceDisplayProps } from "./types";

export function 
PriceDisplay({
  price,
  full_price,
  discountPercent: _discountPercent, // eslint-disable-line @typescript-eslint/no-unused-vars
  timerEnded,
  isSelected = false,
  layout = "row",
  isFirst = false,
}: PriceDisplayProps) {
  const priceColor = isSelected ? "text-[#FDB056]" : "text-white";

  const containerClasses = cn(
    "relative flex items-center justify-center",
    layout === "column" ? "flex-col gap-0" : "flex-row gap-2",
    "max-[701px]:items-start max-[701px]:justify-start max-[701px]:w-full"
  );

  return (
    <div className={containerClasses}>
      <div className="relative inline-flex flex-col">
        <DiscountedPrice
          price={price}
          colorClass={priceColor}
          isFirst={isFirst}
          timerEnded={timerEnded}
        />
        <StrikethroughPrice fullPrice={full_price} timerEnded={timerEnded} />
      </div>

      <FullPriceAfterTimer
        fullPrice={full_price}
        colorClass={priceColor}
        timerEnded={timerEnded}
      />
    </div>
  );
}
