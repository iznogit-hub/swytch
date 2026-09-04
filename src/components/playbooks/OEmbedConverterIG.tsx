'use client';

import React, { useState } from 'react';
import {
  Code,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
  Play,
  Layers,
  Globe,
} from 'lucide-react';
import { toast } from 'sonner';

interface OEmbedConverterIGProps {
  isLive?: boolean;
}

export function OEmbedConverterIG({ isLive: propIsLive }: OEmbedConverterIGProps) {
  const [url, setUrl] = useState('https://www.instagram.com/p/C_sampleReel/');
  const [embedData, setEmbedData] = useState<{
    html: string;
    author_name: string;
    author_url: string;
    width: number;
  } | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isLive, setIsLive] = useState(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState(47);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFetchOEmbed = async () => {
    if (!url.trim()) {
      toast.error('Please input a valid Instagram URL');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/instagram/oembed?url=${encodeURIComponent(url)}`);
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);

      if (res.ok && data.success) {
        setEmbedData({
          html: data.html,
          author_name: data.author_name,
          author_url: data.author_url,
          width: data.width,
        });
        setIsLive(true);
        toast.success(`oEmbed code fetched for @${data.author_name}`);
      } else {
        setIsLive(false);
        setEmbedData(null);
        setErrorMessage(data.error || 'Meta Graph API could not resolve this URL');
        toast.error(data.error || 'Failed to fetch oEmbed code');
      }
    } catch (err: any) {
      setIsLive(false);
      setErrorMessage(err.message || 'Network error');
      toast.error('Network failure');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (!embedData?.html) return;
    navigator.clipboard.writeText(embedData.html);
    setCopied(true);
    toast.success('Embed HTML copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#ff2d78]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#8b5cf6]">
            <Code className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 21: Instagram oEmbed Read &amp; Conversion
              </h2>
              {isLive ? (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                  LIVE Graph API v23.0 – Latency ~{latencyMs}ms
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  NO LIVE DATA
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              GET /instagram_oembed – Convert public Reels and posts into official compliant HTML embeds for blog publication
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Public Instagram URL Input
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-medium">Post / Reel Permalink</label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.instagram.com/p/..."
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleFetchOEmbed}
              disabled={isLoading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg"
            >
              <Code className="w-4 h-4" />
              {isLoading ? 'Querying Graph API oEmbed...' : 'Generate Official oEmbed HTML'}
            </button>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {embedData && (
            <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white uppercase tracking-wider">
                  Raw Embed Code (Responsive HTML)
                </span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 text-[11px] font-mono text-violet-400 hover:text-white px-2 py-1 rounded bg-zinc-800"
                >
                  {copied ? <Check className="w-3 h-3 text-[#00ff88]" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied' : 'Copy HTML'}
                </button>
              </div>

              <pre className="p-3 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-[11px] font-mono text-slate-300 overflow-x-auto max-h-48 whitespace-pre-wrap break-all">
                {embedData.html}
              </pre>
            </div>
          )}
        </div>

        {/* Right Preview (6 cols) */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white uppercase tracking-wider">
              Live Embed Preview
            </span>
            {embedData && (
              <span className="text-[11px] font-mono text-[#00ff88]">
                Author: @{embedData.author_name}
              </span>
            )}
          </div>

          <div className="p-5 rounded-2xl bg-[#08080c] border border-zinc-800 min-h-[380px] flex items-center justify-center">
            {embedData ? (
              <div
                className="w-full flex justify-center"
                dangerouslySetInnerHTML={{ __html: embedData.html }}
              />
            ) : (
              <div className="text-center space-y-2 p-6">
                <Code className="w-10 h-10 text-zinc-700 mx-auto" />
                <p className="text-xs font-semibold text-zinc-400">No Embed Generated</p>
                <p className="text-[10px] text-zinc-600 max-w-xs font-mono">
                  Input a live Instagram URL on the left and fetch official oEmbed markup directly from Meta Graph API v23.0
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
