'use client';

import React from 'react';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onWishlistToggle: (productId: number) => void;
  onProductClick: (product: Product) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onWishlistToggle,
  onProductClick
}: ProductCardProps) {
  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal
    onWishlistToggle(product.id);
  };

  return (
    <div
      onClick={() => onProductClick(product)}
      className="group bg-white border border-borderCol rounded-2xl overflow-hidden cursor-pointer flex flex-col shadow-premium-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-premium-lg hover:border-primary"
    >
      {/* Product Image Area */}
      <div className="w-full h-[310px] bg-slate-100 relative overflow-hidden shrink-0">
        {/* New Arrival Tag */}
        {product.is_new_arrival && (
          <span className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider z-[2]">
            New Arrival
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlistClick}
          aria-label="Add to Wishlist"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center z-[2] shadow-premium-sm transition-all hover:scale-110 hover:bg-white active:scale-90"
        >
          <svg
            fill={isWishlisted ? 'var(--error)' : 'none'}
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke={isWishlisted ? 'var(--error)' : 'var(--text-muted)'}
            className="w-4.5 h-4.5 transition-colors"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>

        {/* Product Image */}
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${product.image_url})` }}
        />
        
        {/* Quick View Overlay */}
        <div className="absolute inset-x-0 bottom-0 py-4 bg-gradient-to-t from-black/40 to-transparent flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-[1]">
          <span className="color-white text-xs sm:text-sm font-bold bg-black/75 px-4 py-2 rounded-full shadow-premium-sm text-white">
            Quick View
          </span>
        </div>
      </div>

      {/* Product Info Area */}
      <div className="p-4 flex flex-col flex-grow gap-1.5">
        <span className="text-[10px] text-textMuted font-semibold uppercase tracking-wider">
          {product.brand_name}
        </span>
        <h4 className="text-sm font-bold text-dark truncate">
          {product.name}
        </h4>
        
        {/* Price & Rating */}
        <div className="flex justify-between items-center mt-1">
          <span className="text-base font-extrabold text-primary">
            SAR {product.price.toFixed(2)}
          </span>
          
          {/* Rating */}
          <div className="flex items-center gap-1">
            <svg fill="#f59e0b" viewBox="0 0 24 24" className="w-3.5 h-3.5">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <span className="text-xs font-bold text-dark">{product.rating}</span>
          </div>
        </div>

        {/* Stock Alert Tag */}
        {product.items_left !== null && product.items_left > 0 && (
          <span className="text-[10px] font-bold text-error bg-red-50 px-2 py-1 rounded self-start mt-2">
            {product.items_left} items left
          </span>
        )}
      </div>
    </div>
  );
}
