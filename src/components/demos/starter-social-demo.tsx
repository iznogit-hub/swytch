"use client";

import React from "react";
import { Megaphone, CheckCircle2, ArrowRight, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StarterSocialDemo() {
  return (
    <div className="min-h-screen bg-[#0A0A14] text-white font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.2),transparent_60%)] pointer-events-none" />
        
        <div className="max-w-5xl w-full relative z-10 text-center space-y-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-indigo-900/40 border border-indigo-500/40 text-indigo-300 rounded-full text-[10px] font-black uppercase tracking-widest shadow-inner">
            <Megaphone size={16} /> Growth Protocol // Level 1
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-black tracking-tighter uppercase leading-[0.95]">
            Social Media Pe <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500 italic">Halla Machao.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-indigo-100/70 max-w-2xl mx-auto font-medium leading-relaxed">
            Daily posting ka stress khatam. Hum aapke Instagram aur Facebook ke liye premium designs aur reels banayenge, taaki aap sirf apna business badhane pe focus kar sako.
          </p>

          <div className="bg-[#121220]/80 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-[2.5rem] max-w-3xl mx-auto mt-12 text-left shadow-[0_0_50px_-15px_rgba(99,102,241,0.3)]">
            <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
              <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-xl flex items-center justify-center text-white"><Instagram size={24} /></div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">Is Package Mein Kya Milega?</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                "8 High-Quality Custom Posts (Reels/Statics)",
                "Profile Optimization (Bio & Highlights)",
                "Relevant Hashtag & Trend Strategy",
                "Monthly Performance Analytics",
                "Dedicated WhatsApp Support",
                "FREE Custom Website Setup"
              ].map((feat, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-indigo-400 shrink-0 mt-0.5" /> 
                  <span className="text-sm font-bold text-zinc-300 leading-snug">{feat}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-black/50 border border-indigo-500/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
               <div>
                 <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-black mb-1">Monthly Retainer Fee</div>
                 <div className="text-4xl font-black text-white tracking-tighter">₹3,999</div>
               </div>
               <button className="w-full sm:w-auto h-14 px-8 bg-indigo-500 hover:bg-white text-black font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] flex items-center justify-center gap-3">
                 SUBSCRIBE NOW <ArrowRight size={18} />
               </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}