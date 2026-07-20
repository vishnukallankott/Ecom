'use client';

import React, { useState } from 'react';
import { CartItem } from '@/types';

interface CartDrawerProps {
  cartItems: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  cartItems,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [isCheckedOut, setIsCheckedOut] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingFee = subtotal > 150 ? 0 : 15;
  const total = subtotal + shippingFee;

  const handleCheckout = () => {
    setIsCheckedOut(true);
    setTimeout(() => {
      setIsCheckedOut(false);
      onClearCart();
      onClose();
      alert('Order Placed Successfully! Thank you for shopping with Ecom.');
    }, 1500);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex justify-end animate-[fadeIn_0.25s_ease-out]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[460px] h-full bg-white shadow-premium-lg flex flex-col relative animate-[slideInRight_0.3s_cubic-bezier(0.16,1,0.3,1)]"
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-borderCol flex justify-between items-center shrink-0">
          <div>
            <h3 className="text-xl font-bold text-dark">Shopping Cart</h3>
            <span className="text-xs text-textMuted font-semibold">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          
          <button
            onClick={onClose}
            aria-label="Close Cart"
            className="w-8 h-8 rounded-full bg-bgSoft hover:bg-borderCol flex items-center justify-center transition-colors"
          >
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-dark">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Body: Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-16 h-16 text-textMuted">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              <div>
                <h4 className="text-base font-bold text-dark mb-1">Your cart is empty</h4>
                <p className="text-xs text-textMuted">Add items to get started!</p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold shadow-premium-sm transition-colors"
              >Continue Shopping</button>
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className="flex gap-4 border-b border-borderCol pb-5 shrink-0">
                {/* Item Image */}
                <div 
                  className="w-20 h-[100px] bg-bgSoft bg-cover bg-center rounded-lg border border-borderCol shrink-0" 
                  style={{ backgroundImage: `url(${item.product.image_url})` }}
                />

                {/* Item Details */}
                <div className="flex flex-col flex-grow gap-1">
                  <h4 className="text-sm font-bold text-dark leading-snug">
                    {item.product.name}
                  </h4>
                  
                  {/* Size and Color attributes */}
                  <div className="flex gap-3 items-center text-xs text-textMain mt-1">
                    <span>Size: <strong className="font-semibold">{item.size}</strong></span>
                    <div className="flex items-center gap-1">
                      <span>Color:</span>
                      <span 
                        className={`w-3 h-3 rounded-full inline-block border ${
                          item.color.color_name === 'White' ? 'border-borderCol' : 'border-transparent'
                        }`} 
                        style={{ backgroundColor: item.color.hex_value }}
                      />
                    </div>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex justify-between items-center mt-auto pt-2">
                    {/* Qty controller */}
                    <div className="flex items-center border border-borderCol rounded-md p-1 bg-white">
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                        className="w-5 h-5 flex items-center justify-center text-xs font-bold text-textMuted hover:text-dark"
                      >-</button>
                      <span className="w-6 text-center text-xs font-bold text-dark">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                        className="w-5 h-5 flex items-center justify-center text-xs font-bold text-textMuted hover:text-dark"
                      >+</button>
                    </div>

                    {/* Price */}
                    <span className="text-sm font-extrabold text-dark">
                      SAR {(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => onRemoveItem(index)}
                  className="self-start p-1.5 rounded-md text-textMuted hover:text-error hover:bg-red-50 transition-colors"
                >
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-[18px] h-[18px]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer: Totals and Checkout */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-borderCol bg-bgSoft flex flex-col gap-3 shrink-0">
            <div className="flex justify-between text-xs sm:text-sm text-textMain">
              <span>Subtotal</span>
              <span className="font-bold">SAR {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm text-textMain">
              <span>Shipping Fee</span>
              <span className="font-bold">
                {shippingFee === 0 ? <span className="text-success">FREE</span> : `SAR ${shippingFee.toFixed(2)}`}
              </span>
            </div>
            {shippingFee > 0 && (
              <span className="text-[10px] text-textMuted -mt-2">
                Add <strong className="font-bold text-dark">SAR {(150 - subtotal).toFixed(2)}</strong> more for FREE shipping!
              </span>
            )}
            
            <div className="flex justify-between text-base sm:text-lg font-extrabold text-dark border-t border-borderCol pt-3 mt-1">
              <span>Total</span>
              <span>SAR {total.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isCheckedOut}
              className={`w-full py-3 px-5 rounded-lg text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 mt-3 transition-all active:scale-95 ${
                isCheckedOut ? 'bg-success' : 'bg-dark hover:bg-primary shadow-premium-sm'
              }`}
            >
              {isCheckedOut ? (
                <>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4.5 h-4.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Processing...
                </>
              ) : (
                'Proceed to Checkout'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
