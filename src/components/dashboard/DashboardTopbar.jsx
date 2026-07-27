import React from 'react';
import { FiMenu } from 'react-icons/fi';
import ThemeToggle from '../common/ThemeToggle';
import NotificationBell from './NotificationBell';
import { useAuthStore } from '../../store/authStore';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

const DashboardTopbar = ({ onOpenMobileSidebar }) => {
  const { user } = useAuthStore();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="flex items-center gap-3 min-w-0">
        <button onClick={onOpenMobileSidebar} className="lg:hidden text-slate-500 dark:text-slate-300 flex-shrink-0">
          <FiMenu size={22} />
        </button>
        <div className="min-w-0">
          <p className="text-xs sm:text-sm text-slate-400 truncate">
            {getGreeting()}, {user?.name?.split(' ')[0]} 👋
          </p>
          <h1 className="font-display font-bold text-base sm:text-lg truncate">Dashboard</h1>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <NotificationBell />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default DashboardTopbar;