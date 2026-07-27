import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiLoader } from 'react-icons/fi';

/**
 * Inline save-state indicator: idle → saving (spinner) → saved (checkmark, fades after 2s).
 * Used next to settings toggles/fields to give instant feedback without a full page toast.
 */
const SaveIndicator = ({ status }) => {
  return (
    <AnimatePresence mode="wait">
      {status === 'saving' && (
        <motion.span
          key="saving"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="flex items-center gap-1 text-xs text-slate-400"
        >
          <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}>
            <FiLoader size={12} />
          </motion.span>
          Saving...
        </motion.span>
      )}
      {status === 'saved' && (
        <motion.span
          key="saved"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="flex items-center gap-1 text-xs text-green-500"
        >
          <FiCheck size={12} /> Saved
        </motion.span>
      )}
    </AnimatePresence>
  );
};

export default SaveIndicator;