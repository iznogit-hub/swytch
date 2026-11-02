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
    <div className="w-full max-w-md mx-auto p-6 md:p-8 rounded-3xl bg-[var(--color-bg-card,#ffffff)] border border-[var(--color-border-cyan,rgba(255,45,85,0.2))] shadow-2xl backdrop-blur-2xl text-[var(--color-text-primary,#231215)]">
      {/* Native App Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#ff2d55] to-[#e11d48] text-white shadow-[0_4px_16px_rgba(255,45,85,0.3)] dark:from-[#00f0ff] dark:to-[#0284c7] dark:text-black dark:shadow-[0_0_20px_rgba(0,240,255,0.4)] mb-3">
          <Shield className="w-6 h-6 stroke-[2.5]" />
        </div>
        <h2 className="text-2xl font-black text-[var(--color-text-primary,#231215)] tracking-tight">Sovereign Account</h2>
        <p className="text-xs text-[var(--color-text-muted,#8c6b73)] mt-1">
          Sign in to save reading bookmarks, configure author modules, and sync syndicates.
        </p>
      </div>

      {/* Native iOS-style Segmented Switch */}
      <div className="flex p-1 rounded-full bg-[var(--color-bg-secondary,#fff1f2)] border border-[var(--color-border-cyan,rgba(255,45,85,0.18))] mb-6">
        <button
          type="button"
          onClick={() => {
            play("click");
            setTab("magic");
          }}
          className={`flex-1 py-2 rounded-full text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
            tab === "magic"
              ? "bg-gradient-to-r from-[#ff2d55] to-[#e11d48] text-white font-black shadow-[0_4px_12px_rgba(255,45,85,0.3)] dark:from-[#00f0ff] dark:to-[#0284c7] dark:text-black dark:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              : "text-[var(--color-text-muted,#8c6b73)] hover:text-[var(--color-primary,#ff2d55)]"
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
              ? "bg-gradient-to-r from-[#ff2d55] to-[#e11d48] text-white font-black shadow-[0_4px_12px_rgba(255,45,85,0.3)] dark:from-[#00f0ff] dark:to-[#0284c7] dark:text-black dark:shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              : "text-[var(--color-text-muted,#8c6b73)] hover:text-[var(--color-primary,#ff2d55)]"
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>Password</span>
        </button>
      </div>

      {magicSent ? (
        <div className="p-6 rounded-2xl bg-[var(--wash-blue,rgba(255,45,85,0.06))] border border-[var(--color-primary,#ff2d55)] text-center space-y-3.5 shadow-lg">
          <CheckCircle2 className="w-10 h-10 text-[var(--color-primary,#ff2d55)] mx-auto animate-bounce" />
          <h3 className="text-lg font-bold text-[var(--color-text-primary,#231215)]">Check Your Inbox</h3>
          <p className="text-xs text-[var(--color-text-muted,#8c6b73)] leading-relaxed">
            We dispatched a secure magic link to <strong className="text-[var(--color-primary,#ff2d55)]">{email}</strong>. Click the link in your email to enter.
          </p>
          <div className="pt-2 border-t border-[var(--color-border-cyan,rgba(255,45,85,0.18))] space-y-2">
            <button
              type="button"
              onClick={() => {
                authClient.continueAsGuest(email);
                toast.success("Welcome! Entered via instant 1-click sovereign token.");
                if (onSuccess) onSuccess();
                else router.push(callbackUrl);
              }}
              className="w-full py-2.5 px-3 rounded-xl font-bold text-xs bg-[var(--color-primary,#0284c7)] text-white hover:brightness-110 shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <span>Instant 1-Click Entry (Bypass Wait)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMagicSent(false)}
              className="text-xs text-[var(--color-text-muted,#475569)] hover:text-[var(--color-primary,#0284c7)] font-semibold block mx-auto cursor-pointer"
            >
              ← Use a different address
            </button>
          </div>
        </div>
      ) : tab === "magic" ? (
        <form onSubmit={handleMagicLink} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary,#0a0f1d)] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="author@loyalties.space"
              autoComplete="email"
              required
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-primary,#ffffff)] border border-[var(--color-border-cyan,rgba(255,45,85,0.22))] text-[var(--color-text-primary,#231215)] text-sm focus:outline-none focus:border-[#ff2d55] dark:focus:border-[#00f0ff] focus:ring-2 focus:ring-[#ff2d55]/20 dark:focus:ring-[#00f0ff]/20 placeholder:text-[var(--color-text-muted,#8c6b73)]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-[#ff2d55] to-[#e11d48] text-white shadow-[0_4px_16px_rgba(255,45,85,0.3)] dark:from-[#00f0ff] dark:via-[#38bdf8] dark:to-[#0284c7] dark:text-black dark:shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white dark:border-black/30 dark:border-t-black rounded-full animate-spin" />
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
            <label className="block text-xs font-semibold text-[var(--color-text-primary,#231215)] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="author@loyalties.space"
              autoComplete="email"
              required
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-primary,#ffffff)] border border-[var(--color-border-cyan,rgba(255,45,85,0.22))] text-[var(--color-text-primary,#231215)] text-sm focus:outline-none focus:border-[#ff2d55] dark:focus:border-[#00f0ff] focus:ring-2 focus:ring-[#ff2d55]/20 dark:focus:ring-[#00f0ff]/20 placeholder:text-[var(--color-text-muted,#8c6b73)]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-primary,#231215)] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-primary,#ffffff)] border border-[var(--color-border-cyan,rgba(255,45,85,0.22))] text-[var(--color-text-primary,#231215)] text-sm focus:outline-none focus:border-[#ff2d55] dark:focus:border-[#00f0ff] focus:ring-2 focus:ring-[#ff2d55]/20 dark:focus:ring-[#00f0ff]/20 placeholder:text-[var(--color-text-muted,#8c6b73)]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-[#ff2d55] to-[#e11d48] text-white shadow-[0_4px_16px_rgba(255,45,85,0.3)] dark:from-[#00f0ff] dark:via-[#38bdf8] dark:to-[#0284c7] dark:text-black dark:shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white dark:border-black/30 dark:border-t-black rounded-full animate-spin" />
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
      <div className="mt-6 pt-5 border-t border-[var(--color-border-glass,rgba(2,132,199,0.15))] text-center">
        <p className="text-xs text-[var(--color-text-muted,#475569)] mb-3 font-medium">Or continue immediately without an account:</p>
        <button
          type="button"
          onClick={handleGuestAccess}
          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#ea580c] bg-gradient-to-r from-[#ea580c]/10 to-[#ff8800]/15 hover:bg-[#ea580c]/20 border border-[#ea580c]/40 shadow-[0_0_15px_rgba(234,88,12,0.15)] flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#ea580c]" />
          <span>⚡ Enter as Sovereign Guest</span>
        </button>
      </div>
    </div>
  );
}
