"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Zap, CheckCircle2 } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#0a0a0a] text-slate-100 flex flex-col relative overflow-hidden font-sans selection:bg-violet-600 selection:text-white">
      
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-violet-600/15 via-emerald-600/5 to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-emerald-500/5 blur-[150px] pointer-events-none" />

      {/* --- TOP HEADER --- */}
      <div className="relative z-50 w-full p-6 md:p-8 flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Brand Logo Area */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 border border-violet-500/30 bg-[#111115] text-violet-400 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(139,92,246,0.2)]">
            <Zap size={22} className="fill-violet-400" />
          </div>
          <div>
            <div className="font-display font-extrabold text-lg text-white tracking-tight leading-none mb-1 group-hover:text-violet-400 transition-colors">
              SWYTCH OS
            </div>
            <div className="text-[10px] text-zinc-400 font-mono font-bold uppercase tracking-widest leading-none">
              DISTRIBUTION ENGINE &bull; APP ID: 861417216100392
            </div>
          </div>
        </Link>
        
        {/* Trust Badges */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-zinc-800 bg-[#111115] text-xs font-semibold text-zinc-300">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>Token Vault AES-256-GCM</span>
          </div>
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-zinc-800 bg-[#111115] text-xs font-semibold text-zinc-300">
            <CheckCircle2 size={14} className="text-emerald-400" />
            <span>Meta Graph v23.0</span>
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
      <div className="relative z-50 w-full bg-[#0a0a0a]/90 backdrop-blur-md border-t border-zinc-800/80 py-3 overflow-hidden flex-none">
        <div className="flex whitespace-nowrap animate-marquee text-xs font-semibold text-zinc-400">
          {Array(8).fill("").map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-8">
              <span className="flex items-center gap-1.5 text-violet-400 font-mono font-bold">
                <Lock size={12} /> SWYTCH OS // PRIVATE DISTRIBUTION STACK
              </span>
              <span className="text-zinc-500 text-[11px] font-mono">86/86 CHECKS PASS</span>
              <span className="text-zinc-500 text-[11px] font-mono">META AI BRAIN</span>
              <span className="text-zinc-500 text-[11px] font-mono">WHATSAPP UPI STORE</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}