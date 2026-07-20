'use client';

import React, { useState } from 'react';
import { Product, ProductColor } from '@/types';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, size: string, color: ProductColor) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0] || { color_name: '', hex_value: '' });
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleDecreaseQty = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncreaseQty = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleAddClick = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    if (!selectedColor.color_name) {
      alert('Please select a color');
      return;
    }
    onAddToCart(product, quantity, selectedSize, selectedColor);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-5 animate-[fadeIn_0.2s_ease-out]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[900px] bg-white rounded-2xl overflow-hidden relative grid grid-cols-1 md:grid-cols-[1.1fr_1fr] shadow-premium-lg max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible animate-[modalScale_0.3s_cubic-bezier(0.34,1.56,0.64,1)]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-bgSoft hover:bg-borderCol flex items-center justify-center z-10 transition-colors"
        >
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-[18px] h-[18px] text-dark">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left Column: Product Image */}
        <div 
          className="relative h-[250px] md:h-[520px] bg-bgSoft bg-cover bg-center shrink-0"
          style={{ backgroundImage: `url(${product.image_url})` }}
        >
          {product.is_new_arrival && (
            <span className="absolute top-5 left-5 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
              New Arrival
            </span>
          )}
        </div>

        {/* Right Column: Details Info */}
        <div className="p-6 sm:p-10 flex flex-col overflow-y-auto max-h-[520px]">
          <span className="text-[10px] font-bold text-textMuted uppercase tracking-wider mb-2 block">
            {product.brand_name}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-dark mb-2 leading-tight">
            {product.name}
          </h2>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-5">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  fill={star <= Math.round(product.rating) ? '#f59e0b' : '#cbd5e1'}
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-dark ml-1">{product.rating} / 5.0</span>
          </div>

          {/* Price */}
          <div className="text-2xl sm:text-3xl font-extrabold text-primary mb-5">
            SAR {product.price.toFixed(2)}
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-textMuted leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Sizes */}
          {product.sizes.length > 0 && (
            <div className="mb-5">
              <h4 className="text-xs sm:text-sm font-bold mb-2 text-dark">Select Size</h4>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 text-xs font-bold border rounded-md transition-all active:scale-95 ${
                        isSelected
                          ? 'border-primary bg-primary-light text-primary'
                          : 'border-borderCol bg-white text-dark hover:border-primary hover:text-primary'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Colors */}
          {product.colors.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs sm:text-sm font-bold mb-2 text-dark">Select Color</h4>
              <div className="flex gap-2.5">
                {product.colors.map((col) => {
                  const isSelected = selectedColor.color_name === col.color_name;
                  return (
                    <button
                      key={col.color_name}
                      onClick={() => setSelectedColor(col)}
                      title={col.color_name}
                      className="w-7 h-7 rounded-full border border-slate-100 flex items-center justify-center shadow-premium-sm transition-all hover:scale-110 active:scale-95"
                      style={{
                        backgroundColor: col.hex_value,
                        boxShadow: isSelected ? '0 0 0 2px white, 0 0 0 4px #00b4cc' : undefined
                      }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="flex gap-4 mt-auto items-center">
            {/* Quantity Selector */}
            <div className="flex items-center border border-borderCol rounded-lg p-1.5 bg-white">
              <button
                onClick={handleDecreaseQty}
                className="w-7 h-7 flex items-center justify-center text-sm font-extrabold text-textMuted hover:text-dark transition-colors"
              >-</button>
              <span className="w-8 text-center text-sm font-bold text-dark">{quantity}</span>
              <button
                onClick={handleIncreaseQty}
                className="w-7 h-7 flex items-center justify-center text-sm font-extrabold text-textMuted hover:text-dark transition-colors"
              >+</button>
            </div>

            {/* Add to Cart button */}
            <button
              onClick={handleAddClick}
              disabled={isAdded}
              className={`flex-1 py-3 px-5 rounded-lg text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                isAdded ? 'bg-success' : 'bg-primary hover:bg-primary-hover shadow-premium-sm'
              }`}
            >
              {isAdded ? (
                <>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4.5 h-4.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Added to Cart!
                </>
              ) : (
                <>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4.5 h-4.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
