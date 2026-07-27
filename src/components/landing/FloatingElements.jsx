import React from 'react';
import { motion } from 'framer-motion';
import { FiLink2 } from 'react-icons/fi';

const urls = ['smrtlk.co/x9f2', 'smrtlk.co/q7a1', 'smrtlk.co/m3z8'];

const FloatingElements = () => {
  return (
    <div className="hidden md:block absolute inset-0 pointer-events-none select-none">
      {urls.map((url, i) => (
        <motion.div
          key={url}
          className="absolute glass rounded-full px-3 py-1.5 md:px-4 md:py-2 flex items-center gap-2 text-xs md:text-sm font-medium shadow-lg"
          style={{
            top: `${15 + i * 22}%`,
            left: i % 2 === 0 ? `${5 + i * 3}%` : undefined,
            right: i % 2 !== 0 ? `${5 + i * 3}%` : undefined,
          }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        >
          <FiLink2 className="text-primary-500" />
          <span className="text-slate-700 dark:text-slate-200">{url}</span>
        </motion.div>
      ))}

      <motion.div
        className="absolute top-[8%] right-[8%] lg:right-[12%] w-14 h-14 md:w-16 md:h-16 glass rounded-2xl p-2 shadow-lg"
        animate={{ y: [0, 16, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {[...Array(6)].map((_, row) =>
            [...Array(6)].map((_, col) =>
              (row + col) % 2 === 0 ? (
                <rect
                  key={`${row}-${col}`}
                  x={row * 16}
                  y={col * 16}
                  width="14"
                  height="14"
                  rx="2"
                  fill="currentColor"
                  className="text-primary-600 dark:text-primary-400"
                />
              ) : null
            )
          )}
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-[12%] left-[6%] lg:left-[10%] w-12 h-12 md:w-14 md:h-14 glass rounded-2xl p-2 shadow-lg"
        animate={{ y: [0, -12, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {[...Array(5)].map((_, row) =>
            [...Array(5)].map((_, col) =>
              (row * col) % 3 === 0 ? (
                <rect
                  key={`${row}-${col}`}
                  x={row * 20}
                  y={col * 20}
                  width="16"
                  height="16"
                  rx="2"
                  fill="currentColor"
                  className="text-accent-500"
                />
              ) : null
            )
          )}
        </svg>
      </motion.div>
    </div>
  );
};

export default FloatingElements;