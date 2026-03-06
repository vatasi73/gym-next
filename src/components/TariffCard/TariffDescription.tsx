import { cn } from "@/lib/utils";
import { getShortDescription } from "./shortDescription";

interface TariffDescriptionProps {
  text: string;
  isFirst: boolean;
}

export function TariffDescription({ text, isFirst }: TariffDescriptionProps) {
  const shortText = getShortDescription(text);

  return (
    <div
      className={cn(
        !isFirst && "mt-auto",
        "max-[701px]:flex max-[701px]:items-center  max-[701px]:w-full max-[701px]:mt-0",
      )}
    >
      <p
        className={cn(
          "text-base font-normal leading-[1.3] tracking-normal text-white max-[501px]:text-[14px]",
          isFirst
            ? "text-left flex-1 max-w-[328px] pt-[28px]"
            : "text-left flex h-10",
        )}
      >
        <span className="max-[501px]:hidden">{text}</span>
        <span className="hidden max-[501px]:inline">{shortText}</span>
      </p>
    </div>
  );
}
