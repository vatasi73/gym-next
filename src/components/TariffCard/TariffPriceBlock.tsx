import { cn } from "@/lib/utils";
import { PriceDisplay } from "@/components/PriceDisplay";

interface TariffPriceBlockProps {
  price: number;
  fullPrice: number;
  discountPercent: number;
  timerEnded: boolean;
  isSelected: boolean;
  isFirst: boolean;
}

export function TariffPriceBlock({
  price,
  fullPrice,
  discountPercent,
  timerEnded,
  isSelected,
  isFirst,
}: TariffPriceBlockProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center max-[701px]:items-start max-[701px]:justify-start max-[701px]:w-full",
        isFirst
          ? "flex-col flex-shrink-0 gap-[16px]"
          : "flex-row flex-wrap gap-[28px]",
      )}
    >
      <PriceDisplay
        price={price}
        full_price={fullPrice}
        discountPercent={discountPercent}
        timerEnded={timerEnded}
        isSelected={isSelected}
        layout={isFirst ? "column" : "row"}
        isFirst={isFirst}
      />
    </div>
  );
}
