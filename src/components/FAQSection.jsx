import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'Is ClueKit AI really invisible during screen sharing?',
      a: 'Yes! ClueKit uses OS-level window protection APIs (WDA_EXCLUDEFROMCAPTURE on Windows and NSWindowSharingNone on macOS). Zoom, Google Meet, Microsoft Teams, and screen recorders cannot capture the ClueKit window.',
    },
    {
      q: 'How does the ₹10 per minute billing work?',
      a: 'Billing is 100% pay-as-you-go based on active interview time. Credits never expire, so any unused balance stays in your account for future interviews.',
    },
    {
      q: 'How does ClueKit capture the interviewer’s audio?',
      a: 'ClueKit captures system loopback audio alongside your microphone and streams it via Deepgram WebSockets for sub-second live transcription without extra virtual audio drivers.',
    },
    {
      q: 'Can I customize answers with my own resume and experience?',
      a: 'Yes. In the desktop app, you can add your target company, role description, and optional resume so answers match your actual projects and stack.',
    },
    {
      q: 'What payment methods are accepted for credit recharge?',
      a: 'We support Razorpay Checkout with UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, and NetBanking. Credits are added immediately upon verification.',
    },
    {
      q: 'What if a payment fails or I close the browser mid-checkout?',
      a: 'Failed payments are never charged, and our Razorpay webhook automatically verifies captured payments even if your browser closes before returning.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 mb-3">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Everything you need to know about stealth invisibility, audio transcription, and ₹10/min billing.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-slate-50/70 rounded-xl border border-slate-200 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-slate-100/70 transition-colors"
                >
                  <span className="text-base font-bold text-slate-900 flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center p-5 bg-slate-50 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-600">
            Have more questions? Contact support at{' '}
            <a href="mailto:support@cluekit.in" className="text-blue-600 font-semibold hover:underline">
              support@cluekit.in
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
