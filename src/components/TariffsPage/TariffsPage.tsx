"use client";

import { useState } from "react";
import { DiscountTimer } from "../DiscountTimer";
import { TariffsGrid } from "@/components/TariffsGrid";
import { PageHeader } from "./PageHeader";
import { ModelImage } from "./ModelImage";
import { TipBox } from "./TipBox";
import { PurchaseForm } from "./PurchaseForm";
import { GuaranteeBlock } from "./GuaranteeBlock";
import { ERROR_DISPLAY_DURATION, DEFAULT_SELECTED_INDEX } from "./constants";
import type { TariffsPageProps } from "./types";

export function TariffsPage({
  initialTariffs,
  defaultSelectedIndex = DEFAULT_SELECTED_INDEX,
}: TariffsPageProps) {
  const [selectedIndex, setSelectedIndex] = useState(defaultSelectedIndex);
  const [timerEnded, setTimerEnded] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [showCheckboxError, setShowCheckboxError] = useState(false);

  const handleTimerEnd = () => {
    setTimerEnded(true);
  };

  const handleBuyClick = () => {
    if (!isChecked) {
      setShowCheckboxError(true);
      setTimeout(() => setShowCheckboxError(false), ERROR_DISPLAY_DURATION);
      return;
    }

    const selectedTariff = initialTariffs[selectedIndex];
    if (!selectedTariff) {
      return;
    }

    console.log("Покупка тарифа:", selectedTariff.id);
  };

  return (
    <div className="min-h-screen bg-[#0D0F10]">
      <DiscountTimer onTimerEnd={handleTimerEnd} />

      <div className="mx-auto max-w-[1216px] pt-[100px] max-[501px]:pt-[88px]">
        <main className="mx-auto w-full pt-[50px] max-[900px]:pt-[20px] pb-[150px] max-[500px]:pb-[42px] max-[375px]:pb-[20px] max-[1216px]:px-4">
          <div className="w-full max-[1151px]:max-w-[748px] max-[1151px]:mx-auto max-[1151px]:text-center">
            <PageHeader />
          </div>
          <div className="flex flex-col min-[1151px]:flex-row gap-0 min-[1151px]:gap-[87.27px] items-center min-[1151px]:items-start">
            <div className="w-full min-[1151px]:w-auto flex-shrink-0 relative order-1 min-[1151px]:order-1 pt-0 min-[1151px]:pt-[52px] flex justify-center min-[1151px]:justify-start">
              <ModelImage />
            </div>
            <div className="w-full max-w-[748px] flex-1 order-2 min-[1151px]:order-2">
              <TariffsGrid
                tariffs={initialTariffs}
                selectedIndex={selectedIndex}
                onSelectTariff={setSelectedIndex}
                timerEnded={timerEnded}
              />
              <TipBox />
              <PurchaseForm
                isChecked={isChecked}
                onCheckboxChange={setIsChecked}
                showCheckboxError={showCheckboxError}
                onBuyClick={handleBuyClick}
              />
            </div>
          </div>
          <div className="w-full max-[1151px]:max-w-[748px] max-[1151px]:mx-auto">
            <GuaranteeBlock />
          </div>
        </main>
      </div>
    </div>
  );
}
