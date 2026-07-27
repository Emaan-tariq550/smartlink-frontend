import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiBell, FiCheck, FiTrash2, FiAward, FiLock, FiInfo, FiUserCheck } from 'react-icons/fi';
import { useNotificationStore } from '../../store/notificationStore';
import { formatRelativeTime } from '../../utils/formatters';
import AchievementToast from './AchievementToast';

const typeIcons = {
  milestone: FiAward,
  password_changed: FiLock,
  login_alert: FiUserCheck,
  system: FiInfo,
  achievement: FiAward,
};

const SEEN_MILESTONES_KEY = 'smartlink_seen_milestone_ids';

const getSeenIds = () => {
  try {
    return new Set(JSON.parse(sessionStorage.getItem(SEEN_MILESTONES_KEY) || '[]'));
  } catch {
    return new Set();
  }
};

const saveSeenIds = (ids) => {
  sessionStorage.setItem(SEEN_MILESTONES_KEY, JSON.stringify([...ids]));
};

const NotificationBell = () => {
  const { notifications, unreadCount, fetchNotifications, markAsRead, markAllAsRead, deleteNotification } =
    useNotificationStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const hasCheckedInitial = useRef(false);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  // Fire a celebratory toast the first time we see a new, unread milestone/achievement notification
  useEffect(() => {
    const seenIds = getSeenIds();
    const newCelebratory = notifications.filter(
      (n) => (n.type === 'milestone' || n.type === 'achievement') && !n.isRead && !seenIds.has(n._id)
    );

    if (newCelebratory.length > 0) {
      // Skip the toast on the very first load of the app to avoid replaying old milestones
      if (hasCheckedInitial.current) {
        newCelebratory.forEach((n) => {
          toast.custom(<AchievementToast title={n.title} message={n.message} />, { duration: 4500 });
        });
      }
      newCelebratory.forEach((n) => seenIds.add(n._id));
      saveSeenIds(seenIds);
    }

    hasCheckedInitial.current = true;
  }, [notifications]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="relative w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
      >
        <FiBell size={18} />
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-semibold"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden z-50"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display font-semibold text-sm">Notifications</h3>
              {unreadCount > 0 && (
                <button onClick={markAllAsRead} className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 && (
                <p className="text-sm text-slate-400 text-center py-10">No notifications yet</p>
              )}
              {notifications.map((n) => {
                const Icon = typeIcons[n.type] || FiInfo;
                return (
                  <div
                    key={n._id}
                    className={`flex items-start gap-3 px-4 py-3 border-b border-slate-50 dark:border-slate-800/60 last:border-none ${
                      !n.isRead ? 'bg-primary-50/40 dark:bg-primary-500/5' : ''
                    }`}
                  >
                    <span className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-primary-600 dark:text-primary-400" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{n.title}</p>
                      <p className="text-xs text-slate-400 line-clamp-2">{n.message}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{formatRelativeTime(n.createdAt)}</p>
                    </div>
                    <div className="flex flex-col gap-1 flex-shrink-0">
                      {!n.isRead && (
                        <button
                          onClick={() => markAsRead(n._id)}
                          className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-500/10"
                          title="Mark read"
                        >
                          <FiCheck size={12} />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(n._id)}
                        className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                        title="Delete"
                      >
                        <FiTrash2 size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;