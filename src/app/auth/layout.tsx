"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Zap, CheckCircle2 } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#050508] text-slate-100 flex flex-col relative overflow-hidden font-sans selection:bg-[#ccff00] selection:text-black">
      
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#ccff00]/10 via-purple-600/5 to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-[#ccff00]/5 blur-[150px] pointer-events-none" />

      {/* --- TOP HEADER --- */}
      <div className="relative z-50 w-full p-6 md:p-8 flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Brand Logo Area */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 border border-[#ccff00]/30 bg-[#0c0e14] text-[#ccff00] rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
            <Zap size={22} />
          </div>
          <div>
            <div className="font-display font-extrabold text-lg text-white tracking-tight leading-none mb-1 group-hover:text-[#ccff00] transition-colors">
              EXORRHIZA
            </div>
            <div className="text-[10px] text-[#ccff00] font-mono font-bold uppercase tracking-widest leading-none">
              BY LOYALTIES SPACE
            </div>
          </div>
        </Link>
        
        {/* Trust Badges */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-1.5 glass-card px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300">
            <ShieldCheck size={14} className="text-[#ccff00]" />
            <span>256-Bit SSL</span>
          </div>
          <div className="flex items-center gap-1.5 glass-card px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300">
            <CheckCircle2 size={14} className="text-[#ccff00]" />
            <span>Verified Protocol</span>
          </div>
        </div>
      </div>

      {/* --- CONTENT STAGE --- */}
      <div className="relative z-20 flex-1 w-full flex items-center justify-center p-4">
        <div className="w-full flex justify-center animate-in fade-in zoom-in-95 duration-500">
          {children}
        </div>
      </div>

      {/* --- FOOTER BANNER --- */}
      <div className="relative z-50 w-full bg-[#050508]/90 backdrop-blur-md border-t border-white/[0.08] py-3 overflow-hidden flex-none">
        <div className="flex whitespace-nowrap animate-marquee text-xs font-semibold text-slate-400">
          {Array(8).fill("").map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-8">
              <span className="flex items-center gap-1.5 text-[#ccff00] font-mono font-bold">
                <Lock size={12} /> EXORRHIZA // AUTONOMOUS OS
              </span>
              <span>•</span>
              <span className="text-white font-mono">100% ZERO-CLOUD ARCHITECTURE</span>
              <span>•</span>
              <span className="text-[#ccff00] font-mono">HIGH-SPEED CLIENT ACQUISITION</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}