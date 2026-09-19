'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LeadCaptureWidgetProps {
  namePrimary: string;
  nameSecondary: string;
  themeModifier: string;
}

export function LeadCaptureWidget({ namePrimary, nameSecondary, themeModifier }: LeadCaptureWidgetProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // In production, send to /api/capture-lead (Redis Queue)
    }
  };

  if (submitted) {
    return (
      <div className="w-full max-w-2xl mx-auto p-8 bg-zinc-900/50 border border-emerald-500/30 rounded-2xl text-center">
        <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Reading Unlocked</h3>
        <p className="text-zinc-400">Check your inbox for your deep dive into {namePrimary} and {nameSecondary}.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6 md:p-8 bg-gradient-to-b from-[#111115] to-black border border-zinc-800 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-600 via-sky-500 to-violet-600"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400">
          <Sparkles className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-extrabold text-white">Unlock Your Final Insight</h3>
      </div>

      <p className="text-zinc-300 mb-8 leading-relaxed">
        Want a deeper, personalized reading on how <span className="text-sky-400 font-semibold">{namePrimary}</span> and <span className="text-sky-400 font-semibold">{nameSecondary}</span> affect your <strong className="text-white">{themeModifier}</strong>? Draw your final card and receive a full AI analysis straight to your inbox.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input 
          type="email" 
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address..."
          className="flex-1 bg-black/40 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
        />
        <button 
          type="submit"
          className="bg-white text-black hover:bg-zinc-200 font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
        >
          Draw Final Card <ArrowRight className="w-4 h-4" />
        </button>
      </form>
      
      <p className="text-xs text-zinc-600 text-center mt-4">
        100% Free. Unsubscribe at any time. We respect your privacy.
      </p>
    </div>
  );
}
