import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LinkBot from './LinkBot';
import Confetti from './Confetti';

/**
 * Full-screen celebration overlay for big moments (first link created,
 * 2FA enabled, major milestone). Auto-dismisses after `duration` ms,
 * or the user can tap anywhere to dismiss early.
 */
const CelebrationScreen = ({ isOpen, onClose, title, message, duration = 3500 }) => {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [isOpen, duration, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-900/70 backdrop-blur-sm cursor-pointer"
        >
          <Confetti count={90} onComplete={() => {}} />
          <motion.div
            initial={{ scale: 0.7, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="glass rounded-3xl px-8 py-10 text-center max-w-sm mx-4"
          >
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, -6, 6, -6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <LinkBot size={110} mood="happy" className="mx-auto" />
            </motion.div>
            <h2 className="font-display font-bold text-xl sm:text-2xl mt-4 mb-2 text-white">{title}</h2>
            {message && <p className="text-sm text-white/80">{message}</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CelebrationScreen;