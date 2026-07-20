'use client';

import React from 'react';

export default function Hero() {
  const handleScrollDown = () => {
    const productsSection = document.getElementById('products-catalog');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full h-[380px] md:h-[420px] lg:h-[520px] bg-gradient-to-br from-[#e3e4e6] to-[#cbd1d6] rounded-2xl my-8 overflow-hidden flex items-center px-5 sm:px-10 lg:px-20 shadow-premium-sm">
      {/* Background Image Container */}
      <div 
        className="absolute right-0 bottom-0 top-0 left-0 sm:left-auto w-full sm:w-[350px] lg:w-[500px] bg-cover bg-[center_10%] sm:bg-[center_20%] z-[1] opacity-60 sm:opacity-100 transition-opacity"
        style={{
          backgroundImage: 'url(/images/hero-model.png)',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)'
        }}
      />

      {/* Hero Content */}
      <div className="relative z-[2] max-w-[650px] text-dark w-full text-center sm:text-left sm:mb-0 mb-10">
        <h1 className="text-5xl sm:text-6xl lg:text-[78px] font-light leading-[1.05] letter-spacing-[-2px] mb-3 sm:mb-2 capitalize">
          Simple <br />
          <span className="font-extrabold text-black">is More</span>
        </h1>
        <p className="text-sm sm:text-base text-textMuted max-w-[360px] leading-relaxed mb-6 sm:mb-0 mx-auto sm:mx-0 font-medium">
          LIMITED-EDITIONS STYLES DESIGNED TO STAND OUT. CLEAN CUTS, MINIMALIST PALETTES.
        </p>
      </div>

      {/* Scroll Down Button */}
      <button
        onClick={handleScrollDown}
        aria-label="Scroll Down"
        className="absolute right-12 bottom-12 w-14 h-14 rounded-full border border-black/15 hidden sm:flex items-center justify-center bg-white/70 backdrop-blur-md z-[3] shadow-premium-sm transition-all hover:translate-y-1 hover:bg-white hover:border-primary hover:shadow-premium-md active:scale-95"
      >
        <svg
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5 text-black"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
    </div>
  );
}
