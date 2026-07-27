import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { label: 'Links Created', value: 250000, suffix: '+' },
  { label: 'Active Users', value: 18000, suffix: '+' },
  { label: 'Countries Reached', value: 120, suffix: '+' },
  { label: 'Uptime', value: 99.9, suffix: '%' },
];

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1600;
    const steps = 50;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      current += increment;
      if (step >= steps) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  const displayValue = value % 1 !== 0 ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <span ref={ref} className="font-display font-bold text-3xl sm:text-4xl md:text-5xl gradient-text">
      {displayValue}
      {suffix}
    </span>
  );
};

const Statistics = () => {
  return (
    <section className="relative py-14 sm:py-16 md:py-20 px-4 sm:px-6 gradient-bg-animated">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 text-center">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="bg-white/95 dark:bg-slate-950/90 rounded-2xl px-4 py-5 sm:px-6 sm:py-6 w-full">
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;