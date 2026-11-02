"use client";

import React from "react";
import Link from "next/link";
import { Bell, Flame, Calendar, BookOpen, Users, Sparkles, ArrowRight } from "lucide-react";
import type { SyndicatePing } from "@/lib/linker/load";
import { SampleBadge } from "@/components/ui/sample-badge";

interface PingFeedProps {
  pings: SyndicatePing[];
  onActionClick: (ping: SyndicatePing) => void;
}

export function PingFeed({ pings, onActionClick }: PingFeedProps) {
  const iconMap: Record<string, any> = {
    arc_drop: BookOpen,
    launch_countdown: Flame,
    box_set_call: Users,
    swap_request: Bell,
    festival_meet: Sparkles,
  };

  return (
    <div className="space-y-3">
      {pings.map((ping) => {
        const IconComponent = iconMap[ping.type] || Bell;
        return (
          <div
            key={ping.id}
            className="p-4 sm:p-5 rounded-3xl border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 backdrop-blur-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.15)] hover:border-sky-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <div
                className="p-2.5 rounded-2xl border border-white/15 flex-shrink-0 flex items-center justify-center text-white shadow-sm"
                style={{ backgroundColor: ping.badgeColor || "var(--color-primary, #38bdf8)" }}
              >
                <IconComponent className="w-4 h-4" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <SampleBadge />
                  <span
                    className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-500 dark:text-sky-300"
                  >
                    {ping.typeLabel}
                  </span>
                  <strong className="text-xs font-mono font-bold text-[var(--color-text)]">
                    {ping.authorName}
                  </strong>
                  <span className="text-[11px] font-mono text-[var(--st-muted)]">
                    · {ping.timeAgo}
                  </span>
                </div>

                <h3
                  className="text-base font-bold text-[var(--color-text)] leading-snug mb-1"
                  style={{ fontFamily: "var(--font-display, var(--st-font))" }}
                >
                  {ping.title}
                </h3>
                <p className="text-xs text-[var(--st-muted)] leading-relaxed max-w-2xl">
                  {ping.detail}
                </p>
              </div>
            </div>

            <button
              onClick={() => onActionClick(ping)}
              className="btn-ice flex-shrink-0 flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider"
            >
              <span>{ping.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
