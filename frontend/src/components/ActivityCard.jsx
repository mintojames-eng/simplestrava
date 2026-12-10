import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Bike,
  Calendar,
  Clock,
  Eye,
  Footprints,
  Gauge,
  MapPin,
  Mountain,
  Pencil,
  Route,
  Trash2
} from 'lucide-react';
import {
  SPORT_STYLES,
  formatDate,
  formatDistance,
  formatDuration,
  formatPace
} from '../utils/activityHelpers';

function getSportIcon(sport) {
  switch (sport) {
    case 'Running':
      return Activity;
    case 'Cycling':
      return Bike;
    case 'Walking':
      return Footprints;
    case 'Hiking':
      return Mountain;
    default:
      return Activity;
  }
}

export default function ActivityCard({ activity, onDeleteClick, showManageButtons = true }) {
  const navigate = useNavigate();
  const SportIcon = getSportIcon(activity.sport);
  const badgeStyle = SPORT_STYLES[activity.sport]?.badge || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${badgeStyle}`}
          >
            <SportIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{activity.sport}</span>
          </span>

          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <time dateTime={activity.date}>{formatDate(activity.date)}</time>
          </div>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-slate-900 line-clamp-1">{activity.title}</h3>

        {activity.location && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="truncate">{activity.location}</span>
          </p>
        )}

        <dl className="mt-4 grid grid-cols-3 gap-2 rounded-lg bg-slate-50 p-3">
          <div>
            <dt className="flex items-center gap-1 text-xs font-medium text-slate-500">
              <Route className="h-3 w-3" aria-hidden="true" />
              <span>Distance</span>
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-slate-900">
              {formatDistance(activity.distance)}
            </dd>
          </div>

          <div>
            <dt className="flex items-center gap-1 text-xs font-medium text-slate-500">
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span>Duration</span>
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-slate-900">
              {formatDuration(activity.duration)}
            </dd>
          </div>

          <div>
            <dt className="flex items-center gap-1 text-xs font-medium text-slate-500">
              <Gauge className="h-3 w-3" aria-hidden="true" />
              <span>Pace</span>
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-slate-900">
              {formatPace(activity.pace)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => navigate(`/activities/${activity._id}`)}
          aria-label={`View details for ${activity.title}`}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View Details</span>
        </button>

        {showManageButtons && (
          <>
            <button
              type="button"
              onClick={() => navigate(`/edit-activity/${activity._id}`)}
              aria-label={`Edit ${activity.title}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit</span>
            </button>

            {onDeleteClick && (
              <button
                type="button"
                onClick={() => onDeleteClick(activity)}
                aria-label={`Delete ${activity.title}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            )}
          </>
        )}
      </div>
    </article>
  );
}
