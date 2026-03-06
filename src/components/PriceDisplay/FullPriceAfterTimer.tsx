import { cn } from "@/lib/utils";
import type { FullPriceAfterTimerProps } from "./types";

export function FullPriceAfterTimer({ fullPrice, colorClass, timerEnded }: FullPriceAfterTimerProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center",
        "transition-all duration-500 ease-out",
        "max-[701px]:justify-start",
        timerEnded
          ? "opacity-100 translate-y-0 blur-0"
          : "opacity-0 translate-y-2 blur-sm pointer-events-none"
      )}
    >
      <span
        className={cn(
          "text-3xl text-4xl max-[501px]:text-[30px] max-[375px]:text-[24px] font-semibold",
          colorClass,
          timerEnded && "animate-price-change-text"
        )}
      >
        {fullPrice} ₽
      </span>
    </div>
  );
}
