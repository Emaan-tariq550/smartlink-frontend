import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBarChart2, FiUsers, FiRepeat, FiUserPlus } from 'react-icons/fi';
import AnalyticsStatCard from '../../components/analytics/AnalyticsStatCard';
import ChartCard from '../../components/analytics/ChartCard';
import ClicksTimelineChart from '../../components/analytics/ClicksTimelineChart';
import BreakdownPieChart from '../../components/analytics/BreakdownPieChart';
import BreakdownBarChart from '../../components/analytics/BreakdownBarChart';
import ClicksHeatmap from '../../components/analytics/ClicksHeatmap';
import RecentActivityFeed from '../../components/analytics/RecentActivityFeed';
import { useAnalyticsStore } from '../../store/analyticsStore';

const RANGE_OPTIONS = [
  { label: '7 days', value: 7 },
  { label: '30 days', value: 30 },
  { label: '90 days', value: 90 },
];

const AnalyticsOverviewPage = () => {
  const { overview, isLoadingOverview, fetchOverview, rangeDays, setRangeDays } = useAnalyticsStore();

  useEffect(() => {
    fetchOverview();
  }, [rangeDays]);

  const { totals, timeline, browserBreakdown, deviceBreakdown, countryBreakdown, heatmap, recentActivity, topLinks } =
    overview;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-display font-bold text-xl sm:text-2xl">Analytics Overview</h1>
        <div className="flex rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden self-start">
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setRangeDays(opt.value)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                rangeDays === opt.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <AnalyticsStatCard icon={FiBarChart2} label="Total Clicks" value={totals.totalClicks} delay={0} accent="from-primary-500 to-primary-600" />
        <AnalyticsStatCard icon={FiUsers} label="Unique Visitors" value={totals.uniqueVisitors} delay={0.05} accent="from-accent-500 to-accent-600" />
        <AnalyticsStatCard icon={FiUserPlus} label="New Visitors" value={totals.newVisitors} delay={0.1} accent="from-green-500 to-emerald-600" />
        <AnalyticsStatCard icon={FiRepeat} label="Returning Visitors" value={totals.returningVisitors} delay={0.15} accent="from-amber-400 to-amber-500" />
      </div>

      <ChartCard title="Clicks Over Time" subtitle={`Last ${rangeDays} days`} isLoading={isLoadingOverview}>
        <ClicksTimelineChart data={timeline} />
      </ChartCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <ChartCard title="Device Breakdown" isLoading={isLoadingOverview}>
          <BreakdownPieChart data={deviceBreakdown} />
        </ChartCard>
        <ChartCard title="Browser Breakdown" isLoading={isLoadingOverview}>
          <BreakdownPieChart data={browserBreakdown} />
        </ChartCard>
        <ChartCard title="Top Countries" isLoading={isLoadingOverview}>
          <BreakdownBarChart data={countryBreakdown} />
        </ChartCard>
      </div>

      <ChartCard title="Activity Heatmap" subtitle="Clicks by day and time" isLoading={isLoadingOverview}>
        <ClicksHeatmap data={heatmap} />
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 sm:p-6 card-shadow">
          <h3 className="font-display font-semibold text-sm sm:text-base mb-4">Recent Activity</h3>
          <RecentActivityFeed activity={recentActivity} />
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 sm:p-6 card-shadow">
          <h3 className="font-display font-semibold text-sm sm:text-base mb-4">Top Performing Links</h3>
          <div className="space-y-3">
            {topLinks.length === 0 && <p className="text-sm text-slate-400 text-center py-6">No link data yet.</p>}
            {topLinks.map((link, i) => (
              <Link
                key={link.id}
                to={`/dashboard/analytics/${link.id}`}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 rounded-md bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium truncate">{link.title}</span>
                </div>
                <span className="text-xs text-slate-400 flex-shrink-0">{link.clicks} clicks</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsOverviewPage;