import React from 'react';
import { motion } from 'framer-motion';
import { formatNumber } from '../../utils/formatters';

const StatCard = ({ icon: Icon, label, value, accent = 'from-primary-500 to-accent-500', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 120 }}
      whileHover={{ y: -6 }}
      className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-6 card-shadow overflow-hidden"
    >
      <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-xl`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs sm:text-sm text-slate-400 font-medium mb-1">{label}</p>
          <p className="font-display font-bold text-2xl sm:text-3xl">{formatNumber(value)}</p>
        </div>
        <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-white flex-shrink-0`}>
          <Icon size={19} />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;