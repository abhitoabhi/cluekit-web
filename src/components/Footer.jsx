import React from 'react';
import { EyeOff, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-white border-t border-slate-200 pt-12 pb-8 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-200">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white">
                <EyeOff className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-slate-900 tracking-tight">
                ClueKit<span className="text-blue-600">.ai</span>
              </span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">
              Screen-share invisible AI copilot for live technical interviews and coding assessments.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-emerald-700 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Product */}
          <div>
            <div className="font-bold text-slate-800 uppercase tracking-wider font-mono mb-3 text-[11px]">Product</div>
            <ul className="space-y-2">
              <li><a href="#how-it-works" onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors">How it Works</a></li>
              <li><a href="#features" onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors">Features</a></li>
              <li><a href="#testimonials" onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors">Testimonials</a></li>
              <li><button onClick={() => onNavigate('download')} className="hover:text-blue-600 transition-colors text-left">Download Desktop App</button></li>
            </ul>
          </div>

          {/* Billing */}
          <div>
            <div className="font-bold text-slate-800 uppercase tracking-wider font-mono mb-3 text-[11px]">Wallet &amp; Billing</div>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('payments')} className="hover:text-blue-600 transition-colors text-left">Buy Interview Credits</button></li>
              <li><a href="#pricing" onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors">Pricing (₹10/min)</a></li>
              <li><a href="#faq" onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors">Billing FAQ</a></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-blue-600 transition-colors text-left">Contact Support</button></li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <div className="font-bold text-slate-800 uppercase tracking-wider font-mono mb-3 text-[11px]">Legal &amp; Policies</div>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('terms')} className="hover:text-blue-600 transition-colors text-left">Terms &amp; Conditions</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-blue-600 transition-colors text-left">Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('refund')} className="hover:text-blue-600 transition-colors text-left">Refund &amp; Cancellation Policy</button></li>
              <li className="flex items-center gap-1.5 text-slate-600 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Razorpay Verified Checkout</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>© {new Date().getFullYear()} ClueKit AI. All rights reserved. Instant digital credit delivery.</div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>DPDP Act 2023 Compliant</span>
            <span>·</span>
            <span>Grievance &amp; Support: support@cluekit.ai</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
