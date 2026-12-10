import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function SuccessMessage({ message, onDismiss, autoHideMs = 4000 }) {
  useEffect(() => {
    if (!message || !onDismiss || !autoHideMs) return undefined;
    const timerId = setTimeout(() => {
      onDismiss();
    }, autoHideMs);
    return () => clearTimeout(timerId);
  }, [message, onDismiss, autoHideMs]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-900 shadow-sm"
    >
      <div className="flex items-center gap-2.5">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
        <p className="text-sm font-medium">{message}</p>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss success message"
          className="rounded-lg p-1 text-emerald-700 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
