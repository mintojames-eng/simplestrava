import { Loader2 } from 'lucide-react';

export default function LoadingState({ message = 'Loading activities...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm"
    >
      <Loader2 className="h-8 w-8 animate-spin text-orange-600" aria-hidden="true" />
      <p className="mt-3 text-sm font-medium text-slate-700">{message}</p>
    </div>
  );
}
