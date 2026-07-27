import React from 'react';
import { motion } from 'framer-motion';
import { FiMonitor, FiSmartphone, FiTablet, FiMapPin, FiRepeat } from 'react-icons/fi';
import { formatRelativeTime } from '../../utils/formatters';

const deviceIcons = { Desktop: FiMonitor, Mobile: FiSmartphone, Tablet: FiTablet };

const RecentActivityFeed = ({ activity = [] }) => {
  if (activity.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-slate-400">
        No recent activity yet. Clicks will show up here in real time.
      </div>
    );
  }

  return (
    <div className="space-y-1 max-h-96 overflow-y-auto pr-1">
      {activity.map((item, i) => {
        const DeviceIcon = deviceIcons[item.device] || FiMonitor;
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="flex items-center gap-3 py-2.5 px-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center flex-shrink-0">
              <DeviceIcon size={15} className="text-primary-600 dark:text-primary-400" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{item.linkTitle}</p>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 flex-wrap">
                <span>{item.browser}</span>
                <span>·</span>
                <span className="flex items-center gap-0.5">
                  <FiMapPin size={10} /> {item.city !== 'Unknown' ? item.city : item.country}
                </span>
                {item.isReturning && (
                  <span className="flex items-center gap-0.5 text-accent-500">
                    <FiRepeat size={10} /> Returning
                  </span>
                )}
              </p>
            </div>
            <span className="text-xs text-slate-400 flex-shrink-0 whitespace-nowrap">
              {formatRelativeTime(item.createdAt)}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default RecentActivityFeed;