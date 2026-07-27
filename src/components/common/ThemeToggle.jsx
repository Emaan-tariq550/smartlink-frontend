import React from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useThemeStore } from '../../store/themeStore';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative w-14 h-8 rounded-full flex items-center px-1 bg-slate-200 dark:bg-slate-800 transition-colors duration-300"
    >
      <motion.div
        className="w-6 h-6 rounded-full bg-white dark:bg-primary-600 shadow-md flex items-center justify-center"
        animate={{ x: isDark ? 24 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        {isDark ? <FiMoon size={13} className="text-white" /> : <FiSun size={13} className="text-amber-500" />}
      </motion.div>
    </button>
  );
};

export default ThemeToggle;