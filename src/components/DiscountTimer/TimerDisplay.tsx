import { StarIcon } from "./StarIcon";
import { TimerDigit } from "./TimerDigit";
import { TimerSeparator } from "./TimerSeparator";
import { formatTimeUnit } from "./utils";

interface TimerDisplayProps {
  minutes: number;
  seconds: number;
  color: string;
  shouldBlink: boolean;
}

export function TimerDisplay({
  minutes,
  seconds,
  color,
  shouldBlink,
}: TimerDisplayProps) {
  return (
    <div className="relative w-[154px] max-[500px]:w-[133px] max-[375px]:w-[123px] mt-1 flex items-center justify-center max-[501px]:mt-[0px]">
      <StarIcon color={color} position="left" />

      <div className="text-center">
        <div className="flex items-center justify-center gap-1.5 text-[40px] max-[500px]:text-[32px] max-[375px]:text-[28px]">
          <TimerDigit
            value={formatTimeUnit(minutes)}
            color={color}
            shouldBlink={shouldBlink}
            align="right"
          />
          <TimerSeparator color={color} />
          <TimerDigit
            value={formatTimeUnit(seconds)}
            color={color}
            shouldBlink={shouldBlink}
            align="left"
          />
        </div>
      </div>

      <StarIcon color={color} position="right" />
    </div>
  );
}
