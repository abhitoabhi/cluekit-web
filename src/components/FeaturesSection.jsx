import React from 'react';
import { EyeOff, Mic, FileText, Camera, Command, Clock } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: EyeOff,
      bg: 'bg-blue-50 border-blue-200 text-blue-600',
      title: '100% Screen-Share Invisible',
      badge: 'OS-Level Protection',
      description: 'Uses native Windows WDA_EXCLUDEFROMCAPTURE & macOS NSWindow protection. Zoom, Google Meet, Teams, or screen recorders never capture the ClueKit window.',
    },
    {
      icon: Mic,
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-600',
      title: 'Real-time System & Mic Audio',
      badge: 'Deepgram STT',
      description: 'Captures interviewer voice directly from system loopback audio combined with your mic, streaming sub-second transcriptions via Deepgram WebSockets.',
    },
    {
      icon: FileText,
      bg: 'bg-indigo-50 border-indigo-200 text-indigo-600',
      title: 'Resume & Candidate Context',
      badge: 'Personalized AI',
      description: 'Upload your resume and job description. ClueKit tailors AI answers using your exact projects, tech stack, and background so you sound authentic.',
    },
    {
      icon: Camera,
      bg: 'bg-teal-50 border-teal-200 text-teal-600',
      title: 'Vision & Screenshot Solver',
      badge: 'Gemini Vision',
      description: 'Stuck on a LeetCode problem, SQL query, or diagram on screen? Take a 1-click snapshot and receive structured code solutions instantly.',
    },
    {
      icon: Command,
      bg: 'bg-amber-50 border-amber-200 text-amber-600',
      title: 'Global Stealth Hotkeys',
      badge: 'Zero-Click Control',
      description: 'Trigger answers with Ctrl+Shift+Enter, toggle click-through with Ctrl+Shift+X, or hide/show the overlay instantly with Ctrl+Shift+H.',
    },
    {
      icon: Clock,
      bg: 'bg-rose-50 border-rose-200 text-rose-600',
      title: 'Fair ₹10 / Minute Billing',
      badge: 'Pay As You Go',
      description: 'No subscription fees or monthly traps. Time is deducted only while you are in an active meeting. Top up credits anytime via Razorpay.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered for <span className="text-gradient">Clarity &amp; Speed</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Every feature is built to give you fast, reliable support in live technical assessments without clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${feat.bg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {feat.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
