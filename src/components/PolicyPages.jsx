import React from 'react';
import { ArrowLeft, Shield, FileText, RefreshCw, Mail, Download, CheckCircle2, Clock } from 'lucide-react';

export default function PolicyPages({ page, onBack, onOpenPayments, onDownload }) {
  const content = {
    terms: {
      icon: FileText,
      title: 'Terms & Conditions',
      subtitle: 'Effective Date: January 2026',
      sections: [
        {
          heading: '1. Service Overview',
          body: 'ClueKit AI provides a desktop interview preparation and real-time AI copilot software application billed on a prepaid per-minute credit basis.',
        },
        {
          heading: '2. Prepaid Credits, Pricing & Digital Delivery',
          body: 'Credits are sold in prepaid minute packs (30, 60, 120, or 300 minutes) starting at ₹10 per minute (all prices displayed in INR). Upon successful payment verification via Razorpay, credits are delivered digitally and instantaneously to your account — there is no physical shipping.',
        },
        {
          heading: '3. Account Usage & Acceptable Conduct',
          body: 'Your account is for individual use only. Attempting to bypass credit metering, reverse-engineer the software, automate abuse, or share credentials across multiple users is prohibited.',
        },
        {
          heading: '4. Governing Law & Jurisdiction',
          body: 'These terms are governed by and construed in accordance with the laws of India, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.',
        },
      ],
    },
    privacy: {
      icon: Shield,
      title: 'Privacy Policy (DPDP Act 2023 Compliant)',
      subtitle: 'Effective Date: January 2026 | India Digital Personal Data Protection Act, 2023',
      sections: [
        {
          heading: '1. Data Fiduciary & Information Collected',
          body: 'ClueKit AI acts as the Data Fiduciary for your account information. When you sign in with Google via Supabase Auth, we collect your name, email address, and profile avatar solely for authentication and credit balance synchronization across web and desktop.',
        },
        {
          heading: '2. Purpose Limitation & Audio/Screen Processing',
          body: 'Audio streams, optional resume context, and optional screenshots sent during an active session are processed in-memory to generate real-time interview responses. We do not sell, rent, or trade your personal data to third-party advertisers or data brokers.',
        },
        {
          heading: '3. Payment Security (PCI-DSS)',
          body: 'All payments are processed securely by Razorpay. ClueKit AI never accesses or stores your credit/debit card numbers, CVV, UPI PIN, or netbanking credentials.',
        },
        {
          heading: '4. Your Rights Under India DPDP Act, 2023',
          body: 'As a Data Principal, you have the right to: (a) access a summary of your personal data, (b) request correction or updating of inaccurate data, (c) withdraw consent and request complete erasure/deletion of your account and data, and (d) nominate an individual to exercise rights on your behalf. Email support@cluekit.in to exercise any of these rights.',
        },
        {
          heading: '5. Grievance Officer (IT Rules 2021 & DPDP Act 2023)',
          body: 'Grievance Officer: ClueKit Support Team | Email: support@cluekit.in | Response Time: All privacy and data grievances are acknowledged within 48 hours and resolved within 15 days.',
        },
      ],
    },
    refund: {
      icon: RefreshCw,
      title: 'Refund & Cancellation Policy',
      subtitle: 'Transparent, hassle-free prepaid credit refunds',
      sections: [
        {
          heading: '1. Cancellation Policy (No Auto-Renewals)',
          body: 'ClueKit AI uses one-time prepaid credit packs with zero recurring subscriptions or auto-debits, so you never need to cancel a subscription. Unused credits remain in your wallet with no expiration.',
        },
        {
          heading: '2. Failed or Duplicate Transactions',
          body: 'If your bank account or UPI is debited for a failed or duplicate transaction, Razorpay automatically refunds the full amount to your original payment method within 5–7 business days.',
        },
        {
          heading: '3. Unused Credit Refund Eligibility & Timeline',
          body: 'Unused credit packs purchased within the last 7 days are eligible for a full refund if technical issues prevented you from using the ClueKit Desktop app. Email support@cluekit.in with your registered email and Razorpay Order ID. Approved refunds are processed within 5–7 business days to your original payment source.',
        },
      ],
    },
    contact: {
      icon: Mail,
      title: 'Contact Us',
      subtitle: 'We typically respond within 24 hours',
      sections: [
        {
          heading: 'Customer, Billing & Grievance Support',
          body: 'Support Email: support@cluekit.in | Operating Hours: Monday – Saturday, 10:00 AM – 7:00 PM IST | Operating Country: India.',
        },
        {
          heading: 'Payment Verification & Refund Help',
          body: 'If you completed a Razorpay payment and have not received credits within 2 minutes, or wish to request an eligible refund or DPDP data deletion, please email support@cluekit.in with your registered Google email and Razorpay Order ID.',
        },
      ],
    },
    download: {
      icon: Download,
      title: 'Download ClueKit Desktop App',
      subtitle: 'Lightweight, screen-share invisible overlay for Windows & macOS',
      sections: [
        {
          heading: 'Step 1: Install the Desktop App',
          body: 'Download the ClueKit Desktop installer for Windows 10/11 (.exe) or macOS 12+ (.dmg) and launch it.',
        },
        {
          heading: 'Step 2: Sign In with the Same Google Account',
          body: 'Click "Login with Google" inside the desktop app. Your web-purchased credits sync automatically.',
        },
        {
          heading: 'Step 3: Start Your Session',
          body: 'Add your target company & role description, then click Start Interview. Credits drain only while the session is active.',
        },
      ],
    },
  };

  const current = content[page] || content.terms;
  const Icon = current.icon;

  return (
    <section className="py-14 bg-slate-50 min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{current.title}</h1>
              <p className="text-xs text-slate-500">{current.subtitle}</p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {current.sections.map((sec, idx) => (
              <div key={idx} className="pb-5 border-b border-slate-100 last:border-b-0 last:pb-0">
                <h2 className="text-base font-bold text-slate-900 mb-1.5">{sec.heading}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          {page === 'download' && (
            <div className="mt-8 pt-6 border-t border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={import.meta.env.VITE_DOWNLOAD_WIN_URL || 'https://github.com/abhitoabhi/cluekit-electron/releases/latest/download/ClueKit-AI-Setup-0.1.0.exe'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download for Windows (.exe)</span>
                </a>
                <a
                  href={import.meta.env.VITE_DOWNLOAD_MAC_URL || 'https://github.com/abhitoabhi/cluekit-electron/releases/latest/download/ClueKit-AI-0.1.0-arm64.dmg'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download for macOS (.dmg)</span>
                </a>
                <button
                  onClick={onOpenPayments}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Buy Credits First</span>
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
                <strong>First-time install note:</strong>{' '}
                On Windows, if SmartScreen shows <em>&ldquo;Windows protected your PC&rdquo;</em>, click{' '}
                <strong>More info &rarr; Run anyway</strong>. On macOS, <strong>Right-click the app &rarr; Open</strong> on first launch.
              </div>
            </div>
          )}

          {page === 'contact' && (
            <div className="mt-8 p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-center gap-3 text-xs text-blue-900">
              <Clock className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Direct support email: <strong>support@cluekit.in</strong> — Mon to Sat, 10 AM – 7 PM IST.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
