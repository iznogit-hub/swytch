"use client";

import { useAuth } from "@/lib/context/auth-context";
import { Loader2 } from "lucide-react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth();

  // ⏳ GLOBAL LOADING STATE (Only during initial Firebase context check if strictly necessary)
  if (loading) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-[#050508] font-sans selection:bg-[#ccff00] selection:text-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.06)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center max-w-sm w-full p-8 border border-white/10 bg-[#09090f]/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-[#bbf246]/5">
          <div className="relative mb-6">
            <div className="w-14 h-14 bg-violet-600/10 border border-violet-500/30 rounded-2xl flex items-center justify-center text-violet-400 shadow-[0_0_20px_rgba(139,92,246,0.25)]">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-white font-display text-sm font-bold mb-1">
            <span>Loading Swytch OS Core</span>
          </div>
          <div className="text-zinc-400 text-xs font-mono">App ID: 861417216100392</div>
          
          <div className="w-full h-1.5 bg-white/5 rounded-full mt-6 overflow-hidden border border-white/5">
            <div className="h-full bg-violet-500 w-3/4 animate-[pulse_1.5s_ease-in-out_infinite] shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 font-sans selection:bg-violet-500 selection:text-white relative">
      <div className="relative z-10 w-full h-full">
         {children}
      </div>
    </div>
  );
}