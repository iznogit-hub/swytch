'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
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
  Mail,
  Users,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { firebaseAuth, AMBER_OWNER_PROFILE, NAINA_CREATOR_PROFILE, SwytchRole } from '@/lib/firebase-auth';

function OnboardingContent() {
  const searchParams = useSearchParams();
  const inviteCode = searchParams?.get('invite');

  const [step, setStep] = useState(0); // Step 0: Firebase Auth
  const [authMode, setAuthMode] = useState<'amber' | 'naina' | 'invite'>(inviteCode ? 'invite' : 'amber');
  const [inviteEmail, setInviteEmail] = useState('');
  const [currentRole, setCurrentRole] = useState<SwytchRole>('owner');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [acceptedMember, setAcceptedMember] = useState<any>(null);

  useEffect(() => {
    if (inviteCode) {
      setAuthMode('invite');
      const members = firebaseAuth.getTeamMembers();
      const match = members.find((m) => m.id === inviteCode || m.inviteCode === inviteCode);
      if (match) {
        setInviteEmail(match.email);
        setCurrentRole(match.role);
      }
    }
  }, [inviteCode]);

  const handleStep0Auth = async () => {
    setIsLoggingIn(true);
    try {
      if (authMode === 'amber') {
        const user = await firebaseAuth.signInWithEmail('amber@shiningtarot.com');
        setCurrentRole(user.role);
      } else if (authMode === 'naina') {
        const user = await firebaseAuth.signInWithInstagram('mock_ig_oauth_code');
        setCurrentRole(user.role);
      } else {
        // New Team Member Invite Auto-Accept
        const email = inviteEmail.trim().toLowerCase();
        const accepted = await firebaseAuth.acceptInvite(email, `fb_usr_${Date.now()}`);
        if (accepted) {
          setAcceptedMember(accepted);
          setCurrentRole(accepted.role);
          await firebaseAuth.signInWithEmail(email);
        } else {
          // If not in pre-invited list, create and auto-accept
          const { member } = await firebaseAuth.inviteMember(email, 'creator');
          const res = await firebaseAuth.acceptInvite(email, `fb_usr_${Date.now()}`);
          setAcceptedMember(res || member);
          setCurrentRole(res?.role || member.role);
          await firebaseAuth.signInWithEmail(email);
        }
      }
      setStep(1);
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Get destination link based on role
  const getDestinationLink = () => {
    switch (currentRole) {
      case 'creator':
        return '/';
      case 'moderator':
        return '/engagement';
      case 'viewer':
        return '/analytics';
      case 'admin':
      case 'owner':
      default:
        return '/dashboard';
    }
  };

  const getDestinationLabel = () => {
    switch (currentRole) {
      case 'creator':
        return 'Enter Easy Mode Command Center (/)';
      case 'moderator':
        return 'Go to Engagement & Moderation Inbox (/engagement)';
      case 'viewer':
        return 'View Distribution Analytics (/analytics)';
      case 'admin':
      case 'owner':
      default:
        return 'Enter Swytch OS Dashboard (/dashboard)';
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8">
        {/* Progress Header */}
        <div className="space-y-3 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600/10 text-violet-400 border border-violet-500/20 px-3 py-1 text-xs font-bold font-mono">
            <Zap className="h-3.5 w-3.5" /> Swytch OS • Team Onboarding
          </span>
          <h1 className="text-3xl font-black text-white tracking-tight">
            Join the Shining Tarot Team Stack
          </h1>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            App ID: 861417216100392 &bull; Firebase Auth Identity &bull; Role: <strong className="text-white capitalize">{currentRole}</strong>
          </p>

          {/* Stepper Bar */}
          <div className="flex items-center justify-center gap-2 pt-4">
            {['Firebase Auth', 'Instagram Connect', 'Pages & WhatsApp', 'Launch Ready'].map((label, idx) => (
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

        {/* STEP 0: FIREBASE AUTH LOGIN & INVITE ACCEPT */}
        {step === 0 && (
          <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-8 shadow-2xl space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Lock className="h-5 w-5 text-violet-400" />
                Step 0: Authenticate via Firebase Auth
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Select your account or accept an organization invite with your team role.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('amber');
                  setCurrentRole('owner');
                }}
                className={`p-4 rounded-2xl border text-left transition space-y-1.5 ${
                  authMode === 'amber'
                    ? 'border-violet-500/80 bg-violet-950/20 shadow-lg'
                    : 'border-zinc-800 bg-zinc-900/60 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white">Amber (Owner)</span>
                  <span className="rounded bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 text-[9px] font-bold">
                    OWNER
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400 truncate">amber@shiningtarot.com</p>
                <p className="text-[9px] text-zinc-500">Full system access & billing.</p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthMode('naina');
                  setCurrentRole('creator');
                }}
                className={`p-4 rounded-2xl border text-left transition space-y-1.5 ${
                  authMode === 'naina'
                    ? 'border-violet-500/80 bg-violet-950/20 shadow-lg'
                    : 'border-zinc-800 bg-zinc-900/60 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white">Naina (Creator)</span>
                  <span className="rounded bg-pink-500/20 text-pink-300 px-1.5 py-0.5 text-[9px] font-bold">
                    CREATOR
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400 truncate">@naina_850k</p>
                <p className="text-[9px] text-zinc-500">Locked to Easy Mode.</p>
              </button>

              <button
                type="button"
                onClick={() => setAuthMode('invite')}
                className={`p-4 rounded-2xl border text-left transition space-y-1.5 ${
                  authMode === 'invite'
                    ? 'border-violet-500/80 bg-violet-950/20 shadow-lg'
                    : 'border-zinc-800 bg-zinc-900/60 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white">Team Member</span>
                  <span className="rounded bg-amber-500/20 text-amber-300 px-1.5 py-0.5 text-[9px] font-bold">
                    INVITE
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400 truncate">Enter invited email</p>
                <p className="text-[9px] text-zinc-500">Auto-accept team invite.</p>
              </button>
            </div>

            {authMode === 'invite' && (
              <div className="p-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 space-y-3">
                <label className="block text-xs font-bold text-zinc-300">
                  Enter Your Invited Email Address:
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
                  <input
                    type="email"
                    placeholder="teammate@shiningtarot.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <p className="text-[10px] text-zinc-400">
                  If you have been invited by Amber, signing in will automatically activate your team role.
                </p>
              </div>
            )}

            <button
              onClick={handleStep0Auth}
              disabled={isLoggingIn || (authMode === 'invite' && !inviteEmail.trim())}
              className="w-full py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoggingIn ? 'Authenticating & Joining Team...' : 'Continue to Stack Configuration'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* STEP 1: INSTAGRAM CONNECTION (OPTIONAL FOR MODERATOR/VIEWER) */}
        {step === 1 && (
          <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-8 shadow-2xl space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Instagram className="h-5 w-5 text-pink-400" />
                Step 1: Connect Instagram Account
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                {currentRole === 'moderator' || currentRole === 'viewer'
                  ? 'Optional for your role. You can skip this step.'
                  : 'Required for Creators, Admins, and Owners to publish and cross-collab.'}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 font-bold text-xs">
                  IG
                </div>
                <div>
                  <p className="text-sm font-bold text-white">@shiningtarot & Collab Creators</p>
                  <p className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> Instagram Graph API v23.0 Token Active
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

        {/* STEP 2: FACEBOOK & WHATSAPP (OPTIONAL) */}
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
                  <span className="font-bold text-white">WhatsApp Business Account (India UPI)</span>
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

        {/* STEP 3: LAUNCH READY (REDIRECT BASED ON ROLE) */}
        {step === 3 && (
          <div className="rounded-3xl border border-emerald-500/40 bg-gradient-to-br from-emerald-950/40 via-[#111115] to-violet-950/40 p-8 shadow-2xl space-y-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-black font-black shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              <Sparkles className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Welcome to the Team!</h2>
              <p className="text-xs text-zinc-300 mt-1 max-w-md mx-auto">
                Your role as <strong className="text-emerald-400 capitalize">{currentRole}</strong> has been configured with dedicated permissions.
              </p>
            </div>

            <Link
              href={getDestinationLink()}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm shadow-[0_0_25px_rgba(16,185,129,0.4)] transition"
            >
              {getDestinationLabel()}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-zinc-400 font-mono text-xs">
          Loading Swytch OS Onboarding...
        </div>
      }
    >
      <OnboardingContent />
    </React.Suspense>
  );
}

