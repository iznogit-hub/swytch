"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, Shield, Coins, Globe, Crown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PlayerStatusCard({ userData, className }: { userData: any, className?: string }) {
  const [imgError, setImgError] = useState(false);
  
  const credits = userData?.wallet?.credits || 1337;
  const tier = userData?.membership?.tier?.toUpperCase() || "COMMANDER";
  const avatarSrc = userData?.avatar || "/avatars/1.jpg"; 

  return (
    <div className={cn("relative w-full aspect-[3/4] max-w-[320px] glass-card border border-white/10 flex flex-col shadow-2xl overflow-hidden group rounded-3xl", className)}>
      
      {/* 1. VISUAL LAYER (Avatar) */}
      <div className="relative flex-1 bg-slate-900 flex items-center justify-center overflow-hidden">
         {!imgError ? (
            <Image 
              src={avatarSrc} 
              alt="Client Avatar" 
              fill
              className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
              onError={() => setImgError(true)}
              priority
            />
         ) : (
            <div className="text-slate-600">
              <Shield size={64} />
            </div>
         )}
         
         <div className="absolute inset-0 bg-gradient-to-t from-[#08090e] via-black/20 to-transparent z-10" />

         {/* Tier Badge */}
         <div className="absolute top-3 right-3 z-30">
            <div className="flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-3 py-1 border border-indigo-500/30 rounded-full shadow-lg">
               <Crown size={12} className="text-amber-400" />
               <span className="text-[10px] text-white font-mono font-bold uppercase tracking-wider">{tier}</span>
            </div>
         </div>
      </div>

      {/* 2. FOOTER: B2B STATUS */}
      <div className="z-10 glass-panel border-t border-white/[0.08] p-5">
         <div className="flex justify-between items-end mb-3">
            <div>
               <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider mb-0.5">Account User</p>
               <p className="text-base font-extrabold text-white font-display leading-none truncate max-w-[140px]">
                 {userData?.username || "Commander"}
               </p>
            </div>
            <div className="text-right">
               <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider mb-0.5">Loyalty PTS</p>
               <p className="text-lg font-bold text-emerald-400 font-mono leading-none tracking-tight flex items-center justify-end gap-1">
                 <Coins size={15} className="text-emerald-400" />
                 {credits.toLocaleString()}
               </p>
            </div>
         </div>

         {/* Website Status Bar */}
         <div className="w-full h-1.5 bg-white/5 relative overflow-hidden mt-3 rounded-full border border-white/5">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-emerald-400 w-[100%]" />
         </div>
         <div className="flex justify-between mt-2.5">
             <span className="text-[10px] font-mono font-semibold text-emerald-400 flex items-center gap-1 uppercase">
                <Globe size={10} /> Active Network
             </span>
             <span className="text-[10px] font-mono text-slate-400 uppercase">
                Verified Node
             </span>
         </div>
      </div>
    </div>
  );
}