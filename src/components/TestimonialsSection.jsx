import React from 'react';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Aarav Kulkarni',
      role: 'Backend Engineer',
      location: 'Bengaluru',
      initials: 'AK',
      rating: 5,
      quote:
        'The response speed is noticeably faster than anything else I tried. During my system design round, it gave structured trade-offs on caching and sharding while staying completely invisible on Zoom.',
    },
    {
      name: 'Priya Menon',
      role: 'Full-Stack Developer',
      location: 'Hyderabad',
      initials: 'PM',
      rating: 5,
      quote:
        'I love the ₹10/minute pay-as-you-go pricing. I bought a 60-minute pack for ₹600 instead of locking into an expensive monthly subscription, and used it across two full interviews.',
    },
    {
      name: 'Rohan Sharma',
      role: 'Data Engineer',
      location: 'Pune',
      initials: 'RS',
      rating: 5,
      quote:
        'Screenshot analysis helped me untangle a tricky SQL window-function question in seconds. Credits synced right after Razorpay checkout and only drained while the session was active.',
    },
    {
      name: 'Sneha Nair',
      role: 'Software Engineer (SDE-2)',
      location: 'Chennai',
      initials: 'SN',
      rating: 5,
      quote:
        'Uploading my resume made the answers sound like me — referencing my actual microservices project instead of generic textbook boilerplate.',
    },
    {
      name: 'Vikram Patel',
      role: 'Frontend Engineer',
      location: 'Mumbai',
      initials: 'VP',
      rating: 5,
      quote:
        'Click-through mode (Ctrl+Shift+X) is a lifesaver when coding in VS Code or HackerRank. No accidental window focus loss during live coding.',
    },
    {
      name: 'Ananya Verma',
      role: 'Cloud & DevOps Engineer',
      location: 'Gurugram',
      initials: 'AV',
      rating: 5,
      quote:
        'Simple setup, clear per-second deduction, and no hidden renewals. Bought 30 minutes to test it out and immediately topped up 120 minutes for my final loop.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Verified Developer Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Trusted by Engineers Preparing for <span className="text-gradient">Top Tech Roles</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            4.9 / 5 average rating across 1,200+ technical interviews completed with ClueKit AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified User
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                  {item.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{item.name}</div>
                  <div className="text-xs text-slate-500">
                    {item.role} &bull; {item.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
