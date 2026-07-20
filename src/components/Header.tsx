'use client';

import React, { useState, useEffect } from 'react';
import { UserSession, AppSettings } from '@/types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartCount: number;
  wishlistCount: number;
  onCartClick: () => void;
  user: UserSession | null;
  onSignInClick: () => void;
  onSignOutClick: () => void;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  cartCount,
  wishlistCount,
  onCartClick,
  user,
  onSignInClick,
  onSignOutClick
}: HeaderProps) {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [searchInput, setSearchInput] = useState(searchQuery);
  const [showDropdown, setShowDropdown] = useState(false);
  const [settings, setSettings] = useState<AppSettings | null>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(res => {
        if (res.success) {
          setSettings(res.data);
        }
      })
      .catch(err => console.error('Failed to load header settings:', err));
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  const getAvatarText = (mobileStr: string) => {
    const cleaned = mobileStr.replace(/[^0-9]/g, '');
    return cleaned.slice(-2) || 'U';
  };

  return (
    <header className="w-full bg-white border-b border-borderCol">
      {/* Top Announcement Bar */}
      <div className="bg-dark text-white px-[5%] py-2 text-xs flex justify-between items-center select-none flex-wrap gap-2">
        <div className="flex items-center gap-6 flex-wrap">
          {settings?.announcement_bar ? (
            settings.announcement_bar.split('|').map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5 font-medium text-slate-300">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>{item.trim()}</span>
              </div>
            ))
          ) : (
            <>
              <div className="flex items-center gap-1.5 font-medium text-slate-300">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Trusted Shipping</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-slate-300">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Easy Return</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-slate-300">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Secure Shipping</span>
              </div>
            </>
          )}
        </div>
        <div className="text-slate-300 text-[11px] sm:text-xs">
          <span>Ship to: <strong className="text-white">KSA</strong> 🇸🇦</span>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="flex justify-between items-center px-[5%] py-4 gap-5 flex-wrap sm:flex-nowrap">
        {/* Logo Rebranded to Ecom */}
        <div className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight select-none">
          <span>{settings?.site_name || 'Ecom'}</span>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-[550px] min-w-[240px] relative">
          <input
            type="text"
            placeholder="What are you looking for?"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 border border-borderCol rounded-full text-sm outline-none bg-bgSoft focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-dark font-medium"
          />
          <svg
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-textMuted"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
          </svg>
        </form>

        {/* User / Cart Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Wishlist */}
          <div className="relative cursor-pointer p-1 text-dark hover:text-primary transition-colors">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-error text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {wishlistCount}
              </span>
            )}
          </div>

          {/* Cart */}
          <div className="relative cursor-pointer p-1 text-dark hover:text-primary transition-colors" onClick={onCartClick}>
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {cartCount}
              </span>
            )}
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-1.5 cursor-pointer text-sm font-semibold select-none text-textMain border-l border-borderCol pl-4">
            <span>🇺🇸</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as 'en' | 'ar')}
              className="border-none bg-transparent font-bold text-xs cursor-pointer outline-none text-textMain"
            >
              <option value="en">English</option>
              <option value="ar">العربية (Arabic)</option>
            </select>
          </div>

          {/* Authentication Action / Profile Info */}
          <div className="border-l border-borderCol pl-4 sm:pl-6 relative">
            {user ? (
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2.5 cursor-pointer select-none"
              >
                <div className="w-9 h-9 rounded-full bg-primary-light border border-primary flex items-center justify-center font-bold text-xs text-primary shadow-premium-sm">
                  {getAvatarText(user.mobile)}
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="text-[10px] text-textMuted font-medium leading-tight">Logged in</span>
                  <span className="text-xs font-bold text-dark leading-tight">{user.mobile}</span>
                </div>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3 h-3 text-textMuted">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>

                {/* Dropdown Menu */}
                {showDropdown && (
                  <div className="absolute top-12 right-0 w-40 bg-white border border-borderCol rounded-xl shadow-premium-md z-20 flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-2 duration-250">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowDropdown(false);
                        onSignOutClick();
                      }}
                      className="px-4 py-3 text-xs sm:text-sm font-bold text-error text-left w-full hover:bg-bgSoft transition-colors"
                    >
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onSignInClick}
                className="px-5 py-2 sm:py-2.5 rounded-full bg-dark text-white text-xs sm:text-sm font-bold shadow-premium-sm hover:bg-primary transition-all hover:scale-105 active:scale-95"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
