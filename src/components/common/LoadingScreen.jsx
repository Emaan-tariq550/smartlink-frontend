import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white dark:bg-slate-950 transition-colors">
      <motion.div
        className="relative w-20 h-20"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
      >
        <div className="absolute inset-0 rounded-full border-4 border-primary-100 dark:border-slate-800" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-600 border-r-accent-500" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 font-display font-semibold text-lg gradient-text"
      >
        SmartLink AI
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-1 text-sm text-slate-400"
      >
        Loading your experience...
      </motion.p>
    </div>
  );
};

export default LoadingScreen;