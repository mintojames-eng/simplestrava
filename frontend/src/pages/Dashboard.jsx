import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, CalendarDays, Clock, Gauge, Plus, Route, Target, TrendingUp } from 'lucide-react';
import {
  SPORT_STYLES,
  calculateDashboardStats,
  formatDistance,
  formatDuration,
  formatPace
} from '../utils/activityHelpers';
import PerformanceCard from '../components/PerformanceCard';
import ActivityList from '../components/ActivityList';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function Dashboard({ activities, loading, error, onRetry }) {
  const [weeklyGoal, setWeeklyGoal] = useState(() => {
    const saved = localStorage.getItem('activetrack_weekly_goal');
    const parsed = Number(saved);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 25;
  });

  const handleGoalChange = (event) => {
    const value = Number(event.target.value);
    if (Number.isFinite(value) && value > 0) {
      setWeeklyGoal(value);
      localStorage.setItem('activetrack_weekly_goal', String(value));
    }
  };

  const stats = calculateDashboardStats(activities);
  const maxDailyDistance = Math.max(...stats.dailySeries.map((day) => day.distance), 1);

  const goalProgress = Math.min(Math.round((stats.weeklyDistance / weeklyGoal) * 100), 100);
  const goalStatus =
    stats.weeklyDistance >= weeklyGoal
      ? { label: 'Goal Reached', classes: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
      : stats.weeklyDistance >= weeklyGoal * 0.5
        ? { label: 'On Track', classes: 'bg-sky-50 text-sky-800 border-sky-200' }
        : { label: 'Getting Started', classes: 'bg-amber-50 text-amber-800 border-amber-200' };

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Performance Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            A clear, beginner-friendly overview of your workouts and weekly consistency.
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

      {loading ? (
        <LoadingState message="Loading activities..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={onRetry} />
      ) : activities.length === 0 ? (
        <EmptyState
          message="No activities found."
          description="Log your first workout to see your performance statistics and weekly progress."
        />
      ) : (
        <>
          <section aria-labelledby="overall-metrics-heading">
            <h2 id="overall-metrics-heading" className="sr-only">
              Overall Performance Metrics
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <PerformanceCard
                title="Total Activities"
                value={stats.totalActivities}
                subtitle="All logged sessions"
                icon={Activity}
              />
              <PerformanceCard
                title="Total Distance"
                value={formatDistance(stats.totalDistance)}
                subtitle="Combined distance covered"
                icon={Route}
                accentClass="bg-sky-50 text-sky-600"
              />
              <PerformanceCard
                title="Average Pace"
                value={formatPace(stats.averagePace)}
                subtitle="Across all workouts"
                icon={Gauge}
                accentClass="bg-amber-50 text-amber-700"
              />
              <PerformanceCard
                title="Total Duration"
                value={formatDuration(stats.totalDuration)}
                subtitle="Total active time"
                icon={Clock}
                accentClass="bg-emerald-50 text-emerald-600"
              />
            </div>
          </section>

          {/* Weekly Distance Goal & Status Tracking */}
          <section
            aria-labelledby="weekly-goal-heading"
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 id="weekly-goal-heading" className="text-lg font-semibold text-slate-900">
                      Weekly Goal Status
                    </h2>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${goalStatus.classes}`}
                    >
                      {goalStatus.label}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {formatDistance(stats.weeklyDistance)} completed of your {weeklyGoal} km weekly target ({goalProgress}%).
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="weekly-goal-input" className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Weekly Target (km):
                </label>
                <input
                  id="weekly-goal-input"
                  type="number"
                  min="1"
                  max="500"
                  value={weeklyGoal}
                  onChange={handleGoalChange}
                  className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            </div>

            <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={goalProgress} aria-valuemin={0} aria-valuemax={100} aria-label="Weekly distance goal progress">
              <div
                style={{ width: `${goalProgress}%` }}
                className={`h-full rounded-full transition-all ${
                  stats.weeklyDistance >= weeklyGoal ? 'bg-emerald-500' : 'bg-orange-500'
                }`}
              />
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <section
              aria-labelledby="weekly-activity-heading"
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 id="weekly-activity-heading" className="text-lg font-semibold text-slate-900">
                    Weekly Activity (Last 7 Days)
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Daily distance breakdown to help track consistency.
                  </p>
                </div>

                <div className="flex items-center gap-4 rounded-lg bg-slate-50 px-3.5 py-2 text-xs">
                  <div>
                    <span className="text-slate-500">Sessions: </span>
                    <strong className="font-semibold text-slate-900">{stats.weeklyCount}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Distance: </span>
                    <strong className="font-semibold text-slate-900">
                      {formatDistance(stats.weeklyDistance)}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Time: </span>
                    <strong className="font-semibold text-slate-900">
                      {formatDuration(stats.weeklyDuration)}
                    </strong>
                  </div>
                </div>
              </div>

              <div
                className="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-3"
                role="img"
                aria-label="Bar chart showing distance covered over the last 7 days"
              >
                {stats.dailySeries.map((day) => {
                  const heightPercent =
                    day.distance > 0 ? Math.max(Math.round((day.distance / maxDailyDistance) * 100), 12) : 4;
                  return (
                    <div key={day.date} className="flex flex-col items-center gap-2">
                      <span className="text-[11px] font-medium text-slate-600">
                        {day.distance > 0 ? `${day.distance} km` : '0'}
                      </span>
                      <div className="flex h-36 w-full items-end justify-center rounded-lg bg-slate-100 p-1.5">
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className={`w-full max-w-[32px] rounded-md transition-all ${
                            day.distance > 0 ? 'bg-orange-500' : 'bg-slate-200'
                          }`}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-700">{day.label}</span>
                    </div>
                  );
                })}
              </div>
            </section>

            <aside className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-600" aria-hidden="true" />
                  <h2 className="text-lg font-semibold text-slate-900">Activity by Sport</h2>
                </div>

                <div className="mt-4 space-y-3.5">
                  {stats.sportBreakdown.map((entry) => {
                    const widthPercent =
                      stats.totalDistance > 0
                        ? Math.max(Math.round((entry.distance / stats.totalDistance) * 100), 8)
                        : 8;
                    const barColor = SPORT_STYLES[entry.sport]?.bar || 'bg-slate-500';
                    return (
                      <div key={entry.sport}>
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-slate-800">
                            {entry.sport} ({entry.count})
                          </span>
                          <span className="font-semibold text-slate-900">
                            {formatDistance(entry.distance)}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            style={{ width: `${widthPercent}%` }}
                            className={`h-full rounded-full ${barColor}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-5">
                <div className="flex items-center gap-2 text-orange-800">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-sm font-semibold">Beginner Tip</h2>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-orange-900">
                  Focus on steady, comfortable sessions each week rather than speed alone. Consistent
                  weekly distance builds endurance safely over time.
                </p>
              </div>
            </aside>
          </div>

          <section aria-labelledby="dashboard-recent-heading">
            <div className="mb-4 flex items-center justify-between">
              <h2 id="dashboard-recent-heading" className="text-lg font-semibold text-slate-900">
                Recent Activities
              </h2>
              <Link
                to="/activities"
                className="text-sm font-medium text-orange-600 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                View All &rarr;
              </Link>
            </div>

            <ActivityList
              activities={stats.recentActivities}
              showManageButtons={false}
              gridClassName="grid grid-cols-1 gap-4 md:grid-cols-2"
            />
          </section>
        </>
      )}
    </div>
  );
}
