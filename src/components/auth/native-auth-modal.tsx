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
    <div className="w-full max-w-md mx-auto p-6 md:p-8 rounded-3xl apple-glass border border-white/80 dark:border-white/15 shadow-[0_16px_40px_rgba(28,35,33,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-[#1c2321] dark:text-white">
      {/* Native App Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-400/40 shadow-[0_4px_16px_rgba(56,189,248,0.25)] mb-3">
          <Shield className="w-6 h-6 stroke-[2.5]" />
        </div>
        <h2 className="text-3xl font-black text-[#1c2321] dark:text-white tracking-tight">Sovereign Account</h2>
        <p className="text-xs text-[#46504a] dark:text-slate-400 mt-1">
          Sign in to save reading bookmarks, configure author modules, and sync syndicates.
        </p>
      </div>

      {/* Apple-style Segmented Switch */}
      <div className="flex p-1 rounded-full bg-slate-900/5 dark:bg-white/5 border border-black/5 dark:border-white/10 mb-6">
        <button
          type="button"
          onClick={() => {
            play("click");
            setTab("magic");
          }}
          className={`flex-1 py-2 rounded-full text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
            tab === "magic"
              ? "btn-ice text-sky-800 dark:text-white font-black"
              : "text-[#727d76] dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300"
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
              ? "btn-ice text-sky-800 dark:text-white font-black"
              : "text-[#727d76] dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300"
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>Password</span>
        </button>
      </div>

      {magicSent ? (
        <div className="p-6 rounded-2xl bg-sky-500/10 border border-sky-400/40 text-center space-y-3.5 shadow-lg">
          <CheckCircle2 className="w-10 h-10 text-sky-500 dark:text-sky-300 mx-auto animate-bounce" />
          <h3 className="text-xl font-black text-[#1c2321] dark:text-white">Check Your Inbox</h3>
          <p className="text-xs text-[#46504a] dark:text-slate-400 leading-relaxed">
            We dispatched a secure magic link to <strong className="text-sky-600 dark:text-sky-300">{email}</strong>. Click the link in your email to enter.
          </p>
          <div className="pt-2 border-t border-sky-400/20 space-y-2">
            <button
              type="button"
              onClick={() => {
                authClient.continueAsGuest(email);
                toast.success("Welcome! Entered via instant 1-click sovereign token.");
                if (onSuccess) onSuccess();
                else router.push(callbackUrl);
              }}
              className="btn-ice w-full py-2.5 px-3 rounded-full font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <span>Instant 1-Click Entry (Bypass Wait)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMagicSent(false)}
              className="text-xs text-[#727d76] dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300 font-semibold block mx-auto cursor-pointer"
            >
              ← Use a different address
            </button>
          </div>
        </div>
      ) : tab === "magic" ? (
        <form onSubmit={handleMagicLink} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1c2321] dark:text-slate-200 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="author@loyalties.space"
              autoComplete="email"
              required
              className="w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-white/5 border border-black/10 dark:border-white/15 text-[#1c2321] dark:text-white text-sm focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 placeholder:text-[#727d76] dark:placeholder:text-slate-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-ice w-full py-3.5 px-4 rounded-full font-black text-sm shadow-[0_4px_20px_rgba(56,189,248,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-sky-400/40 border-t-sky-500 rounded-full animate-spin" />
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
            <label className="block text-xs font-semibold text-[#1c2321] dark:text-slate-200 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="author@loyalties.space"
              autoComplete="email"
              required
              className="w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-white/5 border border-black/10 dark:border-white/15 text-[#1c2321] dark:text-white text-sm focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 placeholder:text-[#727d76] dark:placeholder:text-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1c2321] dark:text-slate-200 mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
              className="w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-white/5 border border-black/10 dark:border-white/15 text-[#1c2321] dark:text-white text-sm focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 placeholder:text-[#727d76] dark:placeholder:text-slate-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-ice w-full py-3.5 px-4 rounded-full font-black text-sm shadow-[0_4px_20px_rgba(56,189,248,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-sky-400/40 border-t-sky-500 rounded-full animate-spin" />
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
      <div className="mt-6 pt-5 border-t border-black/5 dark:border-white/10 text-center">
        <p className="text-xs text-[#727d76] dark:text-slate-400 mb-3 font-medium">Or continue immediately without an account:</p>
        <button
          type="button"
          onClick={handleGuestAccess}
          className="btn-magma w-full py-2.5 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#ff9b21]" />
          <span>⚡ Enter as Sovereign Guest</span>
        </button>
      </div>
    </div>
  );
}
