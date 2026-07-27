import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';

/**
 * Custom toast content for achievement/milestone celebrations.
 * Used with react-hot-toast's custom() renderer.
 */
const AchievementToast = ({ title, message }) => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex items-center gap-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-2xl px-4 py-3 shadow-xl max-w-sm"
    >
      <motion.span
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0"
      >
        <FiAward size={20} />
      </motion.span>
      <div className="min-w-0">
        <p className="font-display font-semibold text-sm truncate">{title}</p>
        <p className="text-xs text-white/85 truncate">{message}</p>
      </div>
    </motion.div>
  );
};

export default AchievementToast;