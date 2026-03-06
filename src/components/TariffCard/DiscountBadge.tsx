import { cn } from "@/lib/utils";

interface DiscountBadgeProps {
  discountPercent: number;
  timerEnded: boolean;
  isBest?: boolean;
}

export function DiscountBadge({
  discountPercent,
  timerEnded,
  isBest = false,
}: DiscountBadgeProps) {
  if (discountPercent <= 0) return null;

  return (
    <div
      className={cn(
        "absolute top-0 left-[50px]",
        "transition-all duration-500 ease-out",
        isBest &&
          "max-[501px]:left-auto max-[501px]:right-[62px] max-[375px]:right-[50px]",
        timerEnded &&
          "opacity-0 scale-90 -rotate-6 blur-sm pointer-events-none",
      )}
    >
      <span className="flex items-center justify-center min-w-[66px] h-[39px] gap-[10px] px-[8px] py-[5px] bg-[#fd5656] rounded-b-[8px] opacity-100 font-sans font-medium text-[22px] leading-[1.3] tracking-[0] text-white max-[501px]:min-w-[48px] max-[501px]:h-[27px] max-[501px]:text-[16px] max-[376px]:w-[42px] max-[376px]:min-w-0 max-[376px]:h-[23px] max-[376px]:text-[13px] max-[376px]:px-[6px]">
        -{discountPercent}%
      </span>
    </div>
  );
}
