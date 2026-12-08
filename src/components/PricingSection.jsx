import React from 'react';
import { Zap, Check, Shield, CreditCard, Sparkles, Gift } from 'lucide-react';

export default function PricingSection({ onSelectPack }) {
  const packs = [
    {
      name: 'Trial Pack',
      minutes: 10,
      price: 99,
      originalPrice: 199,
      perMin: '₹9.90',
      popular: false,
      tag: '50% OFF • Try Live',
      features: [
        '10 Minutes Live Copilot Time',
        'Low-risk starter to test live',
        'Deepgram Real-Time Audio STT',
        'Python & Java Code Solutions',
        'Credits Never Expire',
      ],
    },
    {
      name: 'Starter Pack',
      minutes: 30,
      price: 249,
      originalPrice: 499,
      perMin: '₹8.30',
      popular: false,
      tag: '50% OFF • Save 16%',
      features: [
        '30 Minutes Live Copilot Time',
        'Everything in Trial Pack',
        'Resume & Role Context Tailoring',
        'Fast Gemini Streaming Answers',
        'Credits Never Expire',
      ],
    },
    {
      name: 'Pro Pack',
      minutes: 60,
      price: 449,
      originalPrice: 899,
      perMin: '₹7.48',
      popular: true,
      tag: 'Most Popular • 50% OFF',
      features: [
        '60 Minutes Live Copilot Time',
        'Full 1-Hour Technical Interview',
        'Screenshot & Vision Solver',
        'Priority Answer Streaming',
        'Instant Razorpay Top-up',
      ],
    },
    {
      name: 'Season Pass',
      minutes: 150,
      price: 999,
      originalPrice: 1999,
      perMin: '₹6.66',
      popular: false,
      tag: 'Best Value • Save 33%',
      features: [
        '150 Minutes Live Copilot Time',
        '3–5 Full Interview Rounds',
        'All Vision & Audio Features',
        'Desktop & Web Sync',
        'Priority Email Support',
      ],
    },
  ];

  const competitors = [
    {
      name: 'ClueKit AI',
      highlight: true,
      price: 'From ₹99 (~$1.15)',
      billing: 'Pay-as-you-go (No expiry)',
      freeTrial: '5 Free Mins on Sign-Up',
      features: 'Live Audio + Screen-Share Invisible + Code/Vision',
    },
    {
      name: 'ParakeetAI',
      highlight: false,
      price: '$29.50 – $49 (₹2,500+)',
      billing: 'Upfront credit bundles',
      freeTrial: 'Limited / Paid',
      features: 'Interview Copilot',
    },
    {
      name: 'Cluely',
      highlight: false,
      price: '$20+/mo (₹1,700+/mo)',
      billing: 'Monthly subscription',
      freeTrial: 'Restricted free tier',
      features: 'Meeting / Interview Overlay',
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* New Year Offer Banner */}
        <div className="max-w-3xl mx-auto mb-8 p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 text-white shadow-md flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-xs sm:text-sm font-bold">
          <span className="inline-flex items-center gap-1.5 bg-white/20 px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> New Year Offer
          </span>
          <span>Flat 50% OFF all credit packs + 5 Free Trial Minutes on Google Sign-Up!</span>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 mb-3">
            <Gift className="w-4 h-4 text-emerald-600" />
            <span>5 Free Trial Minutes on Sign-Up &bull; Volume Discounts</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Starting at Just <span className="text-gradient-gold">₹99</span> — Up to 80% Cheaper
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            No monthly subscription traps. Pay once, use whenever your interview happens — credits never expire.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packs.map((pack, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 flex flex-col justify-between relative transition-all ${
                pack.popular
                  ? 'bg-white border-2 border-blue-600 shadow-lg shadow-blue-600/10'
                  : 'bg-slate-50/70 border border-slate-200 hover:border-blue-300 shadow-sm'
              }`}
            >
              {pack.tag && (
                <div
                  className={`absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm ${
                    pack.popular ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                  }`}
                >
                  {pack.tag}
                </div>
              )}

              <div>
                <div className="text-xs font-bold text-blue-600 uppercase tracking-wider font-mono mb-2">
                  {pack.name}
                </div>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-3xl font-black text-slate-900 font-mono">₹{pack.price}</span>
                  <span className="text-sm text-slate-400 line-through font-mono">₹{pack.originalPrice}</span>
                  <span className="text-slate-500 text-xs">/ {pack.minutes} Mins</span>
                </div>

                <div className="inline-block text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 mb-5 font-medium">
                  {pack.perMin} / Min &bull; No Expiry
                </div>

                <ul className="space-y-2.5 mb-7 text-sm text-slate-600">
                  {pack.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onSelectPack(pack.minutes, pack.price)}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 active:scale-95 ${
                  pack.popular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                    : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-300'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Buy {pack.minutes} Mins</span>
              </button>
            </div>
          ))}
        </div>

        {/* Competitor Price Comparison */}
        <div className="mt-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Why Pay ₹1,700–₹4,200 Elsewhere?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Compare ClueKit AI against popular interview &amp; voice tools.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                  <th className="py-3.5 px-5">Tool</th>
                  <th className="py-3.5 px-5">Starting Price</th>
                  <th className="py-3.5 px-5">Billing Model</th>
                  <th className="py-3.5 px-5">Free Trial</th>
                  <th className="py-3.5 px-5">What You Get</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {competitors.map((c, idx) => (
                  <tr
                    key={idx}
                    className={c.highlight ? 'bg-blue-50/70 font-semibold text-slate-900' : 'text-slate-600'}
                  >
                    <td className="py-3.5 px-5 font-bold flex items-center gap-2">
                      <span>{c.name}</span>
                      {c.highlight && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                          BEST VALUE
                        </span>
                      )}
                    </td>
                    <td className={`py-3.5 px-5 font-mono ${c.highlight ? 'text-emerald-700 font-extrabold' : ''}`}>
                      {c.price}
                    </td>
                    <td className="py-3.5 px-5">{c.billing}</td>
                    <td className="py-3.5 px-5">{c.freeTrial}</td>
                    <td className="py-3.5 px-5">{c.features}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-500">
          <Shield className="w-4 h-4 text-emerald-600" />
          <span>Secured by Razorpay &bull; UPI, Cards, NetBanking supported &bull; Instant Digital Delivery</span>
        </div>
      </div>
    </section>
  );
}
