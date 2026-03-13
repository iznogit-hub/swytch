"use client";

import React from "react";
import Image from "next/image";
import { Terminal, ShieldAlert, Lock, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-black flex flex-col relative overflow-hidden selection:bg-cyan-500 selection:text-black font-sans">
      
      {/* --- BACKGROUND ATMOSPHERE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* Sector Background Image */}
         <Image 
            src="/images/sectors/fashion.jpg" 
            alt="Sector Background" 
            fill 
            priority
            className="object-cover opacity-20 grayscale contrast-125 mix-blend-screen" 
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/90" />
         <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />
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

      {/* --- CONTENT STAGE (The Login Card Injects Here) --- */}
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