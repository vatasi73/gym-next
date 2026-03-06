import { AgreementText } from "./AgreementText";
import { ErrorMessage } from "./ErrorMessage";

interface CheckboxLabelProps {
  showError: boolean;
}

export function CheckboxLabel({ showError }: CheckboxLabelProps) {
  return (
    <div className="min-w-0 flex-1 self-start">
      <span className="block text-base font-normal leading-[1.0] tracking-normal text-[#CDCDCD] max-[501px]:text-[12px]">
        <AgreementText />
      </span>
      {showError && <ErrorMessage />}
    </div>
  );
}
