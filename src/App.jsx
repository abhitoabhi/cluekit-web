import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import LiveCopilotDemo from './components/LiveCopilotDemo';
import FeaturesSection from './components/FeaturesSection';
import HowItWorks from './components/HowItWorks';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import PaymentsUI from './components/PaymentsUI';
import PolicyPages from './components/PolicyPages';
import GoogleAuthModal from './components/GoogleAuthModal';
import Footer from './components/Footer';
import CookieConsentBanner from './components/CookieConsentBanner';
import { supabase } from './lib/supabase';
import { fetchUserCredits } from './lib/api';

const PAGE_PATHS = {
  home: '/',
  payments: '/credits',
  terms: '/terms',
  privacy: '/privacy',
  refund: '/refund-policy',
  contact: '/contact',
  download: '/download',
};

const PAGE_TITLES = {
  home: 'ClueKit AI - Invisible AI Copilot for Live Interviews & Meetings',
  payments: 'Buy Interview Credits | ClueKit AI',
  terms: 'Terms & Conditions | ClueKit AI',
  privacy: 'Privacy Policy (DPDP Act 2023) | ClueKit AI',
  refund: 'Refund & Cancellation Policy | ClueKit AI',
  contact: 'Contact & Grievance Support | ClueKit AI',
  download: 'Download ClueKit Desktop App | ClueKit AI',
};

function getInitialPage() {
  const p = window.location.pathname;
  if (p === '/credits' || p === '/payments' || p === '/checkout') return 'payments';
  if (p === '/terms') return 'terms';
  if (p === '/privacy') return 'privacy';
  if (p === '/refund-policy') return 'refund';
  if (p === '/contact') return 'contact';
  if (p === '/download') return 'download';
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(null);

  const navigateTo = useCallback((page) => {
    setActivePage(page);
    const targetPath = PAGE_PATHS[page] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const formatAndSyncUser = useCallback(async (supabaseUser) => {
    if (!supabaseUser) {
      setUser(null);
      return;
    }
    const baseUser = {
      id: supabaseUser.id,
      name:
        supabaseUser.user_metadata?.full_name ||
        supabaseUser.user_metadata?.name ||
        supabaseUser.email?.split('@')[0] ||
        'User',
      email: supabaseUser.email,
      avatar: supabaseUser.user_metadata?.avatar_url || supabaseUser.user_metadata?.picture || '',
    };
    setUser((prev) => ({
      ...baseUser,
      // Preserve existing minutes across tab-focus / token-refresh events so it never flashes 0
      minutes: prev && prev.id === supabaseUser.id ? prev.minutes : null,
    }));

    const creditData = await fetchUserCredits(supabaseUser.id, supabaseUser.email);
    setUser((prev) =>
      prev && prev.id === supabaseUser.id
        ? { ...prev, minutes: creditData?.remaining_minutes ?? prev.minutes ?? 0 }
        : prev
    );
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || PAGE_TITLES.home;
  }, [activePage]);

  useEffect(() => {
    const onPopState = () => setActivePage(getInitialPage());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      formatAndSyncUser(session?.user || null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      formatAndSyncUser(session?.user || null);
    });

    return () => subscription?.unsubscribe();
  }, [formatAndSyncUser]);

  const handleGoogleSignIn = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + (PAGE_PATHS[activePage] || '/'),
        },
      });
      if (error) {
        alert(`Google Sign-In failed: ${error.message}`);
      }
    } catch (err) {
      console.error('Unexpected auth error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      if (activePage === 'payments') navigateTo('home');
    } catch (err) {
      console.error('Unexpected logout error:', err);
    }
  };

  const handleUserMinutesChange = (updater) => {
    setUser((prev) => {
      if (!prev) return null;
      const newMins = typeof updater === 'function' ? updater(prev.minutes) : updater;
      return { ...prev, minutes: newMins };
    });
  };

  const handleSelectPack = (mins, price) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    setSelectedPreset({ minutes: mins, price });
    navigateTo('payments');
  };

  const handleDownload = () => {
    navigateTo('download');
  };

  const isPolicyPage = ['terms', 'privacy', 'refund', 'contact', 'download'].includes(activePage);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 font-sans">
      <Navbar
        activePage={activePage}
        setActivePage={navigateTo}
        user={user}
        onGoogleSignIn={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection
              user={user}
              onOpenPayments={() => {
                if (!user) setIsAuthModalOpen(true);
                else navigateTo('payments');
              }}
              onOpenDemo={() => {
                const el = document.getElementById('demo');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <LiveCopilotDemo />
            <FeaturesSection />
            <HowItWorks onDownload={handleDownload} />
            <PricingSection onSelectPack={handleSelectPack} />
            <TestimonialsSection />
            <FAQSection />
          </>
        )}

        {activePage === 'payments' && (
          <PaymentsUI
            user={user}
            onOpenLogin={() => setIsAuthModalOpen(true)}
            onLogout={handleLogout}
            userMinutes={user ? user.minutes : 0}
            setUserMinutes={handleUserMinutesChange}
            selectedPreset={selectedPreset}
          />
        )}

        {isPolicyPage && (
          <PolicyPages
            page={activePage}
            onBack={() => navigateTo('home')}
            onOpenPayments={() => navigateTo('payments')}
            onDownload={() => {
              const url =
                import.meta.env.VITE_DOWNLOAD_WIN_URL ||
                'https://github.com/abhitoabhi/cluekit-electron/releases/latest/download/ClueKit-AI-Setup-0.1.0.exe';
              window.open(url, '_blank', 'noopener,noreferrer');
            }}
          />
        )}
      </main>

      <GoogleAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onGoogleSignIn={handleGoogleSignIn}
      />

      <Footer onNavigate={navigateTo} />

      <CookieConsentBanner onOpenPrivacy={() => navigateTo('privacy')} />
    </div>
  );
}
