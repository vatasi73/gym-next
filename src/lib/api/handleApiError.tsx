import { ErrorState } from "@/components/ErrorState";
import type { FetchError } from "./tariffs";

function getErrorMessage(error: unknown): { status?: number; message: string } {
  if (error && typeof error === "object") {
    if ("status" in error) {
      const fetchError = error as FetchError;
      return {
        status: fetchError.status,
        message: fetchError.message || "Неизвестная ошибка",
      };
    }
    if ("message" in error) {
      return { message: (error as Error).message };
    }
  }
  return { message: "Неизвестная ошибка" };
}

interface HandleApiErrorOptions {
  onRetry?: () => void;
}

export function handleApiError(
  error: unknown,
  options: HandleApiErrorOptions = {},
) {
  const { status, message } = getErrorMessage(error);
  const { onRetry } = options;

  if (status === 404) {
    return (
      <ErrorState
        statusCode={404}
        title="Тарифы не найдены"
        message="Запрашиваемые тарифы не существуют или были удалены."
      />
    );
  }

  if (status === 403) {
    return (
      <ErrorState
        statusCode={403}
        title="Доступ запрещен"
        message="У вас нет прав для просмотра этой страницы."
      />
    );
  }

  if (status === 408 || status === 429) {
    return (
      <ErrorState
        statusCode={status}
        title="Слишком много запросов"
        message="Пожалуйста, подождите немного и попробуйте снова."
        onRetry={onRetry}
      />
    );
  }

  if (!status || status >= 500) {
    return (
      <ErrorState
        statusCode={status}
        title="Ошибка сервера"
        message={
          message !== "HTTP error"
            ? message
            : "Проблемы с подключением к серверу. Проверьте интернет-соединение."
        }
        onRetry={onRetry}
      />
    );
  }

  return (
    <ErrorState
      statusCode={status}
      title="Ошибка"
      message={message}
      onRetry={onRetry}
    />
  );
}
