"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, Shield, Coins, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PlayerStatusCard({ userData, className }: { userData: any, className?: string }) {
  const [imgError, setImgError] = useState(false);
  
  // LOGIC: Resolve Credits & B2B Tier
  const credits = userData?.wallet?.credits || 0;
  const tier = userData?.membership?.tier?.toUpperCase() || "CLIENT";
  const avatarSrc = userData?.avatar || "/avatars/1.jpg"; 

  return (
    <div className={cn("relative w-full aspect-[3/4] max-w-[320px] bg-white border border-slate-200 flex flex-col shadow-xs overflow-hidden group rounded-2xl", className)}>
      
      {/* 1. VISUAL LAYER (Avatar) */}
      <div className="relative flex-1 bg-slate-100 flex items-center justify-center overflow-hidden">
         {!imgError ? (
            <Image 
              src={avatarSrc} 
              alt="Client Avatar" 
              fill
              className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
              onError={() => setImgError(true)}
              priority
            />
         ) : (
            <div className="text-slate-300">
              <Shield size={64} />
            </div>
         )}
         
         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />

         {/* Tier Badge */}
         <div className="absolute top-3 right-3 z-30">
            <div className="flex items-center gap-1 bg-white/90 backdrop-blur px-3 py-1 border border-slate-200 rounded-full shadow-xs">
               <Shield size={12} className="text-[#9146FF]" />
               <span className="text-[10px] text-[#1F1F23] font-bold uppercase">{tier}</span>
            </div>
         </div>
      </div>

      {/* 2. FOOTER: B2B STATUS */}
      <div className="z-10 bg-white border-t border-slate-200 p-4">
         <div className="flex justify-between items-end mb-3">
            <div>
               <p className="text-[10px] text-slate-500 font-semibold uppercase mb-0.5">Account</p>
               <p className="text-lg font-bold text-[#1F1F23] leading-none truncate max-w-[140px]">
                 {userData?.username || "CLIENT"}
               </p>
            </div>
            <div className="text-right">
               <p className="text-[10px] text-slate-500 font-semibold uppercase mb-0.5">Credits</p>
               <p className="text-xl font-bold text-[#9146FF] leading-none tracking-tight flex items-center gap-1">
                 <Coins size={16} className="text-[#9146FF]" />
                 {credits.toLocaleString()}
               </p>
            </div>
         </div>

         {/* Website Status Bar */}
         <div className="w-full h-1.5 bg-slate-100 relative overflow-hidden mt-3 rounded-full border border-slate-200">
            <div className="absolute inset-0 bg-[#9146FF] w-[100%]" />
         </div>
         <div className="flex justify-between mt-2">
             <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1 uppercase">
                <Globe size={10} /> Active Plan
             </span>
             <span className="text-[10px] font-semibold text-slate-500 uppercase">
                {userData?.activeUpgrades?.length || 0} Upgrades
             </span>
         </div>
      </div>
    </div>
  );
}