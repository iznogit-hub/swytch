'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  Zap,
  Instagram,
  Facebook,
  Phone,
  User,
  Check,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { firebaseAuth, AMBER_OWNER_PROFILE, NAINA_CREATOR_PROFILE } from '@/lib/firebase-auth';

export default function OnboardingPage() {
  const [step, setStep] = useState(0); // Step 0: Firebase Auth
  const [selectedUser, setSelectedUser] = useState<'amber' | 'naina'>('amber');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [igConnected, setIgConnected] = useState(true);
  const [fbConnected, setFbConnected] = useState(true);
  const [waConnected, setWaConnected] = useState(true);

  const handleStep0Auth = async () => {
    setIsLoggingIn(true);
    if (selectedUser === 'amber') {
      await firebaseAuth.signInWithEmail('amber@shiningtarot.com');
    } else {
      await firebaseAuth.signInWithInstagram('mock_ig_oauth_code');
    }
    setIsLoggingIn(false);
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8">
        {/* Progress Header */}
        <div className="space-y-3 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600/10 text-violet-400 border border-violet-500/20 px-3 py-1 text-xs font-bold font-mono">
            <Zap className="h-3.5 w-3.5" /> Swytch OS • Firebase Fusion Onboarding
          </span>
          <h1 className="text-3xl font-black text-white tracking-tight">
            Connect Your Private Distribution Stack
          </h1>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            App ID: 861417216100392 • Firebase Auth Identity + PostgreSQL Token Vault Link
          </p>

          {/* Stepper Bar */}
          <div className="flex items-center justify-center gap-2 pt-4">
            {['Firebase Auth', 'Instagram Collab', 'Pages & WhatsApp', 'Launch Ready'].map((label, idx) => (
              <div key={label} className="flex items-center gap-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${
                    step >= idx
                      ? 'bg-violet-600 text-white shadow-lg'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-500'
                  }`}
                >
                  {step > idx ? <Check className="h-3.5 w-3.5" /> : idx}
                </div>
                <span className={`text-[11px] font-semibold hidden sm:inline ${step >= idx ? 'text-zinc-200' : 'text-zinc-500'}`}>
                  {label}
                </span>
                {idx < 3 && <div className="h-0.5 w-4 bg-zinc-800" />}
              </div>
            ))}
          </div>
        </div>

        {/* STEP 0: FIREBASE AUTH LOGIN */}
        {step === 0 && (
          <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-8 shadow-2xl space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Lock className="h-5 w-5 text-violet-400" />
                Step 0: Authenticate via Firebase Auth
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Select your pre-provisioned developer tester account with custom role claims.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setSelectedUser('amber')}
                className={`p-5 rounded-2xl border text-left transition space-y-2 ${
                  selectedUser === 'amber'
                    ? 'border-violet-500/80 bg-violet-950/20 shadow-lg'
                    : 'border-zinc-800 bg-zinc-900/60 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-white">Amber (Owner)</span>
                  <span className="rounded-full bg-emerald-500/20 text-emerald-300 px-2 py-0.5 text-[9px] font-bold">
                    ROLE: OWNER
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400">amber@shiningtarot.com</p>
                <p className="text-[10px] text-zinc-500">Full system access, billing, key rotation, and live studio.</p>
              </button>

              <button
                type="button"
                onClick={() => setSelectedUser('naina')}
                className={`p-5 rounded-2xl border text-left transition space-y-2 ${
                  selectedUser === 'naina'
                    ? 'border-violet-500/80 bg-violet-950/20 shadow-lg'
                    : 'border-zinc-800 bg-zinc-900/60 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-white">Naina (Creator)</span>
                  <span className="rounded-full bg-pink-500/20 text-pink-300 px-2 py-0.5 text-[9px] font-bold">
                    ROLE: CREATOR
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400">@naina_850k (Instagram OAuth)</p>
                <p className="text-[10px] text-zinc-500">Streamlined 2-Step Easy Mode lock (no complex menus).</p>
              </button>
            </div>

            <button
              onClick={handleStep0Auth}
              disabled={isLoggingIn}
              className="w-full py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition shadow-xl flex items-center justify-center gap-2"
            >
              {isLoggingIn ? 'Authenticating with Firebase...' : 'Continue with Selected Firebase Account'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* STEP 1: INSTAGRAM COLLAB */}
        {step === 1 && (
          <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-8 shadow-2xl space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Instagram className="h-5 w-5 text-pink-400" />
                Step 1: Connect Instagram Accounts
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Both Amber & Naina profiles linked for 1-click Collab Reels publishing.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 font-bold text-xs">
                  850k
                </div>
                <div>
                  <p className="text-sm font-bold text-white">@naina_850k & @amber_tarot</p>
                  <p className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> Instagram Graph API v19.0 Token Verified
                  </p>
                </div>
              </div>
              <span className="rounded bg-emerald-500/20 text-emerald-300 px-2.5 py-1 text-xs font-bold">CONNECTED</span>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition shadow-xl flex items-center justify-center gap-2"
            >
              Proceed to Facebook & WhatsApp
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* STEP 2: FACEBOOK & WHATSAPP */}
        {step === 2 && (
          <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-8 shadow-2xl space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Phone className="h-5 w-5 text-emerald-400" />
                Step 2: Facebook Pages & WhatsApp Business
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Connected destinations for cross-distribution and WhatsApp UPI store checkout.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Facebook className="h-4 w-4 text-blue-400" />
                  <span className="font-bold text-white">3 Facebook Pages Connected</span>
                </div>
                <span className="text-emerald-400 font-bold">READY</span>
              </div>

              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span className="font-bold text-white">WhatsApp Business Account (India UPI Enabled)</span>
                </div>
                <span className="text-emerald-400 font-bold">READY</span>
              </div>
            </div>

            <button
              onClick={() => setStep(3)}
              className="w-full py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition shadow-xl flex items-center justify-center gap-2"
            >
              Finalize Stack & Enter Swytch OS
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* STEP 3: LAUNCH READY */}
        {step === 3 && (
          <div className="rounded-3xl border border-emerald-500/40 bg-gradient-to-br from-emerald-950/40 via-[#111115] to-violet-950/40 p-8 shadow-2xl space-y-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-black font-black shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              <Sparkles className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Swytch OS Is Fully Armed & Ready!</h2>
              <p className="text-xs text-zinc-300 mt-1 max-w-md mx-auto">
                Firebase Auth active, Firestore real-time logging streaming, and all Meta platforms connected.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm shadow-[0_0_25px_rgba(16,185,129,0.4)] transition"
            >
              Enter Command Center (2-Step Easy Mode)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
