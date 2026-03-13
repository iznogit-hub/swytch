"use client";

import React, { useState, useEffect } from "react";
import { Terminal, ShieldAlert, Lock, Zap, Skull, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    // Ambient System Glitch Effect
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.05) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);
    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div className={cn(
      "min-h-[100dvh] w-full bg-black flex flex-col relative overflow-hidden selection:bg-cyan-500 selection:text-black font-sans",
      glitch && "invert hue-rotate-180"
    )}>
      
      {/* --- BACKGROUND ATMOSPHERE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* 1. Deep Neon Orbs */}
         <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse delay-1000" />
         
         {/* 2. Tactical Grid */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />
         
         {/* 3. Deep Vignette (Focus Pull) */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#000000_100%)] opacity-95" />
         
         {/* 4. Noise Texture (Grain) */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* --- TOP TACTICAL HUD --- */}
      <div className="relative z-10 w-full p-6 md:p-8 flex justify-between items-start pointer-events-none">
        <div className="flex flex-col gap-2 font-mono text-[10px] text-cyan-500 uppercase tracking-widest">
          <span className="flex items-center gap-2 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
            <Terminal size={14} /> SECURE_UPLINK_TERMINAL
          </span>
          <span className="text-cyan-100/50 flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_8px_#eab308]" />
            STATUS: AWAITING_CREDENTIALS
          </span>
        </div>
        
        <div className="text-right font-mono text-[9px] text-neutral-500 uppercase tracking-[0.3em] hidden sm:flex flex-col items-end gap-1">
          <span className="text-cyan-600 border border-cyan-900/50 bg-cyan-950/30 px-3 py-1 rounded backdrop-blur-md flex items-center gap-2">
            <Lock size={10} /> ENCRYPTION: AES-256-GCM
          </span>
          <span className="mr-1 mt-1 text-cyan-100/30">NODE: LOYALTIES_OMEGA</span>
        </div>
      </div>

      {/* --- CONTENT STAGE (Login/Signup Forms inject here) --- */}
      <div className="relative z-20 flex-1 w-full flex items-center justify-center p-4">
        <div className="w-full flex justify-center animate-in fade-in zoom-in-95 duration-700">
          {children}
        </div>
      </div>

      {/* --- BOTTOM SECURITY TICKER --- */}
      <div className="relative z-10 w-full bg-red-950/20 backdrop-blur-md border-t border-red-900/30 py-2 overflow-hidden flex-none">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-[10px] font-black italic text-red-500 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]">
                        RESTRICTED SECTOR
                    </span>
                    <ShieldAlert size={14} className="text-red-600" />
                    <span className="text-[10px] font-mono text-red-200/60 tracking-widest">
                        UNAUTHORIZED ACCESS PROHIBITED
                    </span>
                    <ShieldCheck size={14} className="text-red-900" />
                    <span className="text-[10px] font-black italic text-red-500 uppercase tracking-widest">
                        ALL ACTIVITIES MONITORED
                    </span>
                    <Lock size={14} className="text-red-600" />
                </div>
            ))}
        </div>
      </div>

    </div>
  );
}