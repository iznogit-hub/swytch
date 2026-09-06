'use client';

import React, { useState, useEffect } from 'react';
import {
  Code2,
  Facebook,
  AtSign,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { toast } from 'sonner';

interface MetaOEmbedConverterProps {
  isLive?: boolean;
}

export function MetaOEmbedConverter({ isLive: propIsLive }: MetaOEmbedConverterProps) {
  const [platform, setPlatform] = useState<'facebook' | 'threads'>('facebook');
  const [url, setUrl] = useState('https://www.facebook.com/swytchos/posts/102938475');
  const [htmlEmbed, setHtmlEmbed] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchOEmbed = async () => {
    if (!url.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/facebook/oembed?url=${encodeURIComponent(url)}&platform=${platform}`);
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);
      if (data.html) {
        setHtmlEmbed(data.html);
        setIsLive(true);
        toast.success(`Generated official Meta oEmbed container!`);
      }
    } catch {
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOEmbed();
  }, [platform]);

  const handleCopy = () => {
    if (!htmlEmbed) return;
    navigator.clipboard.writeText(htmlEmbed);
    setCopied(true);
    toast.success('oEmbed HTML copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 40: Meta oEmbed for Facebook &amp; Threads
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
              Convert public Facebook Page posts and Threads posts into official responsive HTML embeds
            </p>
          </div>
        </div>

        <button
          onClick={fetchOEmbed}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Convert oEmbed
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (6 cols): URL & Options */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              1. Target Post URL &amp; Network
            </h3>

            <div className="flex items-center gap-2 p-1 rounded-xl bg-[#0e0e12] border border-[#2a2a35]">
              <button
                type="button"
                onClick={() => {
                  setPlatform('facebook');
                  setUrl('https://www.facebook.com/swytchos/posts/102938475');
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-2 ${
                  platform === 'facebook'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Facebook className="w-4 h-4" />
                Facebook Page Post
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlatform('threads');
                  setUrl('https://www.threads.net/@st33ngy_n33ga/post/sample');
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-2 ${
                  platform === 'threads'
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <AtSign className="w-4 h-4" />
                Threads Post
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Target Public URL</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={platform === 'facebook' ? 'https://www.facebook.com/...' : 'https://www.threads.net/...'}
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              onClick={fetchOEmbed}
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <Code2 className="w-4 h-4" />
              {loading ? 'Fetching Meta oEmbed HTML...' : `Generate ${platform === 'facebook' ? 'Facebook' : 'Threads'} oEmbed`}
            </button>

            {/* Embed Code Snippet */}
            {htmlEmbed && (
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400">Copyable Meta Embed Code:</span>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-[11px] text-[#00ff88] hover:underline font-mono"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy HTML'}
                  </button>
                </div>
                <textarea
                  readOnly
                  value={htmlEmbed}
                  rows={4}
                  className="w-full p-2.5 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-[10px] font-mono text-slate-300 resize-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column (6 cols): Live Preview */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-[#111115] border border-[#22222b] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              Live Responsive Embed Preview
            </h3>

            {htmlEmbed ? (
              <div
                className="p-4 rounded-xl bg-[#08080c] border border-zinc-800 min-h-[180px] flex items-center justify-center overflow-hidden"
                dangerouslySetInnerHTML={{ __html: htmlEmbed }}
              />
            ) : (
              <div className="p-8 rounded-xl bg-[#08080c] border border-zinc-800 text-center space-y-2">
                <Code2 className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-xs text-zinc-400">No oEmbed HTML loaded</p>
                <p className="text-[10px] text-zinc-500 font-mono">
                  Enter a URL on the left to preview the official Meta responsive iframe.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
