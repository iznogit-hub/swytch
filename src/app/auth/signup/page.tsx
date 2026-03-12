"use client";

import { useState, useEffect, Suspense } from "react";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";
import { Loader2, Fingerprint } from "lucide-react";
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

  useEffect(() => {
    setMounted(true);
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
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Login Successful", { description: "Taking you to the dashboard." });
      play("success");
    } catch (error: any) {
      console.error("SIGNUP_AUTH_ERROR:", error);
      toast.error("Login Failed", { description: "Could not sign in. Please try again." });
      play("error");
    } finally {
      setGoogleLoading(false);
    }
  };

  if (!mounted || authLoading) return (
    <div className="flex flex-col items-center justify-center p-12">
      <Loader2 className="animate-spin text-cyan-500 w-8 h-8 mb-4" />
      <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Loading...</span>
    </div>
  );

  return (
    <div className="w-full bg-black/80 p-8 md:p-12 border border-white/10 rounded-[40px] backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all duration-500">
      
      <div className={cn("absolute top-0 left-0 w-full h-1 transition-colors duration-500", user ? "bg-emerald-500" : "bg-cyan-500")} />

      <div className="text-center animate-in fade-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-cyan-950/20 border border-cyan-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(6,182,212,0.1)] group hover:border-cyan-400 transition-all">
          <Fingerprint className="h-10 w-10 text-cyan-500 group-hover:scale-110 transition-transform" />
        </div>
        
        <HackerText text="GET STARTED" className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-2" />
        
        <div className="flex items-center justify-center gap-2 mt-2 mb-8">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-[0.3em]">Registrations Open</p>
        </div>

        <p className="text-xs font-mono text-neutral-400 leading-relaxed max-w-sm mx-auto mb-10 uppercase tracking-widest">
          Sign in to access your dashboard, browse templates, and deploy your custom website.
        </p>
        
        <Button
          onClick={handleGoogleAuth}
          disabled={googleLoading}
          className="w-full bg-white text-black font-black h-16 rounded-2xl hover:bg-neutral-200 transition-all uppercase tracking-widest text-xs shadow-[0_0_30px_rgba(255,255,255,0.2)]"
        >
          {googleLoading ? <Loader2 className="animate-spin w-5 h-5" /> : "Sign in with Google"}
        </Button>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-black"><Loader2 className="animate-spin text-cyan-500" /></div>}>
      <SignupContent />
    </Suspense>
  );
}