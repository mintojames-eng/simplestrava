import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Gauge, MapPin, Pencil, Route, Trash2 } from 'lucide-react';
import { fetchActivityById, getFriendlyErrorMessage } from '../services/api';
import {
  SPORT_STYLES,
  formatDate,
  formatDistance,
  formatDuration,
  formatPace
} from '../utils/activityHelpers';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmDelete from '../components/ConfirmDelete';

export default function ActivityDetails({ onDeleteActivity }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadActivity = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchActivityById(id);
      setActivity(data);
    } catch (err) {
      setError(getFriendlyErrorMessage(err, 'Unable to load activities.'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await onDeleteActivity(id);
      navigate('/activities');
    } catch (err) {
      setError(getFriendlyErrorMessage(err, 'Unable to delete activity.'));
      setShowDeleteDialog(false);
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return <LoadingState message="Loading activities..." />;
  }

  if (error || !activity) {
    return (
      <div className="space-y-4">
        <Link
          to="/activities"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Activities</span>
        </Link>
        <ErrorMessage message={error || 'Activity not found.'} onRetry={loadActivity} />
      </div>
    );
  }

  const badgeStyle = SPORT_STYLES[activity.sport]?.badge || 'bg-slate-100 text-slate-700 border-slate-200';
  const averageSpeed =
    activity.duration > 0 ? ((Number(activity.distance) / Number(activity.duration)) * 60).toFixed(1) : '0.0';

  return (
    <div className="space-y-6">
      <Link
        to="/activities"
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Activities</span>
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyle}`}
              >
                {activity.sport}
              </span>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {activity.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <time dateTime={activity.date}>{formatDate(activity.date)}</time>
                </span>
                {activity.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>{activity.location}</span>
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => navigate(`/edit-activity/${activity._id}`)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                <span>Edit Activity</span>
              </button>
              <button
                type="button"
                onClick={() => setShowDeleteDialog(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Delete Activity</span>
              </button>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Route className="h-4 w-4 text-orange-600" aria-hidden="true" />
                <span>Distance</span>
              </dt>
              <dd className="mt-2 text-2xl font-bold text-slate-900">
                {formatDistance(activity.distance)}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Clock className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>Duration</span>
              </dt>
              <dd className="mt-2 text-2xl font-bold text-slate-900">
                {formatDuration(activity.duration)}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Gauge className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Pace</span>
              </dt>
              <dd className="mt-2 text-2xl font-bold text-slate-900">
                {formatPace(activity.pace)}
              </dd>
            </div>
          </dl>
        </article>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Workout Summary</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <dt className="text-slate-600">Sport Category</dt>
              <dd className="font-semibold text-slate-900">{activity.sport}</dd>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <dt className="text-slate-600">Estimated Speed</dt>
              <dd className="font-semibold text-slate-900">{averageSpeed} km/h</dd>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <dt className="text-slate-600">Session Date</dt>
              <dd className="font-semibold text-slate-900">{formatDate(activity.date)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-600">Location</dt>
              <dd className="font-semibold text-slate-900">
                {activity.location || 'Not specified'}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <ConfirmDelete
        isOpen={showDeleteDialog}
        title="Delete Activity"
        message={`Are you sure you want to delete this activity ("${activity.title}")? This action cannot be undone.`}
        confirmText="Delete Activity"
        isProcessing={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  );
}
