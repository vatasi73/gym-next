import { TariffWithDiscount } from "@/types/tariff";

export interface TariffCardProps {
  tariff: TariffWithDiscount;
  isSelected: boolean;
  onSelect: () => void;
  timerEnded: boolean;
  isBest?: boolean;
  isFirst?: boolean;
}

export interface DiscountBadgeProps {
  discountPercent: number;
  timerEnded: boolean;
}

export interface HitBadgeProps {
  isBest: boolean;
}

export interface PeriodTitleProps {
  period: string;
}

export interface TariffPriceBlockProps {
  price: number;
  fullPrice: number;
  discountPercent: number;
  timerEnded: boolean;
  isSelected: boolean;
  isFirst: boolean;
}

export interface TariffDescriptionProps {
  text: string;
  isFirst: boolean;
}
