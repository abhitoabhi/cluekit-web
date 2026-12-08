import React from 'react';
import { Download, Upload, PlayCircle, Key, CheckCircle } from 'lucide-react';

export default function HowItWorks({ onDownload }) {
  const steps = [
    {
      num: '01',
      icon: Download,
      title: 'Download & Install Desktop App',
      desc: 'Get the lightweight desktop app for Windows or macOS. Takes 30 seconds with zero virtual audio driver setup.',
    },
    {
      num: '02',
      icon: Upload,
      title: 'Add Resume & Job Context',
      desc: 'Paste your target role description and optional resume. ClueKit tailors every answer to your background.',
    },
    {
      num: '03',
      icon: PlayCircle,
      title: 'Join Your Call & Start Listening',
      desc: 'Launch Zoom, Meet, or Teams. Click Start Interview — screen-share invisibility activates automatically.',
    },
    {
      num: '04',
      icon: Key,
      title: 'Get Instant Answers & Solutions',
      desc: 'Click Answer or press Ctrl+Shift+Enter whenever you need structured talking points or code.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200 mb-3">
            <span>Simple 4-Step Setup</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            How ClueKit Works in <span className="text-gradient">Under 2 Minutes</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            No complex setup required. Sign in, top up minutes, and launch your desktop copilot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-blue-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-black text-blue-600/30 font-mono">{step.num}</span>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Instant Setup</span>
                </div>
              </div>
            );
          })}
        </div>

        <div id="download-app" className="mt-14 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-1">
              Ready to try ClueKit Desktop?
            </h3>
            <p className="text-sm text-slate-600 max-w-xl">
              Download ClueKit for Windows &amp; macOS. Sign in with Google and pay only ₹10/min when you need credits.
            </p>
          </div>

          <button
            onClick={onDownload}
            className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm flex items-center gap-2 transition-all active:scale-95 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download ClueKit (.exe / .dmg)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
