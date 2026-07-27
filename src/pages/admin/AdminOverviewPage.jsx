import React, { useEffect } from 'react';
import { FiUsers, FiLink, FiFlag, FiUserPlus } from 'react-icons/fi';
import AnalyticsStatCard from '../../components/analytics/AnalyticsStatCard';
import ChartCard from '../../components/analytics/ChartCard';
import ClicksTimelineChart from '../../components/analytics/ClicksTimelineChart';
import { SkeletonStatCard } from '../../components/common/Skeleton';
import { useAdminStore } from '../../store/adminStore';

const AdminOverviewPage = () => {
  const { stats, isLoading, fetchStats } = useAdminStore();

  useEffect(() => {
    fetchStats();
  }, []);

  const signupData = (stats?.signupTimeline || []).map((s) => ({ date: s.date, clicks: s.count }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-xl sm:text-2xl">Platform Overview</h1>
        <p className="text-sm text-slate-400 mt-1">Monitor overall SmartLink AI platform health.</p>
      </div>

      {isLoading && !stats ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {[...Array(4)].map((_, i) => (
            <SkeletonStatCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <AnalyticsStatCard icon={FiUsers} label="Total Users" value={stats?.totalUsers || 0} accent="from-primary-500 to-primary-600" />
          <AnalyticsStatCard icon={FiUserPlus} label="New This Week" value={stats?.newUsersLast7d || 0} delay={0.05} accent="from-green-500 to-emerald-600" />
          <AnalyticsStatCard icon={FiLink} label="Total Links" value={stats?.totalLinks || 0} delay={0.1} accent="from-accent-500 to-accent-600" />
          <AnalyticsStatCard icon={FiFlag} label="Flagged Links" value={stats?.flaggedLinks || 0} delay={0.15} accent="from-red-500 to-orange-500" />
        </div>
      )}

      <ChartCard title="Signups (Last 30 Days)" isLoading={isLoading && !stats}>
        <ClicksTimelineChart data={signupData} />
      </ChartCard>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 card-shadow">
          <p className="text-xs text-slate-400 mb-1">Active Users</p>
          <p className="font-display font-bold text-2xl">{stats?.activeUsers || 0}</p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 card-shadow">
          <p className="text-xs text-slate-400 mb-1">Banned Users</p>
          <p className="font-display font-bold text-2xl">{stats?.bannedUsers || 0}</p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 card-shadow">
          <p className="text-xs text-slate-400 mb-1">Total Clicks (Platform)</p>
          <p className="font-display font-bold text-2xl">{stats?.totalClicks || 0}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewPage;