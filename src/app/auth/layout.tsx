"use client";

import React from "react";
import { Terminal, ShieldAlert } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-black flex flex-col relative overflow-hidden selection:bg-cyan-500 selection:text-black font-sans">
      
      {/* --- BACKGROUND ATMOSPHERE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* 1. Base Technical Grid */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
         
         {/* 2. Noise Texture (Grain) */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
         
         {/* 3. Deep Vignette (Focus Pull) */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_100%)] opacity-90" />
         
         {/* 4. Core Pulse Glow (Cyan/Blue for the Loyalties Brand) */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] bg-cyan-600/10 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* --- TOP TACTICAL HUD --- */}
      <div className="relative z-10 w-full p-6 md:p-8 flex justify-between items-start pointer-events-none opacity-60">
        <div className="flex flex-col gap-1.5 font-mono text-[10px] text-cyan-500 uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2"><Terminal size={14} /> SECURE_UPLINK_TERMINAL</span>
          <span className="text-neutral-500">STATUS: AWAITING_CREDENTIALS</span>
        </div>
        <div className="text-right font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] hidden sm:block">
          <span className="text-cyan-700">NODE: ALPHA-7</span><br/>
          <span>ENCRYPTION: AES-256-GCM</span>
        </div>
      </div>

      {/* --- CONTENT STAGE (Login/Signup Forms inject here) --- */}
      <div className="relative z-20 flex-1 w-full flex items-center justify-center p-4">
        <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
          {children}
        </div>
      </div>

      {/* --- BOTTOM SECURITY WARNING --- */}
      <div className="relative z-10 w-full p-6 flex justify-center pointer-events-none opacity-50">
         <div className="flex items-center gap-2 font-mono text-[9px] md:text-[10px] text-red-500 uppercase tracking-[0.3em]">
           <ShieldAlert size={14} /> UNAUTHORIZED ACCESS STRICTLY PROHIBITED
         </div>
      </div>

    </div>
  );
}