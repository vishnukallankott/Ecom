'use client';

import React, { useState, useEffect } from 'react';
import { BrandData } from '@/types';

interface FilterSidebarProps {
  brands: BrandData[];
  selectedBrands: string[];
  setSelectedBrands: (brands: string[]) => void;
  minPrice: number;
  setMinPrice: (price: number) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  selectedSizes: string[];
  setSelectedSizes: (sizes: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (colors: string[]) => void;
  onClearAll: () => void;
}

const AVAILABLE_SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

const AVAILABLE_COLORS = [
  { name: 'Black', hex: '#000000' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'Yellow', hex: '#FFFF00' },
  { name: 'Green', hex: '#22C55E' },
  { name: 'Light Blue', hex: '#38BDF8' },
  { name: 'Blue', hex: '#2563EB' },
  { name: 'Light Grey', hex: '#CBD5E1' },
  { name: 'White', hex: '#FFFFFF' }
];

export default function FilterSidebar({
  brands,
  selectedBrands,
  setSelectedBrands,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  selectedSizes,
  setSelectedSizes,
  selectedColors,
  setSelectedColors,
  onClearAll
}: FilterSidebarProps) {
  const [brandSearch, setBrandSearch] = useState('');
  const [sliderMin, setSliderMin] = useState(minPrice);
  const [sliderMax, setSliderMax] = useState(maxPrice);

  useEffect(() => {
    setSliderMin(minPrice);
    setSliderMax(maxPrice);
  }, [minPrice, maxPrice]);

  const handleBrandChange = (brandName: string) => {
    if (selectedBrands.includes(brandName)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brandName));
    } else {
      setSelectedBrands([...selectedBrands, brandName]);
    }
  };

  const handleSizeToggle = (size: string) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handleColorToggle = (colorName: string) => {
    if (selectedColors.includes(colorName)) {
      setSelectedColors(selectedColors.filter(c => c !== colorName));
    } else {
      setSelectedColors([...selectedColors, colorName]);
    }
  };

  const handleSliderMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.min(parseFloat(e.target.value), sliderMax - 10);
    setSliderMin(val);
    setMinPrice(val);
  };

  const handleSliderMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(parseFloat(e.target.value), sliderMin + 10);
    setSliderMax(val);
    setMaxPrice(val);
  };

  const handleTextMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    const clampedVal = Math.min(Math.max(val, 0), sliderMax - 10);
    setSliderMin(clampedVal);
    setMinPrice(clampedVal);
  };

  const handleTextMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    const clampedVal = Math.max(Math.min(val, 300), sliderMin + 10);
    setSliderMax(clampedVal);
    setMaxPrice(clampedVal);
  };

  const filteredBrands = brands.filter(b =>
    b.name.toLowerCase().includes(brandSearch.toLowerCase())
  );

  const minPercent = ((sliderMin - 0) / (300 - 0)) * 100;
  const maxPercent = ((sliderMax - 0) / (300 - 0)) * 100;

  return (
    <aside className="w-[320px] bg-white p-6 rounded-2xl border border-borderCol shrink-0 shadow-premium-sm self-start">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-dark">Filters</h3>
        <button
          onClick={onClearAll}
          className="text-xs sm:text-sm font-bold text-primary hover:text-primary-hover transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Brand Section */}
      <div className="border-b border-borderCol pb-5 mb-5">
        <h4 className="text-sm font-bold mb-3 text-dark">Brand</h4>
        {/* Brand Search */}
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Search brand..."
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs border border-borderCol rounded-md outline-none bg-bgSoft focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10 transition-all"
          />
          <svg
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-textMuted"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
          </svg>
        </div>

        {/* Brand list */}
        <div className="flex flex-col gap-2.5 max-h-[180px] overflow-y-auto pr-1">
          {filteredBrands.map((b) => (
            <label key={b.id} className="custom-checkbox flex justify-between items-center w-full cursor-pointer">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(b.name)}
                  onChange={() => handleBrandChange(b.name)}
                  className="sr-only"
                />
                <span className="checkmark shrink-0"></span>
                <span className={`text-sm transition-colors ${selectedBrands.includes(b.name) ? 'font-semibold text-dark' : 'text-textMain'}`}>
                  {b.name}
                </span>
              </span>
              <span className="text-xs text-textMuted font-medium">{b.product_count}</span>
            </label>
          ))}
          {filteredBrands.length === 0 && (
            <span className="text-xs text-textMuted text-center py-2.5">No brands found</span>
          )}
        </div>
      </div>

      {/* Price Range Section */}
      <div className="border-b border-borderCol pb-5 mb-5">
        <h4 className="text-sm font-bold mb-3 text-dark">Price (SAR)</h4>
        
        {/* Interactive Dual Slider */}
        <div className="range-slider-container">
          <div className="slider-track" />
          <div
            className="slider-range-highlight"
            style={{
              left: `${minPercent}%`,
              width: `${maxPercent - minPercent}%`
            }}
          />
          <div className="range-inputs">
            <input
              type="range"
              min="0"
              max="300"
              value={sliderMin}
              onChange={handleSliderMinChange}
            />
            <input
              type="range"
              min="0"
              max="300"
              value={sliderMax}
              onChange={handleSliderMaxChange}
            />
          </div>
        </div>

        {/* Input box boxes */}
        <div className="flex justify-between items-center mt-4">
          <div className="flex flex-col w-[45%]">
            <span className="text-[10px] text-textMuted mb-1 font-semibold">Min</span>
            <input
              type="number"
              value={Math.round(sliderMin)}
              onChange={handleTextMinChange}
              className="w-full px-2.5 py-1.5 text-xs border border-borderCol rounded-md outline-none text-dark focus:border-primary transition-colors text-center font-bold"
            />
          </div>
          <div className="flex flex-col w-[45%]">
            <span className="text-[10px] text-textMuted mb-1 font-semibold">Max</span>
            <input
              type="number"
              value={Math.round(sliderMax)}
              onChange={handleTextMaxChange}
              className="w-full px-2.5 py-1.5 text-xs border border-borderCol rounded-md outline-none text-dark focus:border-primary transition-colors text-center font-bold"
            />
          </div>
        </div>
      </div>

      {/* Size Section */}
      <div className="border-b border-borderCol pb-5 mb-5">
        <h4 className="text-sm font-bold mb-3 text-dark">Size</h4>
        <div className="grid grid-cols-4 gap-2">
          {AVAILABLE_SIZES.map((size) => {
            const isSelected = selectedSizes.includes(size);
            return (
              <button
                key={size}
                onClick={() => handleSizeToggle(size)}
                className={`py-2 text-xs font-bold border rounded-md transition-all active:scale-95 ${
                  isSelected
                    ? 'border-primary bg-primary-light text-primary'
                    : 'border-borderCol bg-white text-dark hover:border-primary hover:text-primary'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Section */}
      <div>
        <h4 className="text-sm font-bold mb-3 text-dark">Colors</h4>
        <div className="flex flex-wrap gap-2.5">
          {AVAILABLE_COLORS.map((col) => {
            const isSelected = selectedColors.includes(col.name);
            return (
              <button
                key={col.name}
                onClick={() => handleColorToggle(col.name)}
                title={col.name}
                className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center shadow-premium-sm transition-all hover:scale-110 active:scale-95 relative"
                style={{
                  backgroundColor: col.hex,
                  boxShadow: isSelected ? `0 0 0 2px white, 0 0 0 4px #00b4cc` : undefined
                }}
              >
                {isSelected && (
                  <svg
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={3}
                    stroke="currentColor"
                    className={`w-3.5 h-3.5 ${
                      col.name === 'White' || col.name === 'Light Grey' || col.name === 'Yellow'
                        ? 'text-dark'
                        : 'text-white'
                    }`}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
