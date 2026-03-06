import { cn } from "@/lib/utils";
import { getTimerColorClass } from "./utils";

interface TimerDigitProps {
  value: string;
  color: string;
  shouldBlink: boolean;
  align: "right" | "left";
}

export function TimerDigit({ value, color, shouldBlink, align }: TimerDigitProps) {
  const colorClass = getTimerColorClass(color);

  return (
    <span
      className={cn(
        "w-[2ch] font-bold leading-[1.1] uppercase [font-family:var(--font-raleway)] [font-variant-numeric:lining-nums_proportional-nums]",
        align === "right" ? "text-right" : "text-left",
        colorClass,
        shouldBlink && "animate-blink-fast"
      )}
    >
      {value}
    </span>
  );
}
