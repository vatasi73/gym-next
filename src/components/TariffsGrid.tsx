"use client";
import { TariffWithDiscount } from "@/types/tariff";
import { TariffCard } from "./TariffCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface TariffsGridProps {
  tariffs: TariffWithDiscount[];
  selectedIndex: number;
  onSelectTariff: (index: number) => void;
  timerEnded: boolean;
}

export function TariffsGrid({
  tariffs,
  selectedIndex,
  onSelectTariff,
  timerEnded,
}: TariffsGridProps) {
  const isDesktop = useMediaQuery("(min-width: 701px)");

  return (
    <>
      <div className="grid grid-cols-1 gap-x-4 gap-y-[14px] min-[701px]:grid-cols-3 max-[501px]:gap-y-[8px] max-[375px]:gap-y-[6px]">
        {tariffs.map((tariff, index) => (
          <div
            key={`${tariff.id}-${tariff.period}-${index}`}
            className={index === 0 ? "min-[701px]:col-span-3" : ""}
          >
            <TariffCard
              tariff={tariff}
              isSelected={selectedIndex === index}
              onSelect={() => onSelectTariff(index)}
              timerEnded={timerEnded}
              isBest={tariff.is_best}
              isFirst={index === 0 && isDesktop}
            />
          </div>
        ))}
      </div>
    </>
  );
}
