import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiLock, FiBell, FiShield } from 'react-icons/fi';
import ProfileTab from '../../components/settings/ProfileTab';
import SecurityTab from '../../components/settings/SecurityTab';
import NotificationsTab from '../../components/settings/NotificationsTab';
import TwoFactorTab from '../../components/settings/TwoFactorTab';

const TABS = [
  { key: 'profile', label: 'Profile', icon: FiUser },
  { key: 'security', label: 'Security', icon: FiLock },
  { key: 'notifications', label: 'Notifications', icon: FiBell },
  { key: '2fa', label: 'Two-Factor Auth', icon: FiShield },
];

const ProfileSettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="font-display font-bold text-xl sm:text-2xl">Settings</h1>

      <div className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800 pb-px">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
              activeTab === tab.key
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
          >
            <tab.icon size={15} /> {tab.label}
          </button>
        ))}
      </div>

      <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'security' && <SecurityTab />}
        {activeTab === 'notifications' && <NotificationsTab />}
        {activeTab === '2fa' && <TwoFactorTab />}
      </motion.div>
    </div>
  );
};

export default ProfileSettingsPage;