import { Link } from 'react-router-dom';
import { ClipboardList, Plus } from 'lucide-react';

export default function EmptyState({
  message = 'No activities found.',
  description = 'Log your first workout or adjust your search and filter criteria.',
  showAddButton = true,
  onReset
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <ClipboardList className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-slate-900">{message}</h2>
      <p className="mt-1 max-w-md text-sm text-slate-600">{description}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
          >
            Clear Filters
          </button>
        )}
        {showAddButton && (
          <Link
            to="/add-activity"
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Activity</span>
          </Link>
        )}
      </div>
    </div>
  );
}
