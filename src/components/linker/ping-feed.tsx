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
            className="p-4 sm:p-5 rounded-2xl border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[4px_4px_0_var(--cb-gutter)] hover:border-[var(--cb-gold)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <div
                className="p-2.5 rounded-xl border-2 border-[var(--cb-line)] flex-shrink-0 flex items-center justify-center text-white"
                style={{ backgroundColor: ping.badgeColor }}
              >
                <IconComponent className="w-4 h-4" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <SampleBadge />
                  <span
                    className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded border"
                    style={{
                      borderColor: ping.badgeColor,
                      color: ping.badgeColor,
                      backgroundColor: "rgba(0,0,0,0.06)",
                    }}
                  >
                    {ping.typeLabel}
                  </span>
                  <strong className="text-xs font-mono font-bold text-[var(--cb-ink)]">
                    {ping.authorName}
                  </strong>
                  <span className="text-[11px] font-mono text-[var(--cb-ink-soft)]">
                    · {ping.timeAgo}
                  </span>
                </div>

                <h4
                  className="text-base font-bold text-[var(--cb-ink)] leading-snug mb-1"
                  style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
                >
                  {ping.title}
                </h4>
                <p className="text-xs text-[var(--cb-ink-soft)] leading-relaxed max-w-2xl">
                  {ping.detail}
                </p>
              </div>
            </div>

            <button
              onClick={() => onActionClick(ping)}
              className="flex-shrink-0 flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-crimson)] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-[2px_2px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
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
