'use client';

import React, { useState } from 'react';

interface AuthModalProps {
  onClose: () => void;
  onAuthSuccess: (user: { id: number; mobile: string }, token: string) => void;
}

export default function AuthModal({ onClose, onAuthSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ mobile, password })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Authentication failed');
      }

      setSuccessMsg(mode === 'register' ? 'Registration successful!' : 'Login successful!');
      setTimeout(() => {
        onAuthSuccess(result.data.user, result.data.token);
        onClose();
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[150] flex items-center justify-center p-5 animate-[fadeIn_0.2s_ease-out]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] bg-white rounded-2xl p-8 relative shadow-premium-lg animate-[modalScale_0.25s_cubic-bezier(0.34,1.56,0.64,1)]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-7 h-7 rounded-full bg-bgSoft hover:bg-borderCol flex items-center justify-center transition-colors close-auth-btn"
        >
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 text-dark">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Brand Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-extrabold text-primary tracking-tight mb-2">
            Ecom
          </h2>
          <p className="text-xs text-textMuted font-medium">
            {mode === 'login' ? 'Sign in to access your cart and account' : 'Register with your mobile to start shopping'}
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-bgSoft p-1 rounded-lg mb-6">
          <button
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
              mode === 'login'
                ? 'bg-white text-dark shadow-premium-sm'
                : 'text-textMuted hover:text-dark'
            }`}
          >
            Log In
          </button>
          <button
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
              mode === 'register'
                ? 'bg-white text-dark shadow-premium-sm'
                : 'text-textMuted hover:text-dark'
            }`}
          >
            Register
          </button>
        </div>

        {/* Error / Success Feedback */}
        {error && (
          <div className="bg-red-50 text-error p-3 rounded-lg text-xs font-semibold mb-4 text-center">
            {error}
          </div>
        )}
        {successMsg && (
          <div className="bg-emerald-50 text-success p-3 rounded-lg text-xs font-bold mb-4 text-center">
            {successMsg}
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-textMuted mb-1.5">
              Mobile Number
            </label>
            <input
              type="tel"
              placeholder="e.g. 0501234567"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 text-sm border border-borderCol rounded-lg outline-none bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-dark"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-textMuted mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-3.5 py-2.5 text-sm border border-borderCol rounded-lg outline-none bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-dark"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-bold flex items-center justify-center gap-2 mt-2 transition-all active:scale-95 disabled:opacity-75 disabled:pointer-events-none shadow-premium-sm"
          >
            {loading ? (
              <svg className="animate-spin w-4.5 h-4.5 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : mode === 'login' ? (
              'Log In'
            ) : (
              'Create Account'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
