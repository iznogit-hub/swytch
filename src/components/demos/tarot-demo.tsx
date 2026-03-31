"use client";

import React from "react";
import { Moon, Star, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TarotDemo() {
  return (
    <div className="min-h-screen bg-[#090412] text-[#e9d5ff] font-serif selection:bg-purple-500 selection:text-white overflow-x-hidden">
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Mystical Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(147,51,234,0.15)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-900/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/4 right-[-10%] w-[400px] h-[400px] bg-fuchsia-900/10 blur-[100px] rounded-full pointer-events-none" />
        
        {/* Floating Stars Elements */}
        <Star className="absolute top-20 left-20 text-amber-200/40 animate-pulse" size={16} />
        <Star className="absolute top-40 right-32 text-amber-200/30 animate-pulse delay-300" size={12} />
        <Star className="absolute bottom-32 left-1/3 text-amber-200/50 animate-pulse delay-700" size={20} />

        <div className="max-w-4xl w-full text-center relative z-10 space-y-12">
          
          <div className="flex justify-center items-center gap-6 opacity-60">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-amber-200/50" />
            <Moon size={24} className="text-amber-200" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-amber-200/50" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-6xl md:text-[9rem] font-light tracking-[0.1em] uppercase leading-none italic text-transparent bg-clip-text bg-gradient-to-b from-amber-100 to-amber-600/60 pb-2">
              KOSMIC
            </h1>
            <h2 className="text-4xl md:text-6xl font-light tracking-[0.2em] uppercase leading-none text-purple-200">
              SOUL GUIDANCE
            </h2>
          </div>
          
          <p className="text-sm md:text-lg max-w-2xl mx-auto font-sans font-light tracking-wide text-purple-200/70 leading-relaxed italic border-x border-purple-900/30 px-8 py-4">
            "Aapke har sawaal ka jawaab sitaaron mein chhipa hai. Personal tarot readings, birth chart analysis, aur spiritual healing ek click door."
          </p>

          <div className="pt-8">
            <button className="h-16 px-12 bg-gradient-to-r from-purple-900/50 to-indigo-900/50 hover:from-purple-600 hover:to-indigo-600 border border-purple-500/30 text-amber-100 font-sans font-bold uppercase tracking-[0.3em] text-[10px] rounded-full transition-all shadow-[0_0_30px_rgba(147,51,234,0.2)] flex items-center justify-center gap-4 mx-auto group hover:scale-105">
              <Sparkles size={16} className="text-amber-300" />
              BOOK A READING 
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="flex justify-center gap-12 pt-16 border-t border-purple-900/30 w-full max-w-lg mx-auto text-[9px] font-sans uppercase tracking-widest text-purple-400/50 font-bold">
            <span>Tarot Cards</span>
            <span>•</span>
            <span>Vastu Expert</span>
            <span>•</span>
            <span>Crystal Healing</span>
          </div>
        </div>
      </section>
    </div>
  );
}