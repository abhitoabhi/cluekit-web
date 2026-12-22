import React from 'react';
import { ShieldCheck, EyeOff, Mic, Sparkles, ArrowRight, Zap, Download, CheckCircle2, Users } from 'lucide-react';

export default function HeroSection({ onDownload, onOpenPayments }) {
  return (
    <section className="relative pt-14 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-white via-[#f8fafc] to-[#f1f5f9] bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Top Floating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium shadow-sm mb-8">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="font-semibold text-slate-900">100% Screen-Share Invisible</span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span className="text-slate-500">Works on Zoom, Teams, Meet &amp; OBS</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.14]">
          Your <span className="text-gradient">Invisible AI Copilot</span> for Live Technical Interviews
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
          ClueKit listens to system audio &amp; mic in real time, analyzes interviewer questions with your resume context, and displays instant answers on a discreet overlay only you can see.
        </p>

        {/* Highlight Banner */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-700">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <EyeOff className="w-4 h-4 text-blue-600" />
            <span>Invisible to Screen Recorders</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <Mic className="w-4 h-4 text-emerald-600" />
            <span>Deepgram STT Audio Loopback</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="font-bold text-slate-900">₹10 / Minute</span>
            <span className="text-xs text-slate-500">(Pay as you talk)</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onDownload}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg shadow-blue-600/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2.5 active:scale-95 group"
          >
            <Download className="w-5 h-5 text-blue-100" />
            <span>Download Free App (5 Mins Free)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenPayments}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base border border-slate-300 shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Buy Interview Credits (From ₹99)</span>
          </button>
        </div>

        {/* Social Proof Pill */}
        <div className="mt-6 flex items-center justify-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-50/90 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-medium shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <Users className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              Used by <strong className="font-bold text-slate-900">240+ students</strong> for campus placements &amp; live interviews
            </span>
          </div>
        </div>

        {/* Quick Trust Highlights */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-5 text-left max-w-4xl mx-auto">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-slate-900">Hardware Protection</div>
              <div className="text-xs text-slate-500">Windows WDA &amp; macOS NSWindow API</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-slate-900">Hotkey Trigger</div>
              <div className="text-xs text-slate-500">Press <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] text-slate-700 font-mono">Ctrl+Shift+Enter</kbd></div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-slate-900">Resume Context</div>
              <div className="text-xs text-slate-500">Tailors answers to your projects &amp; stack</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-slate-900">No Monthly Lock-in</div>
              <div className="text-xs text-slate-500">Credits never expire; pay per second</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
