'use client';

import React from 'react';

interface CatalogControlsProps {
  layoutMode: 'grid' | 'list';
  setLayoutMode: (mode: 'grid' | 'list') => void;
  sortBy: string;
  setSortBy: (val: string) => void;
}

export default function CatalogControls({
  layoutMode,
  setLayoutMode,
  sortBy,
  setSortBy
}: CatalogControlsProps) {
  return (
    <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
      {/* Grid/List Layout Switcher */}
      <div className="flex gap-1.5 border border-borderCol p-1 rounded-lg bg-white shadow-premium-sm">
        <button
          onClick={() => setLayoutMode('grid')}
          aria-label="Grid View"
          className={`p-1.5 rounded-md transition-colors ${
            layoutMode === 'grid'
              ? 'bg-bgSoft text-primary'
              : 'text-textMuted hover:text-dark'
          }`}
        >
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-[18px] h-[18px]">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
          </svg>
        </button>
        <button
          onClick={() => setLayoutMode('list')}
          aria-label="List View"
          className={`p-1.5 rounded-md transition-colors ${
            layoutMode === 'list'
              ? 'bg-bgSoft text-primary'
              : 'text-textMuted hover:text-dark'
          }`}
        >
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-[18px] h-[18px]">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 5.25h16.5m-16.5-10.5h16.5" />
          </svg>
        </button>
      </div>

      {/* Sort By Dropdown */}
      <div className="flex items-center gap-2">
        <span className="text-xs sm:text-sm text-textMuted font-semibold whitespace-nowrap">Sort by:</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 text-xs sm:text-sm font-bold border border-borderCol rounded-lg bg-white outline-none cursor-pointer text-dark focus:border-primary transition-colors"
        >
          <option value="popular">Popular</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="newest">Newest Arrival</option>
        </select>
      </div>
    </div>
  );
}
