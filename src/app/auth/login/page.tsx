"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Loader2, ShieldCheck, Terminal, Activity, Lock, Globe } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const { play } = useSfx();
  
  const { user, loading: authLoading } = useAuth(); 
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  const handleGoogleLogin = async () => {
    play("click");
    setGoogleLoading(true);
    toast.loading("Establishing secure handshake...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      play("success");
      toast.success("Identity Verified", { id: "google-auth", description: "Redirecting to primary node." });
    } catch (error: any) {
      play("error");
      console.error("AUTH_GATE_ERROR:", error.code);
      toast.error("Handshake Failed", { id: "google-auth", description: "Authentication protocol interrupted." });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md min-h-[500px] flex flex-col justify-center bg-[#0A0B0E] p-8 md:p-12 border border-white/[0.05] rounded-2xl shadow-2xl relative z-10 overflow-hidden transition-all duration-500">
      
      {/* Background Aura */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />

      {/* If loading data or redirecting, show the spinner */}
      {(authLoading || user) ? (
        <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500 relative z-10">
          <div className="w-16 h-16 bg-white/[0.02] border border-white/[0.05] rounded-xl flex items-center justify-center mb-6">
            <Loader2 className="animate-spin text-zinc-500 w-6 h-6" />
          </div>
          <h3 className="text-lg font-medium text-white tracking-tight mb-2 uppercase font-mono">Syncing Profile</h3>
          <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.2em]">Accessing encrypted cloud...</span>
        </div>
      ) : (
        <div className="space-y-8 relative z-10 animate-in fade-in duration-700">
          
          <div className="text-center">
            <div className="w-16 h-16 bg-white/[0.02] border border-white/[0.05] rounded-xl flex items-center justify-center mx-auto mb-8">
              <Terminal className="h-6 w-6 text-zinc-400" />
            </div>
            
            <h2 className="text-3xl font-medium text-white tracking-tight mb-3">
              System Login
            </h2>
            
            <div className="flex items-center justify-center gap-2 mt-2 mb-10">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.3em]">Secure_Access_Protocol</p>
            </div>

            <p className="text-sm font-light text-zinc-500 leading-relaxed max-w-xs mx-auto mb-12">
              Authorize via Google to access your dashboard, manage frameworks, and monitor expansion nodes.
            </p>

            {/* High Contrast Auth Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="relative w-full h-14 bg-white text-black font-bold tracking-widest uppercase text-[10px] hover:bg-zinc-200 disabled:opacity-50 transition-all rounded-lg flex items-center justify-center gap-3 overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.05)]"
            >
              {googleLoading ? (
                <Loader2 className="animate-spin w-4 h-4" />
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Identify with Google
                </>
              )}
            </button>
            
            <div className="mt-10 pt-8 border-t border-white/[0.05] flex flex-col gap-4">
               <div className="flex items-center justify-center gap-6 opacity-40 grayscale">
                  <Activity size={14} />
                  <Lock size={14} />
                  <Globe size={14} className="hidden" /> 
               </div>
               <p className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">
                Protected by multi-layer encryption protocols.
               </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}