"use client";

import { useState, useEffect, Suspense } from "react";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { HackerText } from "@/components/ui/hacker-text";
import { Loader2, Fingerprint, Globe, Zap, Terminal } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context"; 
import { cn } from "@/lib/utils";

function SignupContent() {
  const router = useRouter();
  const { play } = useSfx();
  const { user, loading: authLoading } = useAuth(); 
  const [mounted, setMounted] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Atmospheric System Glitch Effect
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.05) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);
    return () => clearInterval(glitchInterval);
  }, []);

  // If they are already logged in, send them straight to the Dashboard
  useEffect(() => {
    if (mounted && !authLoading && user) {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router, mounted]);

  const handleGoogleAuth = async () => {
    play("click");
    setGoogleLoading(true);
    toast.loading("ESTABLISHING SECURE UPLINK...", { id: "google-signup" });

    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("UPLINK SECURED", { id: "google-signup", description: "Routing to Command Center." });
      play("success");
    } catch (error: any) {
      console.error("SIGNUP_AUTH_ERROR:", error);
      toast.error("CONNECTION FAILED", { id: "google-signup", description: "Authentication process interrupted." });
      play("error");
    } finally {
      setGoogleLoading(false);
    }
  };

  if (!mounted || authLoading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black p-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      <Loader2 className="animate-spin text-cyan-400 w-10 h-10 mb-6 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
      <span className="text-xs font-mono text-cyan-500 uppercase tracking-[0.4em] animate-pulse">Initializing Protocols...</span>
    </div>
  );

  return (
    <main className={cn(
      "relative min-h-screen flex items-center justify-center bg-black p-4 md:p-8 selection:bg-cyan-500 selection:text-black font-sans overflow-hidden",
      glitch && "invert hue-rotate-180"
    )}>
      
      {/* 🌐 GLOBAL OVERLAYS (Cyberpunk/Noise Vibe) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/90" />
         <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="w-full max-w-lg space-y-8 bg-black/60 p-8 md:p-12 border border-cyan-500/30 rounded-[3rem] backdrop-blur-2xl shadow-[0_0_80px_rgba(6,182,212,0.15)] relative z-10 overflow-hidden group transition-all duration-500">
        
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <div className={cn("absolute top-0 left-0 w-full h-1 transition-colors duration-500 shadow-[0_0_20px_currentColor]", user ? "bg-emerald-500 text-emerald-500" : "bg-cyan-400 text-cyan-400")} />

        {/* 📡 Header Intel */}
        <div className="text-center relative z-10 animate-in fade-in zoom-in-95 duration-700">
          <div className="w-20 h-20 bg-cyan-950/50 border border-cyan-500/50 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-110 transition-transform duration-500">
            <Fingerprint className="h-10 w-10 text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" />
          </div>
          
          <HackerText text="ESTABLISH_UPLINK" className="text-4xl md:text-5xl font-black italic text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-500 uppercase tracking-tighter font-orbitron drop-shadow-lg mb-3" />
          
          <div className="flex items-center justify-center gap-2 mt-2 mb-8">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]" />
            <p className="text-[10px] text-emerald-400 font-mono uppercase tracking-[0.3em] drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">Network Open</p>
          </div>

          <p className="text-[11px] font-mono text-cyan-100/60 leading-relaxed max-w-sm mx-auto mb-10 uppercase tracking-widest p-4 bg-black/50 border border-cyan-500/20 rounded-xl shadow-inner">
            Register to access the command center, deploy your digital architecture, and join the syndicate.
          </p>
          
          {/* ⚡ Strictly Google Auth Flow */}
          <button
            onClick={handleGoogleAuth}
            disabled={googleLoading}
            className="relative group w-full py-5 bg-cyan-600 text-black font-black italic uppercase tracking-[0.2em] hover:bg-cyan-500 disabled:opacity-50 transition-all rounded-2xl flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(6,182,212,0.4)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
            <span className="relative z-10 flex items-center justify-center gap-3">
              {googleLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <><Globe className="w-5 h-5" /> Initialize via Google</>}
            </span>
          </button>
        </div>

        {/* 📟 Existing Node Routing */}
        <div className="text-center mt-8 pt-8 border-t border-cyan-500/20 relative z-10">
          <Link href="/auth/login" className="group flex items-center justify-center gap-2 text-[10px] font-mono text-cyan-100/60 hover:text-cyan-400 transition-colors uppercase tracking-widest">
              <Terminal size={12} className="text-cyan-600 group-hover:text-cyan-400" />
              Already registered? <span className="text-cyan-500 font-black italic group-hover:text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">Login Here.</span>
          </Link>
        </div>

      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={
      <div className="h-screen w-full flex items-center justify-center bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <Loader2 className="animate-spin text-cyan-500 w-12 h-12 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
      </div>
    }>
      <SignupContent />
    </Suspense>
  );
}