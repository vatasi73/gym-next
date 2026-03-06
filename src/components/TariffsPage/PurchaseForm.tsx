import { CheckboxWithValidation } from "../CheckboxWithValidation";
import { BuyButton } from "./BuyButton";
import { LegalDisclaimer } from "./LegalDisclaimer";
import type { PurchaseFormProps } from "./types";

export function PurchaseForm({
  isChecked,
  onCheckboxChange,
  showCheckboxError,
  onBuyClick,
}: PurchaseFormProps) {
  return (
    <>
      <div className="max-w-[649px] ">
        <div className="flex flex-col gap-4 mb-[14px] max-[501px]:gap-[20px] max-[375px]:gap-[16px] max-[501px]:mb-[20px] max-[375px]:mb-[10px]">
          <CheckboxWithValidation
            isChecked={isChecked}
            onChange={onCheckboxChange}
            showError={showCheckboxError}
          />
          <BuyButton onClick={onBuyClick} />
        </div>
        <LegalDisclaimer />
      </div>
    </>
  );
}
