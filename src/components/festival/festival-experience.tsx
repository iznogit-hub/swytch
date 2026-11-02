"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  WEEKLY_RHYTHM,
  PANDORA_SERIAL_TITLE,
  PANDORA_SERIAL_SUBTITLE,
  PANDORA_SERIAL_CHAPTERS,
  BOT_ARCHITECTS,
  POINTS_SYSTEM,
  type DailyFestivalSchedule,
  type SerialChapter,
} from "@/config/festival";
import { useReaderPoints } from "@/hooks/use-reader-points";
import { useSfx } from "@/hooks/use-sfx";
import { useCart } from "@/components/storefront/cart";
import { ComicThemeToggle } from "@/components/comic/theme-toggle";
import { festivalsEnabled, bookBankEnabled, directoryEnabled, linkerEnabled } from "@/lib/flags";

export function FestivalExperience() {
  const [activeDayIndex, setActiveDayIndex] = useState<number>(() => {
    // Default to current day of the week (0 = Mon ... 6 = Sun)
    const today = new Date().getDay();
    // JS getDay(): 0 is Sunday, 1 is Monday ... 6 is Saturday
    return today === 0 ? 6 : today - 1;
  });

  const [activeTab, setActiveTab] = useState<"reading" | "qa" | "bts" | "drop">("reading");
  const [selectedSerialChapter, setSelectedSerialChapter] = useState<SerialChapter | null>(null);
  const [authorModalOpen, setAuthorModalOpen] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [questionSubmitted, setQuestionSubmitted] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [claimFeedback, setClaimFeedback] = useState<string | null>(null);

  const { points, collectedChapters, badges, newBadgeAlert, setNewBadgeAlert, collectChapter, spendPoints } =
    useReaderPoints();

  const { play } = useSfx();
  const cart = useCart();

  const currentDay = WEEKLY_RHYTHM[activeDayIndex] || WEEKLY_RHYTHM[0];
  const allSevenCollected = [0, 1, 2, 3, 4, 5, 6].every((d) => collectedChapters.includes(d));

  function handleSelectDay(idx: number) {
    play("click");
    setActiveDayIndex(idx);
    setAudioPlaying(false);
    setQuestionSubmitted(false);
  }

  function handleClaimTodayPiece(dayIdx: number) {
    const res = collectChapter(dayIdx);
    setClaimFeedback(res.message);
    setTimeout(() => setClaimFeedback(null), 4000);
  }

  function handleAddDropToCart(dropItem: DailyFestivalSchedule["drop"]) {
    // Add to house cart
    cart.add("founding-initiate"); // fallback offer slug
    play("success");
    setClaimFeedback(`🛒 "${dropItem.title}" added to your festival cart with 40% discount!`);
    setTimeout(() => setClaimFeedback(null), 4000);
  }

  function handleSubmitQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    play("success");
    setQuestionSubmitted(true);
    setNewQuestionText("");
    // Give user +30 points for participating in Q&A
    collectChapter(activeDayIndex);
  }

  return (
    <div className="ls-festival-page" style={{ paddingBottom: 80 }}>
      {/* =========================================================================
          1. TOP MASTHEAD & FESTIVAL LIVE BROADCAST STATUS
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginTop: 16, marginBottom: 24 }}>
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "3.5px solid var(--border-ink)",
            borderRadius: 20,
            padding: "20px 24px",
            boxShadow: "var(--shadow-comic-xl)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            backgroundImage: "radial-gradient(circle, rgba(203, 213, 225, 0.45) 1.5px, transparent 1.5px)",
            backgroundSize: "14px 14px",
          }}
        >
          {/* Left: DC Corner Box & Brand Title */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div className="dc-corner-box" style={{ minWidth: 70 }}>
              <span className="dc-logo">DC / LIVE</span>
              <span className="dc-issue" style={{ fontSize: "1.4rem" }}>
                DAY {activeDayIndex + 1}
              </span>
              <span className="dc-price">PREMIERE</span>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span
                  style={{
                    backgroundColor: "#ff9b21",
                    color: "#000000",
                    fontFamily: "var(--font-comic-title)",
                    fontSize: "0.95rem",
                    padding: "3px 10px",
                    borderRadius: 4,
                    border: "1.5px solid #ffffff",
                    letterSpacing: "0.06em",
                    boxShadow: "0 0 12px rgba(255,155,33,0.5)",
                  }}
                >
                  ● NETFLIX FOR INDIE AUTHORS
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--ink-muted)" }}>
                  A NEW PREMIERE EVERY NIGHT AT 8:00 PM
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "var(--font-display, var(--st-font))",
                  fontSize: "clamp(2.4rem, 6vw, 3.8rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.05,
                  marginTop: 6,
                  marginBottom: 0,
                  textShadow: "0 0 20px rgba(56, 189, 248, 0.7)",
                }}
              >
                The Daily Premiere & Weekly Festival
              </h1>
            </div>
          </div>

          {/* Right: Gamified Reader Wallet & Theme Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            {/* User Points Badge */}
            <div
              style={{
                backgroundColor: "var(--dc-yellow)",
                color: "#090d16",
                border: "2.5px solid var(--border-ink)",
                borderRadius: 12,
                padding: "6px 14px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "var(--shadow-comic-sm)",
                fontFamily: "var(--font-comic-title)",
                fontSize: "1.1rem",
              }}
              title="Your reader loyalty points. Earn more by collecting daily serial chapters and attending premieres!"
            >
              <span>🪙 {points} READER PTS</span>
            </div>

            {/* Badges Pill */}
            <div
              style={{
                backgroundColor: "var(--wash-blue)",
                color: "#1d4ed8",
                border: "2px solid #1d4ed8",
                borderRadius: 12,
                padding: "6px 12px",
                fontSize: "0.85rem",
                fontWeight: 800,
              }}
            >
              ★ {badges.length} Badge(s) Unlocked
            </div>

            <ComicThemeToggle />

            {/* Author Slot CTA Button */}
            <button
              onClick={() => {
                setAuthorModalOpen(true);
                play("click");
              }}
              className="ls-btn ls-btn-blue"
              style={{ padding: "8px 16px", fontSize: "1rem" }}
            >
              ★ Book an Author Slot
            </button>
          </div>
        </div>
      </section>

      {/* Worldwide Festival Map Comic CTA (when flagged) */}
      {festivalsEnabled() && (
        <section className="ls-wrap" style={{ marginTop: -8, marginBottom: 16 }}>
          <Link
            href="/festivals"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              padding: "14px 24px",
              backgroundColor: "var(--wash-crimson)",
              border: "3.5px solid var(--border-ink)",
              borderRadius: 16,
              boxShadow: "var(--shadow-comic-md)",
              textDecoration: "none",
              color: "inherit",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: "1.8rem" }}>🗺️</span>
              <div>
                <strong style={{ fontFamily: "var(--font-comic-title)", fontSize: "1.2rem", color: "#38bdf8", textShadow: "0 0 10px rgba(56,189,248,0.4)" }}>
                  WORLDWIDE FESTIVAL MAP FOR BOOK AUTHORS
                </strong>
                <p style={{ margin: "2px 0 0", fontSize: "0.85rem", fontWeight: 700, color: "var(--ink-secondary)" }}>
                  Interactive 3D discovery globe of premier lit fairs and indie genre cons.
                </p>
              </div>
            </div>
            <span
              style={{
                fontFamily: "var(--font-comic-title)",
                fontSize: "1rem",
                padding: "6px 16px",
                backgroundColor: "#38bdf8",
                color: "#000000",
                borderRadius: 8,
                border: "1.5px solid #ffffff",
                boxShadow: "0 0 15px rgba(56, 189, 248, 0.5)",
              }}
            >
              EXPLORE FESTIVALS →
            </span>
          </Link>
        </section>
      )}

      {/* Premiere Landing Quick Navigation Menu Bar */}
      <section className="ls-wrap" style={{ marginBottom: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            padding: "10px 18px",
            backgroundColor: "var(--bg-card)",
            border: "3px solid var(--border-ink)",
            borderRadius: 14,
            boxShadow: "var(--shadow-comic-md)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: "var(--font-comic-title)",
                fontSize: "0.95rem",
                padding: "3px 8px",
                borderRadius: 4,
                backgroundColor: "var(--dc-yellow)",
                border: "2px solid var(--border-ink)",
                color: "#090d16",
              }}
            >
              ★ HUBS MENU
            </span>
            <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--ink-secondary)" }}>
              Navigate Author & Reader Ecosystem:
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <Link href="/" className="ls-btn ls-btn-ghost" style={{ padding: "6px 12px", fontSize: "0.9rem" }}>
              📖 7 Sagas Comic
            </Link>
            {festivalsEnabled() && (
              <Link href="/festivals" className="ls-btn ls-btn-blue" style={{ padding: "6px 12px", fontSize: "0.9rem" }}>
                🗺️ Festivals Map
              </Link>
            )}
            {bookBankEnabled() && (
              <Link href="/library" className="ls-btn ls-btn-yellow" style={{ padding: "6px 12px", fontSize: "0.9rem" }}>
                📚 Free Book Bank
              </Link>
            )}
            {directoryEnabled() && (
              <Link href="/directory" className="ls-btn ls-btn-emerald" style={{ padding: "6px 12px", fontSize: "0.9rem" }}>
                👥 Author Directory
              </Link>
            )}
            {linkerEnabled() && (
              <Link
                href="/linker"
                className="ls-btn"
                style={{
                  padding: "6px 12px",
                  fontSize: "0.9rem",
                  backgroundColor: "var(--color-amber, #ff9b21)",
                  color: "#000000",
                  fontWeight: 800,
                  border: "1px solid var(--color-border-amber, rgba(255, 155, 33, 0.4))",
                  boxShadow: "0 0 12px rgba(255, 155, 33, 0.4)",
                }}
              >
                ⚡ Linker
              </Link>
            )}
            <Link href="/library" className="ls-btn ls-btn-ghost" style={{ padding: "6px 12px", fontSize: "0.9rem" }}>
              🏛️ Bookstore
            </Link>
          </div>
        </div>
      </section>

      {/* Floating feedback alert */}
      {claimFeedback && (
        <div
          style={{
            position: "fixed",
            top: 24,
            right: 24,
            zIndex: 9999,
            backgroundColor: "var(--color-primary, #38bdf8)",
            color: "#000000",
            fontWeight: 800,
            padding: "14px 22px",
            borderRadius: 12,
            border: "1px solid var(--color-primary, #38bdf8)",
            boxShadow: "0 0 25px rgba(56, 189, 248, 0.5)",
            fontFamily: "var(--font-comic-title)",
            fontSize: "1.2rem",
            animation: "slideInRight 0.3s ease-out forwards",
          }}
        >
          {claimFeedback}
        </div>
      )}

      {/* New Badge Unlock Fanfare Notification */}
      {newBadgeAlert && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "rgba(9, 13, 22, 0.8)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              border: "4px solid var(--border-ink)",
              borderRadius: 22,
              padding: 36,
              maxWidth: 520,
              textAlign: "center",
              boxShadow: "10px 10px 0px var(--border-ink)",
              backgroundImage: "radial-gradient(circle, rgba(254, 224, 71, 0.4) 2px, transparent 2px)",
            }}
          >
            <div className="dc-onomatopoeia dc-burst-yellow" style={{ fontSize: "1.8rem", marginBottom: 16 }}>
              *LEGENDARY_BADGE_UNLOCKED!*
            </div>
            <h2 style={{ fontSize: "2.4rem", margin: "8px 0" }}>Sovereign Chronicler</h2>
            <p style={{ fontWeight: 700, color: "var(--ink-secondary)", fontSize: "1.1rem" }}>
              You showed up for all seven days of the festival and assembled the full Obsidian Key! The Grand
              Finale chapter is now permanently unlocked in your dossier.
            </p>
            <div
              style={{
                margin: "24px auto",
                padding: "14px",
                backgroundColor: "rgba(255, 155, 33, 0.15)",
                border: "1.5px solid #ff9b21",
                borderRadius: 14,
                color: "#ff9b21",
                fontWeight: 900,
                fontSize: "1.2rem",
                textShadow: "0 0 10px rgba(255,155,33,0.5)",
                boxShadow: "0 0 20px rgba(255, 155, 33, 0.2)",
              }}
            >
              ★ +200 BONUS READER POINTS AWARDED ★
            </div>
            <button
              onClick={() => {
                setNewBadgeAlert(null);
                play("click");
              }}
              className="ls-btn"
              style={{ padding: "10px 28px", fontSize: "1.2rem" }}
            >
              Claim Badge & Return to Main Stage →
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          2. THE 7-DAY WEEKLY BROADCAST GUIDE (THE SCHEDULE RIBBON)
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span className="ls-kicker" style={{ margin: 0 }}>
            WEEKLY FESTIVAL BROADCAST GUIDE
          </span>
          <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--ink-muted)" }}>
            CLICK ANY DAY TO ENTER THAT NIGHT&apos;S STAGE
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: 12,
          }}
        >
          {WEEKLY_RHYTHM.map((day, idx) => {
            const isActive = idx === activeDayIndex;
            const isCollected = collectedChapters.includes(idx);

            return (
              <button
                key={day.dayOfWeek}
                onClick={() => handleSelectDay(idx)}
                style={{
                  backgroundColor: isActive ? day.accentColor : "var(--bg-card)",
                  color: isActive ? "#ffffff" : "var(--ink-primary)",
                  border: `3px solid var(--border-ink)`,
                  borderRadius: 14,
                  padding: "14px 12px",
                  cursor: "pointer",
                  textAlign: "left",
                  boxShadow: isActive ? "var(--shadow-comic-lg)" : "var(--shadow-comic-sm)",
                  transform: isActive ? "translateY(-3px)" : "none",
                  transition: "all 0.15s ease",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: 128,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Stamp Icon if chapter collected */}
                {isCollected && (
                  <span
                    style={{
                      position: "absolute",
                      top: 6,
                      right: 6,
                      fontSize: "0.75rem",
                      backgroundColor: isActive ? "#ffffff" : "var(--color-primary, #38bdf8)",
                      color: "#000000",
                      fontFamily: "var(--font-comic-title)",
                      fontWeight: 800,
                      padding: "1px 6px",
                      borderRadius: 999,
                      border: "1px solid var(--border-ink)",
                      boxShadow: "0 0 10px rgba(56, 189, 248, 0.3)",
                    }}
                  >
                    ✓ PIECE
                  </span>
                )}

                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-comic-title)",
                      fontSize: "1rem",
                      opacity: isActive ? 0.9 : 0.6,
                      textTransform: "uppercase",
                    }}
                  >
                    {day.dayOfWeek}
                  </div>
                  <strong
                    style={{
                      fontFamily: "var(--font-comic-title)",
                      fontSize: "1.2rem",
                      lineHeight: 1.1,
                      display: "block",
                      marginTop: 2,
                    }}
                  >
                    {day.themeTitle}
                  </strong>
                </div>

                <div style={{ marginTop: 8 }}>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      backgroundColor: isActive ? "rgba(255,255,255,0.25)" : "var(--wash-neutral)",
                      padding: "2px 6px",
                      borderRadius: 4,
                      display: "inline-block",
                    }}
                  >
                    {day.genre}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          3. THE MAIN STAGE: TODAY'S GUEST AUTHOR & FESTIVAL PROGRAM
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginBottom: 36 }}>
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "4px solid var(--border-ink)",
            borderRadius: 22,
            padding: "28px 32px",
            boxShadow: "var(--shadow-comic-xl)",
            position: "relative",
            backgroundImage: "radial-gradient(circle, rgba(203, 213, 225, 0.4) 1.5px, transparent 1.5px)",
            backgroundSize: "16px 16px",
          }}
        >
          {/* Main Stage Top Banner */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: 16,
              borderBottom: "3px solid var(--border-ink)",
              paddingBottom: 20,
              marginBottom: 24,
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span
                  style={{
                    backgroundColor: currentDay.accentColor,
                    color: "#ffffff",
                    fontFamily: "var(--font-comic-title)",
                    fontSize: "1.05rem",
                    padding: "3px 12px",
                    borderRadius: 999,
                    border: "2px solid var(--border-ink)",
                    letterSpacing: "0.04em",
                  }}
                >
                  TONIGHT ON STAGE · {currentDay.dayOfWeek.toUpperCase()}
                </span>
                <span style={{ fontSize: "0.9rem", fontWeight: 800, color: "var(--ink-muted)" }}>
                  {currentDay.genre}
                </span>
              </div>

              <h2
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.2rem)",
                  margin: "4px 0",
                  textShadow: "2px 2px 0px var(--dc-yellow)",
                }}
              >
                {currentDay.themeTitle}
              </h2>
              <p style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--ink-secondary)", margin: 0 }}>
                {currentDay.themeTagline}
              </p>
            </div>

            {/* Author Profile Quick Glance */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                backgroundColor: "var(--wash-neutral)",
                border: "2.5px solid var(--border-ink)",
                borderRadius: 14,
                padding: "10px 16px",
                boxShadow: "var(--shadow-comic-sm)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "2px solid var(--border-ink)",
                  flexShrink: 0,
                }}
              >
                <Image
                  src={currentDay.guest.avatar}
                  alt={currentDay.guest.name}
                  fill
                  unoptimized
                  sizes="54px"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div>
                <span style={{ fontSize: "0.75rem", fontWeight: 900, textTransform: "uppercase", color: "#64748b" }}>
                  Featured Headliner
                </span>
                <h4 style={{ margin: 0, fontSize: "1.25rem" }}>{currentDay.guest.name}</h4>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 800,
                      backgroundColor: "var(--wash-blue, rgba(56, 189, 248, 0.1))",
                      color: "var(--color-primary, #38bdf8)",
                      padding: "1px 6px",
                      borderRadius: 4,
                      border: "1px solid var(--color-border-cyan, rgba(56, 189, 248, 0.35))",
                    }}
                  >
                    ★ Standing: {currentDay.guest.standingScore}%
                  </span>
                  <Link
                    href={`/a/${currentDay.guest.storefrontSlug}`}
                    className="ls-btn ls-btn-ghost"
                    style={{ padding: "2px 8px", fontSize: "0.78rem" }}
                  >
                    Storefront →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Cross-Pollination Callout Banner */}
          <div
            style={{
              backgroundColor: "var(--wash-amber)",
              border: "2.5px solid var(--dc-yellow)",
              borderRadius: 12,
              padding: "10px 16px",
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
              fontSize: "0.92rem",
              fontWeight: 700,
              color: "#854d0e",
            }}
          >
            <span>⚡ <strong>Grog Bot Dispatch Rule:</strong> {currentDay.crossPollinationNote}</span>
            <span style={{ fontSize: "0.82rem", textTransform: "uppercase", color: "#b45309" }}>
              Audience Match: 100% Consent · 0% Shared Lists
            </span>
          </div>

          {/* Interactive Feature Tabs */}
          <div
            style={{
              display: "flex",
              gap: 8,
              borderBottom: "3px solid var(--border-ink)",
              paddingBottom: 12,
              marginBottom: 24,
              overflowX: "auto",
            }}
          >
            {[
              { id: "reading", label: "🎙️ The Live Reading", badge: currentDay.reading.audioDuration },
              { id: "qa", label: "💬 Interactive Q&A", badge: `${currentDay.qa.length} Answered` },
              { id: "bts", label: "🔍 Behind The Scenes", badge: currentDay.bts.type },
              { id: "drop", label: "🎁 Festival Drop (40% Off)", badge: "Special Merch" },
            ].map((tab) => {
              const isTabActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as typeof activeTab);
                    play("click");
                  }}
                  style={{
                    fontFamily: "var(--font-comic-title)",
                    fontSize: "1.1rem",
                    padding: "8px 18px",
                    borderRadius: 10,
                    border: "2.5px solid var(--border-ink)",
                    backgroundColor: isTabActive ? "var(--dc-yellow)" : "var(--bg-card)",
                    color: "var(--ink-primary)",
                    boxShadow: isTabActive ? "var(--shadow-comic-sm)" : "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>{tab.label}</span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontFamily: "var(--font-comic-body)",
                      fontWeight: 800,
                      backgroundColor: isTabActive ? "var(--border-ink)" : "var(--wash-neutral)",
                      color: isTabActive ? "#ffffff" : "var(--ink-secondary)",
                      padding: "2px 6px",
                      borderRadius: 4,
                    }}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* =========================================================================
              TAB CONTENT 1: LIVE READING ROOM
             ========================================================================= */}
          {activeTab === "reading" && (
            <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 28 }} className="dc-cinema-grid">
              {/* Left: Reading Audio Player & Book Showcase */}
              <div>
                <div
                  style={{
                    backgroundColor: "var(--wash-neutral)",
                    border: "3px solid var(--border-ink)",
                    borderRadius: 16,
                    padding: 24,
                    boxShadow: "var(--shadow-comic)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                    <span className="ls-mark" style={{ backgroundColor: currentDay.accentColor }}>
                      AUDIO READING
                    </span>
                    <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--ink-muted)" }}>
                      Length: {currentDay.reading.audioDuration}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.6rem", margin: "4px 0 8px 0" }}>{currentDay.reading.chapterTitle}</h3>
                  <p style={{ fontStyle: "italic", fontWeight: 700, color: "var(--ink-secondary)", marginBottom: 18 }}>
                    &ldquo;{currentDay.reading.teaserText}&rdquo;
                  </p>

                  {/* Audio Player Controls */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 18px",
                      backgroundColor: "var(--bg-card)",
                      border: "2px solid var(--border-ink)",
                      borderRadius: 12,
                    }}
                  >
                    <button
                      onClick={() => {
                        setAudioPlaying(!audioPlaying);
                        play("click");
                      }}
                      className="ls-btn"
                      style={{
                        padding: "8px 18px",
                        fontSize: "1rem",
                        backgroundColor: audioPlaying ? "var(--color-amber, #ff9b21)" : currentDay.accentColor,
                        color: "#000000",
                        fontWeight: 800,
                        border: "1px solid currentColor",
                      }}
                    >
                      {audioPlaying ? "⏸ Pause Narration" : "▶ Play Chapter Audio"}
                    </button>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          height: 8,
                          backgroundColor: "#cbd5e1",
                          borderRadius: 999,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: audioPlaying ? "64%" : "12%",
                            backgroundColor: currentDay.accentColor,
                            transition: "width 0.4s ease",
                          }}
                        />
                      </div>
                      <span style={{ fontSize: "0.75rem", color: "var(--ink-muted)", fontWeight: 700, marginTop: 4, display: "block" }}>
                        {audioPlaying ? "TombReader Ambient Audio Synthesizer Active" : "Click to stream author's reading"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Shining Tarot Tie-in if Tuesday */}
                {currentDay.tarotCard && (
                  <div
                    style={{
                      marginTop: 18,
                      padding: 16,
                      backgroundColor: "#f5f3ff",
                      border: "2.5px solid #7c3aed",
                      borderRadius: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <strong style={{ color: "#6d28d9", fontSize: "1rem" }}>
                        🔮 Shining Tarot Reading: {currentDay.tarotCard.cardName} ({currentDay.tarotCard.romanNumeral})
                      </strong>
                      <p style={{ margin: "2px 0 0 0", fontSize: "0.88rem", color: "#4c1d95", fontWeight: 700 }}>
                        {currentDay.tarotCard.meaning}
                      </p>
                    </div>
                    <a
                      href={currentDay.tarotCard.shiningTarotUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ls-btn ls-btn-ghost"
                      style={{ padding: "4px 12px", fontSize: "0.85rem", whiteSpace: "nowrap" }}
                    >
                      Draw Cards →
                    </a>
                  </div>
                )}
              </div>

              {/* Right: Full Excerpt & Text Reader */}
              <div>
                <div className="dc-caption-box" style={{ minHeight: 280 }}>
                  <div className="dc-caption-header">
                    <span>★ EXCERPT FROM:</span>
                    <span>{currentDay.guest.bookTitle.toUpperCase()}</span>
                  </div>
                  <p style={{ fontSize: "1.08rem", lineHeight: 1.6, color: "var(--ink-primary)" }}>
                    {currentDay.reading.fullExcerpt}
                  </p>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
                  <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--ink-muted)" }}>
                    Like this voice? Support the author tonight.
                  </span>
                  <button
                    onClick={() => setActiveTab("drop")}
                    className="ls-btn ls-btn-yellow"
                    style={{ padding: "6px 16px", fontSize: "0.95rem" }}
                  >
                    View Tonight&apos;s Book Drop →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB CONTENT 2: LIVE AUTHOR Q&A
             ========================================================================= */}
          {activeTab === "qa" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 24 }} className="dc-cinema-grid">
                {/* Left: Answered Questions Stream */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {currentDay.qa.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: "var(--bg-card)",
                        border: "3px solid var(--border-ink)",
                        borderRadius: 14,
                        padding: 18,
                        boxShadow: "var(--shadow-comic-sm)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                        <span style={{ fontSize: "0.85rem", fontWeight: 900, color: currentDay.accentColor }}>
                          {item.asker} ASKED:
                        </span>
                        <span style={{ fontSize: "0.75rem", color: "var(--ink-muted)", fontWeight: 700 }}>
                          {item.timestamp}
                        </span>
                      </div>
                      <h4 style={{ margin: "0 0 10px 0", fontSize: "1.15rem" }}>&ldquo;{item.question}&rdquo;</h4>

                      <div className="dc-speech-bubble" style={{ padding: "12px 16px", borderRadius: 14 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                          <span className="speaker-tag" style={{ backgroundColor: currentDay.accentColor, fontSize: "0.85rem" }}>
                            {currentDay.guest.name.toUpperCase()} ANSWERS:
                          </span>
                        </div>
                        <p style={{ margin: 0, fontStyle: "italic", fontSize: "0.98rem", color: "var(--ink-primary)" }}>
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  ))}

                  {questionSubmitted && (
                    <div
                      style={{
                        padding: 16,
                        backgroundColor: "var(--wash-blue, rgba(56, 189, 248, 0.08))",
                        border: "1px solid var(--color-primary, #38bdf8)",
                        boxShadow: "0 0 15px rgba(56, 189, 248, 0.25)",
                        borderRadius: 12,
                        color: "var(--color-primary, #38bdf8)",
                        fontWeight: 700,
                      }}
                    >
                      ★ <strong>Question Dispatched!</strong> Demiurge submitted your query to {currentDay.guest.name}. You earned <strong>+30 Reader Points</strong>!
                    </div>
                  )}
                </div>

                {/* Right: Submit Question Card */}
                <div>
                  <div
                    style={{
                      backgroundColor: "var(--wash-neutral)",
                      border: "3px solid var(--border-ink)",
                      borderRadius: 16,
                      padding: 20,
                      boxShadow: "var(--shadow-comic)",
                    }}
                  >
                    <span className="ls-mark" style={{ backgroundColor: "var(--border-ink)" }}>
                      ASK THE AUTHOR
                    </span>
                    <h3 style={{ fontSize: "1.4rem", margin: "6px 0 8px 0" }}>
                      Got a question for {currentDay.guest.name}?
                    </h3>
                    <p style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--ink-secondary)", marginBottom: 14 }}>
                      Ask about their craft, writing routine, or lore secrets. Questions answered tonight earn +30 Reader Points.
                    </p>

                    <form onSubmit={handleSubmitQuestion}>
                      <textarea
                        rows={4}
                        required
                        placeholder="Type your question for the author..."
                        value={newQuestionText}
                        onChange={(e) => setNewQuestionText(e.target.value)}
                        style={{
                          width: "100%",
                          padding: 12,
                          borderRadius: 10,
                          border: "2px solid var(--border-ink)",
                          fontFamily: "var(--font-comic-body)",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          marginBottom: 12,
                          backgroundColor: "var(--bg-card)",
                          color: "var(--ink-primary)",
                        }}
                      />
                      <button type="submit" className="ls-btn ls-btn-blue" style={{ width: "100%" }}>
                        Dispatch Question (+30 Pts) →
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB CONTENT 3: BEHIND THE SCENES VAULT
             ========================================================================= */}
          {activeTab === "bts" && (
            <div>
              <div
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "3.5px solid var(--border-ink)",
                  borderRadius: 16,
                  padding: 24,
                  boxShadow: "var(--shadow-comic)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span className="ls-mark" style={{ backgroundColor: "#0f172a" }}>
                    VAULT ARTIFACT: {currentDay.bts.type.toUpperCase()}
                  </span>
                  <span className="dc-onomatopoeia dc-burst-yellow" style={{ fontSize: "0.85rem" }}>
                    *UNPUBLISHED_LORE*
                  </span>
                </div>

                <h3 style={{ fontSize: "1.8rem", margin: "4px 0 8px 0" }}>{currentDay.bts.title}</h3>
                <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--ink-secondary)", marginBottom: 18 }}>
                  {currentDay.bts.description}
                </p>

                {/* Terminal Artifact Snippet */}
                <div
                  style={{
                    backgroundColor: "#090d16",
                    color: "#22c55e",
                    fontFamily: "monospace",
                    padding: 18,
                    borderRadius: 12,
                    border: "2px solid var(--border-ink)",
                    fontSize: "0.95rem",
                    lineHeight: 1.5,
                  }}
                >
                  <div style={{ color: "#ff9b21", marginBottom: 6, fontWeight: 800, textShadow: "0 0 8px rgba(255,155,33,0.5)" }}>
                    [AUTHOR_VAULT_DECRYPTED] // ARTIFACT #{currentDay.dayIndex + 1}:
                  </div>
                  {currentDay.bts.artifactSnippet}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB CONTENT 4: FESTIVAL-ONLY DROP (40% OFF)
             ========================================================================= */}
          {activeTab === "drop" && (
            <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 28 }} className="dc-cinema-grid">
              {/* Cover Artwork Box */}
              <div
                style={{
                  position: "relative",
                  borderRadius: 14,
                  border: "2px solid #38bdf8",
                  boxShadow: "0 0 25px rgba(56,189,248,0.25)",
                  overflow: "hidden",
                  aspectRatio: "1 / 1",
                  backgroundColor: "#000000",
                }}
              >
                <Image
                  src={currentDay.guest.bookCover}
                  alt={currentDay.drop.title}
                  fill
                  unoptimized
                  style={{ objectFit: "cover" }}
                />
                <span className="dc-panel-badge" style={{ backgroundColor: "#ff9b21", color: "#000000", border: "1px solid #ffffff", boxShadow: "0 0 10px rgba(255,155,33,0.5)" }}>
                  {currentDay.drop.badge}
                </span>
              </div>

              {/* Drop Details & Cart Action */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <span className="ls-mark" style={{ backgroundColor: currentDay.accentColor }}>
                    TONIGHT&apos;S PREMIERE SPECIAL
                  </span>
                  <h3 style={{ fontSize: "1.85rem", margin: "8px 0 6px 0" }}>{currentDay.drop.title}</h3>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBlock: 10 }}>
                    <span style={{ fontSize: "1.8rem", fontFamily: "var(--font-comic-title)", color: "#38bdf8", textShadow: "0 0 12px rgba(56,189,248,0.5)" }}>
                      ${currentDay.drop.priceUsd}
                    </span>
                    <span style={{ textDecoration: "line-through", color: "var(--ink-muted)", fontSize: "1.1rem" }}>
                      ${currentDay.drop.originalPriceUsd}
                    </span>
                    <span
                      style={{
                        backgroundColor: "var(--wash-blue, rgba(56, 189, 248, 0.12))",
                        color: "var(--color-primary, #38bdf8)",
                        fontWeight: 900,
                        fontSize: "0.85rem",
                        padding: "2px 8px",
                        borderRadius: 4,
                        border: "1px solid var(--color-border-cyan, rgba(56, 189, 248, 0.35))",
                      }}
                    >
                      SAVE 40%
                    </span>
                  </div>

                  <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--ink-secondary)", lineHeight: 1.5 }}>
                    {currentDay.drop.description}
                  </p>

                  <div style={{ marginBlock: 14, fontSize: "0.85rem", fontWeight: 800, color: "#64748b" }}>
                    🔥 Only {currentDay.drop.inStock} copies allotted for tonight&apos;s festival crowd.
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
                  <button
                    onClick={() => handleAddDropToCart(currentDay.drop)}
                    className="ls-btn"
                    style={{ flex: 1, backgroundColor: currentDay.accentColor }}
                  >
                    🛒 Claim Festival Drop (40% Off)
                  </button>
                  <Link
                    href={`/a/${currentDay.guest.storefrontSlug}`}
                    className="ls-btn ls-btn-ghost"
                  >
                    Visit Author Storefront →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          4. PANDORA'S 7-DAY SERIAL: "THE OBSIDIAN KEY" (THE HOOK)
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginBottom: 40 }}>
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "4px solid var(--border-ink)",
            borderRadius: 22,
            padding: "28px 32px",
            boxShadow: "var(--shadow-comic-xl)",
            backgroundImage: "radial-gradient(circle, rgba(124, 58, 237, 0.15) 1.5px, transparent 1.5px)",
            backgroundSize: "16px 16px",
          }}
        >
          {/* Section Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
              borderBottom: "3px solid var(--border-ink)",
              paddingBottom: 16,
              marginBottom: 24,
            }}
          >
            <div>
              <span className="ls-kicker" style={{ backgroundColor: "#f3e8ff", borderColor: "#7c3aed", color: "#7c3aed" }}>
                PANDORA&apos;S WEEK-LONG SERIAL HOOK
              </span>
              <h2 style={{ fontSize: "2.4rem", margin: "4px 0" }}>{PANDORA_SERIAL_TITLE}</h2>
              <p style={{ fontWeight: 700, color: "var(--ink-secondary)", margin: 0 }}>
                {PANDORA_SERIAL_SUBTITLE} · Collect all 7 daily pieces to unlock the finale, badge, and 500 points!
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="dc-onomatopoeia dc-burst-yellow" style={{ fontSize: "1rem" }}>
                *{collectedChapters.length}/7 PIECES COLLECTED*
              </div>
            </div>
          </div>

          {/* 7-Day Stamp Collector Row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 12,
              marginBottom: 28,
            }}
          >
            {PANDORA_SERIAL_CHAPTERS.map((chap, idx) => {
              const isCollected = collectedChapters.includes(idx);
              const isCurrentDay = idx === activeDayIndex;

              return (
                <div
                  key={chap.chapterNumber}
                  onClick={() => {
                    setSelectedSerialChapter(chap);
                    play("click");
                  }}
                  style={{
                    backgroundColor: isCollected ? "rgba(56, 189, 248, 0.12)" : "rgba(3, 9, 24, 0.9)",
                    border: isCollected ? "2px solid #38bdf8" : "1.5px dashed rgba(56, 189, 248, 0.3)",
                    borderRadius: 14,
                    padding: "14px 10px",
                    cursor: "pointer",
                    textAlign: "center",
                    boxShadow: isCollected ? "0 0 15px rgba(56, 189, 248, 0.3)" : "none",
                    position: "relative",
                    transition: "transform 0.1s ease",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-comic-title)",
                      fontSize: "0.85rem",
                      color: isCollected ? "#38bdf8" : "#64748b",
                      textTransform: "uppercase",
                    }}
                  >
                    Day {idx + 1}: {chap.dayName}
                  </span>

                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      margin: "8px auto",
                      backgroundColor: isCollected ? "#38bdf8" : "#041022",
                      color: isCollected ? "#000000" : "#64748b",
                      fontFamily: "var(--font-comic-title)",
                      fontSize: "1.4rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1.5px solid " + (isCollected ? "#ffffff" : "rgba(56, 189, 248, 0.3)"),
                      boxShadow: isCollected ? "0 0 12px rgba(56, 189, 248, 0.6)" : "none",
                    }}
                  >
                    {isCollected ? "✓" : idx + 1}
                  </div>

                  <strong style={{ fontSize: "0.88rem", display: "block", color: "#e2e8f0" }}>
                    {chap.pieceArtifactName}
                  </strong>

                  {isCurrentDay && !isCollected && (
                    <span
                      style={{
                        display: "inline-block",
                        backgroundColor: "#ff9b21",
                        color: "#000000",
                        fontSize: "0.72rem",
                        fontWeight: 900,
                        padding: "2px 8px",
                        borderRadius: 4,
                        marginTop: 6,
                        boxShadow: "0 0 8px rgba(255,155,33,0.5)",
                      }}
                    >
                      STAMP TODAY!
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Row: Claim Today's Piece Button */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
              backgroundColor: "var(--wash-neutral)",
              border: "2.5px solid var(--border-ink)",
              borderRadius: 16,
              padding: "16px 20px",
            }}
          >
            <div>
              <strong style={{ fontSize: "1.1rem" }}>
                Today&apos;s Piece: {PANDORA_SERIAL_CHAPTERS[activeDayIndex].title}
              </strong>
              <p style={{ margin: "2px 0 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)", fontWeight: 700 }}>
                {PANDORA_SERIAL_CHAPTERS[activeDayIndex].summary}
              </p>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => handleClaimTodayPiece(activeDayIndex)}
                className="ls-btn ls-btn-yellow"
                style={{ padding: "10px 20px" }}
              >
                ★ Claim Day {activeDayIndex + 1} Piece (+50 Pts)
              </button>
              <button
                onClick={() => setSelectedSerialChapter(PANDORA_SERIAL_CHAPTERS[activeDayIndex])}
                className="ls-btn ls-btn-ghost"
                style={{ padding: "10px 16px" }}
              >
                Read Chapter →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. THE 4 BOTS MAKING DAILY POSSIBLE (BEHIND THE CURTAIN)
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginBottom: 40 }}>
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "4px solid var(--border-ink)",
            borderRadius: 22,
            padding: "28px 32px",
            boxShadow: "var(--shadow-comic-xl)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <span className="ls-kicker">HOUSE DESK</span>
              <h2 style={{ fontSize: "2.2rem", margin: "4px 0 0 0" }}>
                The desk that keeps the night&apos;s programme
              </h2>
              <p style={{ fontWeight: 700, color: "var(--ink-secondary)", margin: 0 }}>
                Booking, scheduling, the night&apos;s look, and genre routing stay on the house desk.
              </p>
            </div>

            <div className="dc-onomatopoeia dc-burst-green">*100%_AUTONOMOUS*</div>
          </div>

          {/* 4 Bots Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: 16,
            }}
          >
            {BOT_ARCHITECTS.map((bot) => (
              <div
                key={bot.name}
                style={{
                  backgroundColor: "var(--wash-neutral)",
                  border: "3px solid var(--border-ink)",
                  borderRadius: 16,
                  padding: 20,
                  boxShadow: "var(--shadow-comic-sm)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                    <div
                      style={{
                        position: "relative",
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        overflow: "hidden",
                        border: "2px solid var(--border-ink)",
                        flexShrink: 0,
                      }}
                    >
                      <Image
                        src={bot.avatar}
                        alt={bot.name}
                        fill
                        unoptimized
                        sizes="44px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: "1.3rem" }}>{bot.name}</h4>
                      <span style={{ fontSize: "0.8rem", fontWeight: 800, color: bot.color }}>
                        {bot.title}
                      </span>
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      backgroundColor: "var(--bg-card)",
                      padding: "2px 8px",
                      borderRadius: 999,
                      border: "1px solid var(--border-ink)",
                      display: "inline-block",
                      marginBottom: 8,
                    }}
                  >
                    ● {bot.badge}
                  </span>

                  <p style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--ink-secondary)", margin: 0, lineHeight: 1.45 }}>
                    {bot.jurisdiction}
                  </p>
                </div>

                <div
                  style={{
                    borderTop: "1.5px solid #cbd5e1",
                    paddingTop: 8,
                    marginTop: 12,
                    fontSize: "0.78rem",
                    color: "var(--ink-muted)",
                    fontWeight: 700,
                  }}
                >
                  ⚡ Telemetry: {bot.telemetryMetric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. "A SLOT INSTEAD OF A SWAP" — AUTHOR PLATFORM VALUE PROPOSITION
         ========================================================================= */}
      <section className="ls-wrap">
        <div
          style={{
            backgroundColor: "var(--wash-blue)",
            border: "4px solid var(--border-ink)",
            borderRadius: 22,
            padding: "36px 32px",
            boxShadow: "var(--shadow-comic-xl)",
            textAlign: "center",
          }}
        >
          <span className="ls-mark" style={{ backgroundColor: "#1d4ed8" }}>
            THE INDIE AUTHOR COVENANT
          </span>
          <h2 style={{ fontSize: "2.6rem", margin: "12px 0 8px 0" }}>
            A Headliner Slot Instead of a Sham Newsletter Swap
          </h2>
          <p
            style={{
              maxWidth: "68ch",
              margin: "0 auto 24px",
              fontSize: "1.15rem",
              fontWeight: 700,
              color: "var(--ink-secondary)",
              lineHeight: 1.6,
            }}
          >
            Traditional newsletter swaps are low-trust click farms that burn out your deliverability.
            In Loyalties, authors get <strong>one day a month as the headliner</strong>, with guest appearances on other days.
            Your readers arrive, discover the other days, and everyone&apos;s audience grows together on sovereign ground.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
              textAlign: "left",
              marginBottom: 28,
            }}
          >
            <div style={{ backgroundColor: "rgba(3, 9, 24, 0.9)", border: "1.5px solid rgba(255, 155, 33, 0.35)", borderRadius: 14, padding: 20 }}>
              <strong style={{ color: "#ff9b21", fontSize: "1.1rem" }}>❌ Old Way: Newsletter Swaps</strong>
              <p style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--ink-secondary)", marginTop: 6 }}>
                You blast your list with 6 links to strangers&apos; books. 85% unsubscribes. Readers feel spammed. Amazon takes 70% of the scraps.
              </p>
            </div>

            <div style={{ backgroundColor: "rgba(3, 9, 24, 0.9)", border: "1.5px solid rgba(56, 189, 248, 0.35)", borderRadius: 14, padding: 20 }}>
              <strong style={{ color: "#38bdf8", fontSize: "1.1rem" }}>✓ Loyalties Way: The Daily Premiere</strong>
              <p style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--ink-secondary)", marginTop: 6 }}>
                You take the Main Stage. Live reading, Q&A, festival drop. Readers flock to your personal storefront. You keep <strong>98% direct royalties</strong>.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setAuthorModalOpen(true);
              play("click");
            }}
            className="ls-btn ls-btn-blue"
            style={{ padding: "14px 32px", fontSize: "1.2rem" }}
          >
            Apply for Your Monthly Headliner Slot →
          </button>
        </div>
      </section>

      {/* =========================================================================
          MODAL 1: CHAPTER READER POPUP (Pandora's Serial)
         ========================================================================= */}
      {selectedSerialChapter && (
        <div
          onClick={() => setSelectedSerialChapter(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "rgba(9, 13, 22, 0.75)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--bg-card)",
              border: "4px solid var(--border-ink)",
              borderRadius: 20,
              boxShadow: "10px 10px 0px var(--border-ink)",
              width: "min(640px, 100%)",
              maxHeight: "85vh",
              overflowY: "auto",
              padding: 28,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <span className="ls-mark" style={{ backgroundColor: "#7c3aed" }}>
                  PANDORA&apos;S SERIAL · DAY {selectedSerialChapter.dayIndex + 1}
                </span>
                <h3 style={{ fontSize: "1.8rem", margin: "6px 0 0 0" }}>{selectedSerialChapter.title}</h3>
              </div>
              <button
                onClick={() => setSelectedSerialChapter(null)}
                style={{
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1.2rem",
                  padding: "4px 12px",
                  borderRadius: 6,
                  border: "1.5px solid #ff9b21",
                  backgroundColor: "rgba(255, 155, 33, 0.15)",
                  color: "#ff9b21",
                  boxShadow: "0 0 10px rgba(255,155,33,0.3)",
                  cursor: "pointer",
                }}
              >
                ✕ Close
              </button>
            </div>

            <p style={{ fontSize: "1.1rem", lineHeight: 1.65, color: "var(--ink-primary)", fontStyle: "italic" }}>
              &ldquo;{selectedSerialChapter.fullStory}&rdquo;
            </p>

            <div
              style={{
                marginTop: 24,
                padding: 16,
                backgroundColor: "rgba(56, 189, 248, 0.1)",
                border: "1.5px solid #38bdf8",
                borderRadius: 12,
                boxShadow: "0 0 15px rgba(56, 189, 248, 0.2)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <strong style={{ color: "#38bdf8" }}>Artifact: {selectedSerialChapter.pieceArtifactName}</strong>
                <span style={{ display: "block", fontSize: "0.85rem", color: "#94a3b8" }}>
                  {collectedChapters.includes(selectedSerialChapter.dayIndex)
                    ? "✓ Stamped in your dossier"
                    : "Not yet stamped for today"}
                </span>
              </div>
              {!collectedChapters.includes(selectedSerialChapter.dayIndex) && (
                <button
                  onClick={() => handleClaimTodayPiece(selectedSerialChapter.dayIndex)}
                  className="ls-btn ls-btn-yellow"
                  style={{ padding: "6px 14px", fontSize: "0.95rem" }}
                >
                  Claim Piece (+50 Pts)
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: AUTHOR HEADLINER SLOT APPLICATION
         ========================================================================= */}
      {authorModalOpen && (
        <div
          onClick={() => setAuthorModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "rgba(9, 13, 22, 0.75)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--bg-card)",
              border: "4px solid var(--border-ink)",
              borderRadius: 20,
              boxShadow: "10px 10px 0px var(--border-ink)",
              width: "min(600px, 100%)",
              maxHeight: "85vh",
              overflowY: "auto",
              padding: 28,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <span className="ls-mark" style={{ backgroundColor: "#1d4ed8" }}>
                  DEMIURGE QUEUE DESK
                </span>
                <h3 style={{ fontSize: "1.7rem", margin: "4px 0 0 0" }}>Apply for a Headliner Slot</h3>
              </div>
              <button
                onClick={() => setAuthorModalOpen(false)}
                style={{
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1.2rem",
                  padding: "4px 12px",
                  borderRadius: 6,
                  border: "1.5px solid #ff9b21",
                  backgroundColor: "rgba(255, 155, 33, 0.15)",
                  color: "#ff9b21",
                  boxShadow: "0 0 10px rgba(255,155,33,0.3)",
                  cursor: "pointer",
                }}
              >
                ✕ Close
              </button>
            </div>

            <p style={{ fontWeight: 700, color: "var(--ink-secondary)", fontSize: "0.95rem", marginBottom: 16 }}>
              Demiurge schedules headliners 90 days ahead. Enter your manuscript details to reserve your day of the week.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                play("success");
                setAuthorModalOpen(false);
                setClaimFeedback("★ Application lodged with Demiurge & Entoma! Check your dispatch for confirmation.");
                setTimeout(() => setClaimFeedback(null), 5000);
              }}
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              <input
                type="text"
                required
                placeholder="Author / Pen Name *"
                style={{
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: "2px solid var(--border-ink)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  backgroundColor: "var(--bg-card)",
                  color: "var(--ink-primary)",
                }}
              />
              <input
                type="email"
                required
                placeholder="Author Dispatch Email *"
                style={{
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: "2px solid var(--border-ink)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  backgroundColor: "var(--bg-card)",
                  color: "var(--ink-primary)",
                }}
              />
              <input
                type="text"
                required
                placeholder="Book Title & Word Count *"
                style={{
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: "2px solid var(--border-ink)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  backgroundColor: "var(--bg-card)",
                  color: "var(--ink-primary)",
                }}
              />
              <select
                style={{
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: "2px solid var(--border-ink)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  backgroundColor: "var(--bg-card)",
                  color: "var(--ink-primary)",
                }}
              >
                <option value="monday">Monday: Midnight Manhunt (Thrillers & Crime)</option>
                <option value="tuesday">Tuesday: Tarot & Shadows (Dark Fantasy & Occult)</option>
                <option value="wednesday">Wednesday: Debut Night (New Authors)</option>
                <option value="thursday">Thursday: Haunted Hours (Horror)</option>
                <option value="friday">Friday: Heartbreak Hotel (Romance)</option>
                <option value="saturday">Saturday: Worldbuilders (Sci-Fi & Comics)</option>
                <option value="sunday">Sunday: Story Circle (Community Salon)</option>
              </select>

              <button type="submit" className="ls-btn ls-btn-blue" style={{ marginTop: 8 }}>
                Lodge Headliner Application →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
