import React from 'react';
import { motion } from 'framer-motion';

/**
 * LinkBot — the friendly mascot character used across the app.
 * Moods: 'happy' (default idle), 'sad' (errors/empty states),
 * 'dancing' (success celebrations — bigger, faster movement).
 */
const LinkBot = ({ size = 140, mood = 'happy', className = '' }) => {
  const isDancing = mood === 'dancing';

  const bodyAnimation = isDancing
    ? { y: [0, -18, 0], rotate: [-8, 8, -8] }
    : { y: [0, -10, 0] };

  const bodyTransition = isDancing
    ? { duration: 0.6, repeat: Infinity, ease: 'easeInOut' }
    : { duration: 3, repeat: Infinity, ease: 'easeInOut' };

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      animate={bodyAnimation}
      transition={bodyTransition}
    >
      <svg viewBox="0 0 200 200" width={size} height={size}>
        <defs>
          <linearGradient id="botGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        <line x1="100" y1="30" x2="100" y2="10" stroke="url(#botGradient)" strokeWidth="4" strokeLinecap="round" />
        <motion.circle
          cx="100"
          cy="8"
          r="6"
          fill="#22d3ee"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: isDancing ? 0.5 : 1.6, repeat: Infinity }}
        />

        <rect x="45" y="30" width="110" height="90" rx="28" fill="url(#botGradient)" />

        <motion.g
          animate={
            mood === 'sad'
              ? {}
              : { scaleY: [1, 1, 0.1, 1] }
          }
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
          style={{ transformOrigin: '100px 75px' }}
        >
          <circle cx="80" cy="75" r="10" fill="white" />
          <circle cx="120" cy="75" r="10" fill="white" />
          <circle cx="80" cy="75" r="5" fill="#1e1b4b" />
          <circle cx="120" cy="75" r="5" fill="#1e1b4b" />
        </motion.g>

        <path
          d={
            mood === 'sad'
              ? 'M 85 100 Q 100 90 115 100'
              : isDancing
              ? 'M 82 93 Q 100 112 118 93'
              : 'M 85 95 Q 100 108 115 95'
          }
          stroke="white"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />

        <rect x="65" y="120" width="70" height="55" rx="18" fill="url(#botGradient)" opacity="0.9" />

        <motion.circle
          cx="100"
          cy="148"
          r="10"
          fill="#22d3ee"
          animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.15, 1] }}
          transition={{ duration: isDancing ? 0.6 : 2, repeat: Infinity }}
        />

        <motion.rect
          x="40"
          y="128"
          width="22"
          height="10"
          rx="5"
          fill="url(#botGradient)"
          animate={{ rotate: isDancing ? [0, 35, 0] : [0, 15, 0] }}
          transition={{ duration: isDancing ? 0.5 : 2, repeat: Infinity }}
          style={{ transformOrigin: '62px 133px' }}
        />
        <motion.rect
          x="138"
          y="128"
          width="22"
          height="10"
          rx="5"
          fill="url(#botGradient)"
          animate={{ rotate: isDancing ? [0, -35, 0] : [0, -15, 0] }}
          transition={{ duration: isDancing ? 0.5 : 2, repeat: Infinity, delay: isDancing ? 0.1 : 0.3 }}
          style={{ transformOrigin: '138px 133px' }}
        />
      </svg>
    </motion.div>
  );
};

export default LinkBot;