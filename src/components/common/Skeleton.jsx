import React from 'react';
import clsx from 'clsx';

export const Skeleton = ({ className = '' }) => (
  <div className={clsx('animate-pulse bg-slate-200 dark:bg-slate-800 rounded-lg', className)} />
);

export const SkeletonCard = () => (
  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 space-y-3">
    <Skeleton className="h-4 w-2/3" />
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-1/2" />
  </div>
);

export const SkeletonStatCard = () => (
  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 space-y-3">
    <Skeleton className="h-9 w-9 rounded-lg" />
    <Skeleton className="h-6 w-16" />
    <Skeleton className="h-3 w-20" />
  </div>
);

export const SkeletonTableRow = () => (
  <div className="flex items-center gap-4 px-5 py-4 border-b border-slate-50 dark:border-slate-800/60">
    <Skeleton className="h-4 w-1/3" />
    <Skeleton className="h-4 w-16" />
    <Skeleton className="h-4 w-20" />
    <Skeleton className="h-4 w-24 ml-auto" />
  </div>
);

export const SkeletonList = ({ count = 5, ItemComponent = SkeletonTableRow }) => (
  <div>
    {Array.from({ length: count }).map((_, i) => (
      <ItemComponent key={i} />
    ))}
  </div>
);