"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Terminal, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import VideoStage from "@/components/canvas/video-stage";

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
      toast.success("ACCESS_GRANTED", { description: "Welcome back to Loyalties." });
      router.push("/dashboard");
    } catch (error: any) {
      play("error");
      toast.error("ACCESS_DENIED", { description: error.message });
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    play("click");
    setGoogleLoading(true);
    toast.loading("ESTABLISHING SECURE LINK...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      play("success");
      toast.success("ACCESS_GRANTED", { id: "google-auth", description: "Identity verified via Google. Routing to dashboard..." });
      router.push("/dashboard");
    } catch (error: any) {
      play("error");
      toast.error("AUTH_FAILED", { id: "google-auth", description: error.message });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 selection:bg-cyan-600 selection:text-white">
      
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <VideoStage src="/videos/high_fi_render.mp4" overlayOpacity={0.8} />
      </div>

      <div className="relative z-10 max-w-md w-full space-y-8 bg-black/80 p-8 md:p-10 border border-white/10 rounded-2xl backdrop-blur-2xl shadow-2xl">
        <div className="text-center">
          <div className="w-16 h-16 bg-cyan-900/30 border border-cyan-500/30 rounded-xl flex items-center justify-center mx-auto mb-6">
            <Terminal className="h-8 w-8 text-cyan-500" />
          </div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Client Portal</h2>
          <p className="mt-2 text-sm text-neutral-400 font-mono">Authenticate to access your dashboard.</p>
        </div>

        <div>
          <button
            onClick={handleGoogleLogin}
            type="button"
            disabled={googleLoading || loading}
            className="w-full flex items-center justify-center gap-3 py-4 border border-white/20 hover:bg-white hover:text-black transition-all text-white font-bold rounded-lg uppercase tracking-wider text-sm group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {googleLoading ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" />
                CONNECTING...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continue with Google
              </>
            )}
          </button>
          
          {/* Refresh Prompt for stalled redirections */}
          <p className="text-[9px] font-mono text-neutral-500 text-center mt-3 uppercase tracking-widest">
            System Note: If you are not redirected instantly after connecting, manually refresh the page.
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-black px-4 text-neutral-500 font-mono">OR_MANUAL_ENTRY</span>
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest block mb-2">Registered Email</label>
              <input
                type="email"
                required
                className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors font-mono text-sm"
                placeholder="founder@brand.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest block mb-2">Secure Passcode</label>
              <input
                type="password"
                required
                className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors font-mono text-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full py-4 bg-cyan-600 text-black font-black uppercase tracking-widest hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all rounded-lg flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(8,145,178,0.3)]"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <><Lock size={18} /> SECURE LOGIN</>}
          </button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-white/5">
            <Link href="/auth/signup" className="text-xs font-mono text-neutral-500 hover:text-cyan-400 transition-colors">
                Need a dashboard? Claim your free website here.
            </Link>
        </div>
      </div>
    </div>
  );
}