import { TariffsPage } from "@/components/TariffsPage";

interface TariffsContentProps {
  initialTariffs: import("@/types/tariff").TariffWithDiscount[];
  defaultSelectedIndex: number;
}

export function TariffsContent({ initialTariffs, defaultSelectedIndex }: TariffsContentProps) {
  return (
    <TariffsPage
      initialTariffs={initialTariffs}
      defaultSelectedIndex={defaultSelectedIndex}
    />
  );
}
