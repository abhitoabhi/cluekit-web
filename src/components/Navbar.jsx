import React, { useState, useRef, useEffect } from 'react';
import { EyeOff, LogOut, CreditCard, Download, ChevronDown, Zap, History, Menu, X } from 'lucide-react';

export default function Navbar({ activePage, setActivePage, user, onGoogleSignIn, onLogout }) {
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfilePopup(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const userInitial = (user?.name || user?.email || 'U').trim().charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <button
          onClick={() => {
            setActivePage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <EyeOff className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                ClueKit<span className="text-blue-600"> AI</span>
              </span>
            </div>
            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">
              INTERVIEW COPILOT
            </p>
          </div>
        </button>

        {/* Center: Clean Light Pill Navbar */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => {
              setActivePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`px-4 py-2 rounded-full transition-all ${
              activePage === 'home'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Home
          </button>

          <a
            href="#pricing"
            onClick={() => setActivePage('home')}
            className="px-4 py-2 rounded-full text-slate-600 hover:text-slate-900 transition-all"
          >
            Pricing
          </a>

          <a
            href="#testimonials"
            onClick={() => setActivePage('home')}
            className="px-4 py-2 rounded-full text-slate-600 hover:text-slate-900 transition-all"
          >
            Testimonials
          </a>

          <a
            href="#faq"
            onClick={() => setActivePage('home')}
            className="px-4 py-2 rounded-full text-slate-600 hover:text-slate-900 transition-all"
          >
            FAQ
          </a>

          <button
            onClick={() => setActivePage('contact')}
            className={`px-4 py-2 rounded-full transition-all ${
              activePage === 'contact'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <button
                onClick={() => setActivePage('download')}
                className="hidden sm:flex px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold border border-slate-200 transition-all items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-slate-600" />
                <span>Download App</span>
              </button>

              <button
                onClick={onGoogleSignIn}
                className="px-3 sm:px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 active:scale-95"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="hidden xs:inline sm:inline">Sign In with Google</span>
                <span className="xs:hidden sm:hidden">Sign In</span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2.5 relative" ref={dropdownRef}>
              {/* Live Credits Badge */}
              <button
                onClick={() => setActivePage('payments')}
                title="Click to buy more credits"
                className={`px-3 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 transition-all ${
                  user.minutes === null
                    ? 'bg-slate-50 text-slate-500 border-slate-200'
                    : (user.minutes || 0) <= 0
                    ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{user.minutes === null ? '…' : `${user.minutes} min`}</span>
              </button>

              {/* Google-Style Account Avatar Button */}
              <button
                onClick={() => setShowProfilePopup((prev) => !prev)}
                aria-expanded={showProfilePopup}
                aria-haspopup="true"
                title={user.email || 'Account'}
                className="flex items-center gap-1.5 p-1 pr-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition-all focus:outline-none"
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-100"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 text-white font-bold text-sm flex items-center justify-center">
                    {userInitial}
                  </div>
                )}
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${showProfilePopup ? 'rotate-180' : ''}`} />
              </button>

              {/* Account Dropdown Menu */}
              {showProfilePopup && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50">
                  <div className="flex items-center gap-3 px-3 py-2.5 border-b border-slate-100 mb-1">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 text-white font-bold text-base flex items-center justify-center shrink-0">
                        {userInitial}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">{user.name}</div>
                      <div className="text-xs text-slate-500 truncate">{user.email}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setShowProfilePopup(false);
                      setActivePage('payments');
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <CreditCard className="w-4 h-4 text-blue-600" />
                      <span>Buy Credits</span>
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {user.minutes ?? 0}m
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfilePopup(false);
                      setActivePage('download');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <Download className="w-4 h-4 text-slate-500" />
                    <span>Download Desktop App</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfilePopup(false);
                      setActivePage('payments');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <History className="w-4 h-4 text-slate-500" />
                    <span>Billing &amp; Orders</span>
                  </button>

                  <div className="h-px bg-slate-100 my-1.5 mx-2" />

                  <button
                    onClick={() => {
                      setShowProfilePopup(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 text-sm font-semibold">
          <button
            onClick={() => { setActivePage('home'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100"
          >
            Home
          </button>
          <a
            href="#pricing"
            onClick={() => { setActivePage('home'); setMobileMenuOpen(false); }}
            className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100"
          >
            Pricing (₹10/min)
          </a>
          <a
            href="#testimonials"
            onClick={() => { setActivePage('home'); setMobileMenuOpen(false); }}
            className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100"
          >
            Testimonials
          </a>
          <a
            href="#faq"
            onClick={() => { setActivePage('home'); setMobileMenuOpen(false); }}
            className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100"
          >
            FAQ
          </a>
          <button
            onClick={() => { setActivePage('download'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100"
          >
            Download Desktop App
          </button>
          <button
            onClick={() => { setActivePage('contact'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100"
          >
            Contact Support
          </button>
        </div>
      )}
    </header>
  );
}
