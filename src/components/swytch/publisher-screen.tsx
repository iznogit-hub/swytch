'use client';

import React, { useState } from 'react';
import {
  Send,
  Video,
  Users,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  Instagram,
  Facebook,
  Share2,
  Play,
  Heart,
  MessageCircle,
  Bookmark,
  TrendingUp,
} from 'lucide-react';
import { INITIAL_ACCOUNTS, SWYTCHAccount } from '@/lib/swytch-store';

export function PublisherScreen() {
  const [caption, setCaption] = useState(
    'Unlocking 10x organic distribution with SWYTCH OS 🚀 \n\nOne intent -> published everywhere. Tagging @naina_850k for the collab test! Drop "LINK" below for instant VIP access in your DMs. \n\n#distribution #creatorgrowth #swytch'
  );
  const [videoUrl, setVideoUrl] = useState('https://assets.mixkit.co/videos/preview/mixkit-vertical-video-of-a-woman-posing-for-the-camera-40766-large.mp4');
  const [coverUrl, setCoverUrl] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80');
  const [accounts, setAccounts] = useState<SWYTCHAccount[]>(INITIAL_ACCOUNTS);
  const [isCollab, setIsCollab] = useState(true);
  const [publishToPages, setPublishToPages] = useState(true);
  const [scheduleOption, setScheduleOption] = useState<'NOW' | 'OPTIMAL' | 'CUSTOM'>('NOW');
  const [customTime, setCustomTime] = useState('2026-09-02T20:17');
  const [publishing, setPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState<string | null>(null);
  const [quotaRemaining, setQuotaRemaining] = useState(23); // 23/25 remaining

  const toggleAccountSelection = (id: string) => {
    setAccounts(
      accounts.map((acc) => (acc.id === id ? { ...acc, selectedForPost: !acc.selectedForPost } : acc))
    );
  };

  const handlePublish = async () => {
    setPublishing(true);
    setPublishSuccess(null);

    // Simulate API call to POST /{ig-user-id}/media + media_publish
    setTimeout(() => {
      setPublishing(false);
      setPublishSuccess(
        `Successfully published container! Post ID: 179${Date.now().toString().slice(-7)} — Distributed to Amber + Collab @naina_850k + 3 Facebook Pages.`
      );
      setQuotaRemaining((prev) => Math.max(0, prev - 1));
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Top Banner / Quota Tracker */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#111115] p-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20 text-violet-400 border border-violet-500/30">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">Content Publishing Limit Check</h3>
            <p className="text-xs text-zinc-400">
              Dev Mode Status: <span className="text-emerald-400 font-medium">Within Limits OK</span> • {25 - quotaRemaining}/25 Published Today • Daily Meta Quota Renews in 18d
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400 border border-emerald-500/20">
            Low Usage Safe (200 reqs/hr)
          </span>
          <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-violet-300 border border-violet-500/20">
            Graph API v19.0
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Composer Form (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 space-y-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Send className="h-5 w-5 text-violet-400" />
                Distribution Composer
              </h2>
              <span className="text-xs text-zinc-400">One Intent → Everywhere</span>
            </div>

            {/* Target Account Checkboxes */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                1. Target Accounts
              </label>
              <div className="grid grid-cols-2 gap-3">
                {accounts.map((acc) => (
                  <div
                    key={acc.id}
                    onClick={() => toggleAccountSelection(acc.id)}
                    className={`flex items-center justify-between rounded-xl border p-3 cursor-pointer transition ${
                      acc.selectedForPost
                        ? 'border-violet-500/50 bg-violet-600/10 shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                        : 'border-zinc-800 bg-zinc-900/50 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-800 font-bold text-xs text-zinc-200">
                        {acc.handle[1].toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">{acc.name}</p>
                        <p className="text-[10px] text-zinc-400">{acc.handle} ({acc.followers})</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={acc.selectedForPost}
                      onChange={() => {}}
                      className="h-4 w-4 rounded accent-violet-600 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Collab & Cross-Post Toggles */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div
                onClick={() => setIsCollab(!isCollab)}
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
                  isCollab
                    ? 'border-violet-500/50 bg-violet-600/10'
                    : 'border-zinc-800 bg-zinc-900/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-violet-400" />
                  <div>
                    <p className="text-xs font-semibold text-zinc-200">Collab Post (2 Profiles)</p>
                    <p className="text-[10px] text-zinc-400">Appears on Amber + Naina grid</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isCollab}
                  onChange={() => {}}
                  className="h-4 w-4 rounded accent-violet-600 cursor-pointer"
                />
              </div>

              <div
                onClick={() => setPublishToPages(!publishToPages)}
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
                  publishToPages
                    ? 'border-indigo-500/50 bg-indigo-600/10'
                    : 'border-zinc-800 bg-zinc-900/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Facebook className="h-4 w-4 text-indigo-400" />
                  <div>
                    <p className="text-xs font-semibold text-zinc-200">Facebook Pages (3)</p>
                    <p className="text-[10px] text-zinc-400">Sync with SWYTCH Official</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={publishToPages}
                  onChange={() => {}}
                  className="h-4 w-4 rounded accent-indigo-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Video URL Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center justify-between">
                <span>2. Video URL (Public HTTPS)</span>
                <span className="text-[10px] text-zinc-500">MP4 / MOV (Up to 1080x1920)</span>
              </label>
              <div className="relative">
                <Video className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://cdn.example.com/reel.mp4"
                  className="w-full rounded-xl bg-zinc-900/90 border border-zinc-800 py-2.5 pl-9 pr-3 text-xs text-zinc-200 placeholder-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 font-mono"
                />
              </div>
            </div>

            {/* Caption Textarea */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center justify-between">
                <span>3. Post Caption & Keywords</span>
                <span className="text-[10px] text-violet-400 flex items-center gap-1">
                  <Sparkles className="h-3 w-3" /> Auto-DM Trigger Ready
                </span>
              </label>
              <textarea
                rows={5}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write your post caption..."
                className="w-full rounded-xl bg-zinc-900/90 border border-zinc-800 p-3 text-xs text-zinc-200 placeholder-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
              />
            </div>

            {/* Schedule Picker */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                4. Schedule Dispatch
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setScheduleOption('NOW')}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${
                    scheduleOption === 'NOW'
                      ? 'bg-violet-600 text-white border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Publish Now
                </button>
                <button
                  type="button"
                  onClick={() => setScheduleOption('OPTIMAL')}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${
                    scheduleOption === 'OPTIMAL'
                      ? 'bg-violet-600 text-white border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Peak: 8:17 PM
                </button>
                <button
                  type="button"
                  onClick={() => setScheduleOption('CUSTOM')}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${
                    scheduleOption === 'CUSTOM'
                      ? 'bg-violet-600 text-white border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Custom Time
                </button>
              </div>
              {scheduleOption === 'CUSTOM' && (
                <input
                  type="datetime-local"
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  className="w-full mt-2 rounded-xl bg-zinc-900 border border-zinc-800 p-2 text-xs text-zinc-200"
                />
              )}
            </div>

            {/* Publish CTA Button */}
            <button
              type="button"
              onClick={handlePublish}
              disabled={publishing}
              className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.4)] transition active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {publishing ? (
                <>
                  <Clock className="h-4 w-4 animate-spin" />
                  Creating Container & Publishing...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {scheduleOption === 'NOW' ? 'Publish Everywhere Now' : 'Queue into Scheduler'}
                </>
              )}
            </button>

            {publishSuccess && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-400 shrink-0" />
                <span>{publishSuccess}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live Instagram Reel Preview (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[340px] rounded-[36px] border-4 border-zinc-800 bg-black p-3 shadow-2xl relative overflow-hidden">
            {/* Phone Speaker & Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-zinc-900 rounded-full z-30" />

            {/* Reel Container */}
            <div className="relative aspect-[9/16] w-full rounded-[26px] overflow-hidden bg-zinc-900 flex flex-col justify-between p-4">
              {/* Fake Video Player Background */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${coverUrl})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90" />
              </div>

              {/* Reel Header */}
              <div className="relative z-10 pt-4 flex items-center justify-between text-white text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <Instagram className="h-4 w-4" />
                  <span>Reels</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10">
                  <Users className="h-3 w-3 text-violet-400" />
                  <span>Collab Active</span>
                </div>
              </div>

              {/* Right Floating Actions (Likes, Comments, Shares, Saves) */}
              <div className="absolute right-3 bottom-20 z-20 flex flex-col items-center gap-4 text-white">
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white hover:text-red-400 transition">
                    <Heart className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-medium">8.4k</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-medium">342</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white">
                    <Share2 className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-medium">1.2k</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white">
                    <Bookmark className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-medium">4.8k</span>
                </div>
              </div>

              {/* Reel Bottom Caption & Profile Overlay */}
              <div className="relative z-10 space-y-2 text-white">
                {/* Collab Profiles */}
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="h-7 w-7 rounded-full bg-violet-600 border-2 border-black flex items-center justify-center font-bold text-[10px]">
                      A
                    </div>
                    <div className="h-7 w-7 rounded-full bg-indigo-600 border-2 border-black flex items-center justify-center font-bold text-[10px]">
                      N
                    </div>
                  </div>
                  <div className="text-xs font-semibold leading-tight">
                    <span>amber</span>
                    <span className="text-zinc-400 font-normal"> and </span>
                    <span>naina_850k</span>
                  </div>
                </div>

                {/* Caption Snippet */}
                <p className="text-[11px] text-zinc-200 line-clamp-3 leading-relaxed">
                  {caption}
                </p>

                {/* Audio pill */}
                <div className="flex items-center gap-1.5 text-[10px] text-zinc-300 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full w-fit">
                  <Play className="h-2.5 w-2.5 fill-current" />
                  <span>Original Audio • SWYTCH OS</span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs text-zinc-500 font-mono">Live Instagram Reel Mockup (9:16)</p>
        </div>
      </div>
    </div>
  );
}
