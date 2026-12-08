import React, { useState } from 'react';
import { EyeOff, CheckCircle2, Lock, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function GoogleAuthModal({ isOpen, onClose, onGoogleSignIn }) {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [showEmailLogin, setShowEmailLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setIsLoggingIn(true);
    try {
      if (onGoogleSignIn) await onGoogleSignIn();
    } catch (err) {
      console.error('Login error:', err);
      setAuthError(err?.message || 'Google Sign-In failed.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setAuthError('Please enter both email and password.');
      return;
    }
    setAuthError('');
    setIsLoggingIn(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      onClose?.();
    } catch (err) {
      setAuthError(err?.message || 'Invalid email or password.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
        <div className="bg-slate-50 p-6 text-center border-b border-slate-200 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-lg font-bold"
          >
            ✕
          </button>

          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 mx-auto mb-3 flex items-center justify-center shadow-sm">
            <EyeOff className="w-5 h-5 text-white" />
          </div>

          <h2 className="text-xl font-extrabold text-slate-900">Sign in to ClueKit AI</h2>
          <p className="text-xs text-slate-500 mt-1">
            Use the same account as your ClueKit Desktop app
          </p>
        </div>

        <div className="p-6 space-y-4">
          <button
            onClick={handleGoogleSignIn}
            disabled={isLoggingIn}
            className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 font-bold text-sm shadow-sm flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-70"
          >
            {isLoggingIn && !showEmailLogin ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-700 border-t-transparent rounded-full animate-spin"></div>
                <span>Connecting to Google...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google</span>
              </>
            )}
          </button>

          {/* Toggle for Email & Password Sign-In */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setShowEmailLogin((v) => !v);
                setAuthError('');
              }}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{showEmailLogin ? 'Hide Email Sign-In' : 'Sign in with Email & Password'}</span>
            </button>
          </div>

          {showEmailLogin && (
            <form onSubmit={handleEmailSignIn} className="space-y-3 pt-1 border-t border-slate-100">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm transition-all disabled:opacity-60"
              >
                {isLoggingIn ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}

          {authError && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700 text-center">
              {authError}
            </div>
          )}

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-[11px] uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Instant Desktop Sync</span>
            </div>
            <p>Purchased minutes sync automatically with your desktop app balance.</p>
          </div>

          <div className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1">
            <Lock className="w-3 h-3" />
            <span>Protected by Supabase Auth &amp; Google OAuth 2.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
