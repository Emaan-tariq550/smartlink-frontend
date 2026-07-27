import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMaximize2, FiMinimize2 } from 'react-icons/fi';

/**
 * Wrapper for every chart with title, loading skeleton, and expand/collapse
 * (card expansion animation) so any chart can go full width on demand.
 */
const ChartCard = ({ title, subtitle, isLoading, children, className = '' }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      transition={{ layout: { duration: 0.35, ease: 'easeInOut' } }}
      className={`rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 sm:p-6 card-shadow ${
        expanded ? 'sm:col-span-2 lg:col-span-3' : ''
      } ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-sm sm:text-base">{title}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        <button
          onClick={() => setExpanded((e) => !e)}
          className="text-slate-400 hover:text-primary-600 flex-shrink-0 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          title={expanded ? 'Collapse' : 'Expand'}
        >
          {expanded ? <FiMinimize2 size={15} /> : <FiMaximize2 size={15} />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-56 sm:h-64 flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-8 h-8 border-2 border-primary-100 dark:border-slate-700 border-t-primary-600 rounded-full"
              />
              <p className="text-xs text-slate-400">Loading chart...</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={expanded ? 'h-72 sm:h-96' : 'h-56 sm:h-64'}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ChartCard;