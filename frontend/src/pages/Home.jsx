import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Clock, Gauge, LayoutDashboard, Plus, Route } from 'lucide-react';
import {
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

export default function Home({ activities, loading, error, onRetry }) {
  const stats = calculateDashboardStats(activities);

  return (
    <div className="space-y-10">
      {/* Welcome Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Personal Fitness Companion</span>
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Welcome to ActiveTrack
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Log your runs, rides, walks, and hikes in one distraction-free workspace. Track your
              personalized activity feed and understand your progress with a beginner-friendly
              performance dashboard.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/activities"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                <span>View Activities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                <span>Open Dashboard</span>
              </Link>
              <Link
                to="/add-activity"
                className="inline-flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Activity</span>
              </Link>
            </div>
          </div>

          <aside className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Platform Highlights
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600" aria-hidden="true" />
                <span>Personalized feed with search, sport filter, and sorting.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600" aria-hidden="true" />
                <span>Clear metrics: distance, duration, and pace at a glance.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600" aria-hidden="true" />
                <span>Instant create, edit, and delete synced with MongoDB.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Quick Statistics Section */}
      <section aria-labelledby="quick-stats-heading">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="quick-stats-heading" className="text-xl font-semibold text-slate-900">
            Quick Statistics
          </h2>
          <Link
            to="/dashboard"
            className="text-sm font-medium text-orange-600 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            Full Dashboard &rarr;
          </Link>
        </div>

        {loading ? (
          <LoadingState message="Loading activities..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={onRetry} />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <PerformanceCard
              title="Total Activities"
              value={stats.totalActivities}
              subtitle="Logged sessions"
              icon={Activity}
            />
            <PerformanceCard
              title="Total Distance"
              value={formatDistance(stats.totalDistance)}
              subtitle="Cumulative distance"
              icon={Route}
              accentClass="bg-sky-50 text-sky-600"
            />
            <PerformanceCard
              title="Total Duration"
              value={formatDuration(stats.totalDuration)}
              subtitle="Active workout time"
              icon={Clock}
              accentClass="bg-emerald-50 text-emerald-600"
            />
            <PerformanceCard
              title="Average Pace"
              value={formatPace(stats.averagePace)}
              subtitle="Mean pace across logs"
              icon={Gauge}
              accentClass="bg-amber-50 text-amber-700"
            />
          </div>
        )}
      </section>

      {/* Recent Activities Section */}
      {!loading && !error && (
        <section aria-labelledby="recent-activities-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="recent-activities-heading" className="text-xl font-semibold text-slate-900">
              Recent Activities
            </h2>
            <Link
              to="/activities"
              className="text-sm font-medium text-orange-600 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              See All Activities &rarr;
            </Link>
          </div>

          {stats.recentActivities.length === 0 ? (
            <EmptyState message="No activities found." />
          ) : (
            <ActivityList
              activities={stats.recentActivities}
              showManageButtons={false}
              gridClassName="grid grid-cols-1 gap-4 md:grid-cols-2"
            />
          )}
        </section>
      )}
    </div>
  );
}
