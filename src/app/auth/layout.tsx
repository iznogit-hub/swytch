"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, LayoutGrid, CheckCircle2 } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#F7F7F8] text-[#1F1F23] flex flex-col relative overflow-hidden font-sans selection:bg-[#9146FF] selection:text-white">
      
      {/* --- TOP HEADER --- */}
      <div className="relative z-50 w-full p-6 md:p-8 flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Brand Logo Area */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 border border-purple-200 bg-[#F0E6FF] text-[#9146FF] rounded-xl flex items-center justify-center shadow-xs">
            <LayoutGrid size={20} />
          </div>
          <div>
            <div className="font-bold text-lg text-[#1F1F23] tracking-tight leading-none mb-1">Loyalties Network</div>
            <div className="text-[10px] text-[#6B6B76] font-semibold uppercase tracking-wider leading-none">Client Portal</div>
          </div>
        </Link>
        
        {/* Trust Badges */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs">
            <ShieldCheck size={14} className="text-emerald-600" />
            <span className="text-xs font-semibold text-slate-600">SSL Encrypted</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs">
            <CheckCircle2 size={14} className="text-[#9146FF]" />
            <span className="text-xs font-semibold text-slate-600">Official Portal</span>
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
      <div className="relative z-50 w-full bg-white border-t border-slate-200 py-3 overflow-hidden flex-none">
        <div className="flex whitespace-nowrap animate-marquee text-xs font-semibold text-slate-500">
            {Array(8).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="flex items-center gap-1.5 text-[#9146FF]">
                        <Lock size={12} /> SECURE CLIENT LOGIN
                    </span>
                    <span>•</span>
                    <span className="text-emerald-700">100% DIRECT SALES GATEWAY</span>
                    <span>•</span>
                    <span>AUTOMATED DASHBOARD ACCESS</span>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
}