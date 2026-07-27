import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#6366f1', '#06b6d4', '#f59e0b', '#ec4899', '#22c55e'];

/**
 * Lightweight celebratory confetti burst (no external deps).
 * Renders `count` pieces that fall + rotate then unmount via onComplete.
 */
const Confetti = ({ count = 60, onComplete }) => {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: COLORS[i % COLORS.length],
      delay: Math.random() * 0.4,
      duration: 2 + Math.random() * 1.2,
      rotate: Math.random() * 360,
      size: 6 + Math.random() * 6,
    }));
    setPieces(generated);

    const timer = setTimeout(() => {
      onComplete && onComplete();
    }, 3200);

    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ top: '-5%', left: `${p.left}%`, opacity: 1, rotate: 0 }}
          animate={{ top: '105%', rotate: p.rotate, opacity: [1, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size * 1.6,
            backgroundColor: p.color,
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;