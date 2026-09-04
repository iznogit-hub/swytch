'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Zap,
  Target,
  ArrowRight,
  TrendingUp,
  Flame,
  CheckCircle2,
  Copy,
  Layers,
  Code,
  ExternalLink,
} from 'lucide-react';
import { metaGraph } from '@/lib/meta-graph';
import { OEmbedConverterIG } from '@/components/playbooks/OEmbedConverterIG';
import { MetaOEmbedConverter } from '@/components/playbooks/MetaOEmbedConverter';

export function PlaybooksScreen() {
  const [selectedPlaybook, setSelectedPlaybook] = useState<string>('viral_collab');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Feature 21: oEmbed Builder
  const [oembedUrl, setOembedUrl] = useState('https://www.instagram.com/p/C_sampleReel/');
  const [embedHtml, setEmbedHtml] = useState<string | null>(null);
  const [generatingEmbed, setGeneratingEmbed] = useState(false);

  const handleGenerateOEmbed = async () => {
    setGeneratingEmbed(true);
    const res = await metaGraph.getInstagramOEmbed(oembedUrl);
    setEmbedHtml(res.html);
    setGeneratingEmbed(false);
  };

  const playbooks = [
    {
      id: 'viral_collab',
      title: '850k Collab Launch Playbook',
      badge: 'High Conversion',
      summary: 'Cross-profile co-authoring strategy that distributes 1 reel across 2 audience bases (Amber + Naina 850k) with instant Auto-DM trigger.',
      steps: [
        'Select Amber (Owner) + Naina 850k in the Multi-Account Switcher.',
        'Enable Collab Post toggle to trigger the Instagram co-author invite via API.',
        'Tag catalog product (78-Card Tarot Deck) directly on the Reel preview.',
        'Inject Auto-DM keyword trigger ("LINK" / "VIP") in the first line of the caption.',
        'Auto-DM sends personalized DM with shiningtarot.com link within 1.2s to every commenter.',
      ],
      hook: '"Stop wasting 4 hours editing reels nobody sees. Here is the exact distribution engine we used to scale to 850k with 0 ad spend. Comment LINK to grab the blueprint."',
    },
    {
      id: 'comment_to_dm_funnel',
      title: 'Comment-to-DM VIP Conversion Funnel',
      badge: 'Zero Churn',
      summary: 'Automate lead capture and sales conversion directly inside Instagram DMs with 24h compliance guard and opt-out support.',
      steps: [
        'Set up keyword triggers for "price", "info", "demo", and "link".',
        'Enable Spam Filter to auto-hide crypto bots and low-effort spam.',
        'Configure the DM template: "Hey {username}! Here is your exclusive VIP access: {product_link} (Reply STOP to unsubscribe)".',
        'Use Private Replies (Feature 23) to reply privately directly in comment threads.',
      ],
      hook: '"Want our complete private stack? Drop "VIP" below and our automated bot will send you direct access before the cohort closes."',
    },
    {
      id: 'cross_channel_broadcast',
      title: 'Unified Omni-Channel Blitz (IG + FB + WhatsApp)',
      badge: 'Developer Sandbox (Internal Mode)',
      summary: 'One intent typed in the distribution composer publishes simultaneously across Instagram Reels, Stories with Link Stickers, Facebook Pages, and WhatsApp Business broadcasts.',
      steps: [
        'Draft video URL and caption in the Distribution Composer.',
        'Toggle "Also post as Story with Link Sticker" (Feature 19).',
        'Select connected Facebook Pages (SWYTCH Official, Games Studio, Naina Studio).',
        'Queue WhatsApp broadcast to 150 test VIP numbers with interactive CTA buttons.',
      ],
      hook: '"Everything we publish now goes live across all 3 platforms within 10 seconds. Here is how you can set up the same automated distribution stack."',
    },
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const active = playbooks.find((p) => p.id === selectedPlaybook) || playbooks[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white">SWYTCH Marketing & Growth Playbooks</h1>
            <span className="rounded-full bg-violet-500/10 px-2.5 py-0.5 text-xs font-semibold text-violet-300 border border-violet-500/20">
              Verified Strategies
            </span>
          </div>
          <p className="text-xs text-zinc-400">
            Battle-tested distribution frameworks, viral hooks, and oEmbed article builders.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Playbook List Sidebar (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          {playbooks.map((pb) => (
            <div
              key={pb.id}
              onClick={() => setSelectedPlaybook(pb.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                selectedPlaybook === pb.id
                  ? 'border-violet-500/50 bg-violet-600/10 shadow-[0_0_20px_rgba(139,92,246,0.15)]'
                  : 'border-zinc-800 bg-[#111115] hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{pb.title}</span>
                <span className="rounded bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold text-violet-300">
                  {pb.badge}
                </span>
              </div>
              <p className="mt-2 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                {pb.summary}
              </p>
            </div>
          ))}

          {/* Feature 21: oEmbed Read Widget */}
          <div className="p-4 rounded-2xl border border-zinc-800 bg-[#111115] space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Code className="h-4 w-4 text-violet-400" />
              <span>Instagram oEmbed Builder (Feature 21)</span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Paste Naina's Reel URL to get embed HTML for shiningtarot.com/blog:
            </p>
            <input
              type="url"
              value={oembedUrl}
              onChange={(e) => setOembedUrl(e.target.value)}
              placeholder="https://www.instagram.com/p/..."
              className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2 text-xs text-zinc-200"
            />
            <button
              onClick={handleGenerateOEmbed}
              disabled={generatingEmbed}
              className="w-full py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white transition shadow-md"
            >
              {generatingEmbed ? 'Generating HTML...' : 'Generate oEmbed HTML'}
            </button>

            {embedHtml && (
              <div className="space-y-2 pt-2 border-t border-zinc-800">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-zinc-400 font-mono">HTML Embed Code</span>
                  <button
                    onClick={() => handleCopy(embedHtml, 'oembed_code')}
                    className="text-[10px] text-violet-400 hover:underline flex items-center gap-1"
                  >
                    {copiedId === 'oembed_code' ? 'Copied!' : 'Copy Code'}
                  </button>
                </div>
                <textarea
                  readOnly
                  rows={3}
                  value={embedHtml}
                  className="w-full rounded-lg bg-zinc-900/80 border border-zinc-800 p-2 text-[10px] font-mono text-zinc-300"
                />
              </div>
            )}
          </div>
        </div>

        {/* Selected Playbook Detail (8 Cols) */}
        <div className="lg:col-span-8 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-violet-400" />
                {active.title}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">{active.summary}</p>
            </div>
            <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-semibold">
              Live & Ready
            </span>
          </div>

          {/* Execution Steps */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-violet-400" />
              Step-by-Step Execution
            </h3>
            <div className="space-y-2.5">
              {active.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 text-xs text-zinc-200"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-600/30 text-violet-300 font-bold text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* High-Converting Viral Hook Box */}
          <div className="space-y-2 border-t border-zinc-800 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-orange-400" />
                Recommended Viral Hook & Caption
              </h3>
              <button
                onClick={() => handleCopy(active.hook, active.id)}
                className="flex items-center gap-1 text-xs font-medium text-violet-400 hover:text-violet-300 transition"
              >
                {copiedId === active.id ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Caption
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/90 text-xs text-zinc-300 leading-relaxed font-mono">
              {active.hook}
            </div>
          </div>
        </div>
      </div>

      {/* Feature 21: Official Instagram oEmbed Conversion Studio */}
      <OEmbedConverterIG />

      {/* Feature 40: Meta oEmbed for Facebook & Threads */}
      <MetaOEmbedConverter />
    </div>
  );
}
