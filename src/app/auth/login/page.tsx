"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Loader2, Zap, Globe } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { HackerText } from "@/components/ui/hacker-text";
import { useAuth } from "@/lib/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { play } = useSfx();
  
  // Pull in global auth state
  const { user, loading: authLoading } = useAuth(); 
  const [googleLoading, setGoogleLoading] = useState(false);

  // Automatically redirect once Firebase fully synchronizes the user
  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  const handleGoogleLogin = async () => {
    play("click");
    setGoogleLoading(true);
    toast.loading("ESTABLISHING SECURE UPLINK...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      play("success");
      toast.success("UPLINK SECURED", { id: "google-auth", description: "Routing to Command Center." });
      // The useEffect above will handle the redirect smoothly once data arrives
    } catch (error: any) {
      play("error");
      console.error("GOOGLE_AUTH_ERROR:", error.code, error.message);
      toast.error("CONNECTION FAILED", { id: "google-auth", description: "Authentication process interrupted." });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg min-h-[450px] flex flex-col justify-center bg-black/60 p-8 md:p-12 border border-cyan-500/30 rounded-[3rem] backdrop-blur-2xl shadow-[0_0_80px_rgba(6,182,212,0.15)] relative z-10 overflow-hidden group transition-all duration-500">
      
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* If loading data or redirecting, lock the card size and show the spinner inside it */}
      {(authLoading || user) ? (
        <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500 relative z-10">
          <Loader2 className="animate-spin text-cyan-400 w-14 h-14 mb-8 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
          <HackerText text="SYNCHRONIZING_DATA" className="text-xl font-black italic text-cyan-500 tracking-widest mb-2" />
          <span className="text-[10px] font-mono text-cyan-100/60 uppercase tracking-[0.4em] animate-pulse">Routing to Command Center...</span>
        </div>
      ) : (
        <div className="space-y-8 relative z-10 animate-in fade-in duration-700">
          {/* 📡 Header Intel */}
          <div className="text-center">
            <div className="w-20 h-20 bg-cyan-950/50 border border-cyan-500/50 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-110 transition-transform duration-500">
              <Zap className="h-10 w-10 text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" />
            </div>
            
            <HackerText text="SYSTEM_AUTH" className="text-4xl md:text-5xl font-black italic text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-500 uppercase tracking-tighter font-orbitron drop-shadow-lg mb-3" />
            
            <div className="flex items-center justify-center gap-2 mt-2 mb-8">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_#22d3ee]" />
              <p className="text-[10px] text-cyan-400 font-mono uppercase tracking-[0.3em] drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">Network Open</p>
            </div>

            <p className="text-[11px] font-mono text-cyan-100/60 leading-relaxed max-w-sm mx-auto mb-10 uppercase tracking-widest p-4 bg-black/50 border border-cyan-500/20 rounded-xl shadow-inner">
              Initialize your session to register a new node or re-enter the command center.
            </p>

            {/* ⚡ Strictly Google Auth Flow */}
            <button
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="relative group w-full py-5 bg-cyan-600 text-black font-black italic uppercase tracking-[0.2em] hover:bg-cyan-500 disabled:opacity-50 transition-all rounded-2xl flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(6,182,212,0.4)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
              <span className="relative z-10 flex items-center justify-center gap-3">
                {googleLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <><Globe className="w-5 h-5" /> Initialize via Google</>}
              </span>
            </button>
            
            <p className="text-[9px] font-mono text-cyan-100/40 text-center uppercase tracking-widest leading-relaxed mt-6">
              Note: If link fails, reboot node (refresh page).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}