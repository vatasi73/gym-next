import { CheckboxMark } from "./CheckboxMark";

interface CheckboxInputProps {
  isChecked: boolean;
  onChange: (checked: boolean) => void;
  className: string;
}

export function CheckboxInput({
  isChecked,
  onChange,
  className,
}: CheckboxInputProps) {
  return (
    <label className={className}>
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      {isChecked && <CheckboxMark />}
    </label>
  );
}
