import React, { useState } from 'react';
import toast from 'react-hot-toast';
import ToggleSwitch from '../common/ToggleSwitch';
import SaveIndicator from '../common/SaveIndicator';
import { useAuthStore } from '../../store/authStore';
import { useProfileStore } from '../../store/profileStore';

const SETTINGS_META = [
  { key: 'emailOnMilestone', label: 'Milestone Alerts', description: 'Get emailed when a link hits a click milestone.' },
  { key: 'emailOnLoginAlert', label: 'Login Alerts', description: 'Get emailed about new logins to your account.' },
  { key: 'emailOnPasswordChange', label: 'Password Change Alerts', description: 'Get emailed when your password is changed.' },
  { key: 'emailWeeklySummary', label: 'Weekly Summary', description: 'Receive a weekly digest of your link performance.' },
  { key: 'inAppNotifications', label: 'In-App Notifications', description: 'Show notifications in the notification bell.' },
];

const NotificationsTab = () => {
  const { user } = useAuthStore();
  const { updateNotificationSettings } = useProfileStore();
  const [saveStatus, setSaveStatus] = useState('idle');

  const handleToggle = async (key, value) => {
    setSaveStatus('saving');
    try {
      await updateNotificationSettings({ [key]: value });
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 1500);
    } catch (error) {
      setSaveStatus('idle');
      toast.error('Failed to update setting');
    }
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-semibold text-lg">Notification Preferences</h2>
        <SaveIndicator status={saveStatus} />
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {SETTINGS_META.map((setting) => (
          <div key={setting.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
            <div>
              <p className="text-sm font-medium">{setting.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{setting.description}</p>
            </div>
            <ToggleSwitch
              checked={user?.notificationSettings?.[setting.key] ?? true}
              onChange={(value) => handleToggle(setting.key, value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsTab;