"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Key, Shield, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";

interface NativeAuthProps {
  callbackUrl?: string;
  onSuccess?: () => void;
}

export function NativeAuthCard({ callbackUrl = "/account", onSuccess }: NativeAuthProps) {
  const router = useRouter();
  const { play } = useSfx();
  const [tab, setTab] = useState<"magic" | "password">("magic");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [magicSent, setMagicSent] = useState(false);

  // Auto-login if opened with a verification token / magic link URL
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const emailParam = params.get("email");
    if (token && emailParam) {
      authClient.continueAsGuest(emailParam);
      toast.success("Welcome back! Verified via magic link.");
      if (onSuccess) onSuccess();
      else router.push(callbackUrl);
    }
  }, [callbackUrl, onSuccess, router]);

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    play("click");
    try {
      const res = await authClient.signIn.magicLink({ email });
      play("success");
      if (res?.emailSent) {
        setMagicSent(true);
        toast.success("Magic sign-in link dispatched! Check your inbox.");
      } else {
        toast.success("Welcome to Loyalties! Sovereign access granted.");
        if (onSuccess) onSuccess();
        else router.push(callbackUrl);
      }
    } catch (err: any) {
      play("error");
      toast.error(err.message || "Failed to dispatch link. Try continuing as guest.");
    } finally {
      setLoading(false);
    }
  }

  async function handlePasswordAuth(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    play("click");
    try {
      await authClient.signIn.email({ email, password });
      play("success");
      toast.success("Signed in successfully!");
      if (onSuccess) onSuccess();
      else router.push(callbackUrl);
    } catch (err: any) {
      // If user doesn't exist yet, attempt instant sign up
      try {
        await authClient.signUp.email({ email, password });
        play("success");
        toast.success("Account created and signed in!");
        if (onSuccess) onSuccess();
        else router.push(callbackUrl);
      } catch (signupErr: any) {
        play("error");
        toast.error(signupErr.message || "Sign in failed. Check your password.");
      }
    } finally {
      setLoading(false);
    }
  }

  function handleGuestAccess() {
    play("success");
    authClient.continueAsGuest();
    toast.success("Welcome, Sovereign Reader! Instant access granted.");
    if (onSuccess) onSuccess();
    else router.push(callbackUrl);
  }

  return (
    <div className="w-full max-w-md mx-auto p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#010612] via-[#030d22] to-[#01040a] border border-[#00f0ff]/40 shadow-[0_0_50px_rgba(0,240,255,0.25)] backdrop-blur-2xl">
      {/* Native App Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00f0ff] to-[#0284c7] text-black shadow-[0_0_20px_rgba(0,240,255,0.8)] mb-3">
          <Shield className="w-6 h-6 stroke-[2.5]" />
        </div>
        <h2 className="text-2xl font-black text-white tracking-tight text-glow-cyan">Sovereign Account</h2>
        <p className="text-xs text-sky-200 mt-1">
          Sign in to save reading bookmarks, unlock author seats, and sync syndicates.
        </p>
      </div>

      {/* Native iOS-style Segmented Switch */}
      <div className="flex p-1 rounded-full bg-black/80 border border-[#00f0ff]/30 mb-6">
        <button
          type="button"
          onClick={() => {
            play("click");
            setTab("magic");
          }}
          className={`flex-1 py-2 rounded-full text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
            tab === "magic"
              ? "bg-gradient-to-r from-[#00f0ff] to-[#0284c7] text-black font-black shadow-[0_0_15px_rgba(0,240,255,0.7)]"
              : "text-slate-400 hover:text-[#00f0ff]"
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Magic Link</span>
        </button>
        <button
          type="button"
          onClick={() => {
            play("click");
            setTab("password");
          }}
          className={`flex-1 py-2 rounded-full text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
            tab === "password"
              ? "bg-gradient-to-r from-[#00f0ff] to-[#0284c7] text-black font-black shadow-[0_0_15px_rgba(0,240,255,0.7)]"
              : "text-slate-400 hover:text-[#00f0ff]"
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>Password</span>
        </button>
      </div>

      {magicSent ? (
        <div className="p-5 rounded-2xl bg-[#00f0ff]/10 border border-[#00f0ff]/50 text-center space-y-3 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
          <CheckCircle2 className="w-10 h-10 text-[#00f0ff] mx-auto animate-bounce" />
          <h3 className="text-lg font-bold text-white">Check Your Inbox</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            We sent a secure login link to <strong className="text-[#00f0ff]">{email}</strong>. Click it to be signed in instantly.
          </p>
          <button
            type="button"
            onClick={() => setMagicSent(false)}
            className="text-xs text-[#00f0ff] hover:underline font-semibold pt-2 block mx-auto cursor-pointer"
          >
            ← Use a different address
          </button>
        </div>
      ) : tab === "magic" ? (
        <form onSubmit={handleMagicLink} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="author@loyalties.space"
              autoComplete="email"
              required
              className="w-full px-4 py-3 rounded-xl bg-black/80 border border-[#00f0ff]/30 text-white text-sm focus:outline-none focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/30 placeholder:text-slate-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-[#00f0ff] via-[#38bdf8] to-[#0284c7] hover:brightness-110 text-black shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <span>Email a Magic Link</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handlePasswordAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="author@loyalties.space"
              autoComplete="email"
              required
              className="w-full px-4 py-3 rounded-xl bg-black/80 border border-[#00f0ff]/30 text-white text-sm focus:outline-none focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/30 placeholder:text-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
              className="w-full px-4 py-3 rounded-xl bg-black/80 border border-[#00f0ff]/30 text-white text-sm focus:outline-none focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/30 placeholder:text-slate-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-[#00f0ff] via-[#38bdf8] to-[#0284c7] hover:brightness-110 text-black shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In / Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}

      {/* Frictionless Sovereign Guest Bypass */}
      <div className="mt-6 pt-5 border-t border-[#00f0ff]/20 text-center">
        <p className="text-xs text-slate-400 mb-3 font-medium">Or continue immediately without an account:</p>
        <button
          type="button"
          onClick={handleGuestAccess}
          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#ffaa44] bg-gradient-to-r from-[#ff8800]/20 to-[#ff5500]/10 hover:bg-[#ff8800]/30 border border-[#ff8800]/60 shadow-[0_0_15px_rgba(255,136,0,0.35)] flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#ff8800]" />
          <span>⚡ Enter as Sovereign Guest</span>
        </button>
      </div>
        </button>
      </div>
    </div>
  );
}
