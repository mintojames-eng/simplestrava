import { SORT_OPTIONS, SPORTS_OPTIONS } from '../utils/activityHelpers';

export default function ActivityFilter({
  selectedSport,
  onSportChange,
  sortOption,
  onSortChange
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="sport-filter" className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
          Filter by Sport
        </label>
        <select
          id="sport-filter"
          value={selectedSport}
          onChange={(event) => onSportChange(event.target.value)}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition-colors focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        >
          <option value="All">All</option>
          {SPORTS_OPTIONS.map((sport) => (
            <option key={sport} value={sport}>
              {sport}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="sort-activities" className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
          Sort By
        </label>
        <select
          id="sort-activities"
          value={sortOption}
          onChange={(event) => onSortChange(event.target.value)}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition-colors focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
