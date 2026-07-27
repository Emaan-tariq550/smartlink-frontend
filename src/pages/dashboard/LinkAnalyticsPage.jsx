import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiBarChart2, FiUsers, FiRepeat, FiUserPlus, FiArrowLeft } from 'react-icons/fi';
import AnalyticsStatCard from '../../components/analytics/AnalyticsStatCard';
import ChartCard from '../../components/analytics/ChartCard';
import ClicksTimelineChart from '../../components/analytics/ClicksTimelineChart';
import BreakdownPieChart from '../../components/analytics/BreakdownPieChart';
import BreakdownBarChart from '../../components/analytics/BreakdownBarChart';
import ClicksHeatmap from '../../components/analytics/ClicksHeatmap';
import RecentActivityFeed from '../../components/analytics/RecentActivityFeed';
import LinkSelector from '../../components/analytics/LinkSelector';
import CopyButton from '../../components/dashboard/CopyButton';
import { useAnalyticsStore } from '../../store/analyticsStore';

const RANGE_OPTIONS = [
  { label: '7 days', value: 7 },
  { label: '30 days', value: 30 },
  { label: '90 days', value: 90 },
];

const LinkAnalyticsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { linkAnalytics, isLoadingLink, fetchLinkAnalytics, rangeDays, setRangeDays } = useAnalyticsStore();

  const data = linkAnalytics[id];

  useEffect(() => {
    if (id) fetchLinkAnalytics(id);
  }, [id, rangeDays]);

  const totals = data?.totals || { totalClicks: 0, uniqueVisitors: 0, returningVisitors: 0, newVisitors: 0 };

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/dashboard/analytics')}
        className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600"
      >
        <FiArrowLeft size={15} /> Back to Overview
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <LinkSelector selectedId={id} onSelect={(newId) => navigate(`/dashboard/analytics/${newId}`)} />
        </div>
        <div className="flex rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden self-start">
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setRangeDays(opt.value)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                rangeDays === opt.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {data?.link && (
        <div className="flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 sm:p-5 card-shadow">
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-primary-600 dark:text-primary-400 truncate">{data.link.shortUrl}</p>
            <p className="text-xs text-slate-400 truncate mt-0.5">{data.link.originalUrl}</p>
          </div>
          <CopyButton text={data.link.shortUrl} />
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <AnalyticsStatCard icon={FiBarChart2} label="Total Clicks" value={totals.totalClicks} delay={0} accent="from-primary-500 to-primary-600" />
        <AnalyticsStatCard icon={FiUsers} label="Unique Visitors" value={totals.uniqueVisitors} delay={0.05} accent="from-accent-500 to-accent-600" />
        <AnalyticsStatCard icon={FiUserPlus} label="New Visitors" value={totals.newVisitors} delay={0.1} accent="from-green-500 to-emerald-600" />
        <AnalyticsStatCard icon={FiRepeat} label="Returning Visitors" value={totals.returningVisitors} delay={0.15} accent="from-amber-400 to-amber-500" />
      </div>

      <ChartCard title="Clicks Over Time" subtitle={`Last ${rangeDays} days`} isLoading={isLoadingLink && !data}>
        <ClicksTimelineChart data={data?.timeline || []} />
      </ChartCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <ChartCard title="Browser Breakdown" isLoading={isLoadingLink && !data}>
          <BreakdownPieChart data={data?.browserBreakdown || []} />
        </ChartCard>
        <ChartCard title="Device Breakdown" isLoading={isLoadingLink && !data}>
          <BreakdownPieChart data={data?.deviceBreakdown || []} />
        </ChartCard>
        <ChartCard title="Operating System" isLoading={isLoadingLink && !data}>
          <BreakdownPieChart data={data?.osBreakdown || []} />
        </ChartCard>
        <ChartCard title="Countries" isLoading={isLoadingLink && !data}>
          <BreakdownBarChart data={data?.countryBreakdown || []} />
        </ChartCard>
        <ChartCard title="Referrers" isLoading={isLoadingLink && !data}>
          <BreakdownBarChart data={data?.referrerBreakdown || []} />
        </ChartCard>
        <ChartCard title="Activity Heatmap" isLoading={isLoadingLink && !data}>
          <ClicksHeatmap data={data?.heatmap || []} />
        </ChartCard>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 sm:p-6 card-shadow">
        <h3 className="font-display font-semibold text-sm sm:text-base mb-4">Recent Activity</h3>
        <RecentActivityFeed activity={data?.recentActivity || []} />
      </div>
    </div>
  );
};

export default LinkAnalyticsPage;