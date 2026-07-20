'use client';

import React from 'react';

interface SkeletonLoaderProps {
  layoutMode: 'grid' | 'list';
  count?: number;
}

export default function SkeletonLoader({ layoutMode, count = 6 }: SkeletonLoaderProps) {
  const items = Array.from({ length: count });

  return (
    <div
      className={`grid gap-6 ${
        layoutMode === 'grid'
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          : 'grid-cols-1'
      }`}
    >
      {items.map((_, i) => (
        <div
          key={i}
          className={`bg-white rounded-2xl border border-borderCol p-4 flex gap-4 animate-pulse ${
            layoutMode === 'grid' ? 'flex-col h-[430px]' : 'flex-row h-[180px]'
          }`}
        >
          {/* Skeleton Image Area */}
          <div
            className={`bg-slate-200 rounded-lg ${
              layoutMode === 'grid' ? 'w-full h-[280px]' : 'w-[120px] h-full shrink-0'
            }`}
          />
          {/* Skeleton Info Area */}
          <div className="flex flex-col flex-grow justify-center gap-2.5">
            <div className="h-3.5 bg-slate-200 w-1/3 rounded" />
            <div className="h-4.5 bg-slate-200 w-2/3 rounded" />
            <div className="h-4 bg-slate-200 w-1/2 rounded mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}
