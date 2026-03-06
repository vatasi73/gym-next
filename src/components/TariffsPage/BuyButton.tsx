import { cn } from "@/lib/utils";
import type { BuyButtonProps } from "./types";

export function BuyButton({ onClick, disabled = false }: BuyButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex  w-full max-w-[352px] py-[20px] items-center justify-center rounded-[20px] bg-[#FDB056] text-center text-[20px] font-bold leading-[1.3] tracking-normal text-[#191E1F] transition-all duration-200 max-[501px]:text-[18px] max-[375px]:py-[16px]",
        disabled && "opacity-50 cursor-not-allowed",
      )}
    >
      Купить
    </button>
  );
}
