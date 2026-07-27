import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import LinkBot from '../common/LinkBot';

const FUNNY_LINES = [
  "It's suspiciously empty here. Even LinkBot is bored.",
  "Nothing to see... yet. This is your moment to fix that.",
  "LinkBot checked twice. Still empty. Awkward.",
  "This space is emptier than my inbox on a Monday.",
];

/**
 * Reusable empty state. If `funny` is true, a random one-liner is appended
 * under the description for a bit of personality (used sparingly — not
 * appropriate for error states, only genuinely empty-but-fine states).
 */
const EmptyState = ({ title, description, action, funny = false }) => {
  const funnyLine = useMemo(() => FUNNY_LINES[Math.floor(Math.random() * FUNNY_LINES.length)], []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center py-14 sm:py-20 px-4"
    >
      <LinkBot size={90} mood="sad" />
      <h3 className="font-display font-semibold text-lg sm:text-xl mt-5 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">{description}</p>
      {funny && <p className="text-xs text-slate-400 italic mt-2 max-w-sm">{funnyLine}</p>}
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
};

export default EmptyState;