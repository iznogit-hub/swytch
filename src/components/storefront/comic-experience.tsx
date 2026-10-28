"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { SAGAS } from "./sagas-viewer";
import { useCart } from "./cart";
import { formatMinor } from "@/lib/shop/money";
import { offerBySlug, TIERS } from "@/config/storefront";

// Flatten all 56 panels into a single continuous stream
interface FlatPanel {
  globalIndex: number; // 0 to 55
  sagaIndex: number;   // 0 to 6
  panelIndex: number;  // 0 to 7
  sagaNumber: string;
  sagaTitle: string;
  sagaSubtitle: string;
  sagaTag: string;
  filename: string;
  title: string;
  prose: string;
  swarmSolution?: string;
  speaker?: "author" | "izno" | "hush" | "narrator";
  speakerQuote?: string;
}

const FLAT_PANELS: FlatPanel[] = SAGAS.flatMap((saga, sIdx) =>
  saga.panels.map((p, pIdx) => {
    const globalIdx = sIdx * 8 + pIdx;
    let speaker: "author" | "izno" | "hush" | "narrator" = "narrator";
    let speakerQuote = "";

    // Assign character speech / dialogue on key panels
    if (globalIdx === 0) {
      speaker = "author";
      speakerQuote = "I poured three years of my life into this. Someone has to hear it.";
    } else if (globalIdx === 4) {
      speaker = "hush";
      speakerQuote = "Never ask strangers to buy before they taste your voice. Let's make them bleed for chapter one.";
    } else if (globalIdx === 5) {
      speaker = "izno";
      speakerQuote = "Don't fight the algorithm. Build your own door.";
    } else if (globalIdx === 11) {
      speaker = "izno";
      speakerQuote = "You built their house, and now they charge you rent to sleep on the porch. That ends today.";
    } else if (globalIdx === 18) {
      speaker = "hush";
      speakerQuote = "Purge the ghosts. You don't need a crowd of zombies—you need a coven of fanatics.";
    } else if (globalIdx === 26) {
      speaker = "izno";
      speakerQuote = "Publishers only know yesterday's trends. The readers for your book are out here right now.";
    } else if (globalIdx === 42) {
      speaker = "hush";
      speakerQuote = "Bots cannot buy paperbacks. Real devotion is an impenetrable fortress.";
    } else if (globalIdx === 55) {
      speaker = "izno";
      speakerQuote = "Your words are protected. The castle is yours. Welcome to Loyalties.";
    }

    return {
      globalIndex: globalIdx,
      sagaIndex: sIdx,
      panelIndex: pIdx,
      sagaNumber: saga.number,
      sagaTitle: saga.title,
      sagaSubtitle: saga.subtitle,
      sagaTag: saga.tag,
      filename: p.filename,
      title: p.title,
      prose: p.prose,
      swarmSolution: p.swarmSolution,
      speaker,
      speakerQuote,
    };
  })
);

export function ComicExperience() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(5000); // 5s per panel default
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [viewMode, setViewMode] = useState<"cinema" | "spread">("cinema");
  const [authEmail, setAuthEmail] = useState("");
  const [authSaved, setAuthSaved] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<string>("Dark Fantasy");
  const [, startTransition] = useTransition();

  const cart = useCart();
  const current = FLAT_PANELS[currentIndex];
  const audioClickRef = useRef<HTMLAudioElement | null>(null);
  const audioSuccessRef = useRef<HTMLAudioElement | null>(null);

  // Initialize sounds
  useEffect(() => {
    audioClickRef.current = new Audio("/sounds/click.mp3");
    audioSuccessRef.current = new Audio("/sounds/success.mp3");
  }, []);

  function playSfx(type: "click" | "success") {
    if (!soundEnabled) return;
    try {
      if (type === "click" && audioClickRef.current) {
        audioClickRef.current.currentTime = 0;
        audioClickRef.current.play().catch(() => {});
      } else if (type === "success" && audioSuccessRef.current) {
        audioSuccessRef.current.currentTime = 0;
        audioSuccessRef.current.play().catch(() => {});
      }
    } catch {
      // Audio autoplay policy
    }
  }

  // Keyboard Navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextPanel();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevPanel();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // Video-like Auto Play Loop
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < FLAT_PANELS.length - 1) {
          playSfx("click");
          return prev + 1;
        } else {
          setIsPlaying(false);
          playSfx("success");
          return prev;
        }
      });
    }, speed);
    return () => clearInterval(interval);
  }, [isPlaying, speed, soundEnabled]);

  function goToPanel(index: number) {
    const clamped = Math.max(0, Math.min(FLAT_PANELS.length - 1, index));
    startTransition(() => {
      setCurrentIndex(clamped);
      playSfx("click");
    });
  }

  function nextPanel() {
    if (currentIndex < FLAT_PANELS.length - 1) {
      goToPanel(currentIndex + 1);
    } else {
      setIsPlaying(false);
      playSfx("success");
    }
  }

  function prevPanel() {
    if (currentIndex > 0) {
      goToPanel(currentIndex - 1);
    }
  }

  function handleRegisterAuth(e: React.FormEvent) {
    e.preventDefault();
    if (!authEmail.includes("@")) return;
    setAuthSaved(true);
    playSfx("success");
  }

  return (
    <div className="ls-comic-experience" style={{ minHeight: "100dvh", backgroundColor: "#ffffff" }}>
      {/* =========================================================================
          TOP COMIC COMMAND BAR (Video Scrubber, AutoPlay, Chapters)
         ========================================================================= */}
      <div
        style={{
          position: "sticky",
          top: 60,
          zIndex: 40,
          backgroundColor: "#ffffff",
          borderBottom: "3px solid #0f172a",
          padding: "12px 24px",
          boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
        }}
      >
        <div className="ls-wrap" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {/* Controls Header */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button
                onClick={() => {
                  setIsPlaying(!isPlaying);
                  playSfx("click");
                }}
                className={`ls-btn ${isPlaying ? "ls-btn-blue" : ""}`}
                style={{
                  padding: "8px 18px",
                  fontSize: "0.9rem",
                  boxShadow: "3px 3px 0px #0f172a",
                }}
              >
                {isPlaying ? "⏸ Pause Comic" : "▶ Play Auto (Movie Mode)"}
              </button>

              <select
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "2px solid #0f172a",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
                aria-label="Auto-play speed"
              >
                <option value={6000}>Pace: Relaxed (6s)</option>
                <option value={4500}>Pace: Normal (4.5s)</option>
                <option value={3000}>Pace: Fast (3s)</option>
              </select>

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "2px solid #0f172a",
                  background: soundEnabled ? "#fff1f2" : "#ffffff",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                }}
                title={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
              >
                {soundEnabled ? "🔊 SFX ON" : "🔇 SFX OFF"}
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: "0.95rem" }}>
                <span>PANEL</span>
                <span
                  style={{
                    backgroundColor: "#f43f5e",
                    color: "#ffffff",
                    padding: "2px 8px",
                    borderRadius: 6,
                    border: "1.5px solid #0f172a",
                  }}
                >
                  {currentIndex + 1}
                </span>
                <span style={{ color: "#64748b" }}>/ 56</span>
              </div>

              <div style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={() => setViewMode("cinema")}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "2px solid #0f172a",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    backgroundColor: viewMode === "cinema" ? "#0f172a" : "#ffffff",
                    color: viewMode === "cinema" ? "#ffffff" : "#0f172a",
                    cursor: "pointer",
                  }}
                >
                  Cinema
                </button>
                <button
                  onClick={() => setViewMode("spread")}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "2px solid #0f172a",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    backgroundColor: viewMode === "spread" ? "#0f172a" : "#ffffff",
                    color: viewMode === "spread" ? "#ffffff" : "#0f172a",
                    cursor: "pointer",
                  }}
                >
                  Spread
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Continuous 56-Panel Scrubber Bar */}
          <div style={{ position: "relative", width: "100%", height: 16, display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: "100%",
                height: 8,
                backgroundColor: "#e2e8f0",
                borderRadius: 999,
                overflow: "hidden",
                border: "1.5px solid #0f172a",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${((currentIndex + 1) / 56) * 100}%`,
                  height: "100%",
                  backgroundColor: "#f43f5e",
                  transition: isPlaying ? "width 0.3s linear" : "width 0.15s ease-out",
                }}
              />
            </div>

            {/* Saga Marker Dividers */}
            {[0, 8, 16, 24, 32, 40, 48].map((markerIndex, sNum) => (
              <button
                key={markerIndex}
                onClick={() => goToPanel(markerIndex)}
                style={{
                  position: "absolute",
                  left: `${(markerIndex / 56) * 100}%`,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: currentIndex >= markerIndex ? "#2563eb" : "#ffffff",
                  border: "2px solid #0f172a",
                  cursor: "pointer",
                  transform: "translateX(-50%)",
                  zIndex: 2,
                }}
                title={`Jump to Saga ${sNum + 1}`}
              />
            ))}
          </div>

          {/* Saga Chapter Jump Pills */}
          <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
            {SAGAS.map((saga, sIdx) => {
              const startIdx = sIdx * 8;
              const isCurrentSaga = current.sagaIndex === sIdx;
              return (
                <button
                  key={saga.id}
                  onClick={() => goToPanel(startIdx)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 999,
                    border: "1.5px solid #0f172a",
                    fontSize: "0.78rem",
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                    backgroundColor: isCurrentSaga ? "#f43f5e" : "#f8fafc",
                    color: isCurrentSaga ? "#ffffff" : "#0f172a",
                    boxShadow: isCurrentSaga ? "2px 2px 0px #0f172a" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  {saga.number}: {saga.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =========================================================================
          MAIN COMIC CANVAS: CINEMA MODE
         ========================================================================= */}
      {viewMode === "cinema" ? (
        <div className="ls-wrap" style={{ paddingBlock: 32 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(340px, 1.15fr) 1fr",
              gap: 36,
              alignItems: "center",
              backgroundColor: "#ffffff",
              border: "3px solid #0f172a",
              borderRadius: 20,
              padding: 32,
              boxShadow: "8px 8px 0px #0f172a",
              position: "relative",
            }}
          >
            {/* Comic Header Stamp */}
            <div
              style={{
                position: "absolute",
                top: -16,
                left: 32,
                backgroundColor: "#fef08a",
                border: "2px solid #0f172a",
                padding: "4px 14px",
                borderRadius: 8,
                fontWeight: 800,
                fontSize: "0.82rem",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                boxShadow: "2px 2px 0px #0f172a",
              }}
            >
              {current.sagaNumber} · {current.sagaTitle} (Panel {current.panelIndex + 1}/8)
            </div>

            {/* Left: Graphic Comic Panel */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "1 / 1",
                  borderRadius: 16,
                  overflow: "hidden",
                  border: "3px solid #0f172a",
                  boxShadow: "6px 6px 0px #0f172a",
                  backgroundColor: "#f8fafc",
                }}
              >
                <Image
                  src={`/stories/gallery/${current.filename}`}
                  alt={current.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 550px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>

              {/* Comic Action Tag */}
              <div
                style={{
                  position: "absolute",
                  bottom: -12,
                  right: 16,
                  backgroundColor: "#f43f5e",
                  color: "#ffffff",
                  border: "2px solid #0f172a",
                  borderRadius: 8,
                  padding: "4px 12px",
                  fontWeight: 900,
                  fontSize: "0.8rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  boxShadow: "3px 3px 0px #0f172a",
                }}
              >
                {current.sagaTag}
              </div>
            </div>

            {/* Right: Graphic Narration & Speech Bubbles */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Caption Box */}
              <div
                style={{
                  backgroundColor: "#fef9c3",
                  border: "2px solid #0f172a",
                  borderRadius: 10,
                  padding: "16px 20px",
                  boxShadow: "4px 4px 0px #0f172a",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 900,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#854d0e",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Narration · {current.title}
                </span>
                <p style={{ fontSize: "1.2rem", fontWeight: 600, lineHeight: 1.55, color: "#1c1917" }}>
                  &ldquo;{current.prose}&rdquo;
                </p>
              </div>

              {/* Speech Bubble (Character Dialogue) */}
              {current.speakerQuote && (
                <div
                  style={{
                    backgroundColor: current.speaker === "izno" ? "#eff6ff" : current.speaker === "hush" ? "#fdf4ff" : "#ffffff",
                    border: "2px solid #0f172a",
                    borderRadius: 16,
                    padding: "16px 20px",
                    boxShadow: "4px 4px 0px #0f172a",
                    position: "relative",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <span
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 900,
                        textTransform: "uppercase",
                        padding: "2px 8px",
                        borderRadius: 999,
                        backgroundColor: current.speaker === "izno" ? "#2563eb" : current.speaker === "hush" ? "#a855f7" : "#f43f5e",
                        color: "#ffffff",
                      }}
                    >
                      {current.speaker === "izno" ? "Izno (President & Sage)" : current.speaker === "hush" ? "Hush (Marketing Witch)" : "The Author"}
                    </span>
                  </div>
                  <p style={{ fontSize: "1.05rem", fontStyle: "italic", color: "#0f172a", fontWeight: 700 }}>
                    &ldquo;{current.speakerQuote}&rdquo;
                  </p>
                </div>
              )}

              {/* Swarm Solution Badge */}
              {current.swarmSolution && (
                <div
                  style={{
                    backgroundColor: "#ecfdf5",
                    border: "2px solid #059669",
                    borderRadius: 12,
                    padding: "14px 18px",
                    boxShadow: "3px 3px 0px #059669",
                  }}
                >
                  <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", color: "#047857", letterSpacing: "0.06em", display: "flex", alignItems: "center", gap: 6 }}>
                    <span>⚡</span> 100% Autonomous Pipeline Execution
                  </strong>
                  <p style={{ fontSize: "0.95rem", color: "#064e3b", fontWeight: 700, marginTop: 4 }}>
                    {current.swarmSolution}
                  </p>
                </div>
              )}

              {/* Dedicated Pipeline Deep-Dive Link for this Saga */}
              <Link
                href={`/sagas/saga-${current.sagaIndex + 1}`}
                className="ls-btn ls-btn-blue"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "10px 18px",
                  fontSize: "0.92rem",
                  boxShadow: "3px 3px 0px #0f172a",
                }}
              >
                <span>📖 Open Issue #{current.sagaIndex + 1} Pipeline Deep-Dive ({current.sagaTitle}) →</span>
              </Link>

              {/* Navigation Actions */}
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button
                  onClick={prevPanel}
                  disabled={currentIndex === 0}
                  className="ls-btn ls-btn-ghost"
                  style={{
                    flex: 1,
                    opacity: currentIndex === 0 ? 0.35 : 1,
                  }}
                >
                  ← Previous Panel
                </button>
                <button
                  onClick={nextPanel}
                  disabled={currentIndex === FLAT_PANELS.length - 1}
                  className="ls-btn"
                  style={{
                    flex: 1,
                    opacity: currentIndex === FLAT_PANELS.length - 1 ? 0.35 : 1,
                  }}
                >
                  Next Panel →
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* =========================================================================
           SPREAD MODE: 8-Panel Comic Spread for Current Saga
           ========================================================================= */
        <div className="ls-wrap" style={{ paddingBlock: 32 }}>
          <header style={{ marginBottom: 24, textAlign: "center" }}>
            <span className="ls-kicker">{current.sagaNumber} Complete Spread</span>
            <h2>{current.sagaTitle}</h2>
            <p className="ls-lede" style={{ marginInline: "auto" }}>{current.sagaSubtitle}</p>
            <div style={{ marginTop: 14 }}>
              <Link
                href={`/sagas/saga-${current.sagaIndex + 1}`}
                className="ls-btn ls-btn-blue"
                style={{ padding: "8px 18px", fontSize: "0.88rem" }}
              >
                📖 Open Full Issue #{current.sagaIndex + 1} Pipeline Deep-Dive ({current.sagaTitle}) →
              </Link>
            </div>
          </header>

          <div className="ls-grid ls-grid-4">
            {SAGAS[current.sagaIndex].panels.map((p, pIdx) => {
              const gIdx = current.sagaIndex * 8 + pIdx;
              const isSelected = gIdx === currentIndex;
              return (
                <div
                  key={p.panelNumber}
                  onClick={() => goToPanel(gIdx)}
                  style={{
                    backgroundColor: "#ffffff",
                    border: isSelected ? "3px solid #f43f5e" : "2px solid #0f172a",
                    borderRadius: 14,
                    overflow: "hidden",
                    cursor: "pointer",
                    boxShadow: isSelected ? "5px 5px 0px #f43f5e" : "3px 3px 0px #0f172a",
                    transform: isSelected ? "translateY(-4px)" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ position: "relative", width: "100%", aspectRatio: "1/1" }}>
                    <Image
                      src={`/stories/gallery/${p.filename}`}
                      alt={p.title}
                      fill
                      sizes="250px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ padding: 12 }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#64748b" }}>
                      Panel {pIdx + 1}
                    </span>
                    <h4 style={{ fontSize: "0.95rem", margin: "2px 0 6px 0", color: "#0f172a" }}>
                      {p.title}
                    </h4>
                    <p style={{ fontSize: "0.82rem", color: "#334155", lineClamp: 2, display: "-webkit-box", WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {p.prose}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =========================================================================
          INTERACTIVE STORY WAYPOINT 1 (At Panel 16):
          The Sovereign Author Register (Instant Auth)
         ========================================================================= */}
      {currentIndex >= 15 && currentIndex <= 23 && (
        <section className="ls-wrap" style={{ marginBlock: 24 }}>
          <div
            style={{
              backgroundColor: "#eff6ff",
              border: "3px solid #2563eb",
              borderRadius: 18,
              padding: "28px 32px",
              boxShadow: "6px 6px 0px #2563eb",
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: 24,
              alignItems: "center",
            }}
          >
            <div>
              <span className="ls-kicker ls-kicker-blue">Checkpoint: Author Sovereignty Gate</span>
              <h3 style={{ fontSize: "1.6rem", color: "#1e3a8a", marginTop: 4 }}>
                Ready to break free from the 70% tollbooth?
              </h3>
              <p style={{ fontSize: "0.98rem", color: "#1e40af", lineHeight: 1.5 }}>
                Enter your email to link your manuscript with Izno and Hush. The multi-agent swarm will map your custom storefront in 60 seconds.
              </p>
            </div>

            <div>
              {!authSaved ? (
                <form onSubmit={handleRegisterAuth} style={{ display: "flex", gap: 8 }}>
                  <input
                    type="email"
                    required
                    placeholder="Enter author pen-name or email..."
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    style={{
                      flex: 1,
                      padding: "12px 16px",
                      borderRadius: 10,
                      border: "2px solid #0f172a",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                    }}
                  />
                  <button type="submit" className="ls-btn ls-btn-blue">
                    Register
                  </button>
                </form>
              ) : (
                <div
                  style={{
                    backgroundColor: "#dcfce7",
                    border: "2px solid #16a34a",
                    borderRadius: 10,
                    padding: "12px 16px",
                    fontWeight: 700,
                    color: "#15803d",
                  }}
                >
                  ✓ Sovereign credentials recorded for {authEmail}! Proceed to next chapter.
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          INTERACTIVE STORY WAYPOINT 2 (At Panel 32):
          The Swarm Diagnostic Simulator
         ========================================================================= */}
      {currentIndex >= 31 && currentIndex <= 39 && (
        <section className="ls-wrap" style={{ marginBlock: 24 }}>
          <div
            style={{
              backgroundColor: "#fefce8",
              border: "3px solid #ca8a04",
              borderRadius: 18,
              padding: "28px 32px",
              boxShadow: "6px 6px 0px #ca8a04",
            }}
          >
            <span className="ls-kicker ls-kicker-amber">Interactive Swarm Diagnostic</span>
            <h3 style={{ fontSize: "1.5rem", color: "#854d0e", marginTop: 4 }}>
              Select Your Genre to See The Swarm in Real-Time:
            </h3>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBlock: 12 }}>
              {["Dark Fantasy", "Romance", "Psychological Thriller", "Sci-Fi", "Historical"].map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGenre(g)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 999,
                    border: "2px solid #0f172a",
                    fontWeight: 800,
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    backgroundColor: selectedGenre === g ? "#ca8a04" : "#ffffff",
                    color: selectedGenre === g ? "#ffffff" : "#0f172a",
                  }}
                >
                  {g}
                </button>
              ))}
            </div>

            <p style={{ fontSize: "0.95rem", color: "#713f12", fontWeight: 600 }}>
              ⚡ <strong>Swarm Diagnostic for {selectedGenre}:</strong> Agent Fennick generates custom EPUB formatting,
              Agent Nyxa activates the 7-day genre-specific drip letters, and Agent Bramwell configures top-ranking KDP keywords.
            </p>
          </div>
        </section>
      )}

      {/* =========================================================================
          INTERACTIVE STORY WAYPOINT 3 & CLIMAX (Panels 48 to 56):
          The Grand Finale & Integrated Cart Checkout
         ========================================================================= */}
      {currentIndex >= 48 && (
        <section className="ls-wrap" style={{ marginBlock: 36 }}>
          <div
            style={{
              backgroundColor: "#ffffff",
              border: "4px solid #0f172a",
              borderRadius: 24,
              padding: "40px 36px",
              boxShadow: "8px 8px 0px #0f172a",
              textAlign: "center",
              background: "linear-gradient(145deg, #ffffff 0%, #fff1f2 100%)",
            }}
          >
            <span className="ls-kicker">Sovereignty Unlocked</span>
            <h2 style={{ fontSize: "2.4rem", marginTop: 8, marginBottom: 12 }}>
              The Story Doesn&apos;t End Here. It Begins Now.
            </h2>
            <p className="ls-lede" style={{ marginInline: "auto", maxWidth: "60ch" }}>
              You have journeyed through all 7 Sagas. The multi-agent swarm is primed.
              Claim your seat, add your launch package to cart, or read Izno&apos;s <em>Netherfiend</em> free.
            </p>

            {/* Quick Cart Actions */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 20,
                marginTop: 32,
                textAlign: "left",
              }}
            >
              {/* Card 1: Netherfiend (Free) */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "2px solid #0f172a",
                  borderRadius: 14,
                  padding: 20,
                  boxShadow: "4px 4px 0px #0f172a",
                }}
              >
                <span className="ls-mark">Free Novella</span>
                <h3 style={{ marginTop: 8, fontSize: "1.25rem" }}>Netherfiend</h3>
                <p style={{ fontSize: "0.88rem", color: "#64748b" }}>By Izno · Grimdark dark fantasy</p>
                <p style={{ fontSize: "0.95rem", marginBlock: 12, color: "#334155" }}>
                  Instant free access in the web reading room. No sign-in or payment needed.
                </p>
                <Link href="/read/netherfiend" className="ls-btn ls-btn-ghost" style={{ width: "100%" }}>
                  Read in Web Reader
                </Link>
              </div>

              {/* Card 2: Initiate Seat */}
              {TIERS[0] && (
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "2px solid #0f172a",
                    borderRadius: 14,
                    padding: 20,
                    boxShadow: "4px 4px 0px #0f172a",
                  }}
                >
                  <span className="ls-mark" style={{ backgroundColor: "#2563eb" }}>Founding Seat</span>
                  <h3 style={{ marginTop: 8, fontSize: "1.25rem" }}>{TIERS[0].name} Launch</h3>
                  <p style={{ fontSize: "0.88rem", color: "#64748b" }}>
                    {formatMinor(TIERS[0].priceUsd * 100, "USD")} · {formatMinor(TIERS[0].priceInr * 100, "INR")}
                  </p>
                  <p style={{ fontSize: "0.95rem", marginBlock: 12, color: "#334155" }}>
                    Full BookFunnel magnet, MailerLite funnel, author website, and custom domain.
                  </p>
                  <button
                    onClick={() => {
                      cart.add(TIERS[0].slug);
                      playSfx("success");
                    }}
                    className="ls-btn ls-btn-blue"
                    style={{ width: "100%" }}
                  >
                    Add to Cart · {cart.items.find((i) => i.slug === TIERS[0].slug) ? "Added (1)" : "Unlock Seat"}
                  </button>
                </div>
              )}

              {/* Card 3: Ascendant Seat */}
              {TIERS[1] && (
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "2px solid #0f172a",
                    borderRadius: 14,
                    padding: 20,
                    boxShadow: "4px 4px 0px #0f172a",
                  }}
                >
                  <span className="ls-mark" style={{ backgroundColor: "#f43f5e" }}>Complete Swarm</span>
                  <h3 style={{ marginTop: 8, fontSize: "1.25rem" }}>{TIERS[1].name} Season</h3>
                  <p style={{ fontSize: "0.88rem", color: "#64748b" }}>
                    {formatMinor(TIERS[1].priceUsd * 100, "USD")} · {formatMinor(TIERS[1].priceInr * 100, "INR")}
                  </p>
                  <p style={{ fontSize: "0.95rem", marginBlock: 12, color: "#334155" }}>
                    Full 90-day launch season, ARC legion, Telegram community, and monthly analytics.
                  </p>
                  <button
                    onClick={() => {
                      cart.add(TIERS[1].slug);
                      playSfx("success");
                    }}
                    className="ls-btn"
                    style={{ width: "100%" }}
                  >
                    Add to Cart · {cart.items.find((i) => i.slug === TIERS[1].slug) ? "Added (1)" : "Unlock Seat"}
                  </button>
                </div>
              )}
            </div>

            {/* Cart Drawer Link */}
            {cart.items.length > 0 && (
              <div
                style={{
                  marginTop: 28,
                  padding: 16,
                  backgroundColor: "#ecfdf5",
                  border: "2px solid #10b981",
                  borderRadius: 12,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ textAlign: "left" }}>
                  <strong style={{ color: "#065f46" }}>Your Cart carries {cart.count} item(s)</strong>
                  <p style={{ fontSize: "0.88rem", color: "#047857" }}>
                    Ready to complete checkout with Razorpay, UPI, or PayPal.
                  </p>
                </div>
                <Link href="/checkout" className="ls-btn ls-btn-emerald" style={{ backgroundColor: "#10b981" }}>
                  Proceed to Checkout →
                </Link>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
