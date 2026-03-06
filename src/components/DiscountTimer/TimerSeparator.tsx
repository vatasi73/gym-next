import { cn } from "@/lib/utils";
import { getTimerColorClass } from "./utils";

interface TimerSeparatorProps {
  color: string;
}

export function TimerSeparator({ color }: TimerSeparatorProps) {
  const colorClass = getTimerColorClass(color);

  return <span className={cn("font-bold", colorClass)}>:</span>;
}
