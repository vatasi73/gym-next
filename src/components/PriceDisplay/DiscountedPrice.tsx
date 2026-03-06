import { cn } from "@/lib/utils";
import type { DiscountedPriceProps } from "./types";

export function DiscountedPrice({ price, colorClass, isFirst, timerEnded }: DiscountedPriceProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center",
        "transition-all duration-500 ease-out",
        timerEnded ? "opacity-0 -translate-y-4 blur-sm" : "opacity-100 translate-y-0 blur-0"
      )}
    >
      <span
        className={cn(
          isFirst
            ? "text-[50px] max-[501px]:text-[34px] max-[375px]:text-[30px] font-semibold leading-[1] tracking-normal"
            : "text-[50px] max-[501px]:text-[34px] max-[375px]:text-[30px] font-semibold leading-[1] tracking-normal",
          colorClass
        )}
      >
        {price} ₽
      </span>
    </div>
  );
}
