import { cn } from "@/lib/utils";
import { DiscountBadge } from "./DiscountBadge";
import { HitBadge } from "./HitBadge";
import { PeriodTitle } from "./PeriodTitle";
import { TariffPriceBlock } from "./TariffPriceBlock";
import { TariffDescription } from "./TariffDescription";
import type { TariffCardProps } from "./types";

export function TariffCard({
  tariff,
  isSelected,
  onSelect,
  timerEnded,
  isBest = false,
  isFirst = false,
}: TariffCardProps) {
  const { period, price, full_price, text, discountPercent } = tariff;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => e.key === "Enter" && onSelect()}
      className={cn(
        "relative flex cursor-pointer flex-col border-2",
        isFirst ? "rounded-[34px]" : "rounded-[40px]",
        "bg-[#1E2226] border-[#2E3133]",
        "w-full",
        isFirst
          ? "h-auto pl-[64px] pt-[34px] pr-5 pb-[59px] md:pr-6"
          : "min-h-[335px] p-4 pb-7 pt-13",
        "max-[701px]:min-h-[190px] max-[701px]:p-[20px_30px_39px_30px] max-[501px]:py-[20px] max-[501px]:px-[30px] max-[501px]:min-h-[131px] max-[501px]:rounded-[20px]",
        isSelected && "border-[#FDB056] ring-2 ring-[#FDB056]/20",
      )}
    >
      <DiscountBadge
        discountPercent={discountPercent}
        timerEnded={timerEnded}
        isBest={isBest}
      />
      <HitBadge isBest={isBest} />

      <div
        className={cn(
          "flex flex-1",
          isFirst
            ? "flex-row items-center justify-center gap-[46px]"
            : "flex-col gap-4 pt-4",
          "max-[701px]:gap-4 max-[701px]:pt-4 max-[701px]:flex-row max-[501px]:pt-0",
        )}
      >
        <div
          className={cn(
            "flex items-center justify-center max-[701px]:items-start max-[701px]:justify-start max-[701px]:w-full",
            isFirst
              ? "flex-col flex-shrink-0 gap-[16px]"
              : "flex-row flex-wrap gap-[28px] max-[701px]:flex-col max-[501px]:justify-center max-[501px]:gap-[16px] max-[375px]:gap-[16px]",
          )}
        >
          <PeriodTitle period={period} />
          <TariffPriceBlock
            price={price}
            fullPrice={full_price}
            discountPercent={discountPercent}
            timerEnded={timerEnded}
            isSelected={isSelected}
            isFirst={isFirst}
          />
        </div>
        <TariffDescription text={text} isFirst={isFirst} />
      </div>
    </div>
  );
}
