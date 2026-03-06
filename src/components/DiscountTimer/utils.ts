import { TIMER_COLORS, BLINK_START_SECONDS } from "./constants";

export function getTimerColor(seconds: number, isFinished: boolean): string {
  if (isFinished) return TIMER_COLORS.finished;
  if (seconds <= BLINK_START_SECONDS && seconds > 0) return TIMER_COLORS.blink;
  return TIMER_COLORS.normal;
}

export function formatTimeUnit(unit: number): string {
  return unit.toString().padStart(2, "0");
}

export function getTimerColorClass(color: string): string {
  if (color === TIMER_COLORS.normal) return "text-[#FFBB00]";
  if (color === TIMER_COLORS.blink) return "text-[#FF4E4E]";
  if (color === TIMER_COLORS.finished) return "text-[#FFFFFF]";
  return "text-[#FFFFFF]";
}
