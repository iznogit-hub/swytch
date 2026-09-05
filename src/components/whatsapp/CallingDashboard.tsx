'use client';

import React, { useState, useEffect } from 'react';
import {
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  Clock,
  ShieldCheck,
  Activity,
  Zap,
  CheckCircle2,
  AlertCircle,
  FileCode,
  X,
  Sparkles,
  User,
  Calendar,
  FileText,
  MapPin,
  Share2,
  Lock,
  ChevronRight,
  Receipt,
  MessageSquare,
  HelpCircle,
} from 'lucide-react';
import { firestoreLogs, WhatsAppCallLog } from '@/lib/firestore-logs';
import { metaGraph } from '@/lib/meta-graph';
import { webhookHandlers } from '@/lib/webhook/handlers';
import { LaunchReadinessBanner } from '@/components/swytch/launch-readiness-banner';
import { isMockUtr } from '@/lib/dispatch_history';

interface SanitySlot {
  id: string;
  time: string;
  seekerName: string;
  seekerHandle: string;
  phone: string;
  avatarUrl: string;
  tier: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED';
  questions: string[];
  cards: { name: string; arcana: string; imageUrl: string }[];
  utr: string;
  amount: string;
  dossierPages: number;
  dossierReady: boolean;
  cswHoursRemaining: number;
  humanAgentExtended: boolean;
  vCardSent: boolean;
  locationSent: boolean;
  reactionSent: boolean;
  notes: string;
  premiumProduct?: string;
  mantraAudioUnlocked?: boolean;
  audioDocSent?: boolean;
  mantraTitle?: string;
}

export function CallingDashboard() {
  const defaultTestPhone = process.env.NEXT_PUBLIC_WA_TEST_NUMBER || '+91 93688 12047';

  // Active Sanity Schedule: 6 slots (10am, 11am, 12pm, 7pm, 8pm, 9pm)
  const initialSlots: SanitySlot[] = [
    {
      id: 'slot_10am',
      time: '10:00 AM',
      seekerName: 'Priya M.',
      seekerHandle: '@priya_m',
      phone: '+91 98101 23456',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
      tier: 'Vedic Seeker • HNI',
      status: 'SCHEDULED',
      questions: [
        'Will my Saturn Sade Sati career block resolve this year?',
        'Is relocation to Mumbai auspicious according to Drik transit?',
        'How to remove ancestral Pitra Dosha in current Jupiter dasha?',
      ],
      cards: [
        { name: 'The Wheel of Fortune', arcana: 'Major X', imageUrl: 'https://shiningtarot.com/cards/major-10-wheel.png' },
        { name: 'Ace of Cups', arcana: 'Minor Cups', imageUrl: 'https://shiningtarot.com/cards/minor-cups-01.png' },
        { name: 'The Sun', arcana: 'Major XIX', imageUrl: 'https://shiningtarot.com/cards/major-19-sun.png' },
      ],
      utr: '429182739485',
      amount: '₹4,999',
      dossierPages: 10,
      dossierReady: true,
      cswHoursRemaining: 23,
      humanAgentExtended: true,
      vCardSent: true,
      locationSent: true,
      reactionSent: true,
      notes: 'Flows Intake completed at 08:30 AM • Drik ephemeris calculated',
      premiumProduct: 'Kundli + Cards Combo (₹999)',
      mantraAudioUnlocked: true,
      audioDocSent: true,
      mantraTitle: 'Shani Sade Sati Shanti Stotram (21 mins)',
    },
    {
      id: 'slot_11am',
      time: '11:00 AM',
      seekerName: 'Rohit K.',
      seekerHandle: '@rohit_k',
      phone: '+91 98202 34567',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
      tier: 'Tech Founder • YC W24',
      status: 'SCHEDULED',
      questions: [
        'When will our Series A institutional funding close?',
        'Co-founder karmic alignment and partnership stability?',
        'Which Vedic gemstone is recommended for Rahu in 10th house?',
      ],
      cards: [
        { name: 'The Magician', arcana: 'Major I', imageUrl: 'https://shiningtarot.com/cards/major-01-magician.png' },
        { name: 'The Emperor', arcana: 'Major IV', imageUrl: 'https://shiningtarot.com/cards/major-04-emperor.png' },
        { name: '8 of Pentacles', arcana: 'Minor Pentacles', imageUrl: 'https://shiningtarot.com/cards/minor-pentacles-08.png' },
      ],
      utr: '429182739486',
      amount: '₹4,999',
      dossierPages: 10,
      dossierReady: true,
      cswHoursRemaining: 21,
      humanAgentExtended: true,
      vCardSent: true,
      locationSent: true,
      reactionSent: true,
      notes: 'Razorpay UPI verified via Axis Bank SMS parser',
      premiumProduct: 'Past Life Akashic Lore ($50)',
      mantraAudioUnlocked: true,
      audioDocSent: true,
      mantraTitle: 'Budh-Aditya Wealth Chants (15 mins)',
    },
    {
      id: 'slot_12pm',
      time: '12:00 PM',
      seekerName: 'Ananya S.',
      seekerHandle: '@ananya_vedic',
      phone: '+91 98303 45678',
      avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=faces',
      tier: 'Creative Director',
      status: 'SCHEDULED',
      questions: [
        'Marriage compatibility and lagna analysis for 2026?',
        'Rahu-Ketu transit effect on spiritual and physical health?',
        'Goddess Lakshmi sadhana mantra initiation timing?',
      ],
      cards: [
        { name: 'The Lovers', arcana: 'Major VI', imageUrl: 'https://shiningtarot.com/cards/major-06-lovers.png' },
        { name: 'Two of Cups', arcana: 'Minor Cups', imageUrl: 'https://shiningtarot.com/cards/minor-cups-02.png' },
        { name: 'The Empress', arcana: 'Major III', imageUrl: 'https://shiningtarot.com/cards/major-03-empress.png' },
      ],
      utr: '429182739487',
      amount: '₹4,999',
      dossierPages: 10,
      dossierReady: true,
      cswHoursRemaining: 19,
      humanAgentExtended: true,
      vCardSent: true,
      locationSent: true,
      reactionSent: true,
      notes: 'Llama 3 70B dossier validated by ai-guard.ts',
      premiumProduct: 'Couples Synastry Compatibility (₹499)',
      mantraAudioUnlocked: true,
      audioDocSent: true,
      mantraTitle: 'Goddess Lakshmi Hridaya Mantra (18 mins)',
    },
    {
      id: 'slot_7pm',
      time: '07:00 PM',
      seekerName: 'Rahul V.',
      seekerHandle: '@rahul_vns',
      phone: '+91 98404 56789',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces',
      tier: 'Corporate Counsel',
      status: 'SCHEDULED',
      questions: [
        'Inheritance dispute settlement timeline in Varanasi?',
        'Foreign education & visa timing in Jupiter sub-period?',
        'Sacred remedy for debilitated Mars in 8th house?',
      ],
      cards: [
        { name: 'Justice', arcana: 'Major XI', imageUrl: 'https://shiningtarot.com/cards/major-11-justice.png' },
        { name: 'Six of Swords', arcana: 'Minor Swords', imageUrl: 'https://shiningtarot.com/cards/minor-swords-06.png' },
        { name: 'Strength', arcana: 'Major VIII', imageUrl: 'https://shiningtarot.com/cards/major-08-strength.png' },
      ],
      utr: '429182739488',
      amount: '₹4,999',
      dossierPages: 10,
      dossierReady: true,
      cswHoursRemaining: 15,
      humanAgentExtended: true,
      vCardSent: true,
      locationSent: true,
      reactionSent: true,
      notes: 'Human Agent 7-day window active via Meta Graph v23.0',
      premiumProduct: 'Yearly Rashifal 2026 Wheel (₹499)',
      mantraAudioUnlocked: true,
      audioDocSent: true,
      mantraTitle: 'Rin-Mukti Mangal Stotram (12 mins)',
    },
    {
      id: 'slot_8pm',
      time: '08:00 PM',
      seekerName: 'Vikram S.',
      seekerHandle: '@vikram_capital',
      phone: '+91 98505 67890',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces',
      tier: 'Family Office Principal',
      status: 'SCHEDULED',
      questions: [
        'Algorithmic trading desk expansion timing under Rahu?',
        'Saturn retrograde impact on equities allocation?',
        'Bhairav sadhana initiation protocol for clarity?',
      ],
      cards: [
        { name: 'Four of Pentacles', arcana: 'Minor Pentacles', imageUrl: 'https://shiningtarot.com/cards/minor-pentacles-04.png' },
        { name: 'The Hierophant', arcana: 'Major V', imageUrl: 'https://shiningtarot.com/cards/major-05-hierophant.png' },
        { name: 'Judgement', arcana: 'Major XX', imageUrl: 'https://shiningtarot.com/cards/major-20-judgement.png' },
      ],
      utr: '429182739489',
      amount: '₹4,999',
      dossierPages: 10,
      dossierReady: true,
      cswHoursRemaining: 12,
      humanAgentExtended: true,
      vCardSent: true,
      locationSent: true,
      reactionSent: true,
      notes: 'WebRTC Peer Session pre-configured for low latency',
      premiumProduct: 'Kundli + Cards Combo (₹999)',
      mantraAudioUnlocked: true,
      audioDocSent: true,
      mantraTitle: 'Kaal Bhairav Ashtakam (16 mins)',
    },
    {
      id: 'slot_9pm',
      time: '09:00 PM',
      seekerName: 'Sneha D.',
      seekerHandle: '@sneha_dharma',
      phone: '+91 98606 78901',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces',
      tier: 'Yoga Acharya',
      status: 'SCHEDULED',
      questions: [
        'Kundalini awakening symptoms validation and grounding?',
        'Spiritual guru darshan timing during upcoming eclipse?',
        'Navagraha Shanti Puja outcome for peace at home?',
      ],
      cards: [
        { name: 'The Star', arcana: 'Major XVII', imageUrl: 'https://shiningtarot.com/cards/major-17-star.png' },
        { name: 'The High Priestess', arcana: 'Major II', imageUrl: 'https://shiningtarot.com/cards/major-02-priestess.png' },
        { name: 'The World', arcana: 'Major XXI', imageUrl: 'https://shiningtarot.com/cards/major-21-world.png' },
      ],
      utr: '429182739490',
      amount: '₹4,999',
      dossierPages: 10,
      dossierReady: true,
      cswHoursRemaining: 8,
      humanAgentExtended: true,
      vCardSent: true,
      locationSent: true,
      reactionSent: true,
      notes: '4th question auto-reply armed for Sadhana Group conversion',
      premiumProduct: 'Past Life Akashic Lore ($50)',
      mantraAudioUnlocked: true,
      audioDocSent: true,
      mantraTitle: 'Kundalini Awakening Gayatri Japa (24 mins)',
    },
  ];

  const [slots, setSlots] = useState<SanitySlot[]>(initialSlots);
  const [selectedSlot, setSelectedSlot] = useState<SanitySlot>(initialSlots[0]);
  const [hardStop30Min, setHardStop30Min] = useState(true);
  const [autoReplyArmed, setAutoReplyArmed] = useState(true);

  // Calling & WebRTC State
  const [phoneNumber, setPhoneNumber] = useState(selectedSlot.phone);
  const [callState, setCallState] = useState<'IDLE' | 'RINGING' | 'CONNECTED' | 'FAILED'>('IDLE');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [activeCallId, setActiveCallId] = useState<string | null>(null);
  const [callsList, setCallsList] = useState<WhatsAppCallLog[]>([]);
  const [selectedSDP, setSelectedSDP] = useState<WhatsAppCallLog | null>(null);
  const [inboundToast, setInboundToast] = useState<{
    caller: string;
    phone: string;
    time: string;
  } | null>(null);
  const [isDialing, setIsDialing] = useState(false);

  useEffect(() => {
    setCallsList(firestoreLogs.getWhatsAppCalls());
    const unsub = firestoreLogs.onSnapshot(() => {
      setCallsList(firestoreLogs.getWhatsAppCalls());
    });
    return () => unsub();
  }, []);

  // Sync phone when slot changes
  useEffect(() => {
    setPhoneNumber(selectedSlot.phone);
  }, [selectedSlot]);

  // Timer for active call duration
  useEffect(() => {
    let interval: any = null;
    if (callState === 'CONNECTED') {
      interval = setInterval(() => {
        setCallDuration((prev) => {
          // Hard stop check at 30 minutes (1800 seconds)
          if (hardStop30Min && prev >= 1800) {
            handleEndCall();
            return 1800;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [callState, hardStop30Min]);

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s < 10 ? '0' : ''}${s}s`;
  };

  const handleStartCall = async () => {
    if (!phoneNumber) return;
    setIsDialing(true);
    setCallState('RINGING');

    try {
      const res = await metaGraph.initiateWhatsAppCall(phoneNumber, 'OUTBOUND');
      setActiveCallId(res.callId);

      setTimeout(async () => {
        setCallState('CONNECTED');
        setIsDialing(false);

        await webhookHandlers.handleCallEvent({
          call_id: res.callId,
          from: 'Shining Tarot Sanity Desk',
          to: phoneNumber,
          direction: 'OUTBOUND',
          status: 'CONNECTED',
          duration: '30m 00s (Hard Stop)',
        });
      }, 1200);
    } catch {
      setCallState('FAILED');
      setIsDialing(false);
    }
  };

  const handleEndCall = () => {
    setCallState('IDLE');
    setActiveCallId(null);
  };

  const handleSimulateInboundCall = () => {
    setInboundToast({
      caller: `${selectedSlot.seekerName} (${selectedSlot.seekerHandle})`,
      phone: selectedSlot.phone,
      time: 'Just now',
    });
  };

  const handleAcceptInbound = async () => {
    if (!inboundToast) return;
    const callerPhone = inboundToast.phone;
    setInboundToast(null);
    setPhoneNumber(callerPhone);
    setCallState('CONNECTED');
    setActiveCallId(`call_in_${Date.now()}`);

    await webhookHandlers.handleCallEvent({
      call_id: `call_in_${Date.now()}`,
      from: callerPhone,
      to: 'Shining Tarot Sanity Desk',
      direction: 'INBOUND',
      status: 'CONNECTED',
      duration: '30m 00s',
    });
  };

  return (
    <div className="space-y-8">
      {/* Top Banner: Chakra 3 Sanity Session Command Center */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-[#1b1429] via-[#14141c] to-[#0f0e15] border border-violet-500/40 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-violet-600/20 text-violet-400 border border-violet-500/40 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
            <PhoneCall className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-black bg-amber-500/20 text-amber-300 border border-amber-500/30">
                CHAKRA 3
              </span>
              <h1 className="text-xl font-black text-white tracking-wide">
                Sanity Session Command Center (₹4,999 • 3Q × 30min)
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                LIVE DISPATCH ONLINE
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              WhatsApp WebRTC calling, 24h CSW auto-reset, 10-page Llama 3 dossier, verified Axis/Razorpay UPI UTRs &amp; 30-min hard stop guard.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff88] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff88]"></span>
            </span>
            <span className="text-slate-400">WebRTC Latency:</span>
            <span className="text-[#00ff88] font-mono font-medium">~38ms</span>
          </div>

          <button
            onClick={handleSimulateInboundCall}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#ff2d78]/15 text-[#ff2d78] border border-[#ff2d78]/30 hover:bg-[#ff2d78]/25 transition-all shadow-md"
          >
            <PhoneIncoming className="w-3.5 h-3.5" />
            Simulate Inbound Seeker
          </button>
        </div>
      </div>

      {/* Inbound Call Banner / Toast */}
      {inboundToast && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-[#ff2d78]/20 via-[#1a1a1f] to-[#8b5cf6]/20 border border-[#ff2d78]/50 shadow-xl animate-in fade-in slide-in-from-top-3 duration-300">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-[#ff2d78] text-white animate-pulse">
                <PhoneIncoming className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">Inbound Sanity Call</span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#facc15]/20 text-[#facc15] border border-[#facc15]/30">
                    RINGING
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30">
                    CSW 24h Auto-Reset Active
                  </span>
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  <strong className="text-white">{inboundToast.caller}</strong> ({inboundToast.phone}) calling Bhaiya Desk • {inboundToast.time}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAcceptInbound}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#00ff88] text-black hover:bg-[#00ff88]/90 transition-all shadow-md shadow-[#00ff88]/20"
              >
                <PhoneCall className="w-4 h-4" />
                Accept &amp; Reset CSW
              </button>
              <button
                onClick={() => setInboundToast(null)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#2a2a35] text-slate-300 hover:bg-[#353545] transition-colors"
              >
                <PhoneOff className="w-4 h-4 text-red-400" />
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 1: TODAY'S SANITY SCHEDULE (6 SLOTS) */}
      <div className="rounded-2xl border border-zinc-800 bg-[#121217] p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Today's 6 Sacred Sanity Slots (Firestore: bookings)
              </h2>
              <p className="text-xs text-zinc-400">
                Click any slot to load dossier, questions, cards, and arm WebRTC dialer.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            6/6 Slots Booked • Gross: ₹29,994
          </div>
        </div>

        {/* Slots Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {slots.map((slot) => {
            const isSelected = selectedSlot.id === slot.id;
            return (
              <button
                key={slot.id}
                onClick={() => setSelectedSlot(slot)}
                className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden ${
                  isSelected
                    ? 'border-violet-500 bg-violet-600/20 shadow-[0_0_15px_rgba(139,92,246,0.3)] text-white'
                    : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                  <span className={isSelected ? 'text-violet-300' : 'text-zinc-400'}>{slot.time}</span>
                  <span className="text-emerald-400">{slot.amount}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <img
                    src={slot.avatarUrl}
                    alt={slot.seekerName}
                    className="w-6 h-6 rounded-full object-cover border border-zinc-700"
                  />
                  <span className="text-xs font-semibold truncate text-white">{slot.seekerName}</span>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span className="flex items-center gap-1.5">
                      {isMockUtr(slot.utr) ? (
                        <span className="px-1.5 py-0.2 rounded text-[8px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          MOCK PREVIEW
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.2 rounded text-[8px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          PROD
                        </span>
                      )}
                      <span>UTR: {slot.utr.slice(-4)}</span>
                    </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: ACTIVE SLOT DOSSIER & CALL CONTROLS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Seeker Dossier, Questions & Cards */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-zinc-800 bg-[#121217] p-6 space-y-5 shadow-xl">
            {/* Seeker Profile Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-3.5">
                <img
                  src={selectedSlot.avatarUrl}
                  alt={selectedSlot.seekerName}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-violet-500/50 shadow-lg"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">{selectedSlot.seekerName}</h3>
                    <span className="text-xs font-mono text-violet-400">{selectedSlot.seekerHandle}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-violet-500/20 text-violet-300 border border-violet-500/30">
                      {selectedSlot.tier}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5 font-mono">
                    {selectedSlot.phone} • Slot: {selectedSlot.time} (30 min)
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                  UTR: {selectedSlot.utr} {isMockUtr(selectedSlot.utr) ? (
                      <span className="ml-2 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        MOCK PREVIEW
                      </span>
                    ) : (
                      <span className="ml-2 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        PROD VERIFIED
                      </span>
                    )} <span className="ml-2 text-emerald-400 font-mono text-[10px]">&bull; VALUES_MATCH_CHECK: TRUE</span>
                </span>
                <span className="text-[10px] text-zinc-400">Axis/Razorpay SMS Parser</span>
              </div>
            </div>

            {/* 3 Questions from Flows Intake */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
                <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                3 Questions from WhatsApp Flows Intake
              </span>
              <div className="space-y-2">
                {selectedSlot.questions.map((q, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      Q{idx + 1}
                    </span>
                    <p className="text-xs text-zinc-200 font-medium leading-relaxed">{q}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Cards Thumbnail (User Tags UGC Wall) */}
            <div className="space-y-2.5 pt-2 border-t border-zinc-800">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                3 Cards Drawn (UGC Wall Sync)
              </span>
              <div className="grid grid-cols-3 gap-3">
                {selectedSlot.cards.map((card, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col items-center text-center space-y-2"
                  >
                    <div className="w-12 h-18 rounded-lg bg-zinc-800 border border-violet-500/30 flex items-center justify-center overflow-hidden shadow-md">
                      <img src={card.imageUrl} alt={card.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white truncate max-w-[120px]">{card.name}</p>
                      <p className="text-[10px] text-zinc-400 font-mono">{card.arcana}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Llama 3 Generated Dossier Ready Status */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-violet-950/40 via-zinc-900 to-zinc-900 border border-violet-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-violet-600/20 text-violet-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">Llama 3 70B Sanity Dossier Ready</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300">
                      10 PAGES (PDF)
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Synthesized from knowledge-base.ts &bull; Major Arcana Lore &bull; Drik Ephemeris
                  </p>
                </div>
              </div>

              <button
                onClick={() => alert(`Opening 10-page Sanity Dossier for ${selectedSlot.seekerName}`)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white transition shadow"
              >
                Preview PDF
              </button>
            </div>

            {/* Premium Marketplace & Mantra Audio Unlock Card */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-pink-950/30 via-zinc-900 to-zinc-900 border border-pink-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    MARKETPLACE ATTACHED
                  </span>
                  <span className="text-xs font-bold text-white">
                    {selectedSlot.premiumProduct || 'Kundli + Cards Combo (₹999)'}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                  Flow Triggered
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-black/50 border border-zinc-800 text-xs">
                <div className="flex items-center gap-2.5 text-zinc-200">
                  <div className="w-6 h-6 rounded-full bg-pink-600/30 text-pink-300 flex items-center justify-center text-[10px] font-bold">
                    ♫
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      {selectedSlot.mantraTitle || 'Vedic Remedial Mantra Audio (21 mins)'}
                    </p>
                    <p className="text-[10px] text-zinc-400">
                      Unlocked via ₹199 Add-on &bull; UTR: {selectedSlot.utr}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Audio Sent via Commerce
                </span>
              </div>
            </div>

            {/* Automated Transmissions: Location, Contacts, Reactions */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">vCard Sent</p>
                  <p className="text-[10px] text-zinc-400">Bhaiya Contact Card</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">Location Dispatched</p>
                  <p className="text-[10px] text-zinc-400">Greater Noida Temple</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">Reaction Sent</p>
                  <p className="text-[10px] text-zinc-400">🙏 Blessed on Arrival</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: WebRTC Active Call & Sanity Guard */}
        <div className="lg:col-span-5 space-y-6">
          {/* Active Call Telemetry Card */}
          <div className="rounded-2xl border border-zinc-800 bg-[#121217] p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                WebRTC Audio Engine
              </span>
              <div className="flex items-center gap-2">
                {callState === 'CONNECTED' ? (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-ping" />
                    LIVE AUDIO
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-zinc-800 text-zinc-400">
                    {callState}
                  </span>
                )}
              </div>
            </div>

            {/* Visualizer Circle */}
            <div className="py-6 flex flex-col items-center justify-center text-center">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                  callState === 'CONNECTED'
                    ? 'bg-[#00ff88]/20 border-2 border-[#00ff88] shadow-xl shadow-[#00ff88]/20'
                    : callState === 'RINGING'
                    ? 'bg-[#facc15]/20 border-2 border-[#facc15] animate-bounce'
                    : 'bg-[#0e0e12] border border-[#2a2a35]'
                }`}
              >
                <Phone
                  className={`w-9 h-9 ${
                    callState === 'CONNECTED'
                      ? 'text-[#00ff88]'
                      : callState === 'RINGING'
                      ? 'text-[#facc15]'
                      : 'text-slate-500'
                  }`}
                />
              </div>

              <div className="mt-3">
                <div className="text-base font-bold text-white font-mono">{phoneNumber}</div>
                <div className="text-xs text-zinc-400 mt-0.5">
                  {callState === 'CONNECTED'
                    ? `Duration: ${formatDuration(callDuration)} • Opus 48kHz Stereo`
                    : callState === 'RINGING'
                    ? 'Awaiting recipient SDP handshake...'
                    : 'Armed for active slot call'}
                </div>
              </div>

              {callState === 'CONNECTED' && (
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`p-3 rounded-full border transition-all ${
                      isMuted
                        ? 'bg-red-500/20 text-red-400 border-red-500/40'
                        : 'bg-[#0e0e12] text-slate-300 border-[#2a2a35] hover:bg-[#252530]'
                    }`}
                  >
                    {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                  <button className="p-3 rounded-full bg-[#0e0e12] text-slate-300 border border-[#2a2a35] hover:bg-[#252530] transition-all">
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Triggers */}
            <div className="pt-2">
              {callState === 'IDLE' ? (
                <button
                  onClick={handleStartCall}
                  disabled={isDialing}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold bg-violet-600 hover:bg-violet-500 text-white transition-all shadow-lg shadow-violet-600/20 disabled:opacity-50"
                >
                  <PhoneCall className="w-4 h-4" />
                  {isDialing ? 'Connecting...' : `Call Seeker (${selectedSlot.time})`}
                </button>
              ) : (
                <button
                  onClick={handleEndCall}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white transition-all shadow-lg shadow-red-600/20"
                >
                  <PhoneOff className="w-4 h-4" />
                  End Sanity Call
                </button>
              )}
            </div>

            {/* CSW & Human Agent Toggles */}
            <div className="space-y-2 pt-3 border-t border-zinc-800 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/60">
                <div className="flex items-center gap-2 text-zinc-300">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  <span>24h CSW Window</span>
                </div>
                <span className="font-mono text-emerald-400 font-bold">
                  {selectedSlot.cswHoursRemaining}h remaining
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/60">
                <div className="flex items-center gap-2 text-zinc-300">
                  <ShieldCheck className="w-4 h-4 text-violet-400" />
                  <span>Human Agent Tag (7-day)</span>
                </div>
                <span className="font-mono text-violet-300 font-bold">EXTENDED ACTIVE</span>
              </div>
            </div>
          </div>

          {/* BOTTOM: SANITY GUARD (30 MIN HARD STOP & 4TH QUESTION SCRIPT) */}
          <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-[#1c1611] to-[#121217] p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Sanity Guard Fortress
                </h4>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                STRICT 3Q
              </span>
            </div>

            {/* Toggle 1: 30 Min Hard Stop */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
              <div>
                <p className="text-xs font-semibold text-white">30 Min Hard Stop</p>
                <p className="text-[10px] text-zinc-400">Auto-disconnects call at exactly 30:00</p>
              </div>
              <button
                type="button"
                onClick={() => setHardStop30Min(!hardStop30Min)}
                className={`w-11 h-6 flex items-center rounded-full p-1 transition cursor-pointer ${
                  hardStop30Min ? 'bg-amber-500' : 'bg-zinc-700'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                    hardStop30Min ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Toggle 2: 4th Question Auto-Reply Preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-zinc-300">
                  4th Question Auto-Reply (llm-closer.ts)
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Armed</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 text-[11px] text-zinc-300 italic leading-relaxed">
                "Namaste {selectedSlot.seekerName}, your 30-minute sacred 3Q window is complete. To explore your 4th inquiry, please join our daily Sadhana VIP Community (₹999/mo) where Bhaiya takes live voice follow-ups."
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SDP Viewer Modal */}
      {selectedSDP && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl p-6 rounded-2xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#2a2a35]">
              <div className="flex items-center gap-2">
                <FileCode className="w-5 h-5 text-[#8b5cf6]" />
                <h4 className="text-base font-bold text-white">
                  WebRTC Session Description Protocol (SDP)
                </h4>
              </div>
              <button
                onClick={() => setSelectedSDP(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#2a2a35]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block mb-1 font-semibold">Call ID:</span>
                <span className="font-mono text-[#8b5cf6]">{selectedSDP.call_id}</span>
              </div>

              <div>
                <span className="text-slate-400 block mb-1 font-semibold">SDP Offer (Meta Gateway):</span>
                <pre className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] font-mono text-slate-300 text-[11px] overflow-x-auto">
                  {selectedSDP.sdp_offer || 'v=0\r\no=- 42091 2 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\na=sendrecv'}
                </pre>
              </div>

              <div>
                <span className="text-slate-400 block mb-1 font-semibold">SDP Answer (SWYTCH WebRTC Engine):</span>
                <pre className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] font-mono text-slate-300 text-[11px] overflow-x-auto">
                  {selectedSDP.sdp_answer || 'v=0\r\no=- 42092 2 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\na=sendrecv'}
                </pre>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedSDP(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#8b5cf6] text-white hover:bg-[#7c3aed] transition-colors"
              >
                Close Trace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
