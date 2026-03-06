"use client";

import { cn } from "@/lib/utils";
import { CheckboxInput } from "./CheckboxInput";
import { CheckboxLabel } from "./CheckboxLabel";

interface CheckboxWithValidationProps {
  isChecked: boolean;
  onChange: (checked: boolean) => void;
  showError: boolean;
}

export function CheckboxWithValidation({
  isChecked,
  onChange,
  showError,
}: CheckboxWithValidationProps) {
  const borderClass = showError
    ? "border-red-500 ring-2 ring-red-500/20"
    : "border-[#606566] bg-transparent";

  const checkboxClasses = cn(
    "flex h-8 w-8 flex-shrink-0 cursor-pointer select-none items-center justify-center rounded-[4px] border-2 transition-all duration-200 max-[501px]:h-[30px] max-[501px]:w-[30px]",
    borderClass,
  );

  return (
    <div className="flex items-start gap-3">
      <CheckboxInput
        isChecked={isChecked}
        onChange={onChange}
        className={checkboxClasses}
      />
      <CheckboxLabel showError={showError} />
    </div>
  );
}
