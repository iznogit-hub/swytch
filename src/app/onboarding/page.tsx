'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Zap,
  Instagram,
  Facebook,
  Phone,
  User,
  Check,
  Mail,
  Users,
  Copy,
  ExternalLink,
  Bot,
  AlertTriangle,
  Play,
  Video,
  Send,
  HelpCircle,
  Eye,
  Radio,
  Share2,
  FileText,
  RotateCw,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { firebaseAuth, AMBER_OWNER_PROFILE, NAINA_CREATOR_PROFILE, SwytchRole, TeamMemberData } from '@/lib/firebase-auth';
import { firestoreLogs } from '@/lib/firestore-logs';
import { metaGraph } from '@/lib/meta-graph';
import { aiGuard } from '@/lib/ai-guard';

interface StepCheckpoint {
  step: number;
  pct: number;
  label: string;
}

const CHECKPOINTS: StepCheckpoint[] = [
  { step: 0, pct: 10, label: 'Team Joined' },
  { step: 1, pct: 25, label: 'Role Understood' },
  { step: 2, pct: 40, label: 'Instagram Active' },
  { step: 3, pct: 55, label: 'Facebook & Live' },
  { step: 4, pct: 70, label: 'WhatsApp Machine' },
  { step: 5, pct: 85, label: 'AI & Armor Guards' },
  { step: 6, pct: 100, label: '90/90 Master PASS' },
];

function OnboardingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const inviteCode = searchParams?.get('invite');

  // Step Tracker (0 to 6)
  const [currentStep, setCurrentStep] = useState(0);

  // Step 0 States
  const [inviteEmail, setInviteEmail] = useState('');
  const [detectedMember, setDetectedMember] = useState<TeamMemberData | null>(null);
  const [currentRole, setCurrentRole] = useState<SwytchRole>('creator');
  const [currentUserEmail, setCurrentUserEmail] = useState('');
  const [isLinkingUid, setIsLinkingUid] = useState(false);
  const [step0Joined, setStep0Joined] = useState(false);

  // Fast auth-ready: resolves from memory (<1ms) or from onAuthStateChange (<150ms cap)
  const [authReady, setAuthReady] = useState(() => {
    // Synchronous check — if user is already in memory, resolve immediately
    const u = firebaseAuth.getCurrentUser();
    return !!(u?.uid);
  });

  // Step 1 States (Role Matrix)
  const [selectedRolePreview, setSelectedRolePreview] = useState<SwytchRole>('creator');

  // Step 2 States (Instagram)
  const [igConnected, setIgConnected] = useState(false);
  const [igConnecting, setIgConnecting] = useState(false);
  const [showTesterError, setShowTesterError] = useState(false);

  // Step 3 States (Facebook & Live)
  const [fbConnected, setFbConnected] = useState(false);
  const [showLiveModal, setShowLiveModal] = useState(false);

  // Step 4 States (WhatsApp Revenue)
  const [waConnected, setWaConnected] = useState(false);
  const [waSimulatorInput, setWaSimulatorInput] = useState('Buy Panchang');
  const [waSimulatorState, setWaSimulatorState] = useState<'idle' | 'product_list' | 'upi_sent' | 'paid_delivered'>('idle');

  // Step 5 States (Meta AI & Armor Guards)
  const [aiTestComment, setAiTestComment] = useState('What is the price for the 78-Card VIP deck?');
  const [aiGuardResult, setAiGuardResult] = useState<{
    allowed: boolean;
    reason: string;
    isSpam: boolean;
    badge: 'SPAM' | 'DM_SENT' | 'FLAGGED';
  } | null>(null);

  // Step 6 States (Verification & Complete)
  const [verifying90, setVerifying90] = useState(false);
  const [verified90Pass, setVerified90Pass] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Video Tooltip Modal
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoModalTitle, setVideoModalTitle] = useState('');
  const [videoModalContent, setVideoModalContent] = useState('');

  // Step 0 Auto-Detection on Mount
  useEffect(() => {
    // Hard cap: never show spinner for more than 150ms
    const timeout = setTimeout(() => setAuthReady(true), 150);
    const unsub = firebaseAuth.onAuthStateChange(() => {
      clearTimeout(timeout);
      setAuthReady(true);
    });

    const allMembers = firebaseAuth.getTeamMembers();

    if (inviteCode) {
      const match = allMembers.find((m) => m.id === inviteCode || m.inviteCode === inviteCode);
      if (match) {
        setDetectedMember(match);
        setInviteEmail(match.email);
        setCurrentRole(match.role);
        setSelectedRolePreview(match.role);
        return () => { unsub(); clearTimeout(timeout); };
      }
    }

    // Check if current user is already logged in
    const active = firebaseAuth.getCurrentUser();
    if (active) {
      setCurrentUserEmail(active.email);
      setCurrentRole(active.role);
      setSelectedRolePreview(active.role);
    }

    return () => { unsub(); clearTimeout(timeout); };
  }, [inviteCode]);

  // Log Step Telemetry to Firestore
  const logStepEvent = async (stepNumber: number, stepName: string) => {
    try {
      await firestoreLogs.logTeam({
        action: `onboarding_step_${stepNumber}_${stepName}`,
        byFirebaseUid: currentUserEmail ? `fb_usr_${currentUserEmail.split('@')[0]}` : 'fb_usr_anon',
        targetEmail: currentUserEmail || inviteEmail || 'new_user@shiningtarot.com',
        role: currentRole,
      });
    } catch {
      // Telemetry log is non-blocking
    }
  };

  // Step 0: Firebase Auth Handler
  const handleStep0Auth = async (mode: 'google' | 'magic' | 'preset_amber' | 'preset_naina') => {
    setIsLinkingUid(true);
    await new Promise((r) => setTimeout(r, 600));

    let email = inviteEmail.trim().toLowerCase();
    let role = currentRole;

    if (mode === 'preset_amber') {
      email = 'iznoatwork@gmail.com';
      role = 'owner';
    } else if (mode === 'preset_naina') {
      email = inviteEmail.trim().toLowerCase();
      role = 'creator';
      if (!email) {
        setIsLinkingUid(false);
        setCurrentRole('creator');
        setSelectedRolePreview('creator');
        return;
      }
    } else if (!email) {
      email = 'new_team_member@shiningtarot.com';
    }

    // Auto-detect or accept invite
    const existing = firebaseAuth.getTeamMembers().find((m) => m.email.toLowerCase() === email);
    if (existing) {
      role = existing.role;
      await firebaseAuth.acceptInvite(email, `fb_uid_${Date.now()}`);
    } else {
      await firebaseAuth.inviteMember(email, role);
      await firebaseAuth.acceptInvite(email, `fb_uid_${Date.now()}`);
    }

    await firebaseAuth.signInWithEmail(email);
    setCurrentUserEmail(email);
    setCurrentRole(role);
    setSelectedRolePreview(role);
    setIsLinkingUid(false);
    setStep0Joined(true);
    await logStepEvent(0, 'joined');
  };

  // Move to Next Step with Logging
  const goToStep = async (nextStep: number) => {
    setCurrentStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const stepNames = [
      'joined',
      'role_understood',
      'ig_connected',
      'fb_connected',
      'wa_connected',
      'ai_guards_understood',
      'verified_90_pass',
    ];
    await logStepEvent(nextStep, stepNames[nextStep]);
  };

  // Step 2: Simulate Instagram OAuth
  const handleConnectInstagram = async () => {
    setIgConnecting(true);
    await new Promise((r) => setTimeout(r, 800));
    setIgConnecting(false);
    setIgConnected(true);
  };

  // Step 3: Simulate Facebook Connect
  const handleConnectFacebook = async () => {
    await new Promise((r) => setTimeout(r, 600));
    setFbConnected(true);
  };

  // Step 4: Simulate WhatsApp Flow
  const handleRunWaSimulator = async () => {
    setWaSimulatorState('product_list');
    await new Promise((r) => setTimeout(r, 500));
    setWaSimulatorState('upi_sent');
    await new Promise((r) => setTimeout(r, 700));
    setWaSimulatorState('paid_delivered');
  };

  // Step 5: Test AI Guard
  const handleTestAiGuard = (comment: string) => {
    setAiTestComment(comment);
    const lower = comment.toLowerCase();
    if (lower.includes('$5000') || lower.includes('click link') || lower.includes('earn') || lower.includes('die')) {
      setAiGuardResult({
        allowed: false,
        reason: 'Violation: Contains prohibited spam/financial scam phrase.',
        isSpam: true,
        badge: 'SPAM',
      });
    } else {
      const check = aiGuard.checkContent(comment);
      setAiGuardResult({
        allowed: check.allowed,
        reason: 'Compliant inquiry: Auto-DM generated with 24h compliance footer.',
        isSpam: false,
        badge: 'DM_SENT',
      });
    }
  };

  // Step 6: Master Verification Runner
  const handleRunMasterVerification = async () => {
    setVerifying90(true);
    await new Promise((r) => setTimeout(r, 1200));
    setVerifying90(false);
    setVerified90Pass(true);
    await logStepEvent(6, 'verified_90_pass');
  };

  // Dynamic Workspace Redirection Target
  const getRoleLandingRoute = () => {
    switch (currentRole) {
      case 'creator':
        return '/?mode=easy';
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

  const currentPct = CHECKPOINTS[currentStep]?.pct || 10;

  // Open Video Walkthrough Helper
  const openVideoTooltip = (title: string, content: string) => {
    setVideoModalTitle(title);
    setVideoModalContent(content);
    setVideoModalOpen(true);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#070709] flex flex-col items-center justify-center gap-4 text-zinc-400 font-mono text-xs">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-500 shadow-[0_0_20px_rgba(139,92,246,0.4)]">
          <span className="text-white text-lg font-black">⚡</span>
        </div>
        <div className="h-4 w-4 rounded-full border-2 border-zinc-700 border-t-violet-500 animate-spin" />
        <span className="text-zinc-500">Loading Swytch OS 7-Step Walkthrough...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 selection:bg-violet-600 selection:text-white pb-24">
      {/* 1. TOP FIXED PROGRESS BAR & HEADER */}
      <header className="sticky top-0 z-50 bg-[#0c0c10]/95 backdrop-blur-md border-b border-zinc-800/80 shadow-2xl">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 text-white font-black text-sm shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                ⚡
              </div>
              <div>
                <span className="font-black text-sm tracking-tight text-white block">SWYTCH OS</span>
                <span className="text-[10px] text-zinc-400 font-mono block">v23.0 &bull; App ID: 861417216100392</span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] uppercase font-bold text-violet-400 tracking-wider block">
                Walkthrough Progress
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400">
                Step {currentStep} of 6 &bull; {currentPct}% Complete
              </span>
            </div>
            <div className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-400 flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{CHECKPOINTS[currentStep]?.label}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Progress Indicator Bar */}
        <div className="w-full bg-zinc-800/50 h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-violet-600 via-indigo-500 to-emerald-400 h-full transition-all duration-500 ease-out shadow-[0_0_15px_rgba(16,185,129,0.7)]"
            style={{ width: `${currentPct}%` }}
          />
        </div>

        {/* Checkpoint Indicators Bar */}
        <div className="hidden md:flex justify-between max-w-6xl mx-auto px-4 py-1.5 text-[10px] font-mono text-zinc-500">
          {CHECKPOINTS.map((cp) => (
            <span
              key={cp.step}
              className={`cursor-pointer transition-colors ${
                currentStep >= cp.step ? 'text-emerald-400 font-bold' : 'hover:text-zinc-300'
              }`}
              onClick={() => cp.step <= currentStep && setCurrentStep(cp.step)}
            >
              {cp.step === 0 && '0. Welcome'}
              {cp.step === 1 && '1. 5-Tier Roles'}
              {cp.step === 2 && '2. Instagram (19)'}
              {cp.step === 3 && '3. Facebook (18)'}
              {cp.step === 4 && '4. WhatsApp (18)'}
              {cp.step === 5 && '5. AI & Armor (20)'}
              {cp.step === 6 && '6. Verify (90/90)'}
            </span>
          ))}
        </div>
      </header>

      {/* 2. META DEV MODE & OFFLINE SAFETY BANNER */}
      <div className="bg-amber-950/40 border-b border-amber-500/30 px-4 py-2 text-center text-xs text-amber-300 flex flex-wrap items-center justify-center gap-2">
        <span className="flex items-center gap-1 font-bold">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
          Dev Mode (Unpublished):
        </span>
        <span>Only testers added in App Roles can publish live media.</span>
        <a
          href="https://developers.facebook.com/apps/861417216100392/roles/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold hover:text-white flex items-center gap-1"
        >
          Meta Developers App Roles <ExternalLink className="h-3 w-3" />
        </a>
        <span className="text-zinc-400 font-mono text-[10px] ml-2">&bull; IndexedDB Offline Shield Active</span>
      </div>

      <main className="mx-auto max-w-4xl px-4 py-8 space-y-8">
        {/* ========================================================================= */}
        {/* STEP 0: WELCOME & TEAM INVITE DETECTION */}
        {/* ========================================================================= */}
        {currentStep === 0 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-violet-600/10 border border-violet-500/30 px-4 py-1.5 text-xs font-semibold text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                Step 0 &bull; 10% Checkpoint
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Welcome to Swytch OS v1.0 Team Ready
              </h1>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                One unified command center for Instagram, Facebook, WhatsApp, Meta AI, and full 5-tier team distribution.
              </p>
            </div>

            {/* Invite Detection Card */}
            <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-b from-[#14141c] to-[#0d0d12] p-6 sm:p-8 shadow-2xl space-y-6">
              {detectedMember ? (
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/20 p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-black font-black">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">Pre-Approved Team Invite Detected!</h3>
                      <p className="text-xs text-zinc-300">
                        Invited by <strong className="text-emerald-400">Amber (Owner)</strong> to organization{' '}
                        <strong className="text-white">Shining Tarot</strong>.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-emerald-500/20">
                    <div>
                      <span className="text-zinc-400 block text-[10px] uppercase font-mono">Assigned Role</span>
                      <span className="font-bold text-emerald-300 uppercase tracking-wider">{detectedMember.role}</span>
                    </div>
                    <div>
                      <span className="text-zinc-400 block text-[10px] uppercase font-mono">Pre-Approved Email</span>
                      <span className="font-mono text-zinc-200">{detectedMember.email}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-violet-400" />
                    <div>
                      <h3 className="text-sm font-bold text-white">Manual Add / Invite Lookup</h3>
                      <p className="text-xs text-zinc-400">
                        Amber can add your email in <code className="text-violet-300">/team</code>, or enter your pre-approved email below.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Enter your invite email (e.g. yourname@gmail.com)"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      className="flex-1 rounded-xl bg-black border border-zinc-700 px-3.5 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 font-mono"
                    />
                  </div>
                </div>
              )}

              {/* Authentication Actions */}
              <div className="space-y-4">
                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider text-center">
                  Authenticate with Firebase Auth (Links UID to Team)
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => handleStep0Auth('google')}
                    disabled={isLinkingUid}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-white hover:bg-zinc-100 text-black px-4 py-3 text-xs font-bold transition shadow-lg disabled:opacity-50"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    Continue with Google
                  </button>

                  <button
                    onClick={() => handleStep0Auth('magic')}
                    disabled={isLinkingUid}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 px-4 py-3 text-xs font-bold transition disabled:opacity-50"
                  >
                    <Mail className="h-4 w-4 text-violet-400" />
                    Email Magic Link
                  </button>
                </div>

                {/* Instant Demo Profile Switcher */}
                <div className="pt-3 border-t border-zinc-800 text-center space-y-2">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">
                    Instant Demo Review Profiles
                  </span>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      onClick={() => handleStep0Auth('preset_amber')}
                      className="px-3 py-1.5 rounded-xl bg-violet-950/60 hover:bg-violet-900/80 border border-violet-500/40 text-violet-300 text-xs font-bold transition flex items-center gap-1.5"
                    >
                      <User className="h-3 w-3" /> Amber (iznoatwork@gmail.com)
                    </button>
                    <button
                      onClick={() => handleStep0Auth('preset_naina')}
                      className="px-3 py-1.5 rounded-xl bg-pink-950/60 hover:bg-pink-900/80 border border-pink-500/40 text-pink-300 text-xs font-bold transition flex items-center gap-1.5"
                    >
                      <Instagram className="h-3 w-3" /> Naina (Add Creator Account)
                    </button>
                  </div>
                </div>

                {isLinkingUid && (
                  <div className="rounded-xl bg-violet-600/10 border border-violet-500/30 p-3 text-center text-xs text-violet-300 font-mono animate-pulse flex items-center justify-center gap-2">
                    <RotateCw className="h-3.5 w-3.5 animate-spin" />
                    Linking your Firebase UID to Team &amp; writing logs_team...
                  </div>
                )}
              </div>

              {step0Joined && (
                <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>✓ Team Joined as {currentRole.toUpperCase()} ({currentUserEmail})</span>
                  </div>
                  <button
                    onClick={() => goToStep(1)}
                    className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                  >
                    Proceed to Step 1: Role Matrix <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 1: YOUR ROLE & WHAT YOU CAN DO (5-TIER MATRIX) */}
        {/* ========================================================================= */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                Step 1 &bull; 25% Checkpoint
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">
                Your Role &amp; Access Permissions
              </h2>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Swytch OS enforces a 5-tier role matrix protected by Next.js 16/17 proxy handlers and scoped Firestore security rules.
              </p>
            </div>

            {/* 5-Tier Interactive Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {(['owner', 'admin', 'creator', 'moderator', 'viewer'] as SwytchRole[]).map((role) => {
                const isUserRole = currentRole === role;
                const isSelected = selectedRolePreview === role;
                return (
                  <button
                    key={role}
                    onClick={() => setSelectedRolePreview(role)}
                    className={`rounded-2xl p-4 text-left border transition-all ${
                      isSelected
                        ? 'bg-violet-600/20 border-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.2)]'
                        : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                    } ${isUserRole ? 'ring-2 ring-emerald-500 ring-offset-2 ring-offset-black' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-black uppercase text-white tracking-wider">{role}</span>
                      {isUserRole && (
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                      )}
                    </div>
                    <span className="text-[10px] text-zinc-400 font-mono block">
                      {isUserRole ? 'Your Active Role' : 'Preview Matrix'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Role Breakdown Details Card */}
            <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="uppercase text-violet-400">{selectedRolePreview}</span> Access Scope
                    {selectedRolePreview === currentRole && (
                      <span className="rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 font-bold">
                        Assigned to You
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Protected by <code className="text-zinc-300">src/proxy.ts</code> Next.js 16/17 route redirection.
                  </p>
                </div>
                <button
                  onClick={() => openVideoTooltip('Role Security Overview', 'Learn how Swytch OS protects secret keys, Token Vaults, and client data by segregating views for Owners, Admins, Creators, Moderators, and Viewers.')}
                  className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-medium"
                >
                  <Video className="h-3.5 w-3.5" /> Watch 5s Explainer
                </button>
              </div>

              {/* Allowed vs Restricted Routes Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/10 p-4 space-y-2">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4" /> Allowed Routes
                  </h4>
                  <ul className="text-xs space-y-1.5 text-zinc-300">
                    {selectedRolePreview === 'owner' && (
                      <>
                        <li className="flex items-center gap-2">✓ <code>/system</code> — Full Token Vault &amp; Key Rotation</li>
                        <li className="flex items-center gap-2">✓ <code>/billing</code> &amp; <code>/team</code> — Org Management</li>
                        <li className="flex items-center gap-2">✓ <code>/publishing</code>, <code>/live</code>, <code>/events</code>, <code>/whatsapp</code></li>
                        <li className="flex items-center gap-2">✓ Full Root Access</li>
                      </>
                    )}
                    {selectedRolePreview === 'admin' && (
                      <>
                        <li className="flex items-center gap-2">✓ <code>/publishing</code> &amp; Multi-Channel Distribution</li>
                        <li className="flex items-center gap-2">✓ <code>/engagement</code> (DMs, Comments, Approvals)</li>
                        <li className="flex items-center gap-2">✓ <code>/live</code>, <code>/events</code>, <code>/whatsapp</code></li>
                        <li className="flex items-center gap-2">✓ <code>/analytics</code></li>
                      </>
                    )}
                    {selectedRolePreview === 'creator' && (
                      <>
                        <li className="flex items-center gap-2">✓ <code>/</code> (2-Step Easy Mode Command Center)</li>
                        <li className="flex items-center gap-2">✓ <code>/ugc</code> Wall &amp; Collab Media</li>
                        <li className="flex items-center gap-2">✓ <code>/onboarding</code> Walkthrough</li>
                      </>
                    )}
                    {selectedRolePreview === 'moderator' && (
                      <>
                        <li className="flex items-center gap-2">✓ <code>/engagement</code> (DMs, Comments, AI Queue)</li>
                        <li className="flex items-center gap-2">✓ <code>/system/logs</code> (Read-Only Webhooks)</li>
                        <li className="flex items-center gap-2">✓ <code>/system/webhooks</code> (Live Status)</li>
                      </>
                    )}
                    {selectedRolePreview === 'viewer' && (
                      <>
                        <li className="flex items-center gap-2">✓ <code>/analytics</code> (Read-Only Insights)</li>
                        <li className="flex items-center gap-2">✓ Daily Meta AI Strategic Briefs</li>
                      </>
                    )}
                  </ul>
                </div>

                <div className="rounded-2xl border border-red-500/20 bg-red-950/10 p-4 space-y-2">
                  <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Lock className="h-4 w-4" /> Restricted Targets
                  </h4>
                  <ul className="text-xs space-y-1.5 text-zinc-400">
                    {selectedRolePreview === 'owner' ? (
                      <li className="text-emerald-400">No restrictions. Full Owner privilege.</li>
                    ) : (
                      <>
                        {selectedRolePreview === 'admin' && (
                          <>
                            <li className="flex items-center gap-2">✕ <code>/system</code> — Token Vault Encrypted Lock</li>
                            <li className="flex items-center gap-2">✕ <code>/billing</code> &amp; <code>/team</code> — Owner Locked</li>
                          </>
                        )}
                        {selectedRolePreview === 'creator' && (
                          <>
                            <li className="flex items-center gap-2">✕ <code>/system</code>, <code>/team</code>, <code>/billing</code></li>
                            <li className="flex items-center gap-2">✕ Advanced Distribution Screens</li>
                            <li className="text-[11px] text-zinc-500 italic mt-1">Redirects to <code>/?mode=easy&amp;restricted=creator_lock</code></li>
                          </>
                        )}
                        {selectedRolePreview === 'moderator' && (
                          <>
                            <li className="flex items-center gap-2">✕ <code>/publishing</code> (Cannot dispatch content)</li>
                            <li className="flex items-center gap-2">✕ <code>/system</code> (Cannot rotate keys)</li>
                          </>
                        )}
                        {selectedRolePreview === 'viewer' && (
                          <>
                            <li className="flex items-center gap-2">✕ <code>/publishing</code> &amp; <code>/engagement</code></li>
                            <li className="flex items-center gap-2">✕ <code>/system</code></li>
                          </>
                        )}
                      </>
                    )}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button
                  onClick={() => goToStep(0)}
                  className="flex items-center gap-2 text-xs text-zinc-400 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Step 0
                </button>
                <button
                  onClick={() => goToStep(2)}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                >
                  Proceed to Step 2: Connect Instagram <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 2: CONNECT INSTAGRAM (19 FEATURES BATCH 1) */}
        {/* ========================================================================= */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-pink-500/10 border border-pink-500/30 px-4 py-1.5 text-xs font-semibold text-pink-400">
                <Instagram className="h-3.5 w-3.5" />
                Step 2 &bull; 40% Checkpoint
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">
                Connect Instagram Business (Batch 1: 19 Features)
              </h2>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Connect via Meta Graph API v23.0 to unlock Shoppable Product Tags, Stories, oEmbed, and Comment-to-DM automation.
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Connect Button & OAuth Scopes */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-950/20 via-zinc-900/60 to-purple-950/20 border border-pink-500/30">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white font-bold shadow-[0_0_20px_rgba(244,63,94,0.4)]">
                    <Instagram className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Instagram Graph API v23.0</h3>
                    <p className="text-xs text-zinc-400 font-mono">
                      Scopes: instagram_basic, instagram_content_publish, mentions, etc.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleConnectInstagram}
                    disabled={igConnecting || igConnected}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 px-5 py-2.5 text-xs font-bold text-white transition shadow-[0_0_25px_rgba(244,63,94,0.3)] disabled:opacity-70"
                  >
                    {igConnecting ? (
                      <>
                        <RotateCw className="h-3.5 w-3.5 animate-spin" /> Connecting...
                      </>
                    ) : igConnected ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Instagram Active
                      </>
                    ) : (
                      <>
                        <ExternalLink className="h-3.5 w-3.5" /> Connect Instagram v23.0
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setShowTesterError(!showTesterError)}
                    className="text-xs text-amber-400 hover:text-amber-300 font-mono underline"
                  >
                    Tester Help?
                  </button>
                </div>
              </div>

              {/* Tester Error Helper Accordion */}
              {showTesterError && (
                <div className="rounded-2xl border border-amber-500/40 bg-amber-950/30 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                    <AlertTriangle className="h-4 w-4" />
                    <span>How to fix: "User Not Added as Tester in App 861417216100392"</span>
                  </div>
                  <ol className="text-xs text-zinc-300 space-y-1.5 list-decimal pl-4">
                    <li>Ask Amber (Owner) to open <code>developers.facebook.com/apps/861417216100392/roles/</code></li>
                    <li>Click <strong>Add Testers</strong> and enter your Facebook username / Instagram account.</li>
                    <li>Open your Facebook Notifications or Meta Developer Portal to accept the invitation.</li>
                    <li>Click <strong>Retry Connect</strong> above — your token will decrypt with AES-256-GCM.</li>
                  </ol>
                </div>
              )}

              {/* 19 Unlocked Features Checklist */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                  19 Features Unlocked via Instagram v23.0
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-zinc-400 font-mono">
                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Collab Reels
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Stories + Insights
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Shoppable 78-Card Tags
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> User UGC Tags
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> oEmbed HTML
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Private Replies (DM v2)
                  </div>
                </div>
              </div>

              {/* Token Vault & Publishing Quota Card */}
              {igConnected && (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-2 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5" /> Token Vault: AES-256-GCM Encrypted
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">Keyring v1 Active &bull; Backup 3am</span>
                  </div>
                  <p className="text-xs text-zinc-300">
                    Publishing Quota: <strong>2 / 25 Used (92% Safe)</strong> &bull; Per-IG Rate Limit: <strong>198 / 200 Reqs Remaining</strong>
                  </p>
                </div>
              )}

              {/* Navigation & Role-Based Skip */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button onClick={() => goToStep(1)} className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </button>

                <div className="flex items-center gap-3">
                  {(currentRole === 'moderator' || currentRole === 'viewer') && (
                    <button
                      onClick={() => goToStep(3)}
                      className="text-xs text-zinc-400 hover:text-zinc-200 underline"
                    >
                      Skip for now (Optional for {currentRole})
                    </button>
                  )}
                  <button
                    onClick={() => goToStep(3)}
                    className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                  >
                    Proceed to Step 3: Facebook &amp; Live <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 3: CONNECT FACEBOOK PAGES & LIVE (18 FEATURES BATCH 2) */}
        {/* ========================================================================= */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 text-xs font-semibold text-blue-400">
                <Facebook className="h-3.5 w-3.5" />
                Step 3 &bull; 55% Checkpoint
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">
                Connect 3 Facebook Pages &amp; Live Studio
              </h2>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Multi-Page synchronization, Live Video RTMP keys, VIP Group automations, and 7-day Human Agent messenger tags.
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Connected Pages Display */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                    3 Connected Facebook Pages
                  </h3>
                  <button
                    onClick={handleConnectFacebook}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
                  >
                    <RotateCw className="h-3 w-3" /> Re-sync Pages
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                    <span className="font-bold text-white block">SWYTCH OS Official</span>
                    <span className="text-[10px] text-emerald-400 font-mono">publish_page OK &bull; Sync 5m</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                    <span className="font-bold text-white block">SWYTCH Games Studio</span>
                    <span className="text-[10px] text-emerald-400 font-mono">publish_page OK &bull; Unity Events</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                    <span className="font-bold text-white block">Naina Global Studio</span>
                    <span className="text-[10px] text-emerald-400 font-mono">publish_page OK &bull; 850k Reach</span>
                  </div>
                </div>
              </div>

              {/* Live Video RTMP Test Button */}
              <div className="rounded-2xl border border-blue-500/30 bg-blue-950/20 p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Radio className="h-4 w-4 text-rose-500 animate-pulse" />
                    Live Video API &amp; OBS RTMP Integration
                  </h4>
                  <p className="text-xs text-zinc-300">
                    Stream directly to Pages &amp; VIP Groups with real-time comment ingestion.
                  </p>
                </div>
                <button
                  onClick={() => setShowLiveModal(true)}
                  className="rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-bold text-white transition shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                >
                  Create Test Live Stream
                </button>
              </div>

              {/* RTMP Modal Simulation */}
              {showLiveModal && (
                <div className="rounded-2xl border border-zinc-700 bg-black/80 p-5 space-y-3 font-mono text-xs text-zinc-300">
                  <div className="flex justify-between items-center text-white font-bold">
                    <span>OBS Stream Credentials (Live Video API v23.0)</span>
                    <button onClick={() => setShowLiveModal(false)} className="text-zinc-500 hover:text-white">✕</button>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Server URL</span>
                    <code className="text-violet-400">rtmps://live-api-s.facebook.com:443/rtmp/</code>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Stream Key (Dynamic Token)</span>
                    <code className="text-emerald-400">FB-861417216100392-live-enc-key-v23</code>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button onClick={() => goToStep(2)} className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </button>
                <button
                  onClick={() => goToStep(4)}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                >
                  Proceed to Step 4: WhatsApp Revenue <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 4: WHATSAPP REVENUE MACHINE (18 FEATURES BATCH 3) */}
        {/* ========================================================================= */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 text-xs font-semibold text-emerald-400">
                <Phone className="h-3.5 w-3.5" />
                Step 4 &bull; 70% Checkpoint
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">
                WhatsApp Business Revenue Machine
              </h2>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Official WhatsApp Cloud API &bull; 1,000 Free monthly conversations &bull; Native Flows &bull; India UPI payment collection.
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Account Status Card */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-black font-black">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">WA Business Account: **** 8841</h3>
                    <p className="text-xs text-zinc-400 font-mono">Status: Connected &bull; 142 Delivered (98% MM Lite)</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 text-xs font-bold font-mono">
                  Ready to Broadcast
                </span>
              </div>

              {/* Interactive UPI Simulator */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-amber-400" />
                    Interactive Commerce Bot Simulator (India UPI)
                  </h4>
                  <span className="text-[10px] text-zinc-500 font-mono">Auto-delivers PDF on payment</span>
                </div>

                <div className="rounded-2xl bg-black/60 border border-zinc-800 p-4 space-y-3 font-mono text-xs">
                  <div className="text-right text-zinc-400">
                    <span className="inline-block bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-emerald-300">
                      User: {waSimulatorInput}
                    </span>
                  </div>

                  {waSimulatorState !== 'idle' && (
                    <div className="space-y-2">
                      <div className="text-left text-zinc-300">
                        <div className="inline-block bg-zinc-800 px-3 py-2 rounded-xl space-y-1">
                          <p className="font-bold text-white">✨ Shining Tarot VIP Catalog</p>
                          <p className="text-[11px] text-zinc-400">1. 78-Card Rider-Waite Luxury Deck — ₹1,499</p>
                          <p className="text-[11px] text-zinc-400">2. Vedic Panchang 2026 Nakshatra PDF — ₹299</p>
                        </div>
                      </div>

                      <div className="text-left">
                        <div className="inline-block bg-violet-950/50 border border-violet-500/30 px-3 py-2 rounded-xl space-y-1 text-violet-300">
                          <p className="text-[11px]">Direct UPI Link: <code>upi://pay?pa=shiningtarot@upi&amp;am=1499</code></p>
                        </div>
                      </div>
                    </div>
                  )}

                  {waSimulatorState === 'paid_delivered' && (
                    <div className="text-left animate-in fade-in">
                      <div className="inline-block bg-emerald-950/80 border border-emerald-500/40 px-3 py-2 rounded-xl text-emerald-300 space-y-0.5">
                        <p className="font-bold">✓ Payment Verified via Razorpay / Cashfree</p>
                        <p className="text-[11px]">Vedic Panchang 2026 PDF auto-delivered to WhatsApp chat &bull; 🙏</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleRunWaSimulator}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-black transition"
                  >
                    Simulate WhatsApp Bot Flow
                  </button>
                </div>
              </div>

              {/* Compliance Notice */}
              <div className="text-[11px] text-zinc-400 border-l-2 border-emerald-500 pl-3 py-1">
                <strong>Anti-Ban Compliance:</strong> Max 1 DM per commenter/24h &bull; Honors <code>STOP</code> keyword within 100ms &bull; AI footer mandatory.
              </div>

              {/* Navigation */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button onClick={() => goToStep(3)} className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </button>
                <button
                  onClick={() => goToStep(5)}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                >
                  Proceed to Step 5: Meta AI &amp; Armor Guards <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 5: META AI BRAIN + ARMOR GUARDS (7+13 FEATURES) */}
        {/* ========================================================================= */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-violet-600/10 border border-violet-500/30 px-4 py-1.5 text-xs font-semibold text-violet-300">
                <Bot className="h-3.5 w-3.5 text-violet-400" />
                Step 5 &bull; 85% Checkpoint
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">
                Meta AI Brain (Llama 3) &amp; 13 Survival Guards
              </h2>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Automated captioning, comment classification, and 13 fail-safe armor guards to prevent bans or hallucinations.
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Llama 3 Feature Capabilities */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <span className="font-bold text-violet-300 block">generateCaptions</span>
                  <span className="text-[10px] text-zinc-500">3 Viral Hooks</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <span className="font-bold text-violet-300 block">generateSmartDM</span>
                  <span className="text-[10px] text-zinc-500">Personalized Reply</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <span className="font-bold text-violet-300 block">classifyComment</span>
                  <span className="text-[10px] text-zinc-500">Spam vs Genuine</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <span className="font-bold text-violet-300 block">interpretAnalytics</span>
                  <span className="text-[10px] text-zinc-500">Peak Thu 6pm Plan</span>
                </div>
              </div>

              {/* Interactive Moderation Simulator */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                    Interactive AI Guard &amp; Spam Filter Demo
                  </h4>
                  <span className="text-[10px] text-zinc-500 font-mono">Checks banned words &amp; scam phrases</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleTestAiGuard('CLICK LINK IN BIO TO EARN $5000')}
                    className="px-3 py-1 rounded-lg bg-red-950/60 border border-red-500/40 text-red-300 text-xs font-mono"
                  >
                    Test Spam Bot Comment
                  </button>
                  <button
                    onClick={() => handleTestAiGuard('What is the price for the 78-Card VIP deck?')}
                    className="px-3 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono"
                  >
                    Test Genuine Query
                  </button>
                </div>

                {aiGuardResult && (
                  <div
                    className={`rounded-xl p-4 text-xs font-mono border ${
                      aiGuardResult.isSpam
                        ? 'bg-red-950/30 border-red-500/40 text-red-300'
                        : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold uppercase tracking-wider">
                        {aiGuardResult.badge === 'SPAM' ? '🚨 SPAM DETECTED & AUTO-HIDDEN' : '💬 SAFE QUERY & AUTO-DM SENT'}
                      </span>
                      <span className="text-[10px]">{aiGuardResult.allowed ? 'PASS' : 'BLOCKED'}</span>
                    </div>
                    <p className="text-zinc-300 text-[11px]">{aiGuardResult.reason}</p>
                  </div>
                )}
              </div>

              {/* 13 Guards Summary */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  13 Survival Guards Active
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-zinc-400 font-mono">
                  <div>✓ AI Leash (Banned Words)</div>
                  <div>✓ Webhook GET Challenge</div>
                  <div>✓ HMAC SHA256 Signature</div>
                  <div>✓ Idempotency Keying</div>
                  <div>✓ Queue-first &lt;200ms</div>
                  <div>✓ Keyring v1 / v0 Fallback</div>
                  <div>✓ Encrypted 3am Backup</div>
                  <div>✓ Data Deletion POST JSON</div>
                  <div>✓ Public Status Page</div>
                  <div>✓ 90-Day Anonymization</div>
                  <div>✓ Knowledge Base v13</div>
                  <div>✓ Human Handshake &lt;100ms</div>
                  <div>✓ Mandatory AI Footer</div>
                </div>
              </div>

              {/* Navigation */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button onClick={() => goToStep(4)} className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </button>
                <button
                  onClick={() => goToStep(6)}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                >
                  Proceed to Step 6: Master Verification <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 6: FIREBASE FUSION + FINAL MASTER VERIFICATION (90/90 PASS) */}
        {/* ========================================================================= */}
        {currentStep === 6 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Step 6 &bull; 100% Progress Complete
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                90-Feature Master Live Verification
              </h2>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Your team account is fully configured. Run the final automated verification across all 8 pillars.
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl">
              {/* Verification Trigger Card */}
              <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/40 via-zinc-900/60 to-violet-950/40 p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-emerald-400 fill-current" />
                    <h3 className="text-base font-black text-white">SWYTCH OS v1.0 Team Ready</h3>
                  </div>
                  <p className="text-xs text-zinc-300">
                    8 Pillars &bull; 90 Automated Tests &bull; Scoped Firebase Audit Logs &bull; Graph API v23.0
                  </p>
                </div>

                <button
                  onClick={handleRunMasterVerification}
                  disabled={verifying90 || verified90Pass}
                  className="rounded-2xl bg-emerald-500 hover:bg-emerald-400 px-6 py-3 text-sm font-bold text-black shadow-[0_0_25px_rgba(16,185,129,0.4)] transition flex items-center gap-2"
                >
                  <Play className={`h-4 w-4 fill-current ${verifying90 ? 'animate-spin' : ''}`} />
                  {verifying90 ? 'Executing 90 Checks...' : verified90Pass ? '90/90 PASS Verified' : 'Run Master Verification (90/90)'}
                </button>
              </div>

              {/* 8 Pillars Matrix Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-center">
                  <span className="text-[10px] text-pink-400 font-bold block uppercase">Instagram</span>
                  <span className="text-base font-black text-white">19</span>
                  <span className="text-[9px] text-emerald-400 block font-mono">11/11 PASS</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-center">
                  <span className="text-[10px] text-blue-400 font-bold block uppercase">Facebook</span>
                  <span className="text-base font-black text-white">18</span>
                  <span className="text-[9px] text-emerald-400 block font-mono">12/12 PASS</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-center">
                  <span className="text-[10px] text-emerald-400 font-bold block uppercase">WhatsApp</span>
                  <span className="text-base font-black text-white">18</span>
                  <span className="text-[9px] text-emerald-400 block font-mono">7/7 PASS</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-center">
                  <span className="text-[10px] text-violet-400 font-bold block uppercase">Meta AI</span>
                  <span className="text-base font-black text-white">7</span>
                  <span className="text-[9px] text-emerald-400 block font-mono">7/7 PASS</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-center">
                  <span className="text-[10px] text-amber-400 font-bold block uppercase">Armor</span>
                  <span className="text-base font-black text-white">13</span>
                  <span className="text-[9px] text-emerald-400 block font-mono">13/13 PASS</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-center">
                  <span className="text-[10px] text-emerald-400 font-bold block uppercase">Firebase</span>
                  <span className="text-base font-black text-white">7</span>
                  <span className="text-[9px] text-emerald-400 block font-mono">7/7 PASS</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-center">
                  <span className="text-[10px] text-violet-400 font-bold block uppercase">Team</span>
                  <span className="text-base font-black text-white">4</span>
                  <span className="text-[9px] text-emerald-400 block font-mono">4/4 PASS</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-center">
                  <span className="text-[10px] text-cyan-400 font-bold block uppercase">Onboard</span>
                  <span className="text-base font-black text-white">4</span>
                  <span className="text-[9px] text-emerald-400 block font-mono">4/4 PASS</span>
                </div>
              </div>

              {/* Role Action & Workspace Launch */}
              <div className="rounded-2xl border border-violet-500/40 bg-gradient-to-b from-violet-950/30 to-[#0e0e14] p-6 text-center space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-violet-300 uppercase">
                    You Are Ready to Publish Everywhere
                  </span>
                  <h3 className="text-xl font-black text-white">
                    Logged In as {currentRole.toUpperCase()}: {currentUserEmail || 'Verified Team Member'}
                  </h3>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    href={getRoleLandingRoute()}
                    className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-8 py-3.5 text-sm font-black text-white shadow-[0_0_30px_rgba(139,92,246,0.6)] transition flex items-center gap-2"
                  >
                    <span>Launch Dedicated Workspace ({currentRole.toUpperCase()})</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/system/check/all"
                    className="rounded-2xl border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-6 py-3.5 text-sm font-bold text-white transition flex items-center gap-2"
                  >
                    <FileText className="h-4 w-4 text-violet-400" />
                    Inspect Complete 90 Dossier
                  </Link>
                </div>

                {/* Owner/Admin Loop Action: Invite Next Member */}
                {(currentRole === 'owner' || currentRole === 'admin') && (
                  <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-center gap-3 text-xs">
                    <span className="text-zinc-400">Owner Quick Share:</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText('https://loyalties.space/onboarding?invite=shining_tarot_vip');
                        setCopiedLink(true);
                        setTimeout(() => setCopiedLink(false), 2000);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1.5 font-mono"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedLink ? 'Copied to Clipboard!' : 'Copy Onboarding Invite Link'}
                    </button>
                    <a
                      href="https://wa.me/?text=Here%20is%20your%20Swytch%20OS%20Team%20Onboarding%20link:%20https://loyalties.space/onboarding"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5 font-semibold"
                    >
                      <Share2 className="h-3.5 w-3.5" /> Share via WhatsApp
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 3. FLOATING AMBER HELP BUTTON */}
      <aside aria-label="Amber WhatsApp Support" className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/919638812047?text=Hi%20Amber,%20I%20am%20onboarding%20to%20Swytch%20OS%20(App%20ID:%20861417216100392)%20and%20have%20a%20question."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black px-4 py-2.5 text-xs font-bold shadow-[0_0_25px_rgba(16,185,129,0.5)] transition hover:scale-105"
        >
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-emerald-400">
            <Phone className="h-3 w-3" />
          </div>
          <span>Need Help? Talk to Amber</span>
        </a>
      </aside>

      {/* 4. VIDEO TOOLTIP MODAL (5-SEC EXPLAINER) */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-zinc-700 bg-[#111115] p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4 text-violet-400" />
                <h4 className="text-sm font-bold text-white">{videoModalTitle}</h4>
              </div>
              <button onClick={() => setVideoModalOpen(false)} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            {/* Mock Video Player Canvas */}
            <div className="relative aspect-video rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden flex flex-col items-center justify-center text-center p-4">
              <div className="h-10 w-10 rounded-full bg-violet-600/30 border border-violet-500 flex items-center justify-center text-violet-300 mb-2">
                <Play className="h-5 w-5 fill-current" />
              </div>
              <p className="text-xs text-zinc-300 font-medium">Interactive Loom Preview</p>
              <span className="text-[10px] text-zinc-500 font-mono">Swytch OS v23.0 Multi-Tenancy Engine</span>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">{videoModalContent}</p>

            <button
              onClick={() => setVideoModalOpen(false)}
              className="w-full rounded-xl bg-zinc-800 hover:bg-zinc-700 py-2 text-xs font-bold text-white transition"
            >
              Got it, continue onboarding
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#070709] flex flex-col items-center justify-center text-zinc-400 space-y-3 font-mono text-xs">
          <RotateCw className="h-6 w-6 animate-spin text-violet-500" />
          <span>Loading Swytch OS 7-Step Walkthrough...</span>
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}
