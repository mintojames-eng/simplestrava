import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { getFriendlyErrorMessage } from '../services/api';
import ActivityForm from '../components/ActivityForm';

export default function AddActivity({ onAddActivity }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (payload) => {
    try {
      setIsSubmitting(true);
      setError('');
      await onAddActivity(payload);
      navigate('/activities');
    } catch (err) {
      setError(getFriendlyErrorMessage(err, 'Unable to save activity. Please try again.'));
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
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Add New Activity</h1>
        <p className="mt-1 text-sm text-slate-600">
          Record your workout details to update your personalized feed and performance stats.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section
          aria-label="Add activity form"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2"
        >
          <ActivityForm
            onSubmit={handleSubmit}
            onCancel={() => navigate('/activities')}
            submitText="Add Activity"
            submittingText="Adding activity..."
            isSubmitting={isSubmitting}
            serverError={error}
          />
        </section>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900">
            <Info className="h-5 w-5 text-orange-600" aria-hidden="true" />
            <h2 className="text-base font-semibold">Quick Guide</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>
              <strong className="font-semibold text-slate-800">Distance:</strong> Enter total
              kilometers covered (must be greater than 0).
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Duration:</strong> Enter workout
              time in minutes (e.g., 42).
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Pace:</strong> Average minutes per
              kilometer (e.g., 5.42).
            </li>
            <li>
              <strong className="font-semibold text-slate-800">Location:</strong> Optional trail,
              park, or city name.
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
