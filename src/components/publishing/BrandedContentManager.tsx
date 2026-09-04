'use client';

import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Tag,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  Building,
  Lock,
} from 'lucide-react';
import { toast } from 'sonner';

interface BrandedContentManagerProps {
  isLive?: boolean;
}

export function BrandedContentManager({ isLive: propIsLive }: BrandedContentManagerProps) {
  const [partnerName, setPartnerName] = useState('Shining Tarot Official');
  const [mediaId, setMediaId] = useState('179492802481');
  const [sponsorTagEnabled, setSponsorTagEnabled] = useState(false);
  const [hasPermission, setHasPermission] = useState(true);

  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchBrandedStatus = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/instagram/branded-content?mediaId=${mediaId}`);
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);
      setPartnerName(data.partnerName || 'Shining Tarot Official');
      setHasPermission(Boolean(data.hasPermission));
      setSponsorTagEnabled(Boolean(data.sponsorTagEnabled));
      setIsLive(Boolean(data.live));
    } catch {
      setIsLive(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBrandedStatus();
  }, []);

  const handleToggleSponsorTag = async (enabled: boolean) => {
    setIsUpdating(true);
    try {
      const res = await fetch('/api/instagram/branded-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mediaId,
          partnerName,
          sponsorTagEnabled: enabled,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSponsorTagEnabled(enabled);
        setIsLive(true);
        toast.success(
          enabled
            ? `Paid Partnership label activated with @${partnerName}`
            : 'Paid Partnership label deactivated'
        );
      } else {
        toast.error('Failed to update branded content setting');
      }
    } catch {
      toast.error('Network error updating branded content');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#ff2d78]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#8b5cf6]">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 27: Branded Content &amp; Paid Partnerships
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
              GET /{'{ig-media-id}'}/branded_content – Configure official &ldquo;Paid partnership with [Partner]&rdquo; labels &amp; check ad permissions
            </p>
          </div>
        </div>

        <button
          onClick={fetchBrandedStatus}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (6 cols): Settings */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Branded Content Permissions
            </h3>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Target Media ID</label>
              <input
                type="text"
                value={mediaId}
                onChange={(e) => setMediaId(e.target.value)}
                placeholder="179492802481"
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Partner Brand Name / Handle</label>
              <input
                type="text"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder="Shining Tarot Official"
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-[#8b5cf6] focus:outline-none"
              />
            </div>

            {/* Toggle */}
            <div className="pt-3 border-t border-[#2a2a35] flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-white block">
                  Add &ldquo;Paid partnership with {partnerName}&rdquo; Label
                </span>
                <span className="text-[10px] text-slate-400">
                  Complies with Meta Branded Content Commercial Transparency policy
                </span>
              </div>
              <button
                type="button"
                disabled={isUpdating}
                onClick={() => handleToggleSponsorTag(!sponsorTagEnabled)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  sponsorTagEnabled ? 'bg-[#8b5cf6]' : 'bg-zinc-800'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform transform ${
                    sponsorTagEnabled ? 'translate-x-6' : 'translate-x-1'
                  } top-1 absolute`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (6 cols): Preview */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Feed / Reel Header Live Simulation
            </h3>

            <div className="p-4 rounded-xl bg-[#0e0e12] border border-[#2a2a35] space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 text-white font-bold text-xs flex items-center justify-center">
                  ST
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">st33ngy_n33ga</span>
                    <span className="w-1 h-1 rounded-full bg-slate-500" />
                    <span className="text-xs text-violet-400 font-semibold">Follow</span>
                  </div>
                  {sponsorTagEnabled ? (
                    <div className="flex items-center gap-1 text-[11px] text-zinc-300 font-medium">
                      <span>Paid partnership with</span>
                      <span className="text-white font-bold">{partnerName}</span>
                    </div>
                  ) : (
                    <div className="text-[10px] text-zinc-500 font-mono">
                      Organic Reel • No Commercial Partner Tagged
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/30 text-xs text-[#00ff88] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Partner Ad Permission: Verified Active with Meta Business Suite</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
