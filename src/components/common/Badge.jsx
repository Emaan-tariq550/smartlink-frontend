import React from 'react';
import clsx from 'clsx';

const colorMap = {
  primary: 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400',
  slate: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  green: 'bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400',
};

const Badge = ({ children, color = 'primary', className = '' }) => (
  <span className={clsx('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', colorMap[color], className)}>
    {children}
  </span>
);

export default Badge;