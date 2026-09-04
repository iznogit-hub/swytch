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
} from 'lucide-react';
import { INITIAL_COMMENTS, CommentItem } from '@/lib/swytch-store';
import { firestoreLogs, WebhookLog } from '@/lib/firestore-logs';
import { QuickActionsPanel } from '@/components/engagement/QuickActionsPanel';

export function EngagementScreen() {
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [webhookStream, setWebhookStream] = useState<WebhookLog[]>([]);
  const [platformFilter, setPlatformFilter] = useState<'all' | 'instagram' | 'facebook' | 'whatsapp'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [keywordsEnabled, setKeywordsEnabled] = useState(true);
  const [keywords, setKeywords] = useState<string[]>(['link', 'price', 'info', 'demo']);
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
  const [stats, setStats] = useState({ sentToday: 0, replyRate: '98%', avgResponseTime: '0.4s', aiRepliesToday: 0 });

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
  const [escalationsList, setEscalationsList] = useState<Array<{ id: string; user: string; msg: string; platform: string; time: string }>>([]);

  const handleApprove = (id: string) => {
    setApprovalList(approvalList.filter((a) => a.id !== id));
  };

  const handleTakeover = (id: string) => {
    setEscalationsList(escalationsList.filter((e) => e.id !== id));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8 bg-[#0e0e12] text-white min-h-screen">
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
          <p className="text-[11px] text-zinc-400 font-mono">Sub-500ms Webhook Ack</p>
        </div>
        <div className="p-5 rounded-3xl bg-[#14141a] border border-zinc-800 space-y-2 shadow-xl">
          <span className="text-[10px] font-mono text-pink-300 uppercase tracking-wider font-bold">Active Keyword Triggers</span>
          <p className="text-2xl font-black text-white">{keywords.length}</p>
          <p className="text-[11px] text-pink-200 font-mono">{keywords.join(', ')}</p>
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

      {/* Feature 47: Quick Actions Panel (Reactions, Voice Notes & Documents) */}
      <QuickActionsPanel />
    </div>
  );
}
