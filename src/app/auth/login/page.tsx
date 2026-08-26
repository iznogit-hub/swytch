"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { 
  Loader2, ShieldCheck, Zap, Lock, ArrowRight, 
  Sparkles, Bot, Crown, Play, CheckCircle2 
} from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context";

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
    toast.loading("Authenticating via Google...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      play("success");
      toast.success("Authentication Verified", { 
        id: "google-auth", 
        description: "Welcome back! Initializing Exorrhiza workspace..." 
      });
    } catch (error: any) {
      play("error");
      console.warn("AUTH_POPUP_NOTICE:", error?.code || error?.message);
      toast.error("Sign In Notice", { 
        id: "google-auth", 
        description: "Popup was closed. You can explore as Guest below." 
      });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg min-h-[520px] flex flex-col justify-center glass-card p-8 md:p-10 rounded-3xl shadow-2xl relative z-10 overflow-hidden border border-white/10">
      
      {/* ─── AMBIENT GLOW FLARES ─── */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-[#ccff00]/15 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-purple-600/15 blur-[100px] rounded-full pointer-events-none" />

      {/* ─── LOADING STATE ─── */}
      {(authLoading || user) ? (
        <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300 relative z-10 py-12">
          <div className="w-16 h-16 bg-[#0c0e14] text-[#ccff00] border border-[#ccff00]/30 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-[#ccff00]/15">
            <Loader2 className="animate-spin w-7 h-7" />
          </div>
          <h3 className="text-xl font-extrabold text-white font-display tracking-tight mb-1">Authenticating Node</h3>
          <span className="text-xs text-slate-400 font-mono">Synchronizing workspace telemetry...</span>
        </div>
      ) : (
        <div className="space-y-6 relative z-10 animate-in fade-in duration-500 text-center">
          
          {/* Header Icon & Branding */}
          <div>
            <div className="w-16 h-16 bg-[#0c0e14] text-[#ccff00] border border-[#ccff00]/30 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-2xl shadow-[#ccff00]/15">
              <Zap className="h-8 w-8" />
            </div>
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/25 text-[#ccff00] text-[10px] font-mono font-bold uppercase tracking-widest mb-3">
              <Sparkles size={11} className="text-[#ccff00]" />
              EXORRHIZA OS // LOCAL INTELLIGENCE
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight mb-1.5">
              Commander Access
            </h1>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
              Sign in to manage your high-speed Next.js deployments, automate outbound WhatsApp campaigns, and consult the AURA AI Growth Advisor.
            </p>
          </div>

          {/* Quick Feature Grid */}
          <div className="grid grid-cols-3 gap-2 py-1">
            <div className="p-2.5 rounded-xl bg-[#050508] border border-white/[0.06] text-center space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-[#ccff00] flex items-center justify-center gap-1">
                <CheckCircle2 size={11} /> Sub-Second
              </span>
              <p className="text-[9px] text-slate-400 font-mono">100/100 Speed</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#050508] border border-white/[0.06] text-center space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-white flex items-center justify-center gap-1">
                <Bot size={11} className="text-[#ccff00]" /> AI Advisor
              </span>
              <p className="text-[9px] text-slate-400 font-mono">20+ Playbooks</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#050508] border border-white/[0.06] text-center space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-[#ccff00] flex items-center justify-center gap-1">
                <Crown size={11} /> VIP Gateway
              </span>
              <p className="text-[9px] text-slate-400 font-mono">PR Multiplier</p>
            </div>
          </div>

          {/* ─── ACTION BUTTONS ─── */}
          <div className="space-y-3 pt-1">
            
            {/* Primary Google Login Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="w-full h-13 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider transition-all rounded-full flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              {googleLoading ? (
                <Loader2 className="animate-spin w-5 h-5 text-black" />
              ) : (
                <>
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#000000"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#000000" opacity="0.8"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#000000" opacity="0.8"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#000000"/>
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {/* Instant Guest / Demo Mode Button */}
            <Link
              href="/dashboard"
              onClick={() => {
                play("success");
                toast.success("Guest Access Granted", { description: "Entering Exorrhiza workspace..." });
              }}
              className="w-full h-11 bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white font-bold text-xs uppercase tracking-wider transition-all rounded-full flex items-center justify-center gap-2 border border-white/10 cursor-pointer shadow-sm hover:scale-[1.01]"
            >
              <Sparkles size={14} className="text-[#ccff00]" />
              <span>Explore Workspace as Guest</span>
              <ArrowRight size={14} />
            </Link>

            {/* Secondary Direct Links */}
            <div className="flex gap-2 pt-1">
              <Link
                href="/advisor"
                className="flex-1 h-9 bg-[#050508] hover:bg-white/[0.06] text-slate-300 hover:text-[#ccff00] text-[11px] font-mono rounded-xl flex items-center justify-center gap-1.5 border border-white/10 transition-all"
              >
                <Bot size={13} className="text-[#ccff00]" /> Ask AI Advisor
              </Link>
              <Link
                href="/niche/tattoo/demo"
                className="flex-1 h-9 bg-[#050508] hover:bg-white/[0.06] text-slate-300 hover:text-[#ccff00] text-[11px] font-mono rounded-xl flex items-center justify-center gap-1.5 border border-white/10 transition-all"
              >
                <Play size={12} className="fill-[#ccff00] text-[#ccff00]" /> Live Demo
              </Link>
            </div>

          </div>

          {/* Security Guarantee */}
          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span className="flex items-center gap-1 text-[#ccff00]">
              <ShieldCheck size={13} /> Verified Protocol
            </span>
            <span className="flex items-center gap-1">
              <Lock size={11} className="text-[#ccff00]" /> 256-Bit SSL Encrypted
            </span>
          </div>

        </div>
      )}
    </div>
  );
}