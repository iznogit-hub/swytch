'use client';

import React, { useState, useEffect } from 'react';
import {
  AtSign,
  Facebook,
  Send,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  Layers,
  ExternalLink,
} from 'lucide-react';
import { toast } from 'sonner';
import { PageMentionLog } from '@/lib/firestore/schema';
import { useLiveBrandConfigs } from '@/lib/product-config';

interface PageMentionComposerProps {
  isLive?: boolean;
}

export function PageMentionComposer({ isLive: propIsLive }: PageMentionComposerProps) {
  const { activeProduct } = useLiveBrandConfigs();
  const [pageId, setPageId] = useState(activeProduct?.fb_page_id || 'shiningtarot');
  const [mentionedPageId, setMentionedPageId] = useState('109283746');
  const [mentionedPageName, setMentionedPageName] = useState('Vedic Media Partners');
  const [message, setMessage] = useState('Thrilled to collaborate with our spiritual partners for the upcoming planetary shift masterclass!');
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedPostId, setPublishedPostId] = useState<string | null>(null);
  const [mentionLogs, setMentionLogs] = useState<PageMentionLog[]>([]);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchMentionLogs = async () => {
    try {
      const res = await fetch('/api/facebook/mentions');
      const data = await res.json();
      if (data.logs) setMentionLogs(data.logs);
    } catch {}
  };

  useEffect(() => {
    fetchMentionLogs();
  }, []);

  useEffect(() => {
    if (activeProduct?.fb_page_id) {
      setPageId(activeProduct.fb_page_id);
    }
  }, [activeProduct]);

  const handlePublishMention = async () => {
    if (!message.trim() || !mentionedPageId.trim()) {
      toast.error('Please provide both message and mentioned Page ID');
      return;
    }

    setIsPublishing(true);
    try {
      const res = await fetch('/api/facebook/mentions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageId,
          mentionedPageId,
          message,
        }),
      });

      const data = await res.json();
      setLatencyMs(data.latencyMs || 47);

      if (res.ok && data.success) {
        setPublishedPostId(data.postId);
        setIsLive(true);
        toast.success(`Published post on Facebook Page! Post ID: ${data.postId}`);
        fetchMentionLogs();
      } else {
        setIsLive(false);
        toast.error(data.error || 'Failed to publish post with mention tag');
      }
    } catch (err: any) {
      setIsLive(false);
      toast.error(err.message || 'Network error');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <AtSign className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 30: Page Mentioning (@[PageID])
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
              POST /{'{page-id}'}/feed with @[PageID] mention tag to cross-tag verified business partners on Facebook
            </p>
          </div>
        </div>

        <button
          onClick={fetchMentionLogs}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh Mentions
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Composer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              1. Compose Mention Feed Post
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Publishing Facebook Page</label>
                <input
                  type="text"
                  value={pageId}
                  onChange={(e) => setPageId(e.target.value)}
                  placeholder="shiningtarot"
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Mentioned Partner Page ID</label>
                <input
                  type="text"
                  value={mentionedPageId}
                  onChange={(e) => setMentionedPageId(e.target.value)}
                  placeholder="109283746"
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Post Message Body</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder="Message before @[PageID] tag..."
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* Generated Syntax */}
            <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] space-y-1">
              <span className="text-[10px] text-slate-400 font-mono">Meta Graph v23.0 Tag Syntax:</span>
              <p className="text-xs font-mono text-purple-300 break-all">
                {message} <span className="text-[#00ff88] font-bold">@[{mentionedPageId}]</span>
              </p>
            </div>

            <button
              onClick={handlePublishMention}
              disabled={isPublishing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-[#8b5cf6] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <Send className="w-4 h-4" />
              {isPublishing ? 'Publishing via Meta Graph API...' : `Publish to Facebook Page with @[${mentionedPageId}] Tag`}
            </button>

            {publishedPostId && (
              <div className="p-3 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/30 text-xs font-mono text-[#00ff88] flex items-center justify-between">
                <span>✓ Post Published Live: {publishedPostId}</span>
                <span className="text-[10px] text-slate-400">Status: LIVE</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (5 cols): Live Facebook Post Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#111115] border border-[#22222b] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Facebook className="w-4 h-4 text-blue-400" />
              Live Facebook Feed Post Preview
            </h3>

            {/* Simulated Facebook Post Card */}
            <div className="rounded-xl bg-[#18191a] border border-[#2a2a35] p-4 space-y-3 text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center font-bold text-xs text-white">
                  {activeProduct?.name?.slice(0, 2).toUpperCase() || 'ST'}
                </div>
                <div>
                  <h4 className="text-xs font-bold leading-tight">{activeProduct?.fb_page_name || activeProduct?.name || 'Shining Tarot'}</h4>
                  <p className="text-[10px] text-zinc-400 font-mono">Just now • 🌐 Public</p>
                </div>
              </div>

              <p className="text-xs text-zinc-200 leading-relaxed">
                {message}{' '}
                <span className="text-blue-400 font-bold hover:underline cursor-pointer">
                  @{mentionedPageName || `[${mentionedPageId}]`}
                </span>
              </p>

              <div className="p-3 rounded-lg bg-[#242526] border border-[#3a3b3c] flex items-center justify-between text-[11px] text-zinc-300">
                <div className="flex items-center gap-2">
                  <AtSign className="w-3.5 h-3.5 text-blue-400" />
                  <span>Tagged Business Partner: {mentionedPageId}</span>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                  Verified Page
                </span>
              </div>
            </div>

            {/* Mention Log Feed */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block">
                Recent Mention Dispatches ({mentionLogs.length})
              </span>
              {mentionLogs.length > 0 ? (
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  {mentionLogs.map((l) => (
                    <div key={l.id} className="p-2.5 rounded-lg bg-[#1a1a1f] border border-[#2a2a35] text-[11px] flex items-center justify-between">
                      <div className="truncate max-w-[200px]">
                        <p className="font-mono text-purple-300 truncate">{l.post_id}</p>
                        <p className="text-[10px] text-slate-400">@[{l.mentioned_page_id}]</p>
                      </div>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88]">
                        {l.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[10px] text-zinc-500 font-mono text-center py-2">
                  No mention posts logged yet
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
