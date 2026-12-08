import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

const STORAGE_KEY = 'cluekit_dpdp_consent_v1';

export default function CookieConsentBanner({ onOpenPrivacy }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function handleConsent(choice) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, timestamp: new Date().toISOString() })
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Data and Cookie Consent Notice"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-2xl p-4 sm:p-5 text-slate-700"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
          <span>Data &amp; Privacy Notice (DPDP Act 2023)</span>
        </div>
        <button
          onClick={() => handleConsent('essential')}
          aria-label="Dismiss notice"
          className="text-slate-400 hover:text-slate-700 p-0.5 rounded-lg"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed mt-2">
        We use essential cookies and local storage for Google Sign-In, credit balance syncing, and Razorpay checkout security. By continuing, you consent to processing as described in our{' '}
        <button
          onClick={() => {
            setVisible(false);
            onOpenPrivacy?.();
          }}
          className="text-blue-600 font-semibold underline hover:text-blue-700"
        >
          Privacy Policy
        </button>
        .
      </p>

      <div className="mt-3.5 flex flex-wrap items-center justify-end gap-2">
        <button
          onClick={() => handleConsent('essential')}
          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
        >
          Essential Only
        </button>
        <button
          onClick={() => handleConsent('accepted')}
          className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
        >
          Accept &amp; Continue
        </button>
      </div>
    </div>
  );
}
