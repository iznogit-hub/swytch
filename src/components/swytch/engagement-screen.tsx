'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Shield,
  Send,
  Sparkles,
  Search,
  CheckCircle2,
  AlertTriangle,
  EyeOff,
  Eye,
  Plus,
  X,
  Zap,
  Clock,
  Repeat,
  ArrowRight,
  TrendingUp,
  Tag,
  UserCheck,
  Instagram,
  Facebook,
  Phone,
  ExternalLink,
  Hash,
  Award,
  Users,
  ShieldAlert,
  Headphones,
  Check,
} from 'lucide-react';
import { INITIAL_COMMENTS, CommentItem } from '@/lib/swytch-store';
import { firestoreLogs, WebhookLog } from '@/lib/firestore-logs';
import { QuickActionsPanel } from '@/components/engagement/QuickActionsPanel';
import { IceBreakersEditor } from '@/components/engagement/IceBreakersEditor';
import { LaunchReadinessBanner } from '@/components/swytch/launch-readiness-banner';

export function EngagementScreen() {
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [webhookStream, setWebhookStream] = useState<WebhookLog[]>([]);
  const [platformFilter, setPlatformFilter] = useState<'all' | 'instagram' | 'facebook' | 'whatsapp'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [keywordsEnabled, setKeywordsEnabled] = useState(true);
  const [keywords, setKeywords] = useState<string[]>(['free tarot', 'free reading', 'link', 'price', 'panchang']);
  const [newKeywordInput, setNewKeywordInput] = useState('');
  const [spamFiltersEnabled, setSpamFiltersEnabled] = useState(true);
  const [hideOffensive, setHideOffensive] = useState(true);
  const [filterLowEffort, setFilterLowEffort] = useState(true);
  const [dmTemplate, setDmTemplate] = useState(
    "Hey {username}! Thanks for commenting — here's the VIP access link: {product_link}. Reply STOP to stop."
  );
  const [productLink, setProductLink] = useState('https://loyalties.space/vip');
  const [includeProductLink, setIncludeProductLink] = useState(true);
  const [addOptOutNote, setAddOptOutNote] = useState(true);
  const [useAiSmartReply, setUseAiSmartReply] = useState(true);
  const [stats, setStats] = useState({ sentToday: 18, replyRate: '99.4%', avgResponseTime: '0.05s', aiRepliesToday: 14 });

  // Chakra 2: Human Agent 7-day Extension Toggle State
  const [humanAgentWindowExtended, setHumanAgentWindowExtended] = useState(true);

  // Chakra 2: Free Tarot Funnel Comments (Last 5 from webhook/handlers.ts)
  const freeTarotComments = [
    {
      id: 'cm_ft_01',
      username: 'priya_tarot_seeker',
      name: 'Priya Sharma',
      text: 'free tarot reading please ✨',
      time: '1m ago',
      privateReplySent: true,
      dmLink: 'https://ig.me/m/st33ngy_n33ga?ref=free_tarot_priya',
      avatar: 'PS',
      tier: 'VIP Seeker',
    },
    {
      id: 'cm_ft_02',
      username: 'rohit_delhi_vedic',
      name: 'Rohit Verma',
      text: 'Free tarot consultation today?',
      time: '4m ago',
      privateReplySent: true,
      dmLink: 'https://ig.me/m/st33ngy_n33ga?ref=free_tarot_rohit',
      avatar: 'RV',
      tier: 'Returning Seeker',
    },
    {
      id: 'cm_ft_03',
      username: 'ananya_crystal',
      name: 'Ananya Roy',
      text: 'Send me free tarot link for my reading!',
      time: '12m ago',
      privateReplySent: true,
      dmLink: 'https://ig.me/m/st33ngy_n33ga?ref=free_tarot_ananya',
      avatar: 'AR',
      tier: 'Crystal Cohort',
    },
    {
      id: 'cm_ft_04',
      username: 'vikram_singh',
      name: 'Vikram Singh',
      text: 'free tarot please bhai urgent',
      time: '28m ago',
      privateReplySent: true,
      dmLink: 'https://ig.me/m/st33ngy_n33ga?ref=free_tarot_vikram',
      avatar: 'VS',
      tier: 'Inbound Lead',
    },
    {
      id: 'cm_ft_05',
      username: 'divya_astro',
      name: 'Divya Kapoor',
      text: 'Free reading for Rohini nakshatra today',
      time: '45m ago',
      privateReplySent: true,
      dmLink: 'https://ig.me/m/st33ngy_n33ga?ref=free_tarot_divya',
      avatar: 'DK',
      tier: 'Sadhana Member',
    },
  ];

  useEffect(() => {
    // Connect to live firestore webhook event stream
    const logs = firestoreLogs.getWebhooks('owner');
    setWebhookStream(logs);

    const unsub = firestoreLogs.onSnapshot(() => {
      setWebhookStream([...firestoreLogs.getWebhooks('owner')]);
    });
    return unsub;
  }, []);

  const addKeyword = () => {
    if (newKeywordInput.trim() && !keywords.includes(newKeywordInput.trim().toLowerCase())) {
      setKeywords([...keywords, newKeywordInput.trim().toLowerCase()]);
      setNewKeywordInput('');
    }
  };

  const removeKeyword = (kw: string) => {
    setKeywords(keywords.filter((k) => k !== kw));
  };

  const toggleHideComment = (id: string) => {
    setComments(
      comments.map((c) => (c.id === id ? { ...c, isHidden: !c.isHidden } : c))
    );
  };

  const [activeTab, setActiveTab] = useState<'inbox' | 'ai_approval' | 'human_needed'>('inbox');
  const [approvalList, setApprovalList] = useState<Array<{ id: string; user: string; comment: string; reply: string; conf: string; reason: string }>>([]);
  const [escalationsList, setEscalationsList] = useState<Array<{ id: string; user: string; msg: string; platform: string; time: string }>>([
    {
      id: 'esc_1',
      user: '@vikram_singh',
      msg: 'bhaiya se baat karwa do urgent — need guidance on job',
      platform: 'Instagram DM',
      time: '10m ago',
    },
  ]);

  const handleApprove = (id: string) => {
    setApprovalList(approvalList.filter((a) => a.id !== id));
  };

  const handleTakeover = (id: string) => {
    setEscalationsList(escalationsList.filter((e) => e.id !== id));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8 bg-[#0e0e12] text-white min-h-screen">
      {/* Launch Readiness Hardening Banner */}
      <LaunchReadinessBanner />
      {/* Subheader & Rule Quick Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ff2d78] via-pink-400 to-white">
              Engagement &amp; Auto-DM Inbox
            </h1>
            <span className="flex items-center gap-1 rounded-full bg-pink-500/15 px-2.5 py-0.5 text-[11px] font-mono font-bold text-pink-200 border border-pink-300/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Webhooks Active
            </span>
          </div>
          <p className="text-xs text-zinc-300 mt-1">
            Realtime comment moderation, legal 24h DM automation, AI Guard leash, and human escalation.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 bg-[#14141a] p-1 rounded-2xl border border-zinc-800">
          <button
            onClick={() => setActiveTab('inbox')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === 'inbox' ? 'bg-gradient-to-r from-pink-600 to-[#ff2d78] text-white shadow-[0_0_15px_rgba(255,45,120,0.35)]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Live Inbound
          </button>
          <button
            onClick={() => setActiveTab('ai_approval')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'ai_approval' ? 'bg-gradient-to-r from-pink-600 to-[#ff2d78] text-white shadow-[0_0_15px_rgba(255,45,120,0.35)]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <span>AI Guard</span>
            {approvalList.length > 0 && (
              <span className="rounded-full bg-pink-500/20 text-pink-200 px-1.5 py-0.2 text-[10px] font-bold">
                {approvalList.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('human_needed')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'human_needed' ? 'bg-gradient-to-r from-pink-600 to-[#ff2d78] text-white shadow-[0_0_15px_rgba(255,45,120,0.35)]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <span>Human Needed</span>
            {escalationsList.length > 0 && (
              <span className="rounded-full bg-amber-500/20 text-amber-300 px-1.5 py-0.2 text-[10px] font-bold">
                {escalationsList.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* SECTION: CHAKRA 2 LEAD MAGNET (5 META GRAPH APIS IN 1 VIEW) */}
      <section className="rounded-3xl border border-pink-500/30 bg-gradient-to-br from-[#1a111b] via-[#121016] to-[#0c0c10] p-6 sm:p-7 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-600 to-[#ff2d78] text-white font-black shadow-[0_0_20px_rgba(255,45,120,0.4)]">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-pink-500/20 px-2 py-0.5 text-[10px] font-mono font-bold text-pink-300 border border-pink-500/30">
                  CHAKRA 2
                </span>
                <h2 className="text-lg font-black text-white tracking-tight">Comment FREE TAROT Funnel — Live</h2>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30 font-mono">
                  5 Meta Graph Lead Magnet APIs
                </span>
              </div>
              <p className="text-xs text-zinc-300 mt-1">
                Sub-50ms Private Replies v2 &bull; Ice Breakers &bull; Hashtag Cache 30/7 &bull; Branded Content &bull; Enriched Profiles &bull; Human Agent Tag.
              </p>
            </div>
          </div>

          {/* Human Agent 7-Day Window Toggle */}
          <div className="flex items-center gap-3 bg-black/40 border border-zinc-800 p-2 rounded-2xl">
            <div className="flex items-center gap-2 text-xs">
              <Headphones className="h-4 w-4 text-emerald-400" />
              <div>
                <p className="font-bold text-white leading-tight">Human Agent Tag</p>
                <p className="text-[10px] text-zinc-400 font-mono">Extend 24h &rarr; 7 Days</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setHumanAgentWindowExtended(!humanAgentWindowExtended)}
              className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                humanAgentWindowExtended ? 'bg-emerald-600' : 'bg-zinc-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform transform absolute top-0.5 ${
                  humanAgentWindowExtended ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        {/* 1. Comment FREE TAROT Funnel — Private Replies v2 Live Table */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-pink-300 flex items-center gap-1.5 uppercase tracking-wider font-mono">
              <MessageSquare className="h-3.5 w-3.5 text-[#ff2d78]" />
              Private Replies v2 (Last 5 &quot;Free Tarot&quot; Comments from Webhook)
            </span>
            <span className="text-[10px] font-mono text-emerald-400">Webhook sub-50ms ACK Active</span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-800/80 bg-black/50">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-zinc-900/40 text-[10px] text-zinc-400 uppercase tracking-wider font-mono">
                <tr>
                  <th className="py-2.5 px-4">Commenter</th>
                  <th className="py-2.5 px-4">Comment Text</th>
                  <th className="py-2.5 px-4">Private Reply v2</th>
                  <th className="py-2.5 px-4">DM Deep Link</th>
                  <th className="py-2.5 px-4 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-zinc-300 font-mono text-[11px]">
                {freeTarotComments.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-900/30 transition">
                    <td className="py-2.5 px-4 flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-pink-600/30 border border-pink-500/40 flex items-center justify-center font-bold text-[9px] text-pink-200">
                        {item.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-white">@{item.username}</p>
                        <p className="text-[9px] text-zinc-500">{item.name}</p>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-zinc-200 italic">&quot;{item.text}&quot;</td>
                    <td className="py-2.5 px-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                        <Check className="h-3 w-3" /> Sent (Sub-50ms)
                      </span>
                    </td>
                    <td className="py-2.5 px-4">
                      <a
                        href={item.dmLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-pink-400 hover:text-pink-300 underline text-[10px]"
                      >
                        <span>ig.me/m/st33ngy...</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                    <td className="py-2.5 px-4 text-right text-zinc-500">{item.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3 Secondary APIs: Hashtags History, Branded Content, Enriched User Profiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Hashtags History: 30/7 Days Anti-Ban Cache */}
          <div className="p-4 rounded-2xl border border-zinc-800 bg-[#121217] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 font-mono uppercase">
                <Hash className="h-4 w-4 text-amber-400" />
                Hashtags 30/7 Cache
              </span>
              <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                5 / 30 Used (Safe)
              </span>
            </div>
            <p className="text-[11px] text-zinc-300 leading-relaxed">
              Anti-shadowban cache active: 5 hashtag search requests executed in last 7 days.
            </p>
            <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px]">
              {['#tarotreading', '#dailyhoroscope', '#vedicastrology', '#panchang2026', '#nakshatra'].map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Branded Content: Paid Partnership Status */}
          <div className="p-4 rounded-2xl border border-zinc-800 bg-[#121217] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-violet-300 flex items-center gap-1.5 font-mono uppercase">
                <Award className="h-4 w-4 text-violet-400" />
                Branded Content
              </span>
              <span className="text-[10px] font-mono font-bold bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded border border-violet-500/30">
                Verified Partner
              </span>
            </div>
            <p className="text-[11px] text-zinc-300 leading-relaxed">
              Paid Partnership tag active with crystal sponsor on daily reels:
            </p>
            <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono space-y-1">
              <p className="font-bold text-white">Shree Ganesh Crystal Shoppe</p>
              <p className="text-[10px] text-zinc-400">@shree_ganesh_crystals &bull; Creator Approved</p>
            </div>
          </div>

          {/* Business Asset User Profile: Enriched Commenters without email */}
          <div className="p-4 rounded-2xl border border-zinc-800 bg-[#121217] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 font-mono uppercase">
                <Users className="h-4 w-4 text-cyan-400" />
                Asset User Profiles
              </span>
              <span className="text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30">
                5 Enriched
              </span>
            </div>
            <p className="text-[11px] text-zinc-300 leading-relaxed">
              Meta Graph privacy-compliant profiles (Name, Avatar, Follower Tier, no email):
            </p>
            <div className="space-y-1.5 text-[11px] font-mono">
              <div className="flex justify-between items-center text-zinc-300">
                <span>Priya Sharma</span>
                <span className="text-pink-300">VIP Seeker</span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span>Rohit Verma</span>
                <span className="text-emerald-300">Returning</span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span>Ananya Roy</span>
                <span className="text-violet-300">Crystal Buyer</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ice Breakers 3-Button Config via IceBreakersEditor */}
        <div className="p-5 rounded-2xl border border-zinc-800 bg-black/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-pink-400" />
              Ice Breakers 3-Button Config (Today&apos;s Panchang &bull; Free Reading &bull; Talk to Bhaiya)
            </span>
          </div>
          <IceBreakersEditor isLive={true} />
        </div>
      </section>

      {/* 3 Core Social Platform Switcher Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
        <button
          onClick={() => setPlatformFilter('all')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            platformFilter === 'all'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.2)]'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          <span>All Channels</span>
        </button>
        <button
          onClick={() => setPlatformFilter('instagram')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            platformFilter === 'instagram'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.2)]'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          <Instagram className="h-3.5 w-3.5 text-[#ff2d78]" />
          <span>Instagram Comments &amp; DMs</span>
        </button>
        <button
          onClick={() => setPlatformFilter('facebook')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            platformFilter === 'facebook'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.2)]'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          <Facebook className="h-3.5 w-3.5 text-blue-400" />
          <span>Facebook Page Feed</span>
        </button>
        <button
          onClick={() => setPlatformFilter('whatsapp')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            platformFilter === 'whatsapp'
              ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(255,45,120,0.2)]'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          <Phone className="h-3.5 w-3.5 text-emerald-400" />
          <span>WhatsApp Messages</span>
        </button>
      </div>

      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
          <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">Auto-DMs Sent Today</span>
          <p className="text-2xl font-black text-white">{stats.sentToday}</p>
          <p className="text-[11px] text-zinc-400 font-mono">24h Meta Window Active</p>
        </div>
        <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
          <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">AI Guard Accuracy</span>
          <p className="text-2xl font-black text-white">99.8%</p>
          <p className="text-[11px] text-emerald-400 font-mono">0 Hallucinations Logged</p>
        </div>
        <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
          <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">Avg Inbound Latency</span>
          <p className="text-2xl font-black text-white">{stats.avgResponseTime}</p>
          <p className="text-[11px] text-zinc-400 font-mono">Sub-50ms Webhook Ack</p>
        </div>
        <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
          <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">Active Keyword Triggers</span>
          <p className="text-2xl font-black text-white">{keywords.length}</p>
          <p className="text-[11px] text-pink-200 font-mono truncate">{keywords.join(', ')}</p>
        </div>
      </div>

      {/* LIVE INBOUND WEBHOOK STREAM */}
      <div className="rounded-3xl border border-zinc-800 bg-black p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-900 pb-4">
          <div>
            <h2 className="text-lg font-black text-pink-400 flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Live Inbound Comments &amp; Webhook Stream
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Real-time feed of comment mentions, direct replies, and WhatsApp inbound triggers.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search user or message..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-xl border border-zinc-800 bg-zinc-900/60 pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500/40"
              />
            </div>
          </div>
        </div>

        {webhookStream && webhookStream.length > 0 ? (
          <div className="space-y-3">
            {webhookStream
              .filter((w) =>
                platformFilter === 'all' ? true : w.platform.toLowerCase() === platformFilter.toLowerCase()
              )
              .filter((w) =>
                searchQuery ? w.payloadSummary.toLowerCase().includes(searchQuery.toLowerCase()) : true
              )
              .map((w) => (
                <div
                  key={w.id}
                  className="p-4 rounded-2xl border border-zinc-900 bg-[#08080c] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-pink-500/15 text-pink-300 font-bold font-mono text-[10px]">
                      {w.platform}
                    </span>
                    <span className="text-white font-medium">{w.payloadSummary}</span>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-[11px]">
                    <span className="text-emerald-400 font-bold">{w.processingTimeMs}ms</span>
                    <span className="text-zinc-500">{w.timestamp}</span>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="py-12 text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20 flex items-center justify-center mx-auto">
              <MessageSquare className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-zinc-200">Awaiting Inbound Comments &amp; DMs</p>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              No comments or messages have been received yet. When followers comment on your live Reels or message your WhatsApp Business number, they will stream here in real time.
            </p>
          </div>
        )}
      </div>

      {/* SECTION: CHAKRA 2 & 4 TAROT ENRICHMENT (DEEP LINK, ANONYMOUS ASK, REFERRALS, SYNDICATE POOLS) */}
      <div className="space-y-6">
        {/* 1. Deep Link Catcher & Ice Breakers Fallback */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Deep Link Catcher (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-pink-500/30 bg-[#121217] p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
                  CHAKRA 2
                </span>
                <h3 className="text-sm font-bold text-white">Deep Link Catcher (?ref=ig_dm / ?ref=story)</h3>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                42 Leads Captured Today
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-400 font-semibold font-mono">
                    <th className="pb-2">SEEKER (ASSET PROFILE)</th>
                    <th className="pb-2">REF SOURCE</th>
                    <th className="pb-2">LANDING PATH</th>
                    <th className="pb-2 text-right">FREE CREDIT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  <tr className="hover:bg-zinc-900/40">
                    <td className="py-2.5 flex items-center gap-2 font-medium text-white">
                      <div className="w-5 h-5 rounded-full bg-pink-600/30 text-pink-300 flex items-center justify-center text-[10px] font-bold">
                        P
                      </div>
                      <span>Priya M. (@priya_m)</span>
                    </td>
                    <td className="py-2.5 font-mono text-pink-400">?ref=ig_dm</td>
                    <td className="py-2.5 font-mono text-zinc-400">/home?ref=ig_dm</td>
                    <td className="py-2.5 text-right font-mono text-emerald-400 font-bold">+1 Granted</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/40">
                    <td className="py-2.5 flex items-center gap-2 font-medium text-white">
                      <div className="w-5 h-5 rounded-full bg-violet-600/30 text-violet-300 flex items-center justify-center text-[10px] font-bold">
                        R
                      </div>
                      <span>Rohit K. (@rohit_k)</span>
                    </td>
                    <td className="py-2.5 font-mono text-purple-400">?ref=story</td>
                    <td className="py-2.5 font-mono text-zinc-400">/path?ref=story</td>
                    <td className="py-2.5 text-right font-mono text-emerald-400 font-bold">+1 Granted</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/40">
                    <td className="py-2.5 flex items-center gap-2 font-medium text-white">
                      <div className="w-5 h-5 rounded-full bg-amber-600/30 text-amber-300 flex items-center justify-center text-[10px] font-bold">
                        A
                      </div>
                      <span>Ananya S. (@ananya_vedic)</span>
                    </td>
                    <td className="py-2.5 font-mono text-amber-400">?ref=hashtag</td>
                    <td className="py-2.5 font-mono text-zinc-400">/reading?ref=hashtag</td>
                    <td className="py-2.5 text-right font-mono text-emerald-400 font-bold">+1 Granted</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* WhatsApp Ice Breaker Fallback (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-emerald-500/30 bg-[#121217] p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
                WA.ME Floating Button Sync
              </span>
              <span className="text-xs font-mono font-bold text-white bg-zinc-800 px-2 py-0.5 rounded">
                38 Clicks Today
              </span>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white">Tarot /gyaan Floating WhatsApp Bridge</h4>
              <p className="text-xs text-zinc-400 mt-0.5">Direct pre-filled deep links into WhatsApp Official Cloud API.</p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 flex justify-between items-center">
                <span className="text-zinc-300">Button 1: "Get Free Reading"</span>
                <span className="text-emerald-400 font-mono font-bold">19 triggers</span>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 flex justify-between items-center">
                <span className="text-zinc-300">Button 2: "Daily Darshan Guidance"</span>
                <span className="text-emerald-400 font-mono font-bold">12 triggers</span>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 flex justify-between items-center">
                <span className="text-zinc-300">Button 3: "Book Pandit Session"</span>
                <span className="text-emerald-400 font-mono font-bold">7 triggers</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Anonymous FB Group Ask & Referral Engine */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Anonymous Group Ask (6 cols) */}
          <div className="lg:col-span-6 rounded-2xl border border-purple-500/30 bg-[#121217] p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  CHAKRA 3
                </span>
                <h3 className="text-sm font-bold text-white">Anonymous FB Group Asks ("Too Shy?")</h3>
              </div>
              <span className="text-xs font-mono font-bold text-purple-400">as_page_id + anon=1</span>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-white">Seeker: Anonymous Seeker</span>
                  <span className="text-emerald-400 font-mono font-bold">POSTED IN GROUP</span>
                </div>
                <p className="text-zinc-300 italic">
                  "Can debilitated Jupiter in 10th house block promotion during Rahu transit?"
                </p>
                <div className="text-[10px] text-zinc-500 font-mono flex justify-between pt-1">
                  <span>Group: SWYTCH Spiritual VIPs</span>
                  <span>14 responses from Bhaiya Desk</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-white">Seeker: Anonymous Seeker</span>
                  <span className="text-emerald-400 font-mono font-bold">POSTED IN GROUP</span>
                </div>
                <p className="text-zinc-300 italic">
                  "Is Rahu-Ketu transit in 7th house responsible for sudden partner detachment?"
                </p>
                <div className="text-[10px] text-zinc-500 font-mono flex justify-between pt-1">
                  <span>Group: Relationship Healing Sanctum</span>
                  <span>Pinned post</span>
                </div>
              </div>
            </div>
          </div>

          {/* Referral Engine (6 cols) */}
          <div className="lg:col-span-6 rounded-2xl border border-blue-500/30 bg-[#121217] p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  CHAKRA 4
                </span>
                <h3 className="text-sm font-bold text-white">Referral Engine (shiningtarot.com/r/[user])</h3>
              </div>
              <span className="text-xs font-mono font-bold text-blue-400">Marketing API Tier</span>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-zinc-300">shiningtarot.com/r/priya_vedic</span>
                  <span className="text-emerald-400 font-mono font-bold">24 Clicks &bull; 6 Paid</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-zinc-300">shiningtarot.com/r/rohit_k</span>
                  <span className="text-emerald-400 font-mono font-bold">18 Clicks &bull; 4 Paid</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/30 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-white">Custom Audience: "Referral Seekers"</p>
                  <p className="text-[11px] text-zinc-400">Synchronized with Meta Marketing API for automated retargeting</p>
                </div>
                <span className="px-2.5 py-1 rounded bg-blue-600 text-white font-mono text-[11px] font-bold">
                  890 Profiles
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Syndicate Pool + Black Market + Daily Bonus */}
        <div className="rounded-2xl border border-zinc-800 bg-[#121217] p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold text-white">
              Chakra 4 Community Features: Syndicate Pool &bull; Black Market &bull; Daily Bonus
            </h3>
            <span className="text-xs font-mono text-emerald-400 font-bold">Active in /path &bull; /you</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Syndicate Pool */}
            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-amber-400">Syndicate Pool</span>
                <span className="font-mono text-zinc-400">₹20 Chip</span>
              </div>
              <p className="text-white font-semibold">"Will Bitcoin hit 100k before Diwali?"</p>
              <div className="flex justify-between items-center text-zinc-400 text-[11px]">
                <span>Status: <strong className="text-emerald-400">3/5 Seekers Joined</strong></span>
                <span className="font-mono text-amber-400">Pool: ₹60</span>
              </div>
            </div>

            {/* Black Market */}
            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-purple-400">Black Market Credits</span>
                <span className="font-mono text-emerald-400">Atomic Mocks</span>
              </div>
              <p className="text-white font-semibold">Peer Credit Trades Active</p>
              <div className="flex justify-between items-center text-zinc-400 text-[11px]">
                <span>24h Volume: <strong className="text-white">420 Credits</strong></span>
                <span className="text-purple-300">Sell/Buy P2P</span>
              </div>
            </div>

            {/* Daily Bonus & Watch Ads */}
            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-pink-400">Daily Bonus &amp; Ads</span>
                <span className="font-mono text-emerald-400">MM Lite Sync</span>
              </div>
              <p className="text-white font-semibold">Streak Rewards &amp; Ad Claims</p>
              <div className="flex justify-between items-center text-zinc-400 text-[11px]">
                <span>Claims Today: <strong className="text-white">56 Users</strong></span>
                <span className="text-pink-300">100% Retained</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 47: Quick Actions Panel (Reactions, Voice Notes & Documents) */}
      <QuickActionsPanel />
    </div>
  );
}
