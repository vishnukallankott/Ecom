'use client';

import React from 'react';

export default function Breadcrumb() {
  return (
    <div className="flex items-center text-xs sm:text-sm text-textMuted font-medium select-none">
      <span className="hover:text-primary transition-colors cursor-pointer">Home</span>
      <span className="mx-2 text-borderCol">&gt;</span>
      <span className="text-dark font-semibold">Clothes</span>
    </div>
  );
}
