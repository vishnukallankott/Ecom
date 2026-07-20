'use client';

import React from 'react';

interface EmptyStateProps {
  onReset: () => void;
}

export default function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-5 bg-white rounded-2xl border border-borderCol text-center gap-4 shadow-premium-sm">
      <svg
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1}
        stroke="currentColor"
        className="w-20 h-20 text-textMuted"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
      <div>
        <h3 className="text-lg font-bold text-dark mb-1">No products found</h3>
        <p className="text-sm text-textMuted">Try adjusting your filters or search terms.</p>
      </div>
      <button
        onClick={onReset}
        className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold shadow-premium-sm transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
}
