import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGrid,
  FiLink,
  FiStar,
  FiTrash2,
  FiSettings,
  FiX,
  FiLogOut,
  FiCode,
  FiBarChart2,
  FiFolder,
  FiGlobe,
  FiShield,
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuthStore } from '../../store/authStore';

const navItems = [
  { label: 'Overview', to: '/dashboard', icon: FiGrid, end: true },
  { label: 'My Links', to: '/dashboard/links', icon: FiLink },
  { label: 'Analytics', to: '/dashboard/analytics', icon: FiBarChart2 },
  { label: 'Organize', to: '/dashboard/organize', icon: FiFolder },
  { label: 'Favourites', to: '/dashboard/favourites', icon: FiStar },
  { label: 'Trash', to: '/dashboard/trash', icon: FiTrash2 },
  { label: 'Domains', to: '/dashboard/domains', icon: FiGlobe },
  { label: 'Developer API', to: '/dashboard/api', icon: FiCode },
  { label: 'Settings', to: '/dashboard/settings', icon: FiSettings },
];

const SidebarContent = ({ onNavigate }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="flex flex-col h-full">
      <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg px-6 py-6">
        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white">
          <FiLink size={18} />
        </span>
        <span className="gradient-text">SmartLink AI</span>
      </Link>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-md shadow-primary-500/20'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`
            }
          >
            <item.icon size={17} />
            {item.label}
          </NavLink>
        ))}

        {user?.role === 'admin' && (
          <NavLink
            to="/admin"
            onClick={onNavigate}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 mt-2 border border-red-100 dark:border-red-900/50"
          >
            <FiShield size={17} />
            Admin Panel
          </NavLink>
        )}
      </nav>

      <div className="px-4 py-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3 px-2 py-2 mb-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0 overflow-hidden">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2)
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
        >
          <FiLogOut size={17} />
          Logout
        </button>
      </div>
    </div>
  );
};

const Sidebar = ({ mobileOpen, onCloseMobile }) => {
  return (
    <>
      <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:flex-col bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 z-30">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 left-0 w-72 max-w-[80vw] bg-white dark:bg-slate-900 z-50 lg:hidden shadow-2xl"
            >
              <button
                onClick={onCloseMobile}
                className="absolute top-5 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <FiX size={20} />
              </button>
              <SidebarContent onNavigate={onCloseMobile} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;