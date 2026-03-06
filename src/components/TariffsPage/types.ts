export const DEFAULT_SELECTED_INDEX = 0;
export const ERROR_DISPLAY_DURATION = 2000;

export interface TariffsPageProps {
  initialTariffs: import("@/types/tariff").TariffWithDiscount[];
  defaultSelectedIndex?: number;
}

export interface BuyButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export interface PurchaseFormProps {
  isChecked: boolean;
  onCheckboxChange: (checked: boolean) => void;
  showCheckboxError: boolean;
  onBuyClick: () => void;
}
