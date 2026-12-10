import { Link } from 'react-router-dom';
import { Activity, CheckCircle2, Loader2, WifiOff } from 'lucide-react';

export default function Footer({ apiStatus = 'checking' }) {
  const currentYear = new Date().getFullYear();

  const statusConfig = {
    connected: {
      label: 'API & MongoDB Connected',
      classes: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      Icon: CheckCircle2
    },
    offline: {
      label: 'API Offline',
      classes: 'border-red-200 bg-red-50 text-red-800',
      Icon: WifiOff
    },
    checking: {
      label: 'Checking API...',
      classes: 'border-slate-200 bg-slate-100 text-slate-700',
      Icon: Loader2
    }
  };

  const currentStatus = statusConfig[apiStatus] || statusConfig.checking;
  const StatusIcon = currentStatus.Icon;

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-orange-600 text-white">
            <Activity className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">ActiveTrack</p>
            <p className="text-xs text-slate-600">
              Personal fitness activity feed &amp; beginner-friendly performance tracker.
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <Link to="/" className="hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
            Home
          </Link>
          <Link to="/activities" className="hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
            Activities
          </Link>
          <Link to="/dashboard" className="hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
            Dashboard
          </Link>
          <Link to="/add-activity" className="hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
            Add Activity
          </Link>
        </nav>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <span
            role="status"
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${currentStatus.classes}`}
          >
            <StatusIcon
              className={`h-3.5 w-3.5 ${apiStatus === 'checking' ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{currentStatus.label}</span>
          </span>
          <p className="text-xs text-slate-500">&copy; {currentYear} ActiveTrack. Built with React &amp; Express.</p>
        </div>
      </div>
    </footer>
  );
}
