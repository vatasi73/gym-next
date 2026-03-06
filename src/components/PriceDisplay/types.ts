export interface PriceDisplayProps {
  price: number;
  full_price: number;
  discountPercent?: number;
  timerEnded: boolean;
  isSelected?: boolean;
  layout?: "column" | "row";
  isFirst?: boolean;
}

export interface DiscountedPriceProps {
  price: number;
  colorClass: string;
  isFirst: boolean;
  timerEnded: boolean;
}

export interface StrikethroughPriceProps {
  fullPrice: number;
  timerEnded: boolean;
}

export interface FullPriceAfterTimerProps {
  fullPrice: number;
  colorClass: string;
  timerEnded: boolean;
}
