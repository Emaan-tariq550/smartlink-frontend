import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

const AnalyticsStatCard = ({ icon: Icon, label, value, accent = 'from-primary-500 to-accent-500', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -4 }}
      className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 sm:p-5 card-shadow"
    >
      <div className="flex items-center justify-between mb-2">
        <span className={`w-9 h-9 rounded-lg bg-gradient-to-br ${accent} flex items-center justify-center text-white`}>
          <Icon size={16} />
        </span>
      </div>
      <AnimatedCounter value={value} className="font-display font-bold text-xl sm:text-2xl block" />
      <p className="text-xs text-slate-400 mt-1">{label}</p>
    </motion.div>
  );
};

export default AnalyticsStatCard;