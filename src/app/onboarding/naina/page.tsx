'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Instagram,
  Facebook,
  Phone,
  Radio,
  Zap,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RotateCw,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

type NainaTab = 'instagram' | 'facebook' | 'whatsapp' | 'live';

function NainaOnboardingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawTab = searchParams?.get('tab')?.toLowerCase() as NainaTab;

  const validTabs: NainaTab[] = ['instagram', 'facebook', 'whatsapp', 'live'];
  const activeTab: NainaTab = validTabs.includes(rawTab) ? rawTab : 'instagram';

  // Dynamic accounts added by Naina during onboarding (empty by default)
  const [nainaEmail, setNainaEmail] = useState('');
  const [nainaIgHandle, setNainaIgHandle] = useState('');
  const [nainaUpi, setNainaUpi] = useState('');

  // Tab 1: Instagram Collab States
  const [collabPublished, setCollabPublished] = useState(false);
  const [collabPublishing, setCollabPublishing] = useState(false);

  // Tab 2: Facebook Sync States
  const [fbSyncEnabled, setFbSyncEnabled] = useState(false);

  // Tab 3: WhatsApp Revenue Calculator States
  const [estimatedSales, setEstimatedSales] = useState(2500);

  // Tab 4: Live RTMP States
  const [livePreviewActive, setLivePreviewActive] = useState(false);

  const switchTab = (tab: NainaTab) => {
    router.push(`/onboarding/naina?tab=${tab}`, { scroll: false });
  };

  const handlePublishCollab = async () => {
    setCollabPublishing(true);
    await new Promise((r) => setTimeout(r, 700));
    setCollabPublishing(false);
    setCollabPublished(true);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 selection:bg-pink-600 selection:text-white pb-24">
      <SWYTCHHeader />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
        {/* HERO HEADER FOR NAINA (HINGLISH) */}
        <div className="rounded-3xl border border-pink-500/30 bg-gradient-to-r from-pink-950/40 via-[#111115] to-violet-950/40 p-6 sm:p-8 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white font-black shadow-[0_0_30px_rgba(244,63,94,0.4)]">
                <Instagram className="h-8 w-8" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    Naina Creator Onboarding &bull; Naina (850k)
                  </h1>
                  <span className="rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 px-2.5 py-0.5 text-xs font-bold font-mono">
                    CREATOR EASY MODE
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 mt-1">
                  Namaste Naina ji! Aapke 850k followers ke liye 4 channels ka super-easy workflow — bina kisi technical headache ke.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/?mode=easy"
                className="rounded-2xl bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 px-5 py-3 text-xs font-extrabold text-white shadow-[0_0_25px_rgba(236,72,153,0.4)] transition flex items-center gap-2"
              >
                <Zap className="h-4 w-4 fill-white" /> Easy Mode Kholein (Open Easy Mode)
              </Link>
            </div>
          </div>

          {/* NAINA ACCOUNT INPUT BAR */}
          <div className="p-3.5 rounded-2xl bg-black/40 border border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-zinc-400 font-semibold">Naina&apos;s Accounts (Add during onboarding):</span>
              <input
                type="email"
                placeholder="Aapka Email (e.g. naina@gmail.com)"
                value={nainaEmail}
                onChange={(e) => setNainaEmail(e.target.value)}
                className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-white placeholder:text-zinc-600 font-mono focus:outline-none focus:border-pink-500 w-52"
              />
              <input
                type="text"
                placeholder="@Aapka_Instagram"
                value={nainaIgHandle}
                onChange={(e) => setNainaIgHandle(e.target.value)}
                className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-pink-300 placeholder:text-zinc-600 font-mono focus:outline-none focus:border-pink-500 w-44"
              />
            </div>
            <span className="text-[11px] font-mono text-emerald-400 font-semibold">
              {nainaEmail || nainaIgHandle ? '&check; Account Linked' : 'Enter Details Above'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800/80 text-xs text-zinc-400">
            <span>Collab Partner: <strong className="text-white">Amber (@st33ngy_n33ga)</strong></span>
            <span>Platform Engine: <strong className="text-emerald-400">Meta Graph v23.0</strong></span>
            <Link href="/onboarding" className="text-violet-400 hover:text-violet-300 font-mono underline">
              &larr; Poora 90/90 System Onboarding dekhein (Main Walkthrough)
            </Link>
          </div>
        </div>

        {/* 4-TAB NAVIGATION BAR */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {/* Tab 1: Instagram */}
          <button
            onClick={() => switchTab('instagram')}
            className={`rounded-2xl p-4 text-left border transition-all ${
              activeTab === 'instagram'
                ? 'bg-gradient-to-br from-pink-950/50 to-zinc-900 border-pink-500 shadow-[0_0_25px_rgba(244,63,94,0.3)] ring-1 ring-pink-400'
                : 'bg-[#111115] border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30">
                <Instagram className="h-4 w-4" />
              </div>
              <span className="text-[10px] font-mono text-zinc-400">2 Clicks</span>
            </div>
            <h2 className="text-xs font-bold text-white block">1. Instagram</h2>
            <p className="text-[11px] text-pink-300 font-medium mt-0.5">Collab + Auto-DM</p>
          </button>

          {/* Tab 2: Facebook */}
          <button
            onClick={() => switchTab('facebook')}
            className={`rounded-2xl p-4 text-left border transition-all ${
              activeTab === 'facebook'
                ? 'bg-gradient-to-br from-blue-950/50 to-zinc-900 border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.3)] ring-1 ring-blue-400'
                : 'bg-[#111115] border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
                <Facebook className="h-4 w-4" />
              </div>
              <span className="text-[10px] font-mono text-zinc-400">Optional</span>
            </div>
            <h2 className="text-xs font-bold text-white block">2. Facebook</h2>
            <p className="text-[11px] text-blue-300 font-medium mt-0.5">3 Pages Sync</p>
          </button>

          {/* Tab 3: WhatsApp */}
          <button
            onClick={() => switchTab('whatsapp')}
            className={`rounded-2xl p-4 text-left border transition-all ${
              activeTab === 'whatsapp'
                ? 'bg-gradient-to-br from-emerald-950/50 to-zinc-900 border-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.3)] ring-1 ring-emerald-400'
                : 'bg-[#111115] border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Phone className="h-4 w-4" />
              </div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold">₹5 / PDF</span>
            </div>
            <h2 className="text-xs font-bold text-white block">3. WhatsApp</h2>
            <p className="text-[11px] text-emerald-300 font-medium mt-0.5">Revenue Share</p>
          </button>

          {/* Tab 4: Live */}
          <button
            onClick={() => switchTab('live')}
            className={`rounded-2xl p-4 text-left border transition-all ${
              activeTab === 'live'
                ? 'bg-gradient-to-br from-purple-950/50 to-zinc-900 border-purple-500 shadow-[0_0_25px_rgba(168,85,247,0.3)] ring-1 ring-purple-400'
                : 'bg-[#111115] border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                <Radio className="h-4 w-4" />
              </div>
              <span className="text-[10px] font-mono text-purple-400 font-bold">Amber Setup</span>
            </div>
            <h2 className="text-xs font-bold text-white block">4. Live Stream</h2>
            <p className="text-[11px] text-purple-300 font-medium mt-0.5">RTMP Amber Sets</p>
          </button>
        </div>

        {/* TAB 1 CONTENT: INSTAGRAM (2 CLICKS COLLAB + LINK AUTO-DM) */}
        {activeTab === 'instagram' && (
          <div className="rounded-3xl border border-pink-500/30 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in">
            <div className="space-y-1">
              <span className="text-xs font-bold text-pink-400 uppercase tracking-wider font-mono">
                /onboarding/naina?tab=instagram
              </span>
              <h3 className="text-2xl font-black text-white">
                Sirf 2 Clicks Mein Collab Reel Publish Aur Followers Ko Auto-DM
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300">
                Naina ji, aapko kisi complex Meta developer settings ki zaroorat nahi hai. Aapki Reels automatically Amber (@st33ngy_n33ga) ke saath co-author hongi.
              </p>
            </div>

            {/* 2-Step Visual Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pink-500 text-black font-black text-xs">
                    1
                  </span>
                  <h4 className="text-sm font-bold text-white">Pehla Click: Collab Select Karo</h4>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Reel upload karte waqt co-author mein <strong className="text-white">Amber Tarot</strong> pehle se selected rahega. Isse dono accounts ki reach combine hokar 1M+ audience tak pahuchegi.
                </p>
                <div className="rounded-xl bg-black/50 border border-zinc-800 p-3 text-[11px] font-mono text-pink-300">
                  {nainaIgHandle ? (nainaIgHandle.startsWith('@') ? nainaIgHandle : `@${nainaIgHandle}`) : '@aapka_instagram'} + @st33ngy_n33ga &bull; 78-Card VIP Tag Auto-Attached
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500 text-black font-black text-xs">
                    2
                  </span>
                  <h4 className="text-sm font-bold text-white">Doosra Click: LINK Auto-DM Active Karo</h4>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Jab bhi koi follower reel par <strong className="text-emerald-400">"LINK"</strong>, <strong className="text-emerald-400">"PRICE"</strong> ya <strong className="text-emerald-400">"TAROT"</strong> comment karega, Meta AI bot turant unke private DM mein direct link bhej dega.
                </p>
                <div className="flex items-center justify-between rounded-xl bg-black/50 border border-zinc-800 p-3 text-[11px]">
                  <span className="text-zinc-300">Comment-to-DM Engine:</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1 font-mono">
                    <CheckCircle2 className="h-3.5 w-3.5" /> 24 Ghante Active (24/7 Live)
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Collab Simulation */}
            <div className="rounded-2xl border border-pink-500/30 bg-gradient-to-r from-pink-950/20 to-purple-950/20 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">2-Click Test Reel Chala Ke Dekhein (Simulate 2-Click Publish)</h4>
                  <p className="text-xs text-zinc-400">Yeh live check karega ki collab reel kaise post hogi aur auto-DM kaise trigger hoga.</p>
                </div>

                <button
                  onClick={handlePublishCollab}
                  disabled={collabPublishing || collabPublished}
                  className="rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition flex items-center gap-2 disabled:opacity-60"
                >
                  {collabPublishing ? (
                    <>
                      <RotateCw className="h-3.5 w-3.5 animate-spin" /> Collab Reel process ho rahi hai...
                    </>
                  ) : collabPublished ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Reel publish ho gayi! (Success)
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" /> Collab Reel Post Karein (Publish Now)
                    </>
                  )}
                </button>
              </div>

              {collabPublished && (
                <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/40 p-4 font-mono text-xs text-emerald-300 space-y-1 animate-in fade-in">
                  <p className="font-bold">&check; Reel publish ho gayi: "Vedic Nakshatra Spread 2026"</p>
                  <p className="text-[11px] text-zinc-300">
                    Collab partners: {nainaIgHandle ? (nainaIgHandle.startsWith('@') ? nainaIgHandle : `@${nainaIgHandle}`) : '@aapka_instagram'} &amp; @st33ngy_n33ga &bull; Auto-DM responder active: &apos;LINK&apos; comments pe ₹1,499 deck link bheja ja raha hai.
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => switchTab('facebook')}
                className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition"
              >
                Agla: Facebook Pages Par Sync Dekhein (Next: Facebook) <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2 CONTENT: FACEBOOK (3 PAGES SYNC OPTIONAL) */}
        {activeTab === 'facebook' && (
          <div className="rounded-3xl border border-blue-500/30 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in">
            <div className="space-y-1">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider font-mono">
                /onboarding/naina?tab=facebook
              </span>
              <h3 className="text-2xl font-black text-white">
                3 Facebook Pages Par Ek Saath Sync — Bilkul Aapki Marzi (Optional)
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300">
                Agar aap apni Reels ko Facebook par bhi dikhana chahti hain, toh 1 toggle se teeno pages par sync ho jayega. Agar sirf Instagram par rehna hai, toh ise bindas OFF rakhein!
              </p>
            </div>

            {/* Toggle Switch */}
            <div className="flex items-center justify-between p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <div className="space-y-1">
                <span className="text-sm font-bold text-white block">Facebook Multi-Page Auto Sync</span>
                <span className="text-xs text-zinc-400">
                  {fbSyncEnabled ? 'Sync ON hai — Reels automatically teeno pages par jayengi' : 'Sync OFF hai — Reels sirf Instagram par rahengi (No distraction)'}
                </span>
              </div>

              <button
                onClick={() => setFbSyncEnabled(!fbSyncEnabled)}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                  fbSyncEnabled ? 'bg-blue-600' : 'bg-zinc-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    fbSyncEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* 3 Pages Preview Cards */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                Ye 3 Facebook Pages Jude Huye Hain:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className={`p-4 rounded-2xl border transition ${fbSyncEnabled ? 'bg-blue-950/20 border-blue-500/40' : 'bg-zinc-900/40 border-zinc-800 opacity-60'}`}>
                  <span className="font-bold text-white block">SWYTCH OS Official</span>
                  <span className="text-[10px] text-blue-300 font-mono">150k+ Followers &bull; Official Page</span>
                </div>
                <div className={`p-4 rounded-2xl border transition ${fbSyncEnabled ? 'bg-blue-950/20 border-blue-500/40' : 'bg-zinc-900/40 border-zinc-800 opacity-60'}`}>
                  <span className="font-bold text-white block">SWYTCH Games Studio</span>
                  <span className="text-[10px] text-blue-300 font-mono">Unity App Events &bull; 80k Gamers</span>
                </div>
                <div className={`p-4 rounded-2xl border transition ${fbSyncEnabled ? 'bg-blue-950/20 border-blue-500/40' : 'bg-zinc-900/40 border-zinc-800 opacity-60'}`}>
                  <span className="font-bold text-white block">Naina Global Studio</span>
                  <span className="text-[10px] text-blue-300 font-mono">Naina VIP Community &bull; Active</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-black/40 border border-zinc-800 p-4 text-xs text-zinc-400">
              💡 <strong>Naina ji ke liye tip:</strong> Agar aapke paas Facebook ke liye alag se video nahi hai, toh yeh feature automatically aapki Instagram Reels ko 9:16 format mein Facebook Reels bana deta hai.
            </div>

            <div className="flex justify-between pt-2">
              <button
                onClick={() => switchTab('instagram')}
                className="text-xs text-zinc-400 hover:text-white"
              >
                &larr; Wapas Instagram par jayein
              </button>
              <button
                onClick={() => switchTab('whatsapp')}
                className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition"
              >
                Agla: WhatsApp Kamai Dekhein (Next: WhatsApp) <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3 CONTENT: WHATSAPP (₹5 PER PDF REVENUE SHARE) */}
        {activeTab === 'whatsapp' && (
          <div className="rounded-3xl border border-emerald-500/30 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in">
            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
                /onboarding/naina?tab=whatsapp
              </span>
              <h3 className="text-2xl font-black text-white">
                WhatsApp Revenue Share — Har Panchang PDF Par ₹5 Seedha Aapke UPI Mein
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300">
                Aapki reels ke neeche jo WhatsApp link rahega, usse koi bhi follower jab Vedic Panchang ya Kundali PDF khareedega, har order par aapko ₹5 commission turant milega.
              </p>
            </div>

            {/* Interactive Calculator */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                    Mahine Ki Estimated Kamai (Monthly Passive Income)
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-white mt-1">
                    ₹{(estimatedSales * 5).toLocaleString('en-IN')}
                    <span className="text-xs font-normal text-zinc-400 ml-2">(@ ₹5 per PDF)</span>
                  </div>
                </div>

                <div className="rounded-xl bg-black/60 border border-emerald-500/40 p-2.5 text-right">
                  <span className="text-[10px] text-zinc-400 uppercase font-mono block">Naina Ka Linked UPI</span>
                  <input
                    type="text"
                    placeholder="Type UPI (e.g. yourname@okhdfcbank)"
                    value={nainaUpi}
                    onChange={(e) => setNainaUpi(e.target.value)}
                    className="bg-transparent text-xs font-mono font-bold text-emerald-300 placeholder:text-zinc-600 focus:outline-none text-right w-56"
                  />
                </div>
              </div>

              {/* Slider for Orders */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-zinc-300">
                  <span>Mahine mein Orders: <strong>{estimatedSales.toLocaleString()} PDFs</strong></span>
                  <span className="text-emerald-400 font-mono">Conversion rate: 0.3% (850k followers mein se)</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="500"
                  value={estimatedSales}
                  onChange={(e) => setEstimatedSales(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Step-by-Step Payment Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <span className="text-emerald-400 font-bold block">1. Follower Click Karega</span>
                <p className="text-zinc-400">Bio ya DM ke link se WhatsApp chat open hogi.</p>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <span className="text-emerald-400 font-bold block">2. UPI Payment</span>
                <p className="text-zinc-400">Follower ₹299 ka UPI payment complete karega.</p>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <span className="text-emerald-400 font-bold block">3. ₹5 Turant Credit</span>
                <p className="text-zinc-400">Bot PDF bhejega aur ₹5 turant aapke wallet mein add ho jayenge.</p>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                onClick={() => switchTab('facebook')}
                className="text-xs text-zinc-400 hover:text-white"
              >
                &larr; Wapas Facebook par jayein
              </button>
              <button
                onClick={() => switchTab('live')}
                className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-xs font-bold text-white transition"
              >
                Agla: Live Stream Dekhein (Next: Live Stream) <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 4 CONTENT: LIVE (RTMP AMBER HANDLES) */}
        {activeTab === 'live' && (
          <div className="rounded-3xl border border-purple-500/30 bg-[#111115] p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider font-mono">
                /onboarding/naina?tab=live
              </span>
              <h3 className="text-2xl font-black text-white">
                Live Stream: Camera Aapka, Saara Technical Setup Amber Ka
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300">
                Naina ji, aapko OBS, RTMP Key ya server settings ki bilkul tension nahi leni. Amber saara backend live se pehle test kar lengi.
              </p>
            </div>

            {/* Amber Technical Shield Card */}
            <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white font-bold">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Amber Ka Technical Backup (Tech Backup Ready)</h4>
                  <p className="text-xs text-zinc-300">
                    Stream Key: <code className="text-purple-300 font-mono">rtmps://live-api-s.facebook.com:443/rtmp/</code> pehle se set hai.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-300">
                <div className="p-3 rounded-xl bg-black/50 border border-zinc-800 space-y-1">
                  <span className="font-bold text-purple-300 block">Naina Ka Kaam:</span>
                  <p className="text-zinc-400 text-[11px]">
                    Bas camera ke aage baithna, tarot cards nikalna, aur followers ke sawaalon ke jawab dena.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-zinc-800 space-y-1">
                  <span className="font-bold text-purple-300 block">System Ka Kaam:</span>
                  <p className="text-zinc-400 text-[11px]">
                    Spam comments ko auto-hide karna, superchats track karna, aur live ke baad video auto-save karna.
                  </p>
                </div>
              </div>
            </div>

            {/* Camera Preview Simulator */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 text-center space-y-3">
              <div className="aspect-video max-w-sm mx-auto rounded-xl bg-black border border-zinc-800 flex flex-col items-center justify-center p-4">
                {livePreviewActive ? (
                  <div className="space-y-2 animate-in fade-in">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500 text-white font-black text-[10px] uppercase tracking-wider animate-pulse">
                      ● Camera Test Live (Camera Preview Active)
                    </span>
                    <p className="text-xs font-mono text-emerald-400">Audio: OK &bull; Video: 1080p 60fps &bull; Bitrate: Safe</p>
                  </div>
                ) : (
                  <div className="space-y-1 text-zinc-500">
                    <Radio className="h-8 w-8 mx-auto text-zinc-600 mb-2" />
                    <p className="text-xs font-medium text-zinc-400">Camera Preview Ready Hai</p>
                    <span className="text-[10px] text-zinc-600">Amber ne RTMP server connect kar rakha hai</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => setLivePreviewActive(!livePreviewActive)}
                className="rounded-xl bg-purple-600 hover:bg-purple-500 px-5 py-2.5 text-xs font-bold text-white transition shadow-lg"
              >
                {livePreviewActive ? 'Camera Test Band Karein' : 'Camera Preview Test Karein (Test Camera)'}
              </button>
            </div>

            {/* Final Launch Button */}
            <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => switchTab('whatsapp')}
                className="text-xs text-zinc-400 hover:text-white"
              >
                &larr; Wapas WhatsApp par jayein
              </button>

              <Link
                href="/?mode=easy"
                className="rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-violet-600 hover:opacity-90 px-8 py-3 text-xs font-black text-white shadow-[0_0_30px_rgba(244,63,94,0.5)] transition flex items-center gap-2"
              >
                <span>Naina Ka 2-Click Easy Mode Kholein (Open Easy Mode)</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function NainaOnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#070709] flex flex-col items-center justify-center text-zinc-400 space-y-3 font-mono text-xs">
          <RotateCw className="h-6 w-6 animate-spin text-pink-500" />
          <span>Naina onboarding load ho raha hai...</span>
        </div>
      }
    >
      <NainaOnboardingContent />
    </Suspense>
  );
}
