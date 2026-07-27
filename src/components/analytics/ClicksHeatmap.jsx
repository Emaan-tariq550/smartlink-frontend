import React from 'react';
import { motion } from 'framer-motion';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const HOUR_BUCKETS = [0, 3, 6, 9, 12, 15, 18, 21];

/**
 * Click heatmap: day-of-week (rows) x 3-hour buckets (columns).
 * Colour intensity scales with click count relative to the max in the dataset.
 */
const ClicksHeatmap = ({ data = [] }) => {
  if (data.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-slate-400">
        No activity data yet to build a heatmap.
      </div>
    );
  }

  const grid = {};
  let maxCount = 1;

  data.forEach(({ day, hour, count }) => {
    const bucket = HOUR_BUCKETS.reduce((closest, b) => (hour >= b ? b : closest), 0);
    const key = `${day}-${bucket}`;
    grid[key] = (grid[key] || 0) + count;
    if (grid[key] > maxCount) maxCount = grid[key];
  });

  const getIntensity = (day, bucket) => {
    const count = grid[`${day}-${bucket}`] || 0;
    return count / maxCount;
  };

  return (
    <div className="h-full flex flex-col justify-center overflow-x-auto">
      <div className="min-w-[420px]">
        <div className="grid grid-cols-[40px_repeat(8,1fr)] gap-1 mb-1">
          <div />
          {HOUR_BUCKETS.map((h) => (
            <div key={h} className="text-[10px] text-slate-400 text-center">
              {h}h
            </div>
          ))}
        </div>
        {DAYS.map((dayLabel, dayIndex) => (
          <div key={dayLabel} className="grid grid-cols-[40px_repeat(8,1fr)] gap-1 mb-1">
            <div className="text-[10px] text-slate-400 flex items-center">{dayLabel}</div>
            {HOUR_BUCKETS.map((bucket) => {
              const intensity = getIntensity(dayIndex, bucket);
              const count = grid[`${dayIndex}-${bucket}`] || 0;
              return (
                <motion.div
                  key={bucket}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.15 }}
                  title={`${count} clicks`}
                  className="aspect-square rounded-md"
                  style={{
                    backgroundColor:
                      intensity === 0 ? 'rgba(148,163,184,0.12)' : `rgba(99, 102, 241, ${0.15 + intensity * 0.85})`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClicksHeatmap;