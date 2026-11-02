"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ExternalLink, MapPin, Calendar, Globe2, Tag, Film, BookmarkPlus, BookmarkCheck, Share2, Check, Download } from "lucide-react";
import type { Festival, FestivalDetails, FestivalListItem } from "@/lib/festivals/load";

interface FestivalDrawerProps {
  festivalId: string | null;
  preview: FestivalListItem | null;
  onClose: () => void;
}

function downloadICS(festival: FestivalListItem, details?: FestivalDetails | null) {
  const now = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const slug = festival.id.replace(/[^a-z0-9]/gi, "-").toLowerCase();
  const summary = `Festival: ${festival.name}`;
  const location = `${festival.city}, ${festival.country}`;
  const description = `${festival.description || ""}\nDates: ${festival.dates}\nOfficial Site: ${festival.url}`.trim();

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Loyalties.space//Festival Dossier//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:fest-${festival.id}@loyalties.space`,
    `DTSTAMP:${now}`,
    `DTSTART:${now.slice(0, 8)}T090000Z`,
    `DTEND:${now.slice(0, 8)}T180000Z`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
    `LOCATION:${location}`,
    `URL:${festival.url}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${slug}-calendar.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const DETAIL_FIELDS: { key: keyof FestivalDetails; label: string }[] = [
  { key: "organizer", label: "Organizer" },
  { key: "venue", label: "Venue" },
  { key: "format", label: "Format" },
  { key: "founded_year", label: "Founded" },
  { key: "duration_days", label: "Duration (days)" },
  { key: "next_edition_dates", label: "Next edition" },
  { key: "submission_deadline", label: "Submission deadline" },
  { key: "author_participation", label: "Author participation" },
  { key: "ticket_info", label: "Tickets" },
  { key: "typical_attendance", label: "Attendance published by the festival" },
  { key: "audience_profile", label: "Audience" },
  { key: "age_policy", label: "Age policy" },
  { key: "accessibility", label: "Accessibility" },
  { key: "language_notes", label: "Language notes" },
  { key: "genres_focus_notes", label: "Genre notes" },
  { key: "programme_highlights", label: "Programme" },
  { key: "awards_given", label: "Awards" },
  { key: "exhibitor_or_table_info", label: "Tables and exhibitors" },
  { key: "notable_past_guests", label: "Past guests" },
  { key: "past_editions", label: "Past editions" },
  { key: "nearest_airport_and_transport", label: "Travel" },
  { key: "accommodation_notes", label: "Stay" },
];

function filledText(value: unknown): string | null {
  if (value == null) return null;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value === "string" && value.trim()) return value.trim();
  if (Array.isArray(value)) {
    const parts = value.map((item) => (item == null ? "" : String(item).trim())).filter(Boolean);
    return parts.length ? parts.join(", ") : null;
  }
  return null;
}

function isRaster(url: string): boolean {
  return /\.(jpe?g|png|gif|webp|avif)(\?|$)/i.test(url);
}

export function FestivalDrawer({ festivalId, preview, onClose }: FestivalDrawerProps) {
  const [festival, setFestival] = useState<Festival | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!festivalId) {
      setFestival(null);
      setStatus("idle");
      return;
    }
    try {
      const raw = window.localStorage.getItem("ls-saved-festivals");
      const ids = raw ? (JSON.parse(raw) as string[]) : [];
      setSaved(ids.includes(festivalId));
    } catch {
      /* ignore */
    }
    let cancel = false;
    setStatus("loading");
    setFestival(null);
    fetch(`/api/festivals/${encodeURIComponent(festivalId)}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("missing");
        return (await response.json()) as { festival: Festival };
      })
      .then((payload) => {
        if (!cancel) {
          setFestival(payload.festival);
          setStatus("idle");
        }
      })
      .catch(() => {
        if (!cancel) setStatus("error");
      });
    return () => {
      cancel = true;
    };
  }, [festivalId]);

  const view = festival ?? preview;

  function toggleSave() {
    if (!view) return;
    try {
      const raw = window.localStorage.getItem("ls-saved-festivals");
      let ids = raw ? (JSON.parse(raw) as string[]) : [];
      if (ids.includes(view.id)) {
        ids = ids.filter((id) => id !== view.id);
        setSaved(false);
      } else {
        ids.push(view.id);
        setSaved(true);
      }
      window.localStorage.setItem("ls-saved-festivals", JSON.stringify(ids));
      window.dispatchEvent(new Event("ls-festivals-updated"));
    } catch {
      setSaved(false);
    }
  }

  function copyLink() {
    if (!view) return;
    const shareUrl = `${window.location.origin}/festivals?festival=${encodeURIComponent(view.id)}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }
  if (!festivalId || !view) return null;

  const details = festival?.details ?? null;
  const lowerGenres = view.genres.map((genre) => genre.toLowerCase());
  let premiereTieIn: { night: string } | null = null;
  if (lowerGenres.some((genre) => genre.includes("thriller"))) premiereTieIn = { night: "Monday Thrillers" };
  else if (lowerGenres.some((genre) => genre.includes("dark fantasy"))) premiereTieIn = { night: "Tuesday Dark Fantasy" };
  else if (lowerGenres.some((genre) => genre.includes("horror"))) premiereTieIn = { night: "Thursday Horror" };
  else if (lowerGenres.some((genre) => genre.includes("general lit") || genre.includes("trade"))) {
    premiereTieIn = { night: "Sunday Story Circle" };
  }

  const tierColors: Record<string, { bg: string; text: string; border: string }> = {
    T1: { bg: "rgba(56, 189, 248, 0.15)", text: "#38bdf8", border: "rgba(56, 189, 248, 0.4)" },
    T2: { bg: "rgba(255, 155, 33, 0.15)", text: "var(--color-amber, #ff9b21)", border: "rgba(255, 155, 33, 0.4)" },
    T3: { bg: "rgba(168, 85, 247, 0.15)", text: "#a855f7", border: "rgba(168, 85, 247, 0.4)" },
    T4: { bg: "rgba(148, 163, 184, 0.15)", text: "#94a3b8", border: "rgba(148, 163, 184, 0.4)" },
  };
  const currentTierStyle = tierColors[view.tier] || tierColors.T1;

  const blurb =
    view.description.trim() ||
    filledText(details?.author_participation) ||
    filledText(details?.description) ||
    "";

  const imageUrl = filledText(details?.image_url);
  const imageCredit = filledText(details?.image_credit);
  const sources = (details?.sources ?? []).map((source) => source.trim()).filter((source) => /^https?:\/\//i.test(source));
  const socials = Object.entries(details?.social_links ?? {}).filter((entry): entry is [string, string] => {
    const url = entry[1];
    return typeof url === "string" && /^https?:\/\//i.test(url);
  });

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-black/70 backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="festival-drawer-title"
    >
      <div className="relative w-full max-w-lg h-full overflow-y-auto bg-[#fbf9f4]/95 dark:bg-[#080504]/95 text-[var(--color-text)] border-l border-black/5 dark:border-white/10 backdrop-blur-2xl shadow-2xl p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4 mb-4 pb-4 border-b border-black/5 dark:border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span
                  className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded-full border shadow-sm"
                  style={{
                    backgroundColor: currentTierStyle.bg,
                    color: currentTierStyle.text,
                    borderColor: currentTierStyle.border,
                  }}
                >
                  {view.tier_label}
                </span>
                <span className="text-xs font-mono text-[var(--st-muted)] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  {view.country}
                </span>
                {!view.month ? (
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-[var(--color-amber,#ff9b21)] text-black rounded-full">Dates TBA</span>
                ) : null}
              </div>
              <h2 id="festival-drawer-title" className="text-2xl font-bold leading-tight" style={{ fontFamily: "var(--font-display, var(--st-font))" }}>
                {view.name}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-sky-400 hover:text-sky-400 transition-colors"
              aria-label="Close dossier"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Dossier Tool Actions */}
          <div className="flex items-center gap-2 mb-4 flex-wrap pb-3 border-b border-black/5 dark:border-white/10 text-xs font-mono">
            <button
              type="button"
              onClick={toggleSave}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
                saved ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/40 font-bold" : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-sky-500/10"
              }`}
              aria-pressed={saved}
            >
              {saved ? <BookmarkCheck className="w-3.5 h-3.5 text-emerald-500" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
              <span>{saved ? "Saved to Tour" : "Save Festival"}</span>
            </button>

            <button
              type="button"
              onClick={() => downloadICS(view, details)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-sky-500/10 transition-all"
              title="Download RFC 5545 iCalendar event (.ics)"
            >
              <Calendar className="w-3.5 h-3.5 text-sky-400" />
              <span>Add to Calendar (.ics)</span>
            </button>

            <Link
              href={`/festivals/${view.id}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-sky-500/10 transition-all"
            >
              Full page
            </Link>

            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-sky-500/10 transition-all"
              title="Copy deep link to this festival dossier"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? "Link Copied!" : "Share Dossier"}</span>
            </button>
          </div>

          {status === "loading" ? <p className="text-xs font-mono mb-4 text-[var(--st-muted)]">Opening the dossier…</p> : null}
          {status === "error" ? (
            <p className="text-xs font-mono mb-4 text-sky-500 dark:text-sky-400">The full dossier did not load. The roster line is still here.</p>
          ) : null}

          {imageUrl && isRaster(imageUrl) ? (
            <figure className="mb-4">
              <div className="relative w-full aspect-[16/9] border border-white/10 rounded-2xl overflow-hidden bg-stone-900">
                <Image src={imageUrl} alt={view.name} fill className="object-cover" sizes="480px" unoptimized />
              </div>
              {imageCredit ? <figcaption className="mt-1 text-[11px] font-mono text-[var(--st-muted)]">Image credit: {imageCredit}</figcaption> : null}
            </figure>
          ) : null}
          {imageUrl && !isRaster(imageUrl) ? (
            <p className="mb-4 text-xs font-mono">
              <a href={imageUrl} target="_blank" rel="noopener noreferrer" className="underline text-sky-500 dark:text-sky-400">
                Image file
              </a>
              {imageCredit ? <span className="text-[var(--st-muted)]"> · {imageCredit}</span> : null}
            </p>
          ) : null}

          <div className="grid grid-cols-2 gap-3 mb-6 font-mono text-xs">
            <div className="p-3 border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 rounded-2xl">
              <div className="text-[var(--st-muted)] flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5" />
                DATES
              </div>
              <div className="font-bold">{view.month ? view.dates : view.dates?.trim() || "Dates TBA"}</div>
            </div>
            <div className="p-3 border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 rounded-2xl">
              <div className="text-[var(--st-muted)] flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5" />
                CITY
              </div>
              <div className="font-bold truncate">{view.city}</div>
            </div>
            <div className="p-3 border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 rounded-2xl">
              <div className="text-[var(--st-muted)] flex items-center gap-1.5 mb-1">
                <Globe2 className="w-3.5 h-3.5" />
                LANGUAGE
              </div>
              <div className="font-bold">{view.language}</div>
            </div>
            <div className="p-3 border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 rounded-2xl">
              <div className="text-[var(--st-muted)] flex items-center gap-1.5 mb-1">
                <Tag className="w-3.5 h-3.5" />
                FORMAT
              </div>
              <div className="font-bold">{view.format || filledText(details?.format) || "—"}</div>
            </div>
          </div>

          {view.genres.length > 0 ? (
            <div className="mb-6 flex flex-wrap gap-2">
              {view.genres.map((genre) => (
                <span key={genre} className="px-2.5 py-1 text-xs border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 rounded-full text-[var(--color-text)] uppercase tracking-wider font-semibold">
                  {genre}
                </span>
              ))}
            </div>
          ) : null}

          {blurb ? (
            <div className="mb-6">
              <h3 className="text-xs font-mono uppercase tracking-widest text-sky-500 dark:text-sky-400 font-bold mb-2">Notes</h3>
              <div className="p-4 border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 rounded-2xl text-sm leading-relaxed">{blurb}</div>
            </div>
          ) : null}

          {details ? (
            <dl className="mb-6 space-y-3">
              {DETAIL_FIELDS.map((field) => {
                if (field.key === "author_participation" && !view.description.trim() && blurb === filledText(details.author_participation)) {
                  return null;
                }
                if (field.key === "format" && (view.format || "").toLowerCase() === (filledText(details.format) ?? "").toLowerCase()) {
                  return null;
                }
                const text = filledText(details[field.key]);
                if (!text) return null;
                return (
                  <div key={field.key}>
                    <dt className="text-[10px] font-mono uppercase tracking-wider text-[var(--st-muted)]">{field.label}</dt>
                    <dd className="text-sm">{text}</dd>
                  </div>
                );
              })}
            </dl>
          ) : null}

          {socials.length > 0 ? (
            <ul className="mb-6 flex flex-wrap gap-2 text-xs font-mono">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="underline text-sky-500 dark:text-sky-400">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          {filledText(details?.contact_url) && /^https?:\/\//i.test(String(details?.contact_url)) ? (
            <p className="mb-4 text-xs font-mono">
              <a href={String(details?.contact_url)} target="_blank" rel="noopener noreferrer" className="underline text-sky-500 dark:text-sky-400">
                Contact link
              </a>
            </p>
          ) : null}

          {details?.last_verified || sources.length > 0 ? (
            <div className="mb-6 p-3 border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 rounded-2xl text-xs">
              {details?.last_verified ? (
                <p className="font-mono font-bold mb-2">Last verified {details.last_verified}</p>
              ) : null}
              {sources.length > 0 ? (
                <ul className="space-y-1">
                  {sources.map((source) => (
                    <li key={source}>
                      <a href={source} target="_blank" rel="noopener noreferrer" className="underline break-all text-sky-500 dark:text-sky-400">
                        {source}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          {premiereTieIn ? (
            <div className="mb-6 p-3 border border-[#ff9b21]/30 bg-[#ff9b21]/10 rounded-2xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1 text-[var(--color-amber,#ff9b21)]">
                <Film className="w-4 h-4" />
                Daily Premiere
              </div>
              <p className="text-xs text-[var(--st-muted)]">
                Genre lines up with <strong>{premiereTieIn.night}</strong> on the house stage.
              </p>
              <Link href="/#premiere" className="inline-block mt-2 text-xs font-bold underline text-sky-500 dark:text-sky-400">
                View Daily Premiere →
              </Link>
            </div>
          ) : null}
        </div>

        <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center gap-3">
          {view.url.startsWith("http") ? (
            <a
              href={view.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ice flex-1 flex items-center justify-center gap-2 py-3 px-4 font-bold rounded-2xl text-sm uppercase tracking-wider"
            >
              <span>Visit Official Site</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <div className="flex-1 py-2 text-xs text-center text-[var(--st-muted)] italic">{view.url}</div>
          )}
          <button
            onClick={onClose}
            className="py-3 px-5 border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10 text-sm font-bold uppercase tracking-wider rounded-2xl transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
