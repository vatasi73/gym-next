interface HitBadgeProps {
  isBest: boolean;
}

export function HitBadge({ isBest }: HitBadgeProps) {
  if (!isBest) return null;

  return (
    <div className="absolute right-5 top-2.5 flex items-center justify-center max-[501px]:top-[6px] max-[501px]:right-[14px] max-[501px]:w-[34px] max-[501px]:h-[21px] max-[375px]:w-[28px] max-[375px]:h-[17px]">
      <span className="text-[22px] font-medium leading-[1.3] tracking-[0.03em] text-[#FDB056] max-[501px]:text-[14px] max-[375px]:text-[11px]">
        Хит!
      </span>
    </div>
  );
}
