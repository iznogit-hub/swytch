"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Terminal, Lock, Loader2, Zap, ShieldCheck, Globe } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";

export default function LoginPage() {
  const router = useRouter();
  const { play } = useSfx();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    play("click");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      play("success");
      toast.success("CONNECTION_ESTABLISHED", { description: "Neural link secured. Welcome back, Operative." });
      router.push("/dashboard");
    } catch (error: any) {
      play("error");
      // 🛡️ Log the actual error to the console so you can debug!
      console.error("LOGIN_ERROR:", error.code, error.message);
      
      let errorMsg = "Credentials rejected by the grid.";
      if (error.code === 'auth/invalid-credential') errorMsg = "Invalid email or password.";
      if (error.code === 'auth/user-not-found') errorMsg = "Operative not found in database.";
      
      toast.error("ACCESS_DENIED", { description: errorMsg });
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    play("click");
    setGoogleLoading(true);
    toast.loading("ESTABLISHING_EXTERNAL_LINK...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      play("success");
      toast.success("IDENTITY_VERIFIED", { id: "google-auth", description: "Google protocol accepted. Routing to Command Center." });
      router.push("/dashboard");
    } catch (error: any) {
      play("error");
      // 🛡️ Log the actual error to the console
      console.error("GOOGLE_AUTH_ERROR:", error.code, error.message);
      toast.error("LINK_FAILED", { id: "google-auth", description: "Authorization protocol interrupted." });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full space-y-8 bg-black/80 p-8 md:p-12 border border-white/10 rounded-[40px] backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.5)]">
      
      {/* 📡 Header Intel */}
      <div className="text-center">
        <div className="w-20 h-20 bg-cyan-950/20 border border-cyan-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(6,182,212,0.1)] group hover:border-cyan-400 transition-all">
          <Zap className="h-10 w-10 text-cyan-500 group-hover:scale-110 transition-transform" />
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter font-orbitron">Neural Uplink</h2>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-[0.3em]">System_Online // Batch_001</p>
        </div>
      </div>

      {/* ⚡ Primary Auth Flow */}
      <div className="space-y-4">
        <button
          onClick={handleGoogleLogin}
          type="button"
          disabled={googleLoading || loading}
          className="w-full flex items-center justify-center gap-3 py-5 bg-white text-black hover:bg-neutral-200 transition-all font-black rounded-2xl uppercase tracking-widest text-xs disabled:opacity-50"
        >
          {googleLoading ? (
            <Loader2 className="animate-spin w-5 h-5" />
          ) : (
            <>
              <Globe className="w-5 h-5" />
              Protocol: Google Auth
            </>
          )}
        </button>
        
        <p className="text-[9px] font-mono text-neutral-500 text-center uppercase tracking-widest leading-relaxed">
          Note: If neural redirect stalls after verification, manually refresh the interface.
        </p>
      </div>

      {/* 📟 Manual Override */}
      <div className="relative py-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/5"></div>
        </div>
        <div className="relative flex justify-center text-[9px]">
          <span className="bg-black/80 px-4 text-neutral-500 font-mono uppercase tracking-[0.4em]">Manual_Override</span>
        </div>
      </div>

      <form className="space-y-6" onSubmit={handleLogin}>
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest block ml-1">Operative Identifier</label>
            <input
              type="email"
              required
              className="w-full bg-neutral-950 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 transition-all font-mono text-sm placeholder:text-neutral-700 shadow-inner"
              placeholder="founder@brand.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end ml-1 mr-1">
              <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest block">Secure Passcode</label>
              {/* 🔗 Linked to your new Reset Password Page */}
              <Link href="/auth/reset-password" className="text-[9px] font-mono text-neutral-500 hover:text-cyan-400 transition-colors uppercase tracking-widest">
                Forgot?
              </Link>
            </div>
            <input
              type="password"
              required
              className="w-full bg-neutral-950 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 transition-all font-mono text-sm placeholder:text-neutral-700 shadow-inner"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || googleLoading}
          className="w-full py-5 bg-cyan-600 text-black font-black uppercase tracking-widest hover:bg-cyan-500 disabled:opacity-50 transition-all rounded-2xl flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(6,182,212,0.2)]"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : <><ShieldCheck size={18} /> Secure Transmission</>}
        </button>
      </form>

      {/* 🏗️ Registration Uplink */}
      <div className="text-center mt-8 pt-8 border-t border-white/5">
        <Link href="/auth/signup" className="group text-[10px] font-mono text-neutral-500 hover:text-cyan-400 transition-colors uppercase tracking-widest">
            No Architecture Slot? <span className="text-cyan-500 font-black group-hover:text-cyan-400">Secure Your Empire Here.</span>
        </Link>
      </div>
    </div>
  );
}