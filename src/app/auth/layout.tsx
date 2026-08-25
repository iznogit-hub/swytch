"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, LayoutGrid, CheckCircle2 } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#08090e] text-slate-100 flex flex-col relative overflow-hidden font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-indigo-600/15 via-purple-600/5 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-emerald-500/8 blur-[140px] pointer-events-none" />

      {/* --- TOP HEADER --- */}
      <div className="relative z-50 w-full p-6 md:p-8 flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Brand Logo Area */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 border border-indigo-500/30 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-indigo-400 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
            <LayoutGrid size={22} />
          </div>
          <div>
            <div className="font-display font-extrabold text-lg text-white tracking-tight leading-none mb-1">Loyalties Network</div>
            <div className="text-[10px] text-indigo-400 font-mono font-medium uppercase tracking-widest leading-none">Client Portal</div>
          </div>
        </Link>
        
        {/* Trust Badges */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-1.5 glass-card px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>256-Bit SSL</span>
          </div>
          <div className="flex items-center gap-1.5 glass-card px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300">
            <CheckCircle2 size={14} className="text-indigo-400" />
            <span>Official Portal</span>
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
      <div className="relative z-50 w-full bg-[#06080d]/80 backdrop-blur-md border-t border-white/[0.08] py-3 overflow-hidden flex-none">
        <div className="flex whitespace-nowrap animate-marquee text-xs font-semibold text-slate-400">
            {Array(8).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="flex items-center gap-1.5 text-indigo-400">
                        <Lock size={12} /> SECURE CLIENT ACCESS
                    </span>
                    <span>•</span>
                    <span className="text-emerald-400">100% DIRECT SALES GATEWAY</span>
                    <span>•</span>
                    <span>NEXT.JS HIGH PERFORMANCE EMPIRE</span>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
}