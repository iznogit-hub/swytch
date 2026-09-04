"use client";

import { ShieldCheck, Instagram, Facebook, MessageCircle, Radio, Key } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CreatorCardProps {
  userData?: {
    name?: string;
    username?: string;
    role?: 'owner' | 'creator';
    handle?: string;
    status?: 'CONNECTED' | 'DISCONNECTED';
    latencyMs?: number;
    instagramConnected?: boolean;
    facebookConnected?: boolean;
    whatsappConnected?: boolean;
    userId?: string;
  };
  className?: string;
}

export default function PlayerStatusCard({ userData, className }: CreatorCardProps) {
  const isOwner = userData?.role === 'owner';
  const handle = userData?.handle || (isOwner ? "@st33ngy_n33ga" : "@naina_850k");
  const name = userData?.name || (isOwner ? "Amber" : "Naina");
  const isConnected = userData?.status === 'CONNECTED';
  const latency = userData?.latencyMs || 0;
  const userId = userData?.userId || (isOwner ? "fb_usr_amber_owner" : "fb_usr_naina_creator");

  return (
    <div className={cn("relative w-full max-w-[340px] bg-gradient-to-br from-[#111115] via-[#16161b] to-black border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col justify-between space-y-5 overflow-hidden group", className)}>
      {/* 1. HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn(
            "h-12 w-12 rounded-2xl flex items-center justify-center font-bold text-white text-base shadow-lg",
            isOwner
              ? "bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-purple-600/30"
              : "bg-gradient-to-tr from-pink-500 to-rose-600 shadow-pink-600/30"
          )}>
            {isOwner ? "AM" : "NA"}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="text-base font-bold text-white">{name}</h4>
              <span className={cn(
                "px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border",
                isOwner
                  ? "bg-purple-500/20 text-purple-300 border-purple-500/30"
                  : "bg-pink-500/20 text-pink-300 border-pink-500/30"
              )}>
                {isOwner ? "OWNER" : "CREATOR"}
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-mono">{handle}</p>
          </div>
        </div>

        <div>
          {isConnected ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-neutral-800 text-neutral-400 border border-white/10">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
              OFFLINE
            </span>
          )}
        </div>
      </div>

      {/* 2. CHANNELS SYNC STATUS */}
      <div className="space-y-2 bg-black/40 border border-white/5 rounded-2xl p-4 text-xs">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1">
          <span>Channel Sync</span>
          <span className="text-zinc-500 font-mono">
            {isConnected ? `~${latency}ms` : 'Not linked'}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
          <div className={cn(
            "py-1.5 px-2 rounded-xl border flex items-center justify-center gap-1.5 transition",
            userData?.instagramConnected
              ? "bg-pink-500/10 border-pink-500/30 text-pink-300"
              : "bg-white/5 border-white/5 text-zinc-500"
          )}>
            <Instagram className="h-3 w-3" />
            <span>IG</span>
          </div>
          <div className={cn(
            "py-1.5 px-2 rounded-xl border flex items-center justify-center gap-1.5 transition",
            userData?.facebookConnected
              ? "bg-blue-500/10 border-blue-500/30 text-blue-300"
              : "bg-white/5 border-white/5 text-zinc-500"
          )}>
            <Facebook className="h-3 w-3" />
            <span>FB</span>
          </div>
          <div className={cn(
            "py-1.5 px-2 rounded-xl border flex items-center justify-center gap-1.5 transition",
            userData?.whatsappConnected
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-white/5 border-white/5 text-zinc-500"
          )}>
            <MessageCircle className="h-3 w-3" />
            <span>WA</span>
          </div>
        </div>
      </div>

      {/* 3. FOOTER ACTIONS */}
      <div className="flex items-center justify-between pt-1 border-t border-white/5">
        <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          Keyring v1
        </span>
        <Link
          href={`/settings/connections?userId=${encodeURIComponent(userId)}`}
          className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1 transition"
        >
          <Key className="h-3 w-3" />
          Configure Tokens
        </Link>
      </div>
    </div>
  );
}