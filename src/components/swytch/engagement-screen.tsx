'use client';

import React, { useState } from 'react';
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
} from 'lucide-react';
import { INITIAL_COMMENTS, CommentItem } from '@/lib/swytch-store';

export function EngagementScreen() {
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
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
  const [simulatingComment, setSimulatingComment] = useState(false);
  const [useAiSmartReply, setUseAiSmartReply] = useState(true);
  const [stats, setStats] = useState({ sentToday: 127, replyRate: '68%', avgResponseTime: '1.2m', aiRepliesToday: 12 });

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

  const handleSimulateIncomingComment = () => {
    setSimulatingComment(true);
    setTimeout(() => {
      const newComment: CommentItem = {
        id: `c_${Date.now()}`,
        username: 'naina_fan_vip',
        text: 'link please! Need the bundle details ASAP',
        time: 'Just now',
        isHidden: false,
        isSpam: false,
        autoDMSent: true,
      };
      setComments([newComment, ...comments]);
      setStats((prev) => ({ ...prev, sentToday: prev.sentToday + 1 }));
      setSimulatingComment(false);
    }, 800);
  };

  const filteredComments = comments.filter(
    (c) =>
      c.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [activeTab, setActiveTab] = useState<'inbox' | 'ai_approval' | 'human_needed'>('inbox');
  const [approvalList, setApprovalList] = useState([
    { id: 'ai_1', user: 'neha_tarot_seeker', comment: 'Will I get the job next month?', reply: 'The cosmic transits indicate strong career expansion around the full moon. https://shiningtarot.com/vip', conf: '0.68', reason: 'Low AI confidence (< 0.70)' },
    { id: 'ai_2', user: 'vikram_delhi', comment: 'Is this remedy 100% working guaranteed?', reply: 'Vedic astrology provides guidance and spiritual alignment rather than guaranteed physical outcomes.', conf: '0.62', reason: 'Sensitive guarantee query filtered' },
    { id: 'ai_3', user: 'priya_m', comment: 'How long to ship to Bangalore?', reply: 'All 78-Card Tarot Decks ship via express courier in 24h with free delivery across India.', conf: '0.69', reason: 'Confidence score threshold review' },
  ]);
  const [escalationsList, setEscalationsList] = useState([
    { id: 'esc_1', user: 'rohit_kundli_delhi', msg: 'bhaiya se baat karwa do urgent', platform: 'Instagram DM', time: '5m ago' },
    { id: 'esc_2', user: 'ananya_tarot_mumbai', msg: 'HUMAN please, my order #99182 is delayed', platform: 'WhatsApp', time: '18m ago' },
  ]);

  const handleApprove = (id: string) => {
    setApprovalList(approvalList.filter((a) => a.id !== id));
  };

  const handleTakeover = (id: string) => {
    setEscalationsList(escalationsList.filter((e) => e.id !== id));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Subheader & Rule Quick Action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white">Engagement & Auto-DM Inbox</h1>
            <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Active Engine
            </span>
          </div>
          <p className="text-xs text-zinc-400">
            Realtime comment moderation, legal 24h DM automation, AI Guard leash, and human escalation.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
          <button
            onClick={() => setActiveTab('inbox')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'inbox' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Live Inbox
          </button>
          <button
            onClick={() => setActiveTab('ai_approval')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'ai_approval' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <span>AI Approval</span>
            <span className="rounded-full bg-pink-500/20 text-pink-300 px-1.5 py-0.2 text-[10px] font-bold">
              {approvalList.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('human_needed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'human_needed' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <span>Human Needed</span>
            <span className="rounded-full bg-amber-500/20 text-amber-300 px-1.5 py-0.2 text-[10px] font-bold">
              {escalationsList.length}
            </span>
          </button>
        </div>
      </div>

      {/* AI APPROVAL QUEUE TAB VIEW */}
      {activeTab === 'ai_approval' && (
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="h-4 w-4 text-violet-400" />
              AI Guard Approval Queue ({approvalList.length} Pending Leash Review)
            </h2>
            <span className="text-xs text-zinc-500">Threshold: Confidence &lt; 0.70</span>
          </div>

          {approvalList.length === 0 ? (
            <div className="p-8 text-center text-xs text-zinc-500">
              No comments or DMs need approval. All caught up! 🎉
            </div>
          ) : (
            <div className="space-y-3">
              {approvalList.map((item) => (
                <div key={item.id} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">@{item.user}</span>
                    <span className="rounded-full bg-red-500/10 text-red-300 border border-red-500/20 px-2 py-0.5 text-[10px] font-mono font-bold">
                      {item.reason}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 border border-zinc-800/80 text-xs text-zinc-400">
                    <strong className="text-zinc-300 block mb-1">Incoming:</strong> "{item.comment}"
                  </div>
                  <div className="p-2.5 rounded-lg bg-violet-950/20 border border-violet-500/30 text-xs text-zinc-200">
                    <strong className="text-violet-300 block mb-1">Generated AI Draft:</strong> {item.reply}
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      onClick={() => handleApprove(item.id)}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-300"
                    >
                      Reject Draft
                    </button>
                    <button
                      onClick={() => handleApprove(item.id)}
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold shadow"
                    >
                      Approve & Dispatch DM
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* HUMAN NEEDED TAB VIEW */}
      {activeTab === 'human_needed' && (
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-amber-400" />
              Human Escalation Queue ({escalationsList.length} Active Requests)
            </h2>
            <span className="text-xs text-zinc-500">AI Autonomously Paused</span>
          </div>

          {escalationsList.length === 0 ? (
            <div className="p-8 text-center text-xs text-zinc-500">
              No human escalations active. All automated! 🎉
            </div>
          ) : (
            <div className="space-y-3">
              {escalationsList.map((item) => (
                <div key={item.id} className="p-4 rounded-xl border border-amber-500/30 bg-amber-950/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">@{item.user} ({item.platform})</span>
                    <span className="text-[10px] text-zinc-500">{item.time}</span>
                  </div>
                  <p className="text-xs text-amber-200 bg-black/40 p-2.5 rounded-lg border border-zinc-800">
                    "{item.msg}"
                  </p>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-[11px] text-zinc-400">Amber will take over this thread directly.</span>
                    <button
                      onClick={() => handleTakeover(item.id)}
                      className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow"
                    >
                      Take Over Conversation (Pause AI 24h)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* LIVE INBOX TAB VIEW (Original Grid) */}
      {activeTab === 'inbox' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Column 1: Comments List (4 Cols) */}
        <div className="lg:col-span-4 rounded-2xl border border-zinc-800 bg-[#111115] p-4 flex flex-col h-[650px] shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-violet-400" />
              Incoming Comments
            </h2>
            <span className="text-[11px] font-mono text-zinc-400">{comments.length} total</span>
          </div>

          {/* Search bar */}
          <div className="relative my-3">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              placeholder="Search comments or @user..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-800 py-1.5 pl-8 pr-3 text-xs text-zinc-200 placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
            />
          </div>

          {/* Comment items stream */}
          <div className="flex-1 space-y-2.5 overflow-y-auto pr-1 custom-scrollbar">
            {filteredComments.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-xl border transition ${
                  item.isSpam
                    ? 'border-red-500/20 bg-red-950/20 opacity-75'
                    : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-zinc-100">@{item.username}</span>
                    <span className="text-[10px] text-zinc-500 ml-2">{item.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {item.isSpam && (
                      <span className="rounded bg-red-500/20 px-1.5 py-0.5 text-[9px] font-bold text-red-400 uppercase">
                        Spam
                      </span>
                    )}
                    {item.autoDMSent && (
                      <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[9px] font-bold text-violet-300">
                        DM Sent
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-1.5 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                  {item.text}
                </p>

                <div className="mt-2.5 flex items-center justify-between border-t border-zinc-800/60 pt-2 text-[10px]">
                  <span className="text-zinc-500">
                    Status: {item.isHidden ? 'Hidden (Spam)' : 'Visible'}
                  </span>
                  <button
                    onClick={() => toggleHideComment(item.id)}
                    className="flex items-center gap-1 text-zinc-400 hover:text-zinc-200 transition"
                  >
                    {item.isHidden ? (
                      <>
                        <Eye className="h-3 w-3" /> Unhide
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3 w-3" /> Hide
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Auto-DM Rules Engine (4 Cols) */}
        <div className="lg:col-span-4 rounded-2xl border border-zinc-800 bg-[#111115] p-5 space-y-5 shadow-xl h-[650px] overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="h-4 w-4 text-violet-400" />
              Auto-DM Rules
            </h2>
            <span className="rounded bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-300">
              Active Rule #1
            </span>
          </div>

          {/* Keyword Triggers */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                Keyword Triggers
              </label>
              <button
                onClick={() => setKeywordsEnabled(!keywordsEnabled)}
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition ${
                  keywordsEnabled
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                }`}
              >
                {keywordsEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Keyword tags */}
            <div className="flex flex-wrap gap-1.5">
              {keywords.map((kw) => (
                <span
                  key={kw}
                  className="flex items-center gap-1 rounded-lg bg-zinc-900 border border-zinc-800 px-2 py-1 text-xs text-zinc-200"
                >
                  <Tag className="h-2.5 w-2.5 text-violet-400" />
                  {kw}
                  <button onClick={() => removeKeyword(kw)} className="text-zinc-500 hover:text-red-400">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* Add Keyword Input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newKeywordInput}
                onChange={(e) => setNewKeywordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
                placeholder="Add keyword (e.g. coupon)..."
                className="flex-1 rounded-lg bg-zinc-900 border border-zinc-800 py-1 px-2.5 text-xs text-zinc-200 placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
              />
              <button
                onClick={addKeyword}
                className="rounded-lg bg-zinc-800 hover:bg-zinc-700 p-1.5 text-zinc-200"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Spam Filters */}
          <div className="space-y-2 border-t border-zinc-800/80 pt-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                Spam & Abuse Filters
              </label>
              <button
                onClick={() => setSpamFiltersEnabled(!spamFiltersEnabled)}
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition ${
                  spamFiltersEnabled
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                }`}
              >
                {spamFiltersEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
                <input
                  type="checkbox"
                  checked={hideOffensive}
                  onChange={() => setHideOffensive(!hideOffensive)}
                  className="rounded accent-violet-600"
                />
                <span>Auto-hide crypto & bot spam</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
                <input
                  type="checkbox"
                  checked={filterLowEffort}
                  onChange={() => setFilterLowEffort(!filterLowEffort)}
                  className="rounded accent-violet-600"
                />
                <span>Filter low-effort single emoji spam</span>
              </label>
            </div>
          </div>

          {/* Meta AI Smart Reply Settings & Template */}
          <div className="space-y-3 border-t border-zinc-800/80 pt-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
                <span>AI Smart Reply (Meta AI Llama 3)</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 text-[9px] font-bold">
                  AI replies: {stats.aiRepliesToday} today
                </span>
                <button
                  onClick={() => setUseAiSmartReply(!useAiSmartReply)}
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border transition ${
                    useAiSmartReply
                      ? 'bg-violet-600 text-white border-violet-500'
                      : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                  }`}
                >
                  {useAiSmartReply ? 'AI ON' : 'OFF'}
                </button>
              </div>
            </div>

            {useAiSmartReply ? (
              <div className="p-3 rounded-xl border border-violet-500/30 bg-violet-950/20 text-xs text-zinc-300 space-y-1.5">
                <p className="font-semibold text-violet-300">🤖 Autonomous Meta AI Personalization Active</p>
                <p className="text-[11px] text-zinc-400">
                  Comment text is analyzed by Llama 3. Replies adapt to price inquiries, Nakshatra details, and product links dynamically.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-zinc-400">Static Template Fallback:</label>
                <textarea
                  rows={3}
                  value={dmTemplate}
                  onChange={(e) => setDmTemplate(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-xs text-zinc-200 focus:border-violet-500 focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Column 3: DM Automation Flow & Live Metrics (4 Cols) */}
        <div className="lg:col-span-4 rounded-2xl border border-zinc-800 bg-[#111115] p-5 space-y-6 shadow-xl h-[650px] flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-violet-400" />
                DM Automation Flow
              </h2>
              <span className="text-[10px] text-zinc-400 font-mono">Realtime Pipeline</span>
            </div>

            {/* Visual Step-by-Step Flow */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600/20 text-violet-400 font-bold text-xs">
                  1
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Comment Detected</p>
                  <p className="text-[10px] text-zinc-400">Via Instagram Webhook stream</p>
                </div>
              </div>

              <div className="flex justify-center -my-1 text-zinc-600">
                <ArrowRight className="h-3.5 w-3.5 rotate-90" />
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400 font-bold text-xs">
                  2
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Rules & Cooldown Check</p>
                  <p className="text-[10px] text-zinc-400">24h cooldown per user + STOP verify</p>
                </div>
              </div>

              <div className="flex justify-center -my-1 text-zinc-600">
                <ArrowRight className="h-3.5 w-3.5 rotate-90" />
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-600/20 text-purple-400 font-bold text-xs">
                  3
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Send DM via Instagram</p>
                  <p className="text-[10px] text-zinc-400">POST /{'{ig-user-id}'}/messages</p>
                </div>
              </div>

              <div className="flex justify-center -my-1 text-zinc-600">
                <ArrowRight className="h-3.5 w-3.5 rotate-90" />
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-400 font-bold text-xs">
                  4
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Log & Track Stats</p>
                  <p className="text-[10px] text-zinc-400">Logged to DB & Click Attribution</p>
                </div>
              </div>
            </div>

            {/* Performance Stats Cards */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-2.5 text-center">
                <p className="text-[10px] text-zinc-400">Sent Today</p>
                <p className="text-sm font-bold text-white mt-0.5">{stats.sentToday}</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-2.5 text-center">
                <p className="text-[10px] text-zinc-400">Reply Rate</p>
                <p className="text-sm font-bold text-emerald-400 mt-0.5">{stats.replyRate}</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-2.5 text-center">
                <p className="text-[10px] text-zinc-400">Avg Response</p>
                <p className="text-sm font-bold text-violet-300 mt-0.5">{stats.avgResponseTime}</p>
              </div>
            </div>
          </div>

          {/* Legal Compliance Guarantee */}
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-3 text-[11px] text-emerald-300 flex items-start gap-2">
            <Shield className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Meta Compliance Guaranteed:</strong> Max 1 DM per commenter / 24h, only replies to users commenting on YOUR media, and honors STOP opt-out instantly.
            </span>
          </div>
        </div>
      </div>
      )}

      {/* Footer Tags for Connected Features */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-zinc-400 uppercase tracking-wider text-[10px]">
            Connected Features:
          </span>
          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
            instagram_manage_comments
          </span>
          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
            instagram_manage_messages
          </span>
          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
            mentions + story_mentions
          </span>
          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
            UGC Repost
          </span>
        </div>
        <span className="text-[11px] font-mono">Last sync: 2 min ago</span>
      </div>
    </div>
  );
}
