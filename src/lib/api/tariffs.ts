import { Tariff, TariffWithDiscount } from "@/types/tariff";
import { calculateDiscountPercent } from "@/utils/calculateDiscount";

export interface FetchError {
  status?: number;
  message: string;
}

export async function getTariffs(): Promise<TariffWithDiscount[]> {
  const res = await fetch("https://t-core.fit-hub.pro/Test/GetTariffs", {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const error: FetchError = new Error(`HTTP ${res.status}`);
    error.status = res.status;
    error.message = res.statusText;
    throw error;
  }

  const data: Tariff[] = await res.json();

  const tariffsWithDiscount = data.map((tariff) => ({
    ...tariff,
    discountPercent: calculateDiscountPercent(tariff.price, tariff.full_price),
  }));

  return tariffsWithDiscount.reverse();
}
