"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Lock, Activity, Zap, Terminal } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#050505] flex flex-col relative overflow-hidden selection:bg-zinc-800 selection:text-white font-sans">
      
      {/* --- BACKGROUND ATMOSPHERE (Deep Node Vibe) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Noise Texture */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] mix-blend-overlay" />
          
          {/* Subtle Glows */}
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/5 blur-[100px] rounded-full" />
          
          {/* Global Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)]" />
      </div>

      {/* --- TOP HEADER --- */}
      <div className="relative z-50 w-full p-6 md:p-8 flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Brand Logo Area */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border border-white/[0.08] bg-white/[0.02] rounded-xl flex items-center justify-center shadow-2xl backdrop-blur-md">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <div className="font-medium text-lg text-white tracking-[0.2em] leading-none mb-1.5 uppercase">LOYALTIES</div>
            <div className="font-mono text-[8px] text-zinc-500 uppercase tracking-[0.4em] leading-none">Access_Gateway_v2</div>
          </div>
        </div>
        
        {/* Trust Badges */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/[0.02] border border-white/[0.05] px-3 py-1.5 rounded-lg backdrop-blur-md">
            <ShieldCheck size={12} className="text-emerald-500" />
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest">TLS_ENCRYPTED</span>
          </div>
          <div className="flex items-center gap-2 bg-white/[0.02] border border-white/[0.05] px-3 py-1.5 rounded-lg backdrop-blur-md">
            <Activity size={12} className="text-zinc-500" />
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest">NODE_STABLE</span>
          </div>
        </div>
      </div>

      {/* --- CONTENT STAGE --- */}
      <div className="relative z-20 flex-1 w-full flex items-center justify-center p-4">
        <div className="w-full flex justify-center animate-in fade-in zoom-in-95 duration-700">
          {children}
        </div>
      </div>

      {/* --- BOTTOM TICKER --- */}
      <div className="relative z-50 w-full bg-black/40 backdrop-blur-xl border-t border-white/[0.05] py-2.5 overflow-hidden flex-none">
        <div className="flex whitespace-nowrap animate-marquee font-mono">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-[9px] text-zinc-600 uppercase tracking-[0.2em]">
                        SECURE_HANDSHAKE_ACTIVE
                    </span>
                    <Lock size={12} className="text-zinc-800" />
                    <span className="text-[9px] text-zinc-600 uppercase tracking-[0.2em]">
                        PROTOCOL_VERIFIED
                    </span>
                    <Terminal size={12} className="text-zinc-800" />
                    <span className="text-[9px] text-zinc-600 uppercase tracking-[0.2em]">
                        GLOBAL_NODE_READY
                    </span>
                    <Activity size={12} className="text-zinc-800" />
                </div>
            ))}
        </div>
      </div>

    </div>
  );
}