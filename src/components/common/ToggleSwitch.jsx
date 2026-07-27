import React from 'react';
import { motion } from 'framer-motion';

const ToggleSwitch = ({ checked, onChange, disabled = false, size = 'default' }) => {
  const dims = size === 'sm' ? { w: 'w-9', h: 'h-5', knob: 'w-4 h-4', x: 16 } : { w: 'w-11', h: 'h-6', knob: 'w-5 h-5', x: 20 };

  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={`relative ${dims.w} ${dims.h} rounded-full transition-colors flex-shrink-0 ${
        checked ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <motion.div
        className={`absolute top-0.5 left-0.5 ${dims.knob} rounded-full bg-white shadow`}
        animate={{ x: checked ? dims.x : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );
};

export default ToggleSwitch;