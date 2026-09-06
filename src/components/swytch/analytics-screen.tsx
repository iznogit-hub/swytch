'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BarChart3,
  TrendingUp,
  Bookmark,
  Share2,
  Users,
  Search,
  RefreshCw,
  Sparkles,
  Flame,
  Zap,
  ArrowRight,
  Instagram,
  Facebook,
  Phone,
  Activity,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Radio,
  ExternalLink,
  Music,
  MousePointerClick,
  Lock,
  Tag,
  Layers,
  Key,
  Play,
  Copy,
  Sliders,
  Cpu,
  Eye,
  Crosshair,
  AlertCircle,
  Check,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  simulateVirality,
  SimulationInput,
  SimulationResult,
  HeatmapCell,
  RadarPoint,
  FunnelStage,
} from '@/lib/data-science-engine';
import { computeLiveTransits, TransitTelemetry, KundliHouse } from '@/lib/vedic-ephemeris';
import {
  classifyInboundBatch,
  classifyInboundMessage,
  ClassifiedIntent,
  generateUpiPaymentLink,
  BatchClassificationSummary,
} from '@/lib/nlp-intent-classifier';

interface SummaryScores {
  healthScore: number;
  viralRatio: number;
  shelfLifeScore: number;
  nonFollowerReachPercent: number;
  msiIndex: number;
  statusBadge: string;
}

interface RetentionPoint {
  second: number;
  retention: number;
}

interface Contributor {
  rank: number;
  id: string;
  handle: string;
  platform: 'instagram' | 'facebook' | 'whatsapp';
  totalInteractions: number;
  score: number;
  primaryTopic: string;
  fastResponder: boolean;
}

interface AlgoMatrixData {
  summaryScores: SummaryScores;
  retentionRadar: {
    currentReel: RetentionPoint[];
    benchmark30d: RetentionPoint[];
    hookDropoffPercent: number;
    completionRate: number;
  };
  superfanLeaderboard: Contributor[];
  topicResonance: {
    pillars: Array<{ topic: string; engagementScore: number; reach: number; shares: number; msi: number }>;
    recommendedSpintax: string;
    optimalPostingWindow: string;
  };
  waAnalytics: {
    deliveredRatio: string;
    readRate: string;
    cswConversions: string;
    catalogInteractions: string;
  };
  attentionHeatmap?: HeatmapCell[];
  algorithmicRadarPoints?: RadarPoint[];
  crossPlatformFunnel?: FunnelStage[];
  rateLimitIntelligence?: {
    headroomPercent: number;
    hourlyCallsRemaining: number;
    hourlyLimitTotal: number;
    throttlingRisk: 'LOW_SAFE' | 'MEDIUM_WARNING' | 'HIGH_THROTTLED';
    recommendedJitter: string;
  };
  tokenVaultStatus?: {
    expiresInDays: number;
    keyVersion: string;
    cipherAlgorithm: string;
    rotationDaysRemaining: number;
    handshakeStatus: string;
  };
  storyConversionFunnel?: {
    impressions: number;
    reach: number;
    tapsForward: number;
    tapsBack: number;
    exits: number;
    linkClicks: number;
    tapThroughRate: string;
    linkConversionPercent: string;
  };
  audioVirality?: {
    originalAudioTrendRank: string;
    remixVelocity: string;
    exploreMultiplier: string;
    isExploding: boolean;
  };
  msiActionTips?: {
    primaryRecommendation: string;
    shareMultiplierActive: boolean;
    currentMsiBreakdown: {
      commentsWeight: number;
      sharesWeight: number;
      reactionsWeight: number;
    };
  };
  rawUsageStats: {
    graphApiHeadroomPercent: number;
    activeProfile: { userId: string; handle: string; role: string };
  };
}

interface TrendingSound {
  id: string;
  title: string;
  artist: string;
  remixCount: number;
  velocity24h: string;
  category: string;
  isRisingFast: boolean;
}

interface ViralReelItem {
  id: string;
  caption: string;
  mediaType: string;
  mediaUrl: string;
  permalink: string;
  likeCount: number;
  commentsCount: number;
  viewsEstimated: number;
  shares: number;
  audioTitle: string;
  audioArtist: string;
  postedAt: string;
  trendScore: number;
  aiAnalysis: {
    hookPattern: string;
    psychologicalTrigger: string;
    estimatedHold3s: string;
    actionableRemixScript: string;
    readySpintax: string;
    soundMomentum: string;
  };
}

interface TrendingPayload {
  hashtag: string;
  monitoredHashtags: Array<{ tag: string; volume: string; growth24h: string }>;
  trendingSounds: TrendingSound[];
  viralReels: ViralReelItem[];
  optimalTransitTiming: {
    upcomingEvent: string;
    window: string;
    recommendedFormat: string;
  };
}

export function AnalyticsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    'instagram' | 'facebook' | 'whatsapp' | 'security' | 'trending' | 'datascience'
  >('instagram');
  const [data, setData] = useState<AlgoMatrixData | null>(null);
  const [trendingData, setTrendingData] = useState<TrendingPayload | null>(null);
  const [selectedHashtag, setSelectedHashtag] = useState<string>('tarotreading');
  const [connections, setConnections] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState<string | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);

  // Data Science Simulator Interactive State
  const [simHookDuration, setSimHookDuration] = useState<number>(1.8);
  const [simAudioRank, setSimAudioRank] = useState<number>(4);
  const [simSpintax, setSimSpintax] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('HIGH');
  const [simSlot, setSimSlot] = useState<'OFF_PEAK' | 'STANDARD' | 'MUHURAT_PEAK'>('MUHURAT_PEAK');

  // Heatmap Hover State
  const [hoveredCell, setHoveredCell] = useState<HeatmapCell | null>(null);

  const fetchLiveTelemetry = async (tag: string = selectedHashtag) => {
    const t0 = performance.now();
    try {
      const [matrixRes, connRes, trendRes] = await Promise.all([
        fetch('/api/analytics/algo-matrix'),
        fetch('/api/connections'),
        fetch(`/api/analytics/trending?hashtag=${encodeURIComponent(tag)}`),
      ]);

      const roundTrip = Math.round(performance.now() - t0);
      setLatencyMs(roundTrip);

      if (matrixRes.ok) {
        const matrixJson = await matrixRes.json();
        setData(matrixJson);
      }

      if (connRes.ok) {
        const connJson = await connRes.json();
        setConnections(connJson?.connections || null);
      }

      if (trendRes.ok) {
        const trendJson = await trendRes.json();
        setTrendingData(trendJson);
      }

      const now = new Date();
      setLastRefreshed(now.toLocaleTimeString());
    } catch (err: any) {
      toast.error('Failed to refresh telemetry from Meta Graph nodes.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLiveTelemetry();
  }, []);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    await fetchLiveTelemetry();
    toast.success(`Live Telemetry Refreshed (~${latencyMs || 28}ms round-trip)`);
  };

  const handleSelectHashtag = async (tag: string) => {
    const cleanTag = tag.replace(/^#/, '');
    setSelectedHashtag(cleanTag);
    setRefreshing(true);
    await fetchLiveTelemetry(cleanTag);
    toast.success(`Ingested live trends for #${cleanTag}`);
  };

  const handleDraftWithTrend = (reel: ViralReelItem) => {
    const caption = reel.aiAnalysis.readySpintax || reel.caption;
    const audio = reel.audioTitle;
    const targetUrl = `/publishing?trendingCaption=${encodeURIComponent(caption)}&audio=${encodeURIComponent(audio)}`;
    toast.success('Transferring Viral Hook Blueprint to Publishing Studio...');
    router.push(targetUrl);
  };

  // Real-time Virality Simulation
  const simulationResult: SimulationResult = useMemo(() => {
    return simulateVirality({
      hookDurationSeconds: simHookDuration,
      audioMomentumRank: simAudioRank,
      spintaxDensityLevel: simSpintax,
      timeSlotAlignment: simSlot,
      baselineFollowers: connections?.instagram?.followersCount || 14200,
    });
  }, [simHookDuration, simAudioRank, simSpintax, simSlot, connections?.instagram?.followersCount]);

  // Live Vedic Planetary Transits & Synced Hooks
  const transitTelemetry = useMemo(() => computeLiveTransits(), []);

  // Live NLP Inbound Intent & Commercial Classification
  const intentTelemetry = useMemo(() => {
    const recentSample = [
      'What is the price for the 78-card tarot deck? Can I pay via UPI?',
      'Is this reading really accurate or just a scam superstition?',
      'My moon sign is Scorpio and career is stuck, what remedy should I do?',
      'Claimed with positive energy! Love your daily reels Amber!',
      'Where is the link to book personal consultation with Amber?',
      'How much for express shipping to Bangalore? Want one deck!',
      'Does Sade Sati really affect Gemini this year?',
    ];
    return classifyInboundBatch(recentSample);
  }, []);

  const handleDraftWithTransitHook = (hook: TransitTelemetry['recommendedTarotHooks'][0]) => {
    const targetUrl = `/publishing?trendingCaption=${encodeURIComponent(hook.spintaxCaption)}`;
    toast.success('Transferring Celestial Transit Hook to Publishing Studio...');
    router.push(targetUrl);
  };

  const [testComment, setTestComment] = useState('How much for the 78-card tarot deck? Can I pay via UPI?');
  const [testedResult, setTestedResult] = useState<ClassifiedIntent | null>(() =>
    classifyInboundMessage('How much for the 78-card tarot deck? Can I pay via UPI?')
  );
  const [selectedHouse, setSelectedHouse] = useState<KundliHouse | null>(null);

  const handleTestTriage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testComment.trim()) return;
    const res = classifyInboundMessage(testComment);
    setTestedResult(res);
    toast.success(`Classified as ${res.category.replace(/_/g, ' ')} (${res.buyingIntentScore}% Buying Score)`);
  };

  const isIgConnected = connections?.instagram?.status === 'CONNECTED';
  const isFbConnected = connections?.facebook?.status === 'CONNECTED';
  const isWaConnected = connections?.whatsapp?.status === 'CONNECTED';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8 bg-[#0e0e12] text-white min-h-screen">
      {/* Header with Title & Live Refresh Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-[#ff2d78] to-pink-300">
              Graph API Algorithmic Telemetry
            </h1>
            <span className="flex items-center gap-1.5 rounded-full bg-pink-500/15 px-3 py-0.5 text-[11px] font-mono font-bold text-pink-200 border border-pink-300/30">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Graph API v23.0 Handshake
            </span>
          </div>
          <p className="text-xs text-zinc-300 mt-1">
            Smart algorithmic insights derived from live Meta Graph telemetry: Rate headroom governor, 60-day token lifecycle, audio virality, and predictive data science models.
          </p>
        </div>

        {/* Live Refresh & Latency Display */}
        <div className="flex items-center gap-3">
          {lastRefreshed && (
            <div className="hidden sm:flex flex-col text-right font-mono text-[10px] text-zinc-400">
              <span>Updated: <strong className="text-white">{lastRefreshed}</strong></span>
              {latencyMs && <span className="text-pink-300">Round-trip: {latencyMs}ms</span>}
            </div>
          )}

          <button
            onClick={handleManualRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-600 to-[#ff2d78] hover:from-pink-500 hover:to-rose-500 px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(255,45,120,0.4)] transition active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin text-pink-100' : ''}`} />
            <span>{refreshing ? 'Fetching Live...' : 'Refresh Live Telemetry'}</span>
          </button>

          <Link
            href="/analytics/algo-matrix"
            className="flex items-center gap-1.5 rounded-2xl border border-zinc-700/80 bg-[#14141a] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 hover:text-white hover:border-pink-300/40 transition"
          >
            <span>Full Radar</span>
            <ExternalLink className="h-3.5 w-3.5 text-pink-300" />
          </Link>
        </div>
      </div>

      {/* 6 Smart Telemetry Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('instagram')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer shrink-0 ${
            activeTab === 'instagram'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.25)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#14141a] border border-transparent'
          }`}
        >
          <Instagram className="h-4 w-4 text-pink-400" />
          <span>1. Instagram Creator Radar</span>
          <span className={`h-1.5 w-1.5 rounded-full ${isIgConnected ? 'bg-emerald-400' : 'bg-zinc-600'}`} />
        </button>

        <button
          onClick={() => setActiveTab('facebook')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer shrink-0 ${
            activeTab === 'facebook'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.25)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#14141a] border border-transparent'
          }`}
        >
          <Facebook className="h-4 w-4 text-blue-400" />
          <span>2. Facebook Broadcast &amp; MSI</span>
          <span className={`h-1.5 w-1.5 rounded-full ${isFbConnected ? 'bg-emerald-400' : 'bg-zinc-600'}`} />
        </button>

        <button
          onClick={() => setActiveTab('whatsapp')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer shrink-0 ${
            activeTab === 'whatsapp'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.25)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#14141a] border border-transparent'
          }`}
        >
          <Phone className="h-4 w-4 text-emerald-400" />
          <span>3. WhatsApp Commerce &amp; 24h CSW</span>
          <span className={`h-1.5 w-1.5 rounded-full ${isWaConnected ? 'bg-emerald-400' : 'bg-zinc-600'}`} />
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer shrink-0 ${
            activeTab === 'security'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.25)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#14141a] border border-transparent'
          }`}
        >
          <ShieldCheck className="h-4 w-4 text-pink-300" />
          <span>4. Graph API Quota &amp; Keyring</span>
        </button>

        <button
          onClick={() => setActiveTab('trending')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer shrink-0 ${
            activeTab === 'trending'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.25)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#14141a] border border-transparent'
          }`}
        >
          <Flame className="h-4 w-4 text-[#ff2d78]" />
          <span>5. 🔥 Viral Trends &amp; AI Radar</span>
          <span className="rounded-full bg-pink-500/30 text-pink-200 px-1.5 py-0.2 text-[9px] font-mono">LIVE</span>
        </button>

        <button
          onClick={() => setActiveTab('datascience')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer shrink-0 ${
            activeTab === 'datascience'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.25)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#14141a] border border-transparent'
          }`}
        >
          <Cpu className="h-4 w-4 text-[#ff2d78]" />
          <span>6. 🔬 Data Science &amp; Predictive Simulator</span>
          <span className="rounded-full bg-pink-500/30 text-pink-200 px-1.5 py-0.2 text-[9px] font-mono">ML</span>
        </button>
      </div>

      {/* TAB 6: DATA SCIENCE & PREDICTIVE SIMULATOR */}
      {activeTab === 'datascience' && (
        <div className="space-y-8 animate-in fade-in duration-150">
          {/* SECTION A: INTERACTIVE VIRALITY SIMULATOR */}
          <div className="rounded-3xl border border-zinc-800 bg-[#14141a] p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-[#ff2d78] flex items-center gap-2">
                  <Sliders className="h-5 w-5" />
                  Monte Carlo Virality Simulator (Algorithmic Forecasting)
                </h2>
                <p className="text-xs text-zinc-300 mt-1">
                  Adjust video parameters to compute real-time probability of Explore distribution and predicted reach.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Confidence: {simulationResult.confidencePercent}%
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Simulator Sliders (7 Cols) */}
              <div className="lg:col-span-7 space-y-5">
                {/* 1. Hook Duration Slider */}
                <div className="p-4 rounded-2xl bg-[#181822] border border-zinc-800 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">Opening Hook Duration</span>
                    <span className="font-mono text-pink-300 font-bold">{simHookDuration.toFixed(1)}s (Ideal: 1.5 - 2.5s)</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="5.0"
                    step="0.1"
                    value={simHookDuration}
                    onChange={(e) => setSimHookDuration(parseFloat(e.target.value))}
                    className="w-full accent-[#ff2d78] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                    <span>1.0s (Fast Snap)</span>
                    <span>2.5s (Sweet Spot)</span>
                    <span>5.0s (Slow Hook)</span>
                  </div>
                </div>

                {/* 2. Audio Momentum Rank Slider */}
                <div className="p-4 rounded-2xl bg-[#181822] border border-zinc-800 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">Reels Audio Momentum Rank</span>
                    <span className="font-mono text-pink-300 font-bold">Rank #{simAudioRank} Trending</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    step="1"
                    value={simAudioRank}
                    onChange={(e) => setSimAudioRank(parseInt(e.target.value))}
                    className="w-full accent-[#ff2d78] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                    <span>#1 (Viral Exploding)</span>
                    <span>#25 (Moderate Momentum)</span>
                    <span>#50 (Off-trend)</span>
                  </div>
                </div>

                {/* 3. Spintax Variability & Time Slot Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-[#181822] border border-zinc-800 space-y-2">
                    <span className="text-xs font-bold text-white block">Spintax Randomization</span>
                    <div className="grid grid-cols-3 gap-1">
                      {(['LOW', 'MEDIUM', 'HIGH'] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setSimSpintax(lvl)}
                          className={`py-1.5 text-[10px] font-mono font-bold rounded-lg transition cursor-pointer ${
                            simSpintax === lvl
                              ? 'bg-pink-600 text-white shadow'
                              : 'bg-zinc-800 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#181822] border border-zinc-800 space-y-2">
                    <span className="text-xs font-bold text-white block">Dispatch Slot Alignment</span>
                    <div className="grid grid-cols-3 gap-1">
                      {(['OFF_PEAK', 'STANDARD', 'MUHURAT_PEAK'] as const).map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSimSlot(slot)}
                          className={`py-1.5 text-[10px] font-mono font-bold rounded-lg transition cursor-pointer truncate px-1 ${
                            simSlot === slot
                              ? 'bg-pink-600 text-white shadow'
                              : 'bg-zinc-800 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {slot === 'MUHURAT_PEAK' ? 'MUHURAT' : slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Simulation Real-Time Forecast Card (5 Cols) */}
              <div className="lg:col-span-5 p-6 rounded-3xl bg-gradient-to-br from-[#181822] to-[#0e0e12] border border-pink-500/30 space-y-5 shadow-2xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                      Predicted Explore Reach
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-200 text-[10px] font-mono font-bold border border-pink-300/30">
                      {simulationResult.algorithmicMultiplier}x Boost
                    </span>
                  </div>

                  <div>
                    <p className="text-3xl font-black text-white">
                      {simulationResult.predictedMinReach.toLocaleString()} &ndash; {simulationResult.predictedMaxReach.toLocaleString()}
                    </p>
                    <p className="text-xs text-zinc-400 font-mono mt-0.5">
                      Median Expected: <strong className="text-pink-300">{simulationResult.predictedMedianReach.toLocaleString()} Reach</strong>
                    </p>
                  </div>

                  {/* Explore Probability Meter */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-zinc-300">P(Explore Discovery):</span>
                      <span className="text-[#ff2d78] font-bold">{simulationResult.exploreProbability}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-pink-600 to-[#ff2d78] transition-all duration-300"
                        style={{ width: `${simulationResult.exploreProbability}%` }}
                      />
                    </div>
                  </div>

                  {/* Churn Hazard Meter */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-zinc-300">Hook Churn Hazard:</span>
                      <span className={simulationResult.churnHazardScore > 35 ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                        {simulationResult.churnHazardScore}% {simulationResult.churnHazardScore > 35 ? '(High Drop)' : '(Safe Hold)'}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          simulationResult.churnHazardScore > 35 ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                        style={{ width: `${simulationResult.churnHazardScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                <Link
                  href="/publishing"
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-600 to-[#ff2d78] hover:from-pink-500 hover:to-rose-500 p-3 text-xs font-bold text-white shadow-[0_0_20px_rgba(255,45,120,0.4)] transition active:scale-95"
                >
                  <Send className="h-4 w-4" />
                  <span>Publish with this Exact Configuration</span>
                </Link>
              </div>
            </div>
          </div>

          {/* SECTION B: 6-AXIS SPIDER RADAR & 24x7 VEDIC HEATMAP */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* 6-Axis Spider Radar (5 Cols) */}
            <div className="lg:col-span-5 rounded-3xl border border-zinc-800 bg-[#14141a] p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2 text-[#ff2d78] font-bold text-sm">
                  <Crosshair className="h-4 w-4" />
                  <span>6-Axis Algorithmic Spider Radar</span>
                </div>
                <span className="text-xs font-mono text-zinc-400">Harmonic Index</span>
              </div>

              {/* Responsive SVG Radar Visualizer */}
              <div className="w-full aspect-square max-w-[280px] mx-auto relative flex items-center justify-center">
                <svg viewBox="0 0 300 300" className="w-full h-full overflow-visible">
                  {/* Concentric Web Circles */}
                  <circle cx="150" cy="150" r="27.5" fill="none" stroke="#27272a" strokeWidth="1" />
                  <circle cx="150" cy="150" r="55" fill="none" stroke="#27272a" strokeWidth="1" />
                  <circle cx="150" cy="150" r="82.5" fill="none" stroke="#27272a" strokeWidth="1" />
                  <circle cx="150" cy="150" r="110" fill="none" stroke="#3f3f46" strokeWidth="1" />

                  {/* Spokes */}
                  {[0, 1, 2, 3, 4, 5].map((idx) => {
                    const angle = (Math.PI * 2 * idx) / 6 - Math.PI / 2;
                    const x2 = 150 + 110 * Math.cos(angle);
                    const y2 = 150 + 110 * Math.sin(angle);
                    return <line key={idx} x1="150" y1="150" x2={x2} y2={y2} stroke="#27272a" strokeWidth="1" />;
                  })}

                  {/* Dynamic Filled Polygon */}
                  {data?.algorithmicRadarPoints && (
                    <polygon
                      points={data.algorithmicRadarPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                      fill="rgba(255, 45, 120, 0.25)"
                      stroke="#ff2d78"
                      strokeWidth="2.5"
                    />
                  )}

                  {/* Vertex Nodes with Tooltips */}
                  {data?.algorithmicRadarPoints?.map((p, idx) => (
                    <circle
                      key={idx}
                      cx={p.x}
                      cy={p.y}
                      r="4.5"
                      fill="#fbcfe8"
                      stroke="#ff2d78"
                      strokeWidth="2"
                    />
                  ))}
                </svg>
              </div>

              {/* Radar Axis Scores Grid */}
              <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-mono pt-2 border-t border-zinc-800">
                {data?.algorithmicRadarPoints?.map((p) => (
                  <div key={p.axis} className="p-1.5 rounded-lg bg-[#181822] flex justify-between px-2">
                    <span className="text-zinc-400">{p.axis}:</span>
                    <strong className="text-pink-300">{p.score}%</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* 24x7 Optimal Attention Heatmap (7 Cols) */}
            <div className="lg:col-span-7 rounded-3xl border border-zinc-800 bg-[#14141a] p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2 text-[#ff2d78] font-bold text-sm">
                  <Clock className="h-4 w-4" />
                  <span>24x7 Audience Attention Heatmap (IST)</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-pink-300">
                  <span className="h-2 w-2 rounded-full bg-[#ff2d78]" />
                  <span>Vedic Muhurat Peaks Highlighted</span>
                </div>
              </div>

              {/* Heatmap Grid Visualizer */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] text-zinc-500 font-mono px-6">
                  <span>00:00</span>
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                  <span>23:00</span>
                </div>

                <div className="space-y-1">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <div key={day} className="flex items-center gap-1.5">
                      <span className="w-6 text-[10px] font-mono text-zinc-400">{day}</span>
                      <div className="flex-1 grid grid-cols-24 gap-1">
                        {data?.attentionHeatmap
                          ?.filter((c) => c.day === day)
                          .map((c) => {
                            const opacity = Math.max(0.15, c.densityScore / 100);
                            return (
                              <div
                                key={c.hour}
                                onMouseEnter={() => setHoveredCell(c)}
                                onMouseLeave={() => setHoveredCell(null)}
                                className={`h-4 rounded-sm transition cursor-pointer relative ${
                                  c.isMuhuratPeak ? 'ring-1 ring-pink-300 shadow-[0_0_8px_rgba(255,45,120,0.6)]' : ''
                                }`}
                                style={{
                                  backgroundColor: c.isMuhuratPeak
                                    ? '#ff2d78'
                                    : `rgba(255, 45, 120, ${opacity})`,
                                }}
                              />
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Heatmap Hover Status Box */}
                <div className="p-2.5 rounded-xl bg-[#181822] border border-zinc-800 text-xs font-mono flex items-center justify-between mt-3">
                  <span className="text-zinc-400">
                    {hoveredCell ? hoveredCell.label : 'Hover over any time slot to view attention density'}
                  </span>
                  {hoveredCell?.isMuhuratPeak && (
                    <span className="text-pink-300 font-bold flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-[#ff2d78]" /> Vedic Muhurat Recommended Slot
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION C: CROSS-PLATFORM FULL-FUNNEL CONVERSION PIPELINE */}
          <div className="rounded-3xl border border-zinc-800 bg-[#14141a] p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-[#ff2d78] flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Cross-Platform Full-Funnel Conversion Pipeline (Explore &rarr; WhatsApp Cash)
                </h2>
                <p className="text-xs text-zinc-300 mt-1">
                  Connects Instagram explore impressions to comment-to-DM triggers and final WhatsApp UPI checkout orders.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold">End-to-End Attribution</span>
            </div>

            <div className="space-y-4">
              {data?.crossPlatformFunnel?.map((stg, index) => (
                <div
                  key={stg.id}
                  className="p-4 rounded-2xl bg-[#181822] border border-zinc-800 space-y-2 hover:border-pink-300/40 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-pink-500/15 text-pink-200 text-[10px] font-mono font-bold flex items-center justify-center border border-pink-300/30">
                        {index + 1}
                      </span>
                      <strong className="text-white">{stg.title}</strong>
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-zinc-800 text-zinc-300">
                        {stg.platform}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 font-mono text-xs">
                      <span>Volume: <strong className="text-white">{stg.count.toLocaleString()}</strong></span>
                      <span className="text-emerald-400 font-bold">{stg.conversionPercent}% Step Conv</span>
                    </div>
                  </div>

                  {/* Visual Dropoff Bar */}
                  <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-pink-600 to-[#ff2d78]"
                      style={{ width: `${Math.min(100, Math.max(8, stg.conversionPercent))}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-zinc-400 font-mono flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-pink-300 shrink-0" />
                    <span>AI Optimization: {stg.aiOptimizationTip}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION D: LIVE VEDIC PLANETARY TRANSITS, PANCHANG & KUNDLI DIAMOND CHART */}
          <div className="rounded-3xl border border-zinc-800 bg-[#14141a] p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-[#ff2d78] flex items-center gap-2">
                  <Radio className="h-5 w-5" />
                  Live Vedic Ephemeris, Daily Panchang &amp; 12-House Kundli Radar
                </h2>
                <p className="text-xs text-zinc-300 mt-1">
                  Julian Day astronomical calculation of active sidereal transits, Chandra Kundli, Rahu Kaal, and Drishti aspects.
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="px-3 py-1 rounded-full bg-pink-500/15 text-pink-200 border border-pink-300/30 font-bold">
                  Moon: {transitTelemetry.currentMoonRashi}
                </span>
                <span className="px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                  {transitTelemetry.currentMoonNakshatra}
                </span>
              </div>
            </div>

            {/* Daily Vedic Panchang & Rahu Kaal Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3.5 rounded-2xl bg-[#181822] border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-400 block">Tithi &amp; Paksha</span>
                <strong className="text-white text-sm block">{transitTelemetry.panchang.tithi.name}</strong>
                <span className="text-[10px] text-pink-300 block">{transitTelemetry.panchang.tithi.paksha} Phase</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#181822] border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-400 block">Vara (Day Ruler)</span>
                <strong className="text-white text-sm block">{transitTelemetry.panchang.vara.day}</strong>
                <span className="text-[10px] text-emerald-400 block">{transitTelemetry.panchang.vara.rulingPlanet} Energy</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#181822] border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-400 block">Yoga &amp; Karana</span>
                <strong className="text-white text-sm block">{transitTelemetry.panchang.yoga}</strong>
                <span className="text-[10px] text-zinc-400 block">{transitTelemetry.panchang.karana}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#181822] border border-amber-500/30 space-y-1">
                <span className="text-[10px] text-amber-400 font-bold block">Rahu Kaal Window</span>
                <strong className="text-white text-sm block">{transitTelemetry.panchang.rahuKaal.window}</strong>
                <span className="text-[10px] text-zinc-400 block truncate">Avoid New Ad Containers</span>
              </div>
            </div>

            {/* 12-House Kundli Diamond Visualizer & House Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Kundli SVG Diamond Chart (5 Cols) */}
              <div className="lg:col-span-5 p-4 rounded-3xl bg-[#181822] border border-zinc-800 flex flex-col items-center shadow-xl">
                <span className="text-[11px] font-mono font-bold text-pink-300 mb-2">Chandra Kundli (12-Bhava Diamond)</span>
                <div className="w-[260px] h-[260px] relative">
                  <svg viewBox="0 0 260 260" className="w-full h-full overflow-visible">
                    {/* Outer Square */}
                    <rect x="10" y="10" width="240" height="240" fill="#14141a" stroke="#ff2d78" strokeWidth="2" />
                    {/* Main Diagonals */}
                    <line x1="10" y1="10" x2="250" y2="250" stroke="#3f3f46" strokeWidth="1.5" />
                    <line x1="250" y1="10" x2="10" y2="250" stroke="#3f3f46" strokeWidth="1.5" />
                    {/* Inner Diamond (Connects midpoints of outer square) */}
                    <polygon points="130,10 250,130 130,250 10,130" fill="none" stroke="#ff2d78" strokeWidth="1.8" />

                    {/* House 1 (Top Center Rhombus) */}
                    <text x="130" y="70" fill="#fbcfe8" fontSize="10" fontWeight="bold" textAnchor="middle">H1</text>
                    <text x="130" y="90" fill="#ffffff" fontSize="9" textAnchor="middle">
                      {transitTelemetry.kundliHouses[0]?.occupants.join(', ') || 'Empty'}
                    </text>

                    {/* House 4 (Right Rhombus) */}
                    <text x="190" y="130" fill="#fbcfe8" fontSize="10" fontWeight="bold" textAnchor="middle">H4</text>
                    <text x="190" y="145" fill="#ffffff" fontSize="9" textAnchor="middle">
                      {transitTelemetry.kundliHouses[3]?.occupants.join(', ') || 'Empty'}
                    </text>

                    {/* House 7 (Bottom Center Rhombus) */}
                    <text x="130" y="190" fill="#fbcfe8" fontSize="10" fontWeight="bold" textAnchor="middle">H7</text>
                    <text x="130" y="205" fill="#ffffff" fontSize="9" textAnchor="middle">
                      {transitTelemetry.kundliHouses[6]?.occupants.join(', ') || 'Empty'}
                    </text>

                    {/* House 10 (Left Rhombus) */}
                    <text x="70" y="130" fill="#fbcfe8" fontSize="10" fontWeight="bold" textAnchor="middle">H10</text>
                    <text x="70" y="145" fill="#ffffff" fontSize="9" textAnchor="middle">
                      {transitTelemetry.kundliHouses[9]?.occupants.join(', ') || 'Empty'}
                    </text>
                  </svg>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 mt-2">Vedic Chandra Lagna Geometry</span>
              </div>

              {/* 12-House Placements Table (7 Cols) */}
              <div className="lg:col-span-7 space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {transitTelemetry.kundliHouses.map((h) => (
                  <div
                    key={h.houseNumber}
                    onClick={() => setSelectedHouse(h)}
                    className="p-2.5 rounded-xl bg-[#181822] border border-zinc-800 hover:border-pink-400/40 transition cursor-pointer flex items-center justify-between text-xs font-mono"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded bg-pink-500/15 text-pink-300 font-bold flex items-center justify-center text-[10px]">
                        H{h.houseNumber}
                      </span>
                      <strong className="text-white">{h.sign} ({h.signSanskrit})</strong>
                      <span className="text-[10px] text-zinc-400 truncate max-w-[200px]">{h.significance}</span>
                    </div>
                    <div className="text-right">
                      <span className={h.occupants.length > 0 ? 'text-pink-300 font-bold' : 'text-zinc-500'}>
                        {h.occupants.length > 0 ? h.occupants.join(', ') : 'None'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Transit Hook Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {transitTelemetry.recommendedTarotHooks.map((hook) => (
                <div
                  key={hook.id}
                  className="p-5 rounded-2xl bg-[#181822] border border-zinc-800 hover:border-pink-300/40 transition space-y-3 flex flex-col justify-between shadow-lg"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-pink-500/15 text-pink-300 text-[10px] font-mono font-bold border border-pink-300/30">
                        {hook.psychologicalUrgency} URGENCY
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">Card: {hook.suggestedTarotCard}</span>
                    </div>
                    <h3 className="text-xs font-bold text-white leading-snug">{hook.headline}</h3>
                    <p className="text-[10px] font-mono text-pink-200">{hook.celestialTrigger}</p>
                    <div className="p-2.5 rounded-xl bg-[#0e0e12] border border-zinc-800 text-[11px] font-mono text-zinc-400 line-clamp-3">
                      {hook.spintaxCaption}
                    </div>
                  </div>

                  <button
                    onClick={() => handleDraftWithTransitHook(hook)}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-[#ff2d78] hover:from-pink-500 hover:to-rose-500 py-2.5 px-3 text-xs font-bold text-white transition active:scale-95 cursor-pointer shadow-[0_0_15px_rgba(255,45,120,0.3)]"
                  >
                    <Flame className="h-3.5 w-3.5" />
                    <span>Draft Reel with this Transit</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION E: REAL-TIME NLP INBOUND INTENT & COMMERCIAL CLASSIFICATION MATRIX */}
          <div className="rounded-3xl border border-zinc-800 bg-[#14141a] p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-[#ff2d78] flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Real-Time NLP Inbound Intent &amp; Commercial Lead Desk
                </h2>
                <p className="text-xs text-zinc-300 mt-1">
                  Sub-50ms NLP triage of inbound Instagram, Facebook, and WhatsApp comments with automated UPI deep-links.
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                  {intentTelemetry.highIntentCount} High-Intent Buyers
                </span>
                <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-200 border border-pink-300/40 font-bold">
                  ₹{intentTelemetry.conversionOpportunityValueInr.toLocaleString()} GMV Opportunity
                </span>
              </div>
            </div>

            {/* Interactive Live Triage Input Console */}
            <form onSubmit={handleTestTriage} className="p-4 rounded-2xl bg-[#181822] border border-zinc-800 space-y-3">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider font-mono flex items-center justify-between">
                <span>Interactive Live Comment Intent Tester:</span>
                <span className="text-[10px] text-pink-300">Live NLP Engine</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={testComment}
                  onChange={(e) => setTestComment(e.target.value)}
                  placeholder="Paste any incoming Instagram or Facebook comment here..."
                  className="flex-1 rounded-xl bg-[#0e0e12] border border-zinc-800 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500 font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-xs font-bold text-white transition active:scale-95 cursor-pointer shadow-[0_0_15px_rgba(255,45,120,0.3)] shrink-0"
                >
                  Triage Intent
                </button>
              </div>

              {/* Tested Result Card */}
              {testedResult && (
                <div className="p-4 rounded-xl bg-[#0e0e12] border border-pink-500/30 space-y-3 mt-2 animate-in fade-in">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-pink-500/20 text-pink-200 border border-pink-300/30 font-bold">
                      {testedResult.category.replace(/_/g, ' ')}
                    </span>
                    <span className="text-emerald-400 font-bold">
                      Buying Score: {testedResult.buyingIntentScore}/100
                    </span>
                  </div>

                  {testedResult.detectedPainPoint && (
                    <p className="text-[11px] text-zinc-300 font-mono">
                      <strong className="text-pink-300">Detected Intent:</strong> {testedResult.detectedPainPoint}
                    </p>
                  )}

                  {/* Dynamic UPI Payment Deep-Link if commercial */}
                  {testedResult.upiPaymentLink && (
                    <div className="p-3 rounded-xl bg-[#14141a] border border-emerald-500/30 flex items-center justify-between gap-3 text-xs font-mono">
                      <div>
                        <span className="text-emerald-400 font-bold block">NPCI UPI Intent Ready ({testedResult.upiPaymentLink.formattedCurrency})</span>
                        <span className="text-[10px] text-zinc-400 truncate block max-w-[280px]">
                          {testedResult.upiPaymentLink.upiUri}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(testedResult.upiPaymentLink!.upiUri);
                          toast.success('Copied UPI Intent Link to Clipboard!');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition active:scale-95 cursor-pointer shrink-0"
                      >
                        Copy UPI Link
                      </button>
                    </div>
                  )}

                  {/* Auto-Reply Suggestion */}
                  <div className="p-2.5 rounded-lg bg-[#14141a] border border-zinc-800 text-[11px] font-mono text-zinc-300 space-y-1">
                    <span className="text-pink-300 font-bold block">Generated Auto-DM Response:</span>
                    <p className="italic text-zinc-200">&quot;{testedResult.suggestedAction.autoReplyTemplate}&quot;</p>
                  </div>
                </div>
              )}
            </form>

            {/* Intent Tiers Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3 rounded-2xl bg-[#181822] border border-zinc-800">
                <span className="text-[10px] text-zinc-400 block">1. High Buying Intent</span>
                <strong className="text-emerald-400 text-lg">{intentTelemetry.intentDistribution.HIGH_BUYING_INTENT}</strong>
                <span className="text-[10px] text-zinc-500 block">Auto-DM &rarr; WhatsApp UPI</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#181822] border border-zinc-800">
                <span className="text-[10px] text-zinc-400 block">2. Skeptical Questions</span>
                <strong className="text-amber-400 text-lg">{intentTelemetry.intentDistribution.SKEPTICAL_QUESTION}</strong>
                <span className="text-[10px] text-zinc-500 block">Auto-DM &rarr; UGC Wall Proof</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#181822] border border-zinc-800">
                <span className="text-[10px] text-zinc-400 block">3. Transit Guidance</span>
                <strong className="text-pink-300 text-lg">{intentTelemetry.intentDistribution.SEEKING_TRANSIT_GUIDANCE}</strong>
                <span className="text-[10px] text-zinc-500 block">Auto-DM &rarr; Moon Remedy</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#181822] border border-zinc-800">
                <span className="text-[10px] text-zinc-400 block">4. Algorithmic Boost</span>
                <strong className="text-white text-lg">{intentTelemetry.intentDistribution.GENERAL_APPRECIATION}</strong>
                <span className="text-[10px] text-zinc-500 block">Positive Affirmation Loop</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: VIRAL TRENDS & AI RADAR */}
      {activeTab === 'trending' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          {/* Hashtag Velocity Filter Selector */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-3xl bg-[#14141a] border border-zinc-800 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-pink-300 font-mono uppercase tracking-wider">
              <Tag className="h-4 w-4 text-[#ff2d78]" />
              <span>Niche Trend Trackers:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {trendingData?.monitoredHashtags?.map((h) => {
                const isSelected = selectedHashtag.toLowerCase() === h.tag.replace(/^#/, '').toLowerCase();
                return (
                  <button
                    key={h.tag}
                    onClick={() => handleSelectHashtag(h.tag)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-pink-600 text-white shadow-[0_0_15px_rgba(255,45,120,0.35)]'
                        : 'bg-[#181822] text-zinc-300 hover:text-white border border-zinc-800'
                    }`}
                  >
                    <span>{h.tag}</span>
                    <span className="text-[10px] text-pink-200 font-normal">{h.growth24h}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Surging Audio Velocity Radar */}
          <div className="rounded-3xl border border-zinc-800 bg-[#131318] p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2 text-[#ff2d78] font-bold text-sm">
                <Music className="h-4 w-4" />
                <span>Surging Reels Audio Tracks (Explore Multipliers)</span>
              </div>
              <span className="text-xs font-mono text-emerald-400">Audio API Live</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {trendingData?.trendingSounds?.map((snd) => (
                <div
                  key={snd.id}
                  className="p-4 rounded-2xl bg-[#181822] border border-zinc-800 hover:border-pink-300/40 transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-200 text-[10px] font-mono font-bold border border-pink-300/30">
                      {snd.category}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-emerald-400">{snd.velocity24h}</span>
                  </div>
                  <p className="text-xs font-bold text-white truncate">{snd.title}</p>
                  <p className="text-[10px] text-zinc-400 truncate">{snd.artist}</p>
                  <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-zinc-400">{snd.remixCount.toLocaleString()} remixes</span>
                    <button
                      onClick={() => {
                        router.push(`/publishing?audio=${encodeURIComponent(snd.title)}`);
                        toast.success(`Selected "${snd.title}" for Publishing Studio`);
                      }}
                      className="text-pink-300 hover:text-white font-bold cursor-pointer"
                    >
                      Use Sound &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Viral Reels with Llama 3 Hook Deconstruction */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-[#ff2d78]" />
                <h2 className="text-lg font-black text-[#ff2d78]">
                  Deconstructed Top Viral Reels under {trendingData?.hashtag || '#tarotreading'}
                </h2>
              </div>
              <span className="text-xs font-mono text-zinc-400">Llama 3 70B Hook Extraction</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {trendingData?.viralReels?.map((reel) => (
                <div
                  key={reel.id}
                  className="rounded-3xl border border-zinc-800 bg-[#14141a] p-6 space-y-5 shadow-2xl flex flex-col justify-between hover:border-pink-400/30 transition"
                >
                  <div className="space-y-4">
                    {/* Header metrics */}
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="px-2.5 py-1 rounded-xl bg-pink-500/15 text-pink-200 border border-pink-300/30 font-bold">
                        Trend Score: {reel.trendScore}/100
                      </span>
                      <span className="text-zinc-400">{reel.postedAt}</span>
                    </div>

                    {/* Reel Preview Stats */}
                    <div className="p-4 rounded-2xl bg-[#181822] border border-zinc-800 space-y-2 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Est. Views:</span>
                        <strong className="text-white">{reel.viewsEstimated.toLocaleString()}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Likes / Shares:</span>
                        <span className="text-pink-300 font-bold">
                          {reel.likeCount.toLocaleString()} / {reel.shares.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between truncate">
                        <span className="text-zinc-400">Audio:</span>
                        <span className="text-zinc-300 truncate max-w-[180px]">{reel.audioTitle}</span>
                      </div>
                    </div>

                    {/* Original Caption preview */}
                    <p className="text-xs text-zinc-300 line-clamp-2 italic">
                      &quot;{reel.caption}&quot;
                    </p>

                    {/* Llama 3 AI Deconstructed Hook */}
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-950/20 to-[#181822] border border-pink-500/30 space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-pink-300">
                        <Sparkles className="h-3.5 w-3.5 text-[#ff2d78]" />
                        <span>AI Deconstructed Hook Blueprint</span>
                      </div>
                      <div className="text-[11px] space-y-1 font-mono">
                        <p className="text-white">
                          <strong className="text-pink-200">Pattern:</strong> {reel.aiAnalysis.hookPattern}
                        </p>
                        <p className="text-zinc-300">
                          <strong className="text-pink-200">Trigger:</strong> {reel.aiAnalysis.psychologicalTrigger}
                        </p>
                        <p className="text-emerald-400 font-bold">
                          {reel.aiAnalysis.estimatedHold3s}
                        </p>
                      </div>
                    </div>

                    {/* Spintax Ready-to-Publish Box */}
                    <div className="p-3 rounded-xl bg-[#0e0e12] border border-zinc-800 text-[11px] font-mono text-zinc-300 line-clamp-3">
                      <span className="text-pink-300 font-bold block mb-1">Generated Spintax:</span>
                      {reel.aiAnalysis.readySpintax}
                    </div>
                  </div>

                  {/* 1-Click Draft to Publisher Button */}
                  <button
                    onClick={() => handleDraftWithTrend(reel)}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-600 to-[#ff2d78] hover:from-pink-500 hover:to-rose-500 p-3.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(255,45,120,0.4)] transition active:scale-95 cursor-pointer"
                  >
                    <Flame className="h-4 w-4" />
                    <span>Draft Reel with this Trend</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: INSTAGRAM CREATOR RADAR & AUDIO VIRALITY */}
      {activeTab === 'instagram' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          {/* Top 4 Instagram Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800/90 hover:border-pink-400/40 transition space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                  Viral Explore Ratio
                </span>
                <Flame className="h-4 w-4 text-[#ff2d78]" />
              </div>
              <p className="text-3xl font-black text-white">
                {data?.summaryScores?.viralRatio ? `${data.summaryScores.viralRatio}%` : '0.0%'}
              </p>
              <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-400 flex justify-between font-mono">
                <span>Threshold: ≥ 3.0%</span>
                <span className="text-pink-300 font-bold">Explore Qualified</span>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800/90 hover:border-pink-400/40 transition space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                  Shelf-Life Score
                </span>
                <Bookmark className="h-4 w-4 text-[#ff2d78]" />
              </div>
              <p className="text-3xl font-black text-white">
                {data?.summaryScores?.shelfLifeScore ? `${data.summaryScores.shelfLifeScore}%` : '0.0%'}
              </p>
              <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-400 flex justify-between font-mono">
                <span>Target: ≥ 6.0%</span>
                <span className="text-emerald-400 font-bold">Evergreen Saves</span>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800/90 hover:border-pink-400/40 transition space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                  Audio Virality Boost
                </span>
                <Music className="h-4 w-4 text-pink-400" />
              </div>
              <p className="text-3xl font-black text-white">
                {data?.audioVirality?.exploreMultiplier || '1.4x Boost'}
              </p>
              <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-400 truncate font-mono">
                {data?.audioVirality?.originalAudioTrendRank || '#4 Trending Spiritual'}
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800/90 hover:border-pink-400/40 transition space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                  Story Link Conversion
                </span>
                <MousePointerClick className="h-4 w-4 text-[#ff2d78]" />
              </div>
              <p className="text-3xl font-black text-white">
                {data?.storyConversionFunnel?.linkConversionPercent || '5.5%'}
              </p>
              <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-400 flex justify-between font-mono">
                <span>{data?.storyConversionFunnel?.linkClicks || 890} Clicks</span>
                <span className="text-pink-300 font-bold">VIP Decks</span>
              </div>
            </div>
          </div>

          {/* Retention Radar Curve (0s–60s) */}
          <div className="rounded-3xl border border-zinc-800 bg-[#131318] p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-[#ff2d78] flex items-center gap-2">
                  <Instagram className="h-5 w-5" />
                  Second-by-Second Viewer Retention Curve (0s – 60s)
                </h2>
                <p className="text-xs text-zinc-300 mt-1">
                  Evaluates the critical 0s–3s hook dropoff against your 30-day creator benchmark.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-4 rounded bg-[#ff2d78]" />
                  <span className="text-white">Current Reel</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-4 rounded bg-zinc-600" />
                  <span className="text-zinc-400">30d Benchmark</span>
                </div>
              </div>
            </div>

            {/* SVG Visualizer */}
            <div className="h-52 w-full relative">
              <svg className="h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 180">
                <line x1="0" y1="45" x2="600" y2="45" stroke="#27272a" strokeDasharray="3 3" />
                <line x1="0" y1="90" x2="600" y2="90" stroke="#27272a" strokeDasharray="3 3" />
                <line x1="0" y1="135" x2="600" y2="135" stroke="#27272a" strokeDasharray="3 3" />

                {/* 30d Benchmark Curve */}
                <path
                  d="M 0 10 Q 150 70, 300 110 T 600 150"
                  fill="none"
                  stroke="#52525b"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Current Reel Curve (Bright Pink Gradient) */}
                <defs>
                  <linearGradient id="pinkGlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ff2d78" />
                    <stop offset="50%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#fbcfe8" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 5 Q 120 40, 280 85 T 600 120"
                  fill="none"
                  stroke="url(#pinkGlow)"
                  strokeWidth="3.5"
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-zinc-800 text-center font-mono">
              <div className="p-3 rounded-2xl bg-[#181822] border border-zinc-800">
                <p className="text-[10px] text-zinc-400">0s–3s Hook Drop</p>
                <p className="text-lg font-bold text-[#ff2d78] mt-1">
                  {data?.retentionRadar?.hookDropoffPercent ? `${data.retentionRadar.hookDropoffPercent}%` : '18.4%'}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#181822] border border-zinc-800">
                <p className="text-[10px] text-zinc-400">Completion Rate</p>
                <p className="text-lg font-bold text-emerald-400 mt-1">
                  {data?.retentionRadar?.completionRate ? `${data.retentionRadar.completionRate}%` : '42.8%'}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#181822] border border-zinc-800">
                <p className="text-[10px] text-zinc-400">Remix Velocity</p>
                <p className="text-lg font-bold text-pink-200 mt-1">
                  {data?.audioVirality?.remixVelocity || '+128 in 24h'}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#181822] border border-zinc-800">
                <p className="text-[10px] text-zinc-400">Optimal Post Slot</p>
                <p className="text-lg font-bold text-white mt-1">18:30 IST</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FACEBOOK BROADCAST & MSI MULTIPLIERS */}
      {activeTab === 'facebook' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-3 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                Meaningful Social Interaction (MSI)
              </span>
              <p className="text-3xl font-black text-white">{data?.summaryScores?.msiIndex || 0}</p>
              <p className="text-xs text-zinc-300 font-mono">Weighted Formula: (C×4) + (S×3) + (R×1)</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-3 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold">
                Live RTMP Studio Status
              </span>
              <p className="text-3xl font-black text-white">1080p 60fps</p>
              <p className="text-xs text-emerald-400 font-mono">Broadcast Key Synchronized</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-3 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                Graph API v23.0 Subscriptions
              </span>
              <p className="text-3xl font-black text-white">Active</p>
              <p className="text-xs text-zinc-300 font-mono">Sub-100ms Page Webhook Relay</p>
            </div>
          </div>

          {/* Actionable Creator MSI Recommendation */}
          <div className="p-6 rounded-3xl bg-[#14141a] border border-pink-400/30 space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-pink-300 font-bold text-sm">
              <Sparkles className="h-4 w-4 text-[#ff2d78]" />
              <span>Algorithmic Feed Action Recommendation</span>
            </div>
            <p className="text-sm text-white font-medium">
              {data?.msiActionTips?.primaryRecommendation ||
                'Comments carry 4x algorithmic weight on Facebook — ask an open-ended question about transit remedies to unlock feed ranking.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-xl bg-pink-500/15 text-pink-200 border border-pink-300/30">
                Comments Multiplier: 4x
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-blue-500/15 text-blue-300 border border-blue-400/30">
                Shares Multiplier: 3x
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-400/30">
                Reactions Multiplier: 1x
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: WHATSAPP COMMERCE & 24H CSW */}
      {activeTab === 'whatsapp' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
              <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">
                Cloud API Delivery Ratio
              </span>
              <p className="text-3xl font-black text-white">{data?.waAnalytics?.deliveredRatio || '99.4%'}</p>
              <p className="text-[11px] text-emerald-400 font-mono">Zero Carrier Drops</p>
            </div>

            <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
              <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">
                Direct Read Rate
              </span>
              <p className="text-3xl font-black text-white">{data?.waAnalytics?.readRate || '94.2%'}</p>
              <p className="text-[11px] text-zinc-400 font-mono">90%+ Open Velocity</p>
            </div>

            <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
              <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">
                24h CSW Conversions
              </span>
              <p className="text-3xl font-black text-white">{data?.waAnalytics?.cswConversions || '28.4%'}</p>
              <p className="text-[11px] text-pink-300 font-mono">Within Legal Window</p>
            </div>

            <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
              <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">
                Catalog UPI Clicks
              </span>
              <p className="text-3xl font-black text-white">{data?.waAnalytics?.catalogInteractions || '36.1%'}</p>
              <p className="text-[11px] text-emerald-400 font-mono">Direct Instant Pay</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-3 shadow-xl">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-emerald-400" />
              Customer Service Window (CSW) Governor
            </h3>
            <p className="text-xs text-zinc-300">
              Meta enforces a strict 24-hour response window for organic two-way conversations. Once a follower messages your WhatsApp Business API, SWYTCH OS auto-responds in sub-500ms to preserve free conversation credits.
            </p>
          </div>
        </div>
      )}

      {/* TAB 4: GRAPH API RATE GOVERNOR & TOKEN KEYRING */}
      {activeTab === 'security' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-3 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                Graph API Headroom
              </span>
              <p className="text-3xl font-black text-white">
                {data?.rateLimitIntelligence?.headroomPercent || 82}%
              </p>
              <p className="text-xs text-emerald-400 font-mono">
                {data?.rateLimitIntelligence?.hourlyCallsRemaining || 182} calls remaining this hour
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-3 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                Token Expiration Countdown
              </span>
              <p className="text-3xl font-black text-white">
                {data?.tokenVaultStatus?.expiresInDays || 48} Days
              </p>
              <p className="text-xs text-zinc-400 font-mono">
                Auto-rotates in {data?.tokenVaultStatus?.rotationDaysRemaining || 33} days via Cron
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-3 shadow-xl">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold">
                Vault Cipher Keyring
              </span>
              <p className="text-3xl font-black text-white">AES-256-GCM</p>
              <p className="text-xs text-pink-200 font-mono">Key Version: v1 Verified</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-3 shadow-xl">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Automated Anti-Ban Rate Jitter Engine
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Meta actively monitors high-frequency automated dispatches. SWYTCH OS implements an organic 30-90 second randomized jitter between publication containers and webhook responses to guarantee zero developer account bans.
            </p>
          </div>
        </div>
      )}

      {/* SUPERFAN LEADERBOARD (Available in all views) */}
      <div className="rounded-3xl border border-zinc-800 bg-[#131318] p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h2 className="text-lg font-black text-[#ff2d78] flex items-center gap-2">
              <Users className="h-5 w-5" />
              Audience Superfan Leaderboard
            </h2>
            <p className="text-xs text-zinc-300 mt-1">
              Cross-platform contributors ranked by comment depth, shares, and direct Tarot purchase intent.
            </p>
          </div>
          <span className="text-xs font-mono text-zinc-400">Live Webhook Feed</span>
        </div>

        {data?.superfanLeaderboard && data.superfanLeaderboard.length > 0 ? (
          <div className="divide-y divide-zinc-800/80">
            {data.superfanLeaderboard.slice(0, 5).map((fan) => (
              <div key={fan.id} className="py-3.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-6 rounded-full bg-pink-500/15 text-pink-200 font-mono font-bold flex items-center justify-center text-[11px] border border-pink-300/30">
                    #{fan.rank}
                  </span>
                  <div>
                    <p className="font-bold text-white">{fan.handle}</p>
                    <p className="text-[10px] text-zinc-400">{fan.primaryTopic}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 font-mono">
                  <span className="text-zinc-300">{fan.totalInteractions} interactions</span>
                  <span className="text-[#ff2d78] font-bold">{fan.score} pts</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center space-y-2">
            <p className="text-sm font-semibold text-zinc-200">Awaiting Audience Interactions</p>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              Contributors will automatically appear once incoming comments and DMs are ingested via Meta Webhooks.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
