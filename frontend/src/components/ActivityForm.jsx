import { useEffect, useState } from 'react';
import { SPORTS_OPTIONS, validateActivityForm } from '../utils/activityHelpers';

const EMPTY_FORM_DATA = {
  title: '',
  sport: '',
  distance: '',
  duration: '',
  pace: '',
  date: '',
  location: ''
};

export default function ActivityForm({
  initialData = EMPTY_FORM_DATA,
  onSubmit,
  onCancel,
  submitText = 'Save Activity',
  submittingText = 'Saving...',
  isSubmitting = false,
  serverError = ''
}) {
  const [formData, setFormData] = useState({ ...EMPTY_FORM_DATA, ...initialData });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData({ ...EMPTY_FORM_DATA, ...initialData });
    setErrors({});
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateActivityForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      title: formData.title.trim(),
      sport: formData.sport,
      distance: Number(formData.distance),
      duration: Number(formData.duration),
      pace: Number(formData.pace),
      date: formData.date,
      location: formData.location.trim()
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-slate-700">
          Activity Title <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Morning Run"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
          className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 ${
            errors.title
              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
              : 'border-slate-300 focus:border-orange-500 focus:ring-orange-500/20'
          }`}
        />
        {errors.title && (
          <p id="title-error" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.title}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sport" className="block text-sm font-medium text-slate-700">
            Sport <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="sport"
            name="sport"
            required
            value={formData.sport}
            onChange={handleChange}
            aria-invalid={Boolean(errors.sport)}
            aria-describedby={errors.sport ? 'sport-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 ${
              errors.sport
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-orange-500 focus:ring-orange-500/20'
            }`}
          >
            <option value="">Select a sport</option>
            {SPORTS_OPTIONS.map((sport) => (
              <option key={sport} value={sport}>
                {sport}
              </option>
            ))}
          </select>
          {errors.sport && (
            <p id="sport-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.sport}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="date" className="block text-sm font-medium text-slate-700">
            Date <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            value={formData.date}
            onChange={handleChange}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'date-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 ${
              errors.date
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-orange-500 focus:ring-orange-500/20'
            }`}
          />
          {errors.date && (
            <p id="date-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.date}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="distance" className="block text-sm font-medium text-slate-700">
            Distance (km) <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="distance"
            name="distance"
            type="number"
            step="0.01"
            min="0.01"
            required
            value={formData.distance}
            onChange={handleChange}
            placeholder="e.g., 8.2"
            aria-invalid={Boolean(errors.distance)}
            aria-describedby={errors.distance ? 'distance-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 ${
              errors.distance
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-orange-500 focus:ring-orange-500/20'
            }`}
          />
          {errors.distance && (
            <p id="distance-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.distance}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-slate-700">
            Duration (minutes) <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="duration"
            name="duration"
            type="number"
            step="0.1"
            min="0.1"
            required
            value={formData.duration}
            onChange={handleChange}
            placeholder="e.g., 42"
            aria-invalid={Boolean(errors.duration)}
            aria-describedby={errors.duration ? 'duration-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 ${
              errors.duration
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-orange-500 focus:ring-orange-500/20'
            }`}
          />
          {errors.duration && (
            <p id="duration-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.duration}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pace" className="block text-sm font-medium text-slate-700">
            Pace (min/km) <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="pace"
            name="pace"
            type="number"
            step="0.01"
            min="0.01"
            required
            value={formData.pace}
            onChange={handleChange}
            placeholder="e.g., 5.42"
            aria-invalid={Boolean(errors.pace)}
            aria-describedby={errors.pace ? 'pace-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 ${
              errors.pace
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-orange-500 focus:ring-orange-500/20'
            }`}
          />
          {errors.pace && (
            <p id="pace-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.pace}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="location" className="block text-sm font-medium text-slate-700">
          Location <span className="text-xs font-normal text-slate-500">(Optional)</span>
        </label>
        <input
          id="location"
          name="location"
          type="text"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g., Bangalore"
          aria-invalid={Boolean(errors.location)}
          aria-describedby={errors.location ? 'location-error' : undefined}
          className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 ${
            errors.location
              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
              : 'border-slate-300 focus:border-orange-500 focus:ring-orange-500/20'
          }`}
        />
        {errors.location && (
          <p id="location-error" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.location}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
        >
          {isSubmitting ? submittingText : submitText}
        </button>
      </div>
    </form>
  );
}
