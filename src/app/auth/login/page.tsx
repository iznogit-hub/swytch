'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import {
  Loader2,
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  Sparkles,
  Users,
  Instagram,
  CheckCircle2,
} from 'lucide-react';
import { toast } from 'sonner';
import { useSfx } from '@/hooks/use-sfx';
import { useAuth } from '@/lib/context/auth-context';
import { firebaseAuth } from '@/lib/firebase-auth';

export default function LoginPage() {
  const router = useRouter();
  const { play } = useSfx();

  const { user, loading: authLoading } = useAuth();
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      router.replace('/');
    }
  }, [user, authLoading, router]);

  const nextPath = () => {
    if (typeof window === 'undefined') return '/';
    const next = new URLSearchParams(window.location.search).get('next') || '/';
    return next.startsWith('/') && !next.startsWith('//') ? next : '/';
  };

  const handleGoogleLogin = async () => {
    play('click');
    setGoogleLoading(true);
    toast.loading('Signing in with Google...', { id: 'google-auth' });

    try {
      await signInWithPopup(auth, googleProvider);
      document.cookie = 'swytch_role=owner; Path=/; SameSite=Lax; Max-Age=1209600';
      play('success');
      toast.success('Signed In Successfully', {
        id: 'google-auth',
        description: 'Welcome to Swytch OS! Opening Command Center...',
      });
      router.push(nextPath());
    } catch (error: any) {
      play('error');
      console.warn('AUTH_POPUP_NOTICE:', error?.code || error?.message);
      toast.error('Sign In Notice', {
        id: 'google-auth',
        description: 'Popup was closed. You can explore with quick tester login below.',
      });
      setGoogleLoading(false);
    }
  };

  const handleQuickLogin = async (email: string, roleName: string) => {
    play('click');
    toast.loading(`Signing in as ${roleName}...`, { id: 'quick-auth' });
    try {
      await firebaseAuth.signInWithEmail(email);
      const role = email === 'iznoatwork@gmail.com' ? 'owner' : 'creator';
      document.cookie = `swytch_role=${role}; Path=/; SameSite=Lax; Max-Age=1209600`;
      play('success');
      toast.success(`Authenticated as ${roleName}`, {
        id: 'quick-auth',
        description: 'Redirecting to your workspace...',
      });
      router.push(nextPath());
    } catch (err: any) {
      toast.error('Auth failed', { id: 'quick-auth', description: err.message });
    }
  };

  return (
    <div className="w-full max-w-lg min-h-[520px] flex flex-col justify-center bg-[#111115]/90 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl relative z-10 overflow-hidden border border-zinc-800">
      {/* Ambient Glow Flares */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-violet-600/15 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* LOADING STATE */}
      {authLoading || user ? (
        <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300 relative z-10 py-12">
          <div className="w-16 h-16 bg-[#0a0a0a] text-violet-400 border border-violet-500/30 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-violet-500/15">
            <Loader2 className="animate-spin w-7 h-7" />
          </div>
          <h3 className="text-xl font-extrabold text-white font-display tracking-tight mb-1">
            Signing you in...
          </h3>
          <span className="text-xs text-zinc-400 font-mono">Loading Command Center...</span>
        </div>
      ) : (
        <div className="space-y-6 relative z-10 animate-in fade-in duration-500 text-center">
          {/* Header Icon & Branding */}
          <div>
            <div className="w-16 h-16 bg-[#0a0a0a] text-violet-400 border border-violet-500/30 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-2xl shadow-violet-500/20">
              <Zap className="h-8 w-8 fill-violet-400" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-[10px] font-mono font-bold uppercase tracking-widest mb-3">
              <Sparkles size={11} className="text-violet-400" />
              SWYTCH OS &bull; APP ID: 861417216100392
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight mb-1.5">
              Sign In to Swytch OS
            </h1>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
              Centralized distribution network for Shining Tarot. Access Collab publishing, Meta AI Brain,
              and real-time telemetry.
            </p>
          </div>

          {/* Quick Feature Grid */}
          <div className="grid grid-cols-2 gap-2 py-1">
            <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-violet-400 flex items-center justify-center gap-1">
                <Sparkles size={11} /> Meta AI
              </span>
              <p className="text-[9px] text-zinc-400 font-mono">Llama 3 70B</p>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-emerald-400 flex items-center justify-center gap-1">
                <CheckCircle2 size={11} /> Token Vault
              </span>
              <p className="text-[9px] text-zinc-400 font-mono">AES-256-GCM</p>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="space-y-3 pt-1">
            {/* Direct Guest Bypass Button */}
            <Link
              href="/dashboard"
              className="w-full h-12 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-black text-xs uppercase tracking-wider transition-all rounded-full flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
            >
              <Sparkles size={16} />
              <span>Direct Guest Access &bull; Enter Dashboard</span>
              <ArrowRight size={14} />
            </Link>

            <div className="flex items-center gap-2 my-2">
              <div className="h-px bg-zinc-800 flex-1" />
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">or login if configured</span>
              <div className="h-px bg-zinc-800 flex-1" />
            </div>

            {/* Primary Google Login Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="w-full h-12 bg-violet-600 hover:bg-violet-500 text-white font-black text-xs uppercase tracking-wider transition-all rounded-full flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              {googleLoading ? (
                <Loader2 className="animate-spin w-5 h-5 text-white" />
              ) : (
                <>
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#ffffff"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#ffffff"
                      opacity="0.8"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#ffffff"
                      opacity="0.8"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#ffffff"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {/* Quick Owner Login */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => handleQuickLogin('iznoatwork@gmail.com', 'Amber Kumar (Owner)')}
                className="w-full h-11 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-xs font-bold text-white transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Quick Sign In &bull; Amber Kumar (Owner)</span>
              </button>
            </div>

            {/* Team Onboarding & Invite Link */}
            <Link
              href="/onboarding"
              className="w-full h-10 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-white font-bold text-xs transition-all rounded-2xl flex items-center justify-center gap-2 border border-zinc-800"
            >
              <Users size={13} className="text-violet-400" />
              <span>Have an Invite Code? Enter Onboarding</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Security Guarantee */}
          <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck size={13} /> App Review Ready
            </span>
            <span className="flex items-center gap-1">
              <Lock size={11} className="text-violet-400" /> Safe & Encrypted
            </span>
          </div>
        </div>
      )}
    </div>
  );
}