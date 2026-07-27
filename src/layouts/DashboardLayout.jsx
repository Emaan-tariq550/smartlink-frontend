import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/dashboard/Sidebar';
import DashboardTopbar from '../components/dashboard/DashboardTopbar';
import LinkBotAssistant from '../components/dashboard/LinkBotAssistant';

const DashboardLayout = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar mobileOpen={mobileSidebarOpen} onCloseMobile={() => setMobileSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <DashboardTopbar onOpenMobileSidebar={() => setMobileSidebarOpen(true)} />
        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden"
        >
          <Outlet />
        </motion.main>
      </div>

      <LinkBotAssistant />
    </div>
  );
};

export default DashboardLayout;