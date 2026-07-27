import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMessageCircle } from 'react-icons/fi';
import LinkBot from '../common/LinkBot';

const TIPS = [
  "Tip: Star a link to add it to Favourites for quick access!",
  "Tip: Use tags to organize links across different campaigns.",
  "Tip: Password-protect sensitive links before sharing them.",
  "Tip: Set up Smart Redirects to send mobile & desktop users to different pages.",
  "Tip: Export your links to CSV anytime from the Links page.",
  "Tip: Generate a branded QR code for print materials!",
];

/**
 * Floating LinkBot assistant — periodically surfaces contextual tips.
 * Purely client-side, dismissible, non-intrusive.
 */
const LinkBotAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const [hasNewTip, setHasNewTip] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((i) => (i + 1) % TIPS.length);
      setHasNewTip(true);
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-3 w-64 sm:w-72 glass rounded-2xl p-4 shadow-xl"
          >
            <div className="flex items-start gap-3">
              <LinkBot size={44} />
              <div className="flex-1">
                <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 mb-1">LinkBot says</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{TIPS[tipIndex]}</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 flex-shrink-0">
                <FiX size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => {
          setIsOpen((o) => !o);
          setHasNewTip(false);
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 shadow-lg shadow-primary-500/30 flex items-center justify-center text-white"
      >
        <FiMessageCircle size={22} />
        {hasNewTip && !isOpen && (
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-accent-400 border-2 border-white dark:border-slate-950"
          />
        )}
      </motion.button>
    </div>
  );
};

export default LinkBotAssistant;