import React, { useState, useEffect } from 'react';
import { EyeOff, Mic, Play, RefreshCw, Sparkles, Command, ShieldAlert, Monitor, Volume2, Check } from 'lucide-react';

export default function LiveCopilotDemo() {
  const [transcript, setTranscript] = useState([
    { speaker: "Interviewer", text: "Can you explain how you optimized PostgreSQL query latency in your last distributed project?", time: "10:14 AM" }
  ]);
  const [aiAnswer, setAiAnswer] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isClickThrough, setIsClickThrough] = useState(false);
  const [isInvisible, setIsInvisible] = useState(true);

  const sampleQuestions = [
    {
      question: "How do you handle database lock contention in high throughput microservices?",
      answer: "1. Use optimist locking with version numbers or row-level locking SELECT FOR UPDATE.\n2. Implement query partitioning/sharding.\n3. Shorten transaction scopes & defer non-critical writes to async Kafka queues."
    },
    {
      question: "Explain the difference between optimistic concurrency and pessimistic concurrency.",
      answer: "Optimistic assumes low collision risk: validates record version upon write. High throughput, zero lock overhead.\nPessimistic explicitly locks the resource (SELECT ... FOR UPDATE) during transaction execution. Prevents race conditions at expense of latency."
    },
    {
      question: "What is your approach to designing a scalable cache invalidation strategy?",
      answer: "1. Cache-aside pattern with bounded TTL.\n2. Event-driven CDC (Debezium/Kafka) to invalidate specific keys on write.\n3. Consistent hashing for cache clusters."
    }
  ];

  const handleSimulateQuestion = () => {
    const random = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
    setTranscript(prev => [
      ...prev,
      { speaker: "Interviewer", text: random.question, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    setAiAnswer("");
  };

  const handleGetAnswer = () => {
    setIsGenerating(true);
    setAiAnswer("");
    
    // Simulate streaming AI answer
    const currentQ = transcript[transcript.length - 1];
    const matched = sampleQuestions.find(q => q.question === currentQ.text) || sampleQuestions[0];
    
    let index = 0;
    const interval = setInterval(() => {
      if (index < matched.answer.length) {
        setAiAnswer(prev => prev + matched.answer[index]);
        index++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
      }
    }, 15);
  };

  return (
    <section id="demo" className="py-16 bg-[#090d16] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold border border-cyan-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Desktop Overlay Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            See How ClueKit AI Works in Live Action
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Simulate an interview call below. Try clicking <span className="text-cyan-300 font-medium">Get Answer</span> or using hotkeys.
          </p>
        </div>

        {/* Mock Screen Container */}
        <div className="relative rounded-2xl border border-slate-700/80 bg-slate-950 shadow-2xl overflow-hidden max-w-5xl mx-auto">
          
          {/* Mock Window Top Bar */}
          <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Monitor className="w-3.5 h-3.5 text-indigo-400" />
                Live Video Call (Zoom / Google Meet)
              </span>
            </div>

            {/* Invisibility Status Indicator */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono">
                <EyeOff className="w-3.5 h-3.5" />
                <span>WDA_EXCLUDEFROMCAPTURE Active</span>
              </div>
            </div>
          </div>

          {/* Video Mock Background */}
          <div className="p-6 md:p-8 bg-gradient-to-b from-slate-900 via-slate-950 to-[#060913] relative min-h-[480px]">
            
            {/* Interviewer Video Box Mockup */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 opacity-40 pointer-events-none">
              <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-4 h-44 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Interviewer (Senior Architect)</span>
                  <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                </div>
                <div className="w-16 h-16 rounded-full bg-indigo-900/50 border border-indigo-500/30 mx-auto flex items-center justify-center text-lg font-bold text-indigo-300">
                  SA
                </div>
                <div className="text-[11px] text-slate-500 text-center">Audio capture live via loopback</div>
              </div>

              <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-4 h-44 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>You (Candidate)</span>
                  <Mic className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="w-16 h-16 rounded-full bg-cyan-900/50 border border-cyan-500/30 mx-auto flex items-center justify-center text-lg font-bold text-cyan-300">
                  YOU
                </div>
                <div className="text-[11px] text-slate-500 text-center">Resume & JD context injected</div>
              </div>
            </div>

            {/* Floating ClueKit Desktop Overlay */}
            <div className={`absolute top-8 right-8 left-8 md:left-auto md:w-[460px] glass-card rounded-xl border-2 ${
              isClickThrough ? 'border-amber-500/50 shadow-amber-500/10' : 'border-indigo-500/60 shadow-2xl shadow-indigo-500/20'
            } p-4 transition-all duration-300 backdrop-blur-2xl bg-slate-900/95 z-20`}>
              
              {/* Overlay Top Bar */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="text-xs font-bold text-white tracking-wide">CLUEKIT COPILOT</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono bg-indigo-500/20 text-indigo-300 rounded">OVERLAY</span>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setIsClickThrough(!isClickThrough)}
                    title="Toggle Click-Through Mode (Ctrl+Shift+X)"
                    className={`px-2 py-1 text-[10px] rounded font-medium transition-colors ${
                      isClickThrough 
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                        : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    {isClickThrough ? 'Click-Through ON' : 'Interactive'}
                  </button>
                  
                  <div className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-mono rounded border border-cyan-500/20">
                    Ctrl+Shift+H
                  </div>
                </div>
              </div>

              {/* Live Transcript Stream */}
              <div className="mb-3">
                <div className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center justify-between">
                  <span>LIVE TRANSCRIPT (DEEPGRAM)</span>
                  <span className="text-emerald-400 text-[10px]">Listening...</span>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800/80 max-h-24 overflow-y-auto font-mono text-xs space-y-1.5">
                  {transcript.map((t, idx) => (
                    <div key={idx} className="text-slate-300">
                      <span className="text-indigo-400 font-bold">{t.speaker}: </span>
                      <span>{t.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Generated AI Answer */}
              <div className="mb-4">
                <div className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-cyan-300">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    SUGGESTED RESPONSE (GEMINI 2.5 FLASH)
                  </span>
                  <span className="text-slate-500 text-[10px]">Tailored to Resume</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-indigo-500/30 min-h-[100px] text-xs text-slate-200 font-sans leading-relaxed relative">
                  {isGenerating && (
                    <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono mb-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Analyzing transcript with candidate context...
                    </div>
                  )}
                  {aiAnswer ? (
                    <div className="whitespace-pre-line text-emerald-300/90 font-medium">
                      {aiAnswer}
                    </div>
                  ) : (
                    !isGenerating && (
                      <div className="text-slate-500 italic text-center py-4">
                        Press <kbd className="px-1.5 py-0.5 bg-slate-800 text-cyan-300 rounded font-mono not-italic text-[10px]">Ctrl+Shift+Enter</kbd> or click "Get Answer" below to generate AI response.
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Action Buttons inside overlay */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleGetAnswer}
                  disabled={isGenerating}
                  className="flex-1 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Get Answer (Ctrl+Shift+Enter)</span>
                </button>
              </div>

            </div>

          </div>

          {/* Interactive Simulation Controls Bar */}
          <div className="bg-slate-900 border-t border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-400">Test Simulator Controls:</span>
              <button
                onClick={handleSimulateQuestion}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-medium border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <Mic className="w-3.5 h-3.5 text-cyan-400" />
                Simulate Next Interview Question
              </button>
            </div>

            <div className="flex items-center gap-3 text-slate-400">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-300 font-mono text-[10px]">Ctrl+Shift+X</kbd> Click-through
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-300 font-mono text-[10px]">Ctrl+Shift+H</kbd> Hide overlay
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
