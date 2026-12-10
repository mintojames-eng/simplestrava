import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { getFriendlyErrorMessage } from '../services/api';
import { filterAndSortActivities } from '../utils/activityHelpers';
import SearchBar from '../components/SearchBar';
import ActivityFilter from '../components/ActivityFilter';
import ActivityList from '../components/ActivityList';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import SuccessMessage from '../components/SuccessMessage';
import EmptyState from '../components/EmptyState';
import ConfirmDelete from '../components/ConfirmDelete';

export default function Activities({
  activities,
  loading,
  error,
  successMessage,
  onClearSuccess,
  onRetry,
  onDeleteActivity
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSport, setSelectedSport] = useState('All');
  const [sortOption, setSortOption] = useState('newest');

  const [actionError, setActionError] = useState('');
  const [activityToDelete, setActivityToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredActivities = useMemo(
    () =>
      filterAndSortActivities(activities, {
        searchTerm,
        selectedSport,
        sortOption
      }),
    [activities, searchTerm, selectedSport, sortOption]
  );

  const hasActiveFilters = searchTerm.trim() !== '' || selectedSport !== 'All';

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedSport('All');
    setSortOption('newest');
  };

  const handleConfirmDelete = async () => {
    if (!activityToDelete) return;
    try {
      setIsDeleting(true);
      setActionError('');
      await onDeleteActivity(activityToDelete._id);
      setActivityToDelete(null);
    } catch (err) {
      setActionError(getFriendlyErrorMessage(err, 'Unable to delete activity.'));
      setActivityToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Your Activities</h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse, search, filter, and manage your logged fitness sessions.
          </p>
        </div>

        <Link
          to="/add-activity"
          className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Activity</span>
        </Link>
      </div>

      <SuccessMessage message={successMessage} onDismiss={onClearSuccess} />

      <section
        aria-label="Search and filter activities"
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
          </div>
          <div className="lg:col-span-7">
            <ActivityFilter
              selectedSport={selectedSport}
              onSportChange={setSelectedSport}
              sortOption={sortOption}
              onSortChange={setSortOption}
            />
          </div>
        </div>

        {!loading && !error && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
            <span>
              Showing <strong className="font-semibold text-slate-900">{filteredActivities.length}</strong>{' '}
              of <strong className="font-semibold text-slate-900">{activities.length}</strong> activities
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-medium text-orange-600 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                Reset filters
              </button>
            )}
          </div>
        )}
      </section>

      {actionError && <ErrorMessage message={actionError} />}

      <section aria-label="Activity list">
        {loading ? (
          <LoadingState message="Loading activities..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={onRetry} />
        ) : filteredActivities.length === 0 ? (
          <EmptyState
            message="No activities found."
            description={
              hasActiveFilters
                ? 'No logged activities match your current search or sport filter.'
                : 'You have not logged any activities yet. Add your first workout to get started.'
            }
            onReset={hasActiveFilters ? handleResetFilters : undefined}
          />
        ) : (
          <ActivityList
            activities={filteredActivities}
            onDeleteClick={(activity) => setActivityToDelete(activity)}
          />
        )}
      </section>

      <ConfirmDelete
        isOpen={Boolean(activityToDelete)}
        title="Delete Activity"
        message={
          activityToDelete
            ? `Are you sure you want to delete this activity ("${activityToDelete.title}")? This action cannot be undone.`
            : 'Are you sure you want to delete this activity?'
        }
        confirmText="Delete Activity"
        isProcessing={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setActivityToDelete(null)}
      />
    </div>
  );
}
