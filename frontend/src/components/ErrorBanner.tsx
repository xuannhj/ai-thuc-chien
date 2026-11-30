import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
}

/**
 * Friendly Vietnamese error notice with a retry trigger when API requests fail.
 */
export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50/80 p-6 text-rose-950 sm:flex-row sm:items-center"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
        <div>
          <h3 className="text-base font-semibold text-rose-900">
            Không thể tải danh sách thành viên
          </h3>
          <p className="mt-1 text-sm text-rose-700">{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRetry}
        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        <span>Thử lại</span>
      </button>
    </div>
  );
}

