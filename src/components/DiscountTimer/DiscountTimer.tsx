"use client";

import { useEffect } from "react";
import { useCountdown } from "@/hooks/useCountdown";
import { TimerHeader } from "./TimerHeader";
import { TimerDisplay } from "./TimerDisplay";
import { getTimerColor } from "./utils";
import { TOTAL_SECONDS, BLINK_START_SECONDS } from "./constants";

interface DiscountTimerProps {
  onTimerEnd: () => void;
}

export function DiscountTimer({ onTimerEnd }: DiscountTimerProps) {
  const { seconds, isFinished } = useCountdown(TOTAL_SECONDS);
  const shouldBlink = seconds <= BLINK_START_SECONDS && seconds > 0;
  const timerColor = getTimerColor(seconds, isFinished);

  useEffect(() => {
    if (isFinished) {
      onTimerEnd();
    }
  }, [isFinished, onTimerEnd]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="flex h-[103px] items-center justify-center bg-[#1D5B43] px-4 max-[501px]:h-[83px] max-[501px]:items-start max-[501px]:pt-[10px]">
        <div className="flex flex-col items-center justify-center gap-0 max-[501px]:justify-start">
          <TimerHeader />
          <TimerDisplay
            minutes={minutes}
            seconds={secs}
            color={timerColor}
            shouldBlink={shouldBlink}
          />
        </div>
      </div>
    </div>
  );
}
