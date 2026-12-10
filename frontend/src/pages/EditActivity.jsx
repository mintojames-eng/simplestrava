import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { fetchActivityById, getFriendlyErrorMessage } from '../services/api';
import ActivityForm from '../components/ActivityForm';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';

export default function EditActivity({ onUpdateActivity }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [editingActivity, setEditingActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadActivity = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError('');
      const data = await fetchActivityById(id);
      setEditingActivity({
        title: data.title || '',
        sport: data.sport || '',
        distance: String(data.distance ?? ''),
        duration: String(data.duration ?? ''),
        pace: String(data.pace ?? ''),
        date: data.date || '',
        location: data.location || ''
      });
    } catch (err) {
      setLoadError(getFriendlyErrorMessage(err, 'Unable to load activities.'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  const handleSubmit = async (payload) => {
    try {
      setIsSubmitting(true);
      setSubmitError('');
      await onUpdateActivity(id, payload);
      navigate('/activities');
    } catch (err) {
      setSubmitError(getFriendlyErrorMessage(err, 'Unable to save activity. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <Link
        to="/activities"
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Activities</span>
      </Link>

      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Edit Activity</h1>
        <p className="mt-1 text-sm text-slate-600">
          Update the workout details below and save your changes.
        </p>
      </div>

      {loading ? (
        <LoadingState message="Loading activities..." />
      ) : loadError ? (
        <ErrorMessage message={loadError} onRetry={loadActivity} />
      ) : (
        <section
          aria-label="Edit activity form"
          className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <ActivityForm
            initialData={editingActivity}
            onSubmit={handleSubmit}
            onCancel={() => navigate(`/activities/${id}`)}
            submitText="Update Activity"
            submittingText="Updating activity..."
            isSubmitting={isSubmitting}
            serverError={submitError}
          />
        </section>
      )}
    </div>
  );
}
