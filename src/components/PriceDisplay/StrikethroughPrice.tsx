import type { StrikethroughPriceProps } from "./types";

export function StrikethroughPrice({ fullPrice, timerEnded }: StrikethroughPriceProps) {
  if (timerEnded) return null;

  return (
    <span className="absolute left-0 right-0 top-full text-right text-[#919191] line-through font-normal text-[24px] leading-[1.2] max-[501px]:text-[16px] max-[375px]:text-[14px]">
      {fullPrice} ₽
    </span>
  );
}
