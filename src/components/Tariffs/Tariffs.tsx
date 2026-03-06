"use client";

import { useState, useCallback, useEffect } from "react";
import { handleApiError } from "@/lib/api";
import { getTariffs } from "@/lib/api/tariffs";
import { TariffsContent } from "./TariffsContent";

export function Tariffs() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown | null>(null);
  const [tariffs, setTariffs] = useState<
    import("@/types/tariff").TariffWithDiscount[]
  >([]);

  const loadTariffs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getTariffs();
      setTariffs(data);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTariffs();
  }, [loadTariffs]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0D0F10] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#FDB056] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Загрузка тарифов...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return handleApiError(error, { onRetry: loadTariffs });
  }

  const bestIndex = tariffs.findIndex((t) => t.is_best);
  const defaultSelectedIndex = bestIndex >= 0 ? bestIndex : 0;

  return (
    <TariffsContent
      initialTariffs={tariffs}
      defaultSelectedIndex={defaultSelectedIndex}
    />
  );
}
