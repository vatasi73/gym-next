"use client";

interface ErrorStateProps {
  statusCode?: number;
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  statusCode,
  title = "Ошибка загрузки",
  message = "Не удалось загрузить тарифы. Попробуйте обновить страницу.",
  onRetry,
}: ErrorStateProps) {
  const isNetworkError = !statusCode || statusCode >= 500;

  return (
    <div className="min-h-screen bg-[#0D0F10] flex items-center justify-center px-4">
      <div className="text-center">
        {statusCode && (
          <div className="text-[120px] text-[160px] font-bold leading-[1] text-[#FDB056]">
            {statusCode}
          </div>
        )}
        <h1 className="text-[24px] text-[32px] font-bold text-white mb-4">
          {title}
        </h1>
        <p className="text-[16px] text-[18px] text-[#9B9B9B] max-w-[400px] mb-6">
          {message}
        </p>
        {onRetry && isNetworkError && (
          <button
            onClick={onRetry}
            className="px-6 py-3 bg-[#FDB056] text-[#191E1F] font-bold rounded-[20px] hover:bg-[#FDB056]/90 transition-colors duration-200"
          >
            Попробовать снова
          </button>
        )}
      </div>
    </div>
  );
}
