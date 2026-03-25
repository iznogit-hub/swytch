"use client";

import React from "react";
import Image from "next/image";
import { Building2, ShieldCheck, Lock, TrendingUp } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#FAFAF9] flex flex-col relative overflow-hidden selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      
      {/* --- BACKGROUND ATMOSPHERE (Clean & Trustworthy) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* Subtle abstract background */}
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-100/40 blur-[100px] rounded-full mix-blend-multiply" />
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-50/50 blur-[100px] rounded-full mix-blend-multiply" />
         <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl" />
      </div>

      {/* --- TOP HEADER --- */}
      <div className="relative z-10 w-full p-6 md:p-8 flex justify-between items-center pointer-events-none max-w-7xl mx-auto">
        
        {/* Brand Logo Area */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-indigo-200 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <Building2 size={20} className="text-indigo-600" />
          </div>
          <div>
            <div className="font-extrabold text-xl text-slate-900 tracking-tight leading-none mb-1">LOYALTIES</div>
            <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-none">Business Growth</div>
          </div>
        </div>
        
        {/* Trust Badges */}
        <div className="hidden sm:flex items-center gap-4">
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg shadow-sm">
            <ShieldCheck size={14} className="text-emerald-600" />
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Secure Access</span>
          </div>
          <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-lg shadow-sm">
            <Lock size={14} className="text-indigo-600" />
            <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider">Encrypted Connection</span>
          </div>
        </div>
      </div>

      {/* --- CONTENT STAGE (The Login Card Injects Here) --- */}
      <div className="relative z-20 flex-1 w-full flex items-center justify-center p-4">
        <div className="w-full flex justify-center animate-in fade-in zoom-in-95 duration-500">
          {children}
        </div>
      </div>

      {/* --- BOTTOM TICKER (Business Focused) --- */}
      <div className="relative z-10 w-full bg-white/80 backdrop-blur-md border-t border-slate-200 py-3 overflow-hidden flex-none shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-xs font-bold text-indigo-700 uppercase tracking-widest">
                        SECURE PAYMENTS
                    </span>
                    <ShieldCheck size={16} className="text-emerald-500" />
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        BUSINESS GROWTH GUARANTEED
                    </span>
                    <TrendingUp size={16} className="text-orange-500" />
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-widest">
                        FREE WEBSITE WITH MARKETING
                    </span>
                    <Lock size={16} className="text-indigo-500" />
                </div>
            ))}
        </div>
      </div>

    </div>
  );
}