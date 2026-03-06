interface PeriodTitleProps {
  period: string;
}

export function PeriodTitle({ period }: PeriodTitleProps) {
  return (
    <h3 className="text-[26px] font-medium leading-[1.2] tracking-normal text-white max-[501px]:text-[18px] max-[375px]:text-[16px]">
      {period}
    </h3>
  );
}
