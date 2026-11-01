"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { SAGAS } from "./sagas-viewer";
import { useCart } from "./cart";
import { formatMinor } from "@/lib/shop/money";
import { TIERS } from "@/config/storefront";
import { useSfx } from "@/hooks/use-sfx";
import { ComicThemeToggle } from "@/components/comic/theme-toggle";
import { houseVoice } from "@/components/comic/saga-data";
import { festivalsEnabled, bookBankEnabled, directoryEnabled, linkerEnabled } from "@/lib/flags";

// Flatten all 56 panels into a single continuous stream
interface FlatPanel {
  globalIndex: number; // 0 to 55
  sagaIndex: number;   // 0 to 6
  panelIndex: number;  // 0 to 7
  sagaNumber: string;
  sagaTitle: string;
  sagaSubtitle: string;
  sagaTag: string;
  sagaSlug: string;
  filename: string;
  title: string;
  prose: string;
  swarmSolution?: string;
  speaker: "author" | "izno" | "hush" | "bramwell" | "fennick" | "nyxa" | "ottoline" | "thessaly" | "corvinus" | "narrator";
  speakerQuote: string;
  soundFx: string;
}

const SOUND_FX_LIST = [
  "*BAM!*", "*KRAK!*", "*SEALED!*", "*ZAP!*", "*DISPATCHED!*", "*CRACKLE!*",
  "*100%_ROYALTIES!*", "*KDP_OVERRIDE!*", "*MAILER_IGNITED!*", "*SHADOW_PURGE!*"
];

// Complete 56-panel author dialogue and narrative script
const PANEL_DIALOGUE_SCRIPT: Array<{
  speaker: FlatPanel["speaker"];
  quote: string;
}> = [
  // SAGA I: The Vanishing Manuscript (Panels 0 to 7)
  { speaker: "author", quote: "I poured three years of my soul into this manuscript... yet it remains invisible in the Amazon abyss." },
  { speaker: "author", quote: "I pressed publish. Silence. Within 72 hours, my book sank to rank #842,000 on Amazon." },
  { speaker: "author", quote: "Every author at the convention wears the same brave smile, masking the same quiet heartbreak." },
  { speaker: "hush", quote: "Stop buying ads. You're throwing kindling into an ocean. You need an automated reader funnel." },
  { speaker: "hush", quote: "Never ask strangers to buy a $15 book before they taste your voice. Let's carve out a lethal reader magnet." },
  { speaker: "izno", quote: "Don't fight the algorithm's rigged dice. We forge an automated door straight to your personal kingdom." },
  { speaker: "nyxa", quote: "1,400 readers claimed the sample in two weeks. The automated welcome sequence is converting at 54%." },
  { speaker: "izno", quote: "320 copies sold on Day 1. 48 verified 5-star reviews in week one. The author is no longer invisible!" },

  // SAGA II: The 70% Tollbooth (Panels 8 to 15)
  { speaker: "author", quote: "I'm making $5,000 a month on Amazon, but beneath the surface, I am drowning in ad spend." },
  { speaker: "author", quote: "Amazon takes 30%, charges digital delivery fees, and extorts $2,200/mo in ads just to keep my book visible." },
  { speaker: "author", quote: "I asked Amazon for the emails of the 10,000 people who bought my books. Silence. I own nothing." },
  { speaker: "izno", quote: "You built their house, and now they charge you rent to sleep on the porch. That tyranny ends today." },
  { speaker: "corvinus", quote: "Direct storefront deployed. Multi-currency checkout via Razorpay & PayPal with 100% royalties directly to your bank." },
  { speaker: "hush", quote: "We added author-annotated chapters and deleted scenes available exclusively on your direct store." },
  { speaker: "hush", quote: "Readers happily migrated. They didn't care about Amazon—they cared about YOU." },
  { speaker: "izno", quote: "Revenue tripled in 90 days. Zero ad spend. 4,200 verified reader emails. You are sovereign." },

  // SAGA III: The Ghost Town Newsletter (Panels 16 to 23)
  { speaker: "author", quote: "I have 4,000 email subscribers from giveaways, but my open rate is an embarrassing 7%." },
  { speaker: "author", quote: "I stare at the send button for three hours with stomach-churning dread. I feel like a spammer." },
  { speaker: "hush", quote: "Purge the ghosts! You collected freebie hunters. You don't need a crowd of zombies—you need a coven of fanatics." },
  { speaker: "hush", quote: "2,800 unengaged dead contacts deleted. The vanity metric drops, but the air is cleared." },
  { speaker: "thessaly", quote: "No more slick marketing newsletters with BUY NOW buttons. We write intimate, late-night dispatches from your study." },
  { speaker: "nyxa", quote: "The open rate hit 61%. Readers aren't just opening—they are replying with tears and theories." },
  { speaker: "hush", quote: "380 pre-orders in 24 hours on trust alone. No discounts. Pure devotion." },
  { speaker: "izno", quote: "You are no longer pitching products. You are hosting a private salon for lifelong patrons." },

  // SAGA IV: The Slush Pile Fugitive (Panels 24 to 31)
  { speaker: "author", quote: "42 traditional agent rejections. 'Your writing is brilliant, but we don't know what shelf this fits on.'" },
  { speaker: "author", quote: "I sat contemplating abandoning the manuscript. If gatekeepers can't sell it, am I delusional?" },
  { speaker: "izno", quote: "Publishers only know yesterday's trends. They fear originality because spreadsheets can't predict it." },
  { speaker: "izno", quote: "We designed a dark, cinematic artifact with interactive tarot lore and ambient reading rooms." },
  { speaker: "hush", quote: "We targeted the exact subcultures traditional publishers ignore: occult Discord servers and dark academia BookTok." },
  { speaker: "hush", quote: "Word of mouth caught fire. Readers are posting aesthetic photos and analyzing your lore in comments." },
  { speaker: "izno", quote: "$38,000 in direct digital sales in 6 months—triple the advance any New York house would have offered." },
  { speaker: "izno", quote: "Frame those 42 rejections above your desk. Gatekeepers protect corporate institutions, not your art." },

  // SAGA V: The Burnout Treadmill (Panels 32 to 39)
  { speaker: "author", quote: "The gurus said release every 60 days or the algorithm forgets you. 4,000 words a day for two years." },
  { speaker: "author", quote: "Tendonitis in my wrists, chronic insomnia, and panic attacks. I began to hate the characters I loved." },
  { speaker: "izno", quote: "You are treating your art like fast fashion. A masterpiece shouldn't expire after 30 days." },
  { speaker: "fennick", quote: "We repackaged your 12 existing books into interconnected boxsets and entry-point novellas." },
  { speaker: "nyxa", quote: "Persistent onboarding stream activated. New readers are nurtured through all 12 books over 6 months on autopilot." },
  { speaker: "author", quote: "My income stabilized at $6,500/month on autopilot. I took three months off to walk in nature and heal." },
  { speaker: "author", quote: "I took nine months to craft a single, breathtaking epic fantasy. No rush. Pure craftsmanship." },
  { speaker: "hush", quote: "The biggest launch of your career. Real readers wait because they know the difference between assembly-line content and literature." },

  // SAGA VI: The Counterfeit Crown (Panels 40 to 47)
  { speaker: "author", quote: "A competitor papered my book with false one-star reviews and accused me of plagiarism, while their own listing wore two thousand fake stars." },
  { speaker: "author", quote: "The retailer rejected my appeal in four minutes. The platform only cares about transaction velocity, not truth." },
  { speaker: "hush", quote: "I have seen those review mills. They cannot buy a paperback, and they cannot defend a book in a storm." },
  { speaker: "ottoline", quote: "Verified ARC Fortress deployed. Individual reader authentication, watermarked files, zero paid reviews." },
  { speaker: "ottoline", quote: "150 hand-screened, passionate thriller readers receive advance copies. We ask only for their honest truth." },
  { speaker: "hush", quote: "Amazon banwave strikes! The competitor lost 1,800 fake reviews overnight and was penalized down the search ranks." },
  { speaker: "author", quote: "150 ARC readers posted analytical, passionate reviews across Goodreads and Reddit. Readers see the truth." },
  { speaker: "izno", quote: "Organic momentum is an unassailable fortress. Platforms change, but a reader's devotion endures." },

  // SAGA VII: The Sovereign Covenant (Panels 48 to 55)
  { speaker: "author", quote: "I didn't want to just sell $4.99 ebooks. I created an expansive universe with deep lore. I want a permanent house." },
  { speaker: "izno", quote: "We are building an interactive reader sanctuary with ambient text-to-speech audio, downloadable EPUBs, and private vaults." },
  { speaker: "izno", quote: "The tomb reads the book aloud in the web reader, for the hours you are away from the page." },
  { speaker: "hush", quote: "Private reader hall on Telegram deployed. Exclusive, moderated salon where superfans discuss lore directly with you." },
  { speaker: "corvinus", quote: "Patron tiers configured. 600 die-hard fans subscribed at $15/month for exclusive serialized lore." },
  { speaker: "author", quote: "$9,000 every single month in recurring patron revenue, completely independent of retailers or ad networks." },
  { speaker: "izno", quote: "You return to the Loyalties council not as a client, but as a Sovereign Author mentoring new writers." },
  { speaker: "izno", quote: "Your words are protected. Your readers are yours. The castle is yours. Welcome to Loyalties." },
];

const FLAT_PANELS: FlatPanel[] = SAGAS.flatMap((saga, sIdx) =>
  saga.panels.map((p, pIdx) => {
    const globalIdx = sIdx * 8 + pIdx;
    const script = PANEL_DIALOGUE_SCRIPT[globalIdx] || {
      speaker: "narrator",
      quote: p.prose,
    };
    const soundFx = SOUND_FX_LIST[globalIdx % SOUND_FX_LIST.length];

    return {
      globalIndex: globalIdx,
      sagaIndex: sIdx,
      panelIndex: pIdx,
      sagaNumber: saga.number,
      sagaTitle: saga.title,
      sagaSubtitle: saga.subtitle,
      sagaTag: saga.tag,
      sagaSlug: saga.id || `saga-${sIdx + 1}`,
      filename: p.filename,
      title: p.title,
      prose: p.prose,
      swarmSolution: p.swarmSolution,
      speaker: script.speaker,
      speakerQuote: script.quote,
      soundFx,
    };
  })
);

export function ComicExperience() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(5000); // 5s per panel
  const [viewMode, setViewMode] = useState<"cinema" | "spread" | "gallery" | "terminal">("cinema");
  const [activeSagaSpread, setActiveSagaSpread] = useState(0); // 0 to 6 for spread mode
  const [commandOpen, setCommandOpen] = useState(false);
  const [burstActive, setBurstActive] = useState<string | null>(null);

  // Author Dossier State (Panel 16)
  const [authorName, setAuthorName] = useState("");
  const [penName, setPenName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [dossierClaimed, setDossierClaimed] = useState(false);

  // Swarm Simulator State (Panel 32)
  const [selectedGenre, setSelectedGenre] = useState<string>("Dark Fantasy");
  const [diagnosticLog, setDiagnosticLog] = useState<string[]>([]);
  const [diagnosticRunning, setDiagnosticRunning] = useState(false);

  // Touch Swipe coordinates
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const cart = useCart();
  const { play, muted, toggleMute } = useSfx();
  const current = FLAT_PANELS[currentIndex];
  const [, startTransition] = useTransition();

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= FLAT_PANELS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(timer);
  }, [isPlaying, speed]);

  // Sync Spread mode with current index
  useEffect(() => {
    setActiveSagaSpread(current.sagaIndex);
  }, [current.sagaIndex]);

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
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        toggleMute();
      } else if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, toggleMute]);

  function nextPanel() {
    if (currentIndex < FLAT_PANELS.length - 1) {
      play("click");
      triggerBurst(FLAT_PANELS[currentIndex + 1].soundFx);
      setCurrentIndex((i) => i + 1);
    }
  }

  function prevPanel() {
    if (currentIndex > 0) {
      play("click");
      triggerBurst(FLAT_PANELS[currentIndex - 1].soundFx);
      setCurrentIndex((i) => i - 1);
    }
  }

  function jumpToPanel(idx: number) {
    play("click");
    triggerBurst(FLAT_PANELS[idx].soundFx);
    setCurrentIndex(idx);
    setCommandOpen(false);
  }

  function triggerBurst(text: string) {
    setBurstActive(text);
    setTimeout(() => setBurstActive(null), 900);
  }

  // Touch Swipe handlers
  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.targetTouches[0].clientX;
  }

  function handleTouchMove(e: React.TouchEvent) {
    touchEndX.current = e.targetTouches[0].clientX;
  }

  function handleTouchEnd() {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextPanel();
    } else if (isRightSwipe) {
      prevPanel();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  }

  // Run Swarm Diagnostics simulation
  function runDiagnostics(genre: string) {
    setSelectedGenre(genre);
    setDiagnosticRunning(true);
    play("click");
    setDiagnosticLog([`[HOUSE] Opening the desk for a ${genre} manuscript...`]);

    setTimeout(() => {
      setDiagnosticLog((prev) => [
        ...prev,
        `[FENNICK] The reader file is cut and ready to hand across.`,
      ]);
    }, 400);

    setTimeout(() => {
      setDiagnosticLog((prev) => [
        ...prev,
        `[NYXA] The welcome letters are drafted. You still approve the voice.`,
      ]);
    }, 800);

    setTimeout(() => {
      setDiagnosticLog((prev) => [
        ...prev,
        `[BRAMWELL] The retail week is marked. Categories wait for your yes.`,
        `[HOUSE] The letters, the file, and the launch week are marked. The first three founding authors can take this desk.`,
      ]);
      play("success");
      setDiagnosticRunning(false);
    }, 1300);
  }

  return (
    <div
      className="ls-comic-os"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ paddingBottom: 60 }}
    >
      {/* =========================================================================
          1. TOP DC COMIC ISSUE MASTHEAD & OS BAR
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginTop: 16, marginBottom: 20 }}>
        {/* Daily Premiere Live Festival Alert Marquee */}
        <div
          style={{
            marginBottom: 14,
            padding: "10px 18px",
            backgroundColor: "rgba(3, 9, 22, 0.95)",
            color: "#ffffff",
            border: "1.5px solid #ff8800",
            borderRadius: 14,
            boxShadow: "0 0 25px rgba(255, 136, 0, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                backgroundColor: "#ffaa00",
                color: "#000000",
                fontFamily: "var(--font-comic-title)",
                fontSize: "1rem",
                padding: "2px 10px",
                borderRadius: 4,
                border: "1px solid #ffdd44",
                fontWeight: 900,
                boxShadow: "0 0 12px rgba(255, 170, 0, 0.6)",
              }}
            >
              ● LIVE TONIGHT
            </span>
            <span style={{ fontWeight: 800, fontSize: "0.98rem", color: "#f0fdff" }}>
              The Daily Premiere: Sovereign Desk for Indie Authors — New guest, live reading, Q&amp;A, and author syndicates every night!
            </span>
          </div>

          <Link
            href="/#premiere"
            className="ls-btn ls-btn-amber"
            style={{ padding: "6px 16px", fontSize: "0.95rem" }}
          >
            Enter Daily Premiere Stage →
          </Link>
        </div>

        <div
          className="dc-sheet dc-mast"
          style={{
            backgroundColor: "rgba(2, 7, 18, 0.94)",
            border: "1.5px solid rgba(0, 240, 255, 0.4)",
            borderRadius: 16,
            padding: "16px 20px",
            boxShadow: "0 0 35px rgba(0, 240, 255, 0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            backgroundImage: "radial-gradient(circle, rgba(0, 240, 255, 0.15) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          {/* Left: DC Corner Issue Box & Issue Title */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div className="dc-corner-box" style={{ minWidth: 68, backgroundColor: "rgba(0, 240, 255, 0.08)", border: "1px solid rgba(0, 240, 255, 0.35)", borderRadius: 10, padding: 4 }}>
              <span className="dc-logo" style={{ color: "#00f0ff", fontWeight: 900 }}>GRID / SAGA</span>
              <div
                style={{
                  position: "relative",
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  overflow: "hidden",
                  margin: "3px auto",
                  border: "2px solid #00f0ff",
                  boxShadow: "0 0 10px rgba(0, 240, 255, 0.5)",
                }}
              >
                <Image
                  src="/stories/izno.jpg"
                  alt="President Izno"
                  fill
                  unoptimized
                  sizes="38px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <span className="dc-issue" style={{ color: "#ffaa00", fontWeight: 800 }}>#{current.sagaIndex + 1}</span>
              <span className="dc-price" style={{ color: "#7dd3fc" }}>FREE · 100%</span>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    backgroundColor: "rgba(0, 240, 255, 0.15)",
                    color: "#00f0ff",
                    fontFamily: "var(--font-comic-title)",
                    fontSize: "0.95rem",
                    padding: "2px 8px",
                    borderRadius: 4,
                    border: "1px solid #00f0ff",
                    letterSpacing: "0.05em",
                    boxShadow: "0 0 10px rgba(0, 240, 255, 0.3)",
                  }}
                >
                  ALL-STAR AUTHOR LEGION
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "#7dd3fc" }}>
                  PANEL {currentIndex + 1} OF 56
                </span>
              </div>
              <h1
                style={{
                  fontSize: "1.85rem",
                  marginTop: 4,
                  marginBottom: 0,
                  color: "#ffffff",
                  textShadow: "0 0 15px rgba(0, 240, 255, 0.8), 0 0 30px rgba(0, 240, 255, 0.4)",
                }}
              >
                {houseVoice(current.sagaNumber)}: {houseVoice(current.sagaTitle)}
              </h1>
            </div>
          </div>

          {/* Right: Comic Code Authority Seal & Tactile Mode Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            {/* View Mode Selector */}
            <div className="dc-modebar" style={{ backgroundColor: "rgba(0, 0, 0, 0.6)", padding: 4, borderRadius: 8, border: "1px solid rgba(0, 240, 255, 0.25)" }}>
              <button
                onClick={() => {
                  setViewMode("cinema");
                  play("click");
                }}
                style={{
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1rem",
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: viewMode === "cinema" ? "1px solid #00f0ff" : "1px solid transparent",
                  backgroundColor: viewMode === "cinema" ? "#00f0ff" : "transparent",
                  color: viewMode === "cinema" ? "#000000" : "#7dd3fc",
                  cursor: "pointer",
                  fontWeight: viewMode === "cinema" ? 800 : 500,
                  boxShadow: viewMode === "cinema" ? "0 0 15px rgba(0, 240, 255, 0.6)" : "none",
                }}
              >
                🎬 Cinema Video
              </button>
              <button
                onClick={() => {
                  setViewMode("spread");
                  play("click");
                }}
                style={{
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1rem",
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: viewMode === "spread" ? "1px solid #00f0ff" : "1px solid transparent",
                  backgroundColor: viewMode === "spread" ? "#00f0ff" : "transparent",
                  color: viewMode === "spread" ? "#000000" : "#7dd3fc",
                  cursor: "pointer",
                  fontWeight: viewMode === "spread" ? 800 : 500,
                  boxShadow: viewMode === "spread" ? "0 0 15px rgba(0, 240, 255, 0.6)" : "none",
                }}
              >
                📖 Comic Spread
              </button>
              <button
                onClick={() => {
                  setViewMode("gallery");
                  play("click");
                }}
                style={{
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1rem",
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: viewMode === "gallery" ? "1px solid #00f0ff" : "1px solid transparent",
                  backgroundColor: viewMode === "gallery" ? "#00f0ff" : "transparent",
                  color: viewMode === "gallery" ? "#000000" : "#7dd3fc",
                  cursor: "pointer",
                  fontWeight: viewMode === "gallery" ? 800 : 500,
                  boxShadow: viewMode === "gallery" ? "0 0 15px rgba(0, 240, 255, 0.6)" : "none",
                }}
              >
                🖼️ 56-Panel Gallery
              </button>
              <button
                onClick={() => {
                  setViewMode("terminal");
                  play("click");
                }}
                style={{
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1rem",
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: viewMode === "terminal" ? "1px solid #00f0ff" : "1px solid transparent",
                  backgroundColor: viewMode === "terminal" ? "#00f0ff" : "transparent",
                  color: viewMode === "terminal" ? "#000000" : "#7dd3fc",
                  cursor: "pointer",
                  fontWeight: viewMode === "terminal" ? 800 : 500,
                  boxShadow: viewMode === "terminal" ? "0 0 15px rgba(0, 240, 255, 0.6)" : "none",
                }}
              >
                House Desk
              </button>
            </div>

            {/* Comic Theme Toggle */}
            <ComicThemeToggle />

            {/* Sound FX Toggle */}
            <button
              onClick={toggleMute}
              title={muted ? "Unmute comic sounds" : "Mute comic sounds"}
              style={{
                fontFamily: "var(--font-comic-title)",
                fontSize: "1.05rem",
                padding: "8px 14px",
                borderRadius: 10,
                border: muted ? "1px solid rgba(0, 240, 255, 0.2)" : "1px solid #00f0ff",
                backgroundColor: muted ? "rgba(2, 6, 17, 0.6)" : "rgba(0, 240, 255, 0.15)",
                color: muted ? "#64748b" : "#00f0ff",
                cursor: "pointer",
                boxShadow: muted ? "none" : "0 0 15px rgba(0, 240, 255, 0.4)",
              }}
            >
              {muted ? "🔇 SFX OFF" : "🔊 SFX ON"}
            </button>

            {/* Tactical Command Palette Button */}
            <button
              onClick={() => {
                setCommandOpen(true);
                play("click");
              }}
              style={{
                fontFamily: "var(--font-comic-title)",
                fontSize: "1.05rem",
                padding: "8px 14px",
                borderRadius: 10,
                border: "1px solid #ff8800",
                background: "linear-gradient(135deg, #ffaa00 0%, #ff5500 100%)",
                color: "#000000",
                fontWeight: 900,
                cursor: "pointer",
                boxShadow: "0 0 20px rgba(255, 136, 0, 0.65)",
              }}
            >
              ⚡ GRID OS (⌘K)
            </button>

            {/* Comics Code Authority Seal */}
            <div className="dc-code-seal" style={{ border: "1px solid rgba(0, 240, 255, 0.4)", backgroundColor: "rgba(0, 240, 255, 0.08)", color: "#00f0ff", borderRadius: 8, padding: "4px 8px" }}>
              <span className="seal-top" style={{ color: "#7dd3fc" }}>APPROVED BY THE</span>
              <span className="seal-star" style={{ color: "#00f0ff", textShadow: "0 0 8px #00f0ff" }}>★ ★ ★</span>
              <span className="seal-bot" style={{ color: "#00f0ff" }}>LOYALTIES SOVEREIGN CODE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Landing Page Quick Navigation Ribbon: Author & Reader Ecosystem Hubs */}
      <section className="ls-wrap" style={{ marginTop: -10, marginBottom: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            padding: "10px 18px",
            backgroundColor: "rgba(2, 7, 18, 0.92)",
            border: "1px solid rgba(0, 240, 255, 0.3)",
            borderRadius: 16,
            boxShadow: "0 0 25px rgba(0, 240, 255, 0.15)",
            backgroundImage: "radial-gradient(circle, rgba(0, 240, 255, 0.1) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: "var(--font-comic-title)",
                fontSize: "0.95rem",
                padding: "3px 8px",
                borderRadius: 4,
                backgroundColor: "rgba(0, 240, 255, 0.15)",
                border: "1px solid #00f0ff",
                color: "#00f0ff",
                boxShadow: "0 0 10px rgba(0, 240, 255, 0.4)",
                letterSpacing: "0.04em",
              }}
            >
              ★ HUBS MENU
            </span>
            <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "#7dd3fc" }}>
              Author &amp; Reader Ecosystem:
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            {festivalsEnabled() && (
              <Link
                href="/festivals"
                className="ls-btn ls-btn-amber"
                style={{ padding: "6px 12px", fontSize: "0.9rem" }}
              >
                🎙️ Live · Events
              </Link>
            )}
            {bookBankEnabled() && (
              <Link
                href="/library"
                className="ls-btn"
                style={{ padding: "6px 12px", fontSize: "0.9rem" }}
              >
                📚 Your Library
              </Link>
            )}
            {directoryEnabled() && (
              <Link
                href="/directory"
                className="ls-btn ls-btn-ghost"
                style={{ padding: "6px 12px", fontSize: "0.9rem" }}
              >
                👥 Author Directory
              </Link>
            )}
            {linkerEnabled() && (
              <Link
                href="/linker"
                className="ls-btn ls-btn-amber"
                style={{
                  padding: "6px 12px",
                  fontSize: "0.9rem",
                }}
              >
                ⚡ Linker
              </Link>
            )}
            <Link
              href="/#premiere"
              className="ls-btn ls-btn-ghost"
              style={{ padding: "6px 12px", fontSize: "0.9rem" }}
            >
              📺 Daily Premiere
            </Link>
            <Link
              href="/library"
              className="ls-btn ls-btn-ghost"
              style={{ padding: "6px 12px", fontSize: "0.9rem" }}
            >
              🏛️ Bookstore
            </Link>
          </div>
        </div>
      </section>

      {/* Floating Onomatopoeia Pop effect */}
      {burstActive && (
        <div
          style={{
            position: "fixed",
            top: "22%",
            right: "8%",
            zIndex: 9999,
            pointerEvents: "none",
            animation: "burstPop 0.85s ease-out forwards",
          }}
        >
          <div className="dc-onomatopoeia" style={{ fontSize: "2.2rem", padding: "10px 24px" }}>
            {burstActive}
          </div>
        </div>
      )}

      {/* =========================================================================
          2. VIEW MODE 1: DC CINEMA VIDEO PLAYER
         ========================================================================= */}
      {viewMode === "cinema" && (
        <section className="ls-wrap">
          {/* Main Giant Comic Panel Frame */}
          <div
            className="dc-sheet"
            style={{
              backgroundColor: "rgba(2, 7, 18, 0.94)",
              border: "1.5px solid rgba(0, 240, 255, 0.35)",
              borderRadius: 20,
              padding: "24px 28px",
              boxShadow: "0 0 40px rgba(0, 240, 255, 0.2)",
              position: "relative",
              backgroundImage: "radial-gradient(circle, rgba(0, 240, 255, 0.08) 1.5px, transparent 1.5px)",
              backgroundSize: "16px 16px",
            }}
          >
            {/* Top Bar with Saga Kicker & Direct Page Link */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="ls-kicker" style={{ margin: 0, color: "#00f0ff", textShadow: "0 0 10px rgba(0, 240, 255, 0.5)" }}>
                  {houseVoice(current.sagaTag)}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-comic-body)",
                    fontWeight: 800,
                    fontSize: "0.95rem",
                    color: "#7dd3fc",
                  }}
                >
                  Panel {current.panelIndex + 1}/8 · {houseVoice(current.title)}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Link
                  href={`/sagas/${current.sagaSlug}`}
                  className="ls-btn ls-btn-ghost"
                  style={{ padding: "6px 16px", fontSize: "0.95rem" }}
                >
                  Open this issue →
                </Link>
              </div>
            </div>

            {/* Giant Comic Panel Layout (Grid: Artwork Left, Comic Speech/Narrative Right) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.1fr 0.9fr",
                gap: 28,
                alignItems: "center",
              }}
              className="dc-cinema-grid"
            >
              {/* Artwork Box with Comic Panel Border */}
              <div
                style={{
                  position: "relative",
                  borderRadius: 14,
                  border: "2px solid #00f0ff",
                  boxShadow: "0 0 25px rgba(0, 240, 255, 0.45)",
                  overflow: "hidden",
                  backgroundColor: "#000000",
                  aspectRatio: "1 / 1",
                  maxHeight: 520,
                  margin: "0 auto",
                  width: "100%",
                }}
              >
                <Image
                  src={`/stories/gallery/${current.filename}`}
                  alt={current.title}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 540px"
                  style={{ objectFit: "cover" }}
                />

                {/* Top-Right Sound Effect Starburst */}
                <button
                  onClick={() => {
                    play("click");
                    triggerBurst(current.soundFx);
                  }}
                  className="dc-onomatopoeia"
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    zIndex: 25,
                    backgroundColor: "#ff8800",
                    color: "#000000",
                    fontWeight: 900,
                    border: "1px solid #ffaa44",
                    boxShadow: "0 0 20px rgba(255, 136, 0, 0.7)",
                  }}
                >
                  {current.soundFx}
                </button>

                {/* Bottom Panel Title Ribbon */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: "rgba(2, 6, 17, 0.94)",
                    borderTop: "2px solid #00f0ff",
                    color: "#ffffff",
                    padding: "10px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-comic-title)", fontSize: "1.15rem", letterSpacing: "0.04em", color: "#ffffff" }}>
                    {houseVoice(current.title)}
                  </span>
                  <span style={{ fontFamily: "var(--font-comic-title)", color: "#00f0ff", fontSize: "0.95rem", textShadow: "0 0 8px #00f0ff" }}>
                    PANEL {current.panelIndex + 1}
                  </span>
                </div>
              </div>

              {/* Right Column: Comic Speech Balloon & Narrative Yellow Card */}
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {/* Character Dialogue Speech Balloon */}
                {current.speakerQuote && (
                  <div
                    className="dc-speech-bubble"
                    style={{
                      backgroundColor: "rgba(3, 10, 25, 0.95)",
                      border: "1.5px solid rgba(0, 240, 255, 0.4)",
                      boxShadow: "0 0 25px rgba(0, 240, 255, 0.25)",
                      color: "#ffffff",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      {current.speaker === "izno" ? (
                        <div
                          style={{
                            position: "relative",
                            width: 38,
                            height: 38,
                            borderRadius: "50%",
                            overflow: "hidden",
                            border: "2px solid #00f0ff",
                            flexShrink: 0,
                            boxShadow: "0 0 10px rgba(0, 240, 255, 0.6)",
                          }}
                        >
                          <Image
                            src="/stories/izno.jpg"
                            alt="President Izno"
                            fill
                            unoptimized
                            sizes="38px"
                            style={{ objectFit: "cover" }}
                          />
                        </div>
                      ) : (
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            backgroundColor:
                              current.speaker === "author"
                                ? "#ff8800"
                                : "#00f0ff",
                            color: "#000000",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "var(--font-comic-title)",
                            fontSize: "1.2rem",
                            fontWeight: 900,
                            border: "1px solid #ffffff",
                            boxShadow: current.speaker === "author" ? "0 0 10px rgba(255, 136, 0, 0.6)" : "0 0 10px rgba(0, 240, 255, 0.6)",
                            flexShrink: 0,
                          }}
                        >
                          {current.speaker[0].toUpperCase()}
                        </div>
                      )}

                      <span
                        className="speaker-tag"
                        style={{
                          margin: 0,
                          backgroundColor:
                            current.speaker === "author"
                              ? "#ff8800"
                              : "#00f0ff",
                          color: "#000000",
                          fontWeight: 900,
                          border: "1px solid #ffffff",
                          boxShadow: current.speaker === "author" ? "0 0 8px rgba(255, 136, 0, 0.5)" : "0 0 8px rgba(0, 240, 255, 0.5)",
                        }}
                      >
                        {current.speaker.toUpperCase()} SPEAKS:
                      </span>
                    </div>

                    <p style={{ fontSize: "1.12rem", fontStyle: "italic", margin: 0, color: "#f0fdff" }}>
                      &ldquo;{houseVoice(current.speakerQuote)}&rdquo;
                    </p>
                    <div className="dc-speech-tail" style={{ borderTopColor: "rgba(0, 240, 255, 0.4)" }} />
                    <div className="dc-speech-tail-inner" style={{ borderTopColor: "rgba(3, 10, 25, 0.95)" }} />
                  </div>
                )}

                {/* Classic DC Yellow Narrative Caption Box */}
                <div
                  className="dc-caption-box"
                  style={{
                    backgroundColor: "rgba(2, 7, 18, 0.95)",
                    border: "1.5px solid rgba(255, 136, 0, 0.45)",
                    boxShadow: "0 0 25px rgba(255, 136, 0, 0.2)",
                    color: "#ffffff",
                  }}
                >
                  <div className="dc-caption-header" style={{ color: "#ffaa44", fontWeight: 800 }}>
                    <span>★ NARRATOR:</span>
                    <span style={{ color: "#00f0ff" }}>{current.sagaNumber}</span>
                  </div>
                  <p style={{ fontSize: "1.05rem", margin: 0, color: "#e0f2fe" }}>
                    {houseVoice(current.prose)}
                  </p>
                </div>

                {/* Swarm Solution Callout (The Countermeasure) */}
                {current.swarmSolution && (
                  <div
                    className="dc-house-desk"
                    style={{
                      backgroundColor: "rgba(2, 9, 24, 0.95)",
                      border: "1.5px solid rgba(0, 240, 255, 0.45)",
                      boxShadow: "0 0 25px rgba(0, 240, 255, 0.2)",
                      color: "#ffffff",
                    }}
                  >
                    <div className="dc-caption-header" style={{ color: "#00f0ff", fontWeight: 800 }}>
                      <span>★ HOUSE DESK</span>
                    </div>
                    <p style={{ color: "#f0fdff" }}>{houseVoice(current.swarmSolution)}</p>
                  </div>
                )}
              </div>
            </div>

            {/* =========================================================================
                SCRUBBER TIMELINE & CINEMA PLAYBACK CONTROLS
               ========================================================================= */}
            <div
              style={{
                marginTop: 28,
                paddingTop: 20,
                borderTop: "1.5px solid rgba(0, 240, 255, 0.25)",
              }}
            >
              {/* Scrubber Bar (56 Panels) */}
              <label className="dc-scrub-range" style={{ color: "#7dd3fc", fontWeight: 800 }}>
                Panel {currentIndex + 1} of 56
                <input
                  type="range"
                  min={0}
                  max={FLAT_PANELS.length - 1}
                  value={currentIndex}
                  aria-label="Panel"
                  onChange={(event) => jumpToPanel(Number(event.target.value))}
                  style={{ width: "100%", minHeight: 48, accentColor: "#00f0ff" }}
                />
              </label>
              <div className="dc-scrubber">
                {FLAT_PANELS.map((p, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isPast = idx < currentIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => jumpToPanel(idx)}
                      title={`Jump to Panel ${idx + 1}: ${p.title} (${p.sagaTitle})`}
                      style={{
                        flex: 1,
                        height: isCurrent ? 24 : 14,
                        backgroundColor: isCurrent
                          ? "#ff8800"
                          : isPast
                          ? "#00f0ff"
                          : "rgba(0, 240, 255, 0.18)",
                        border: isCurrent ? "1.5px solid #ffaa44" : "1px solid rgba(0, 240, 255, 0.3)",
                        borderRadius: 3,
                        cursor: "pointer",
                        transition: "all 0.1s ease",
                        transform: isCurrent ? "scaleY(1.3)" : "none",
                        boxShadow: isCurrent ? "0 0 12px #ff8800" : isPast ? "0 0 6px rgba(0, 240, 255, 0.4)" : "none",
                      }}
                    />
                  );
                })}
              </div>

              {/* Playback Button Controls */}
              <div className="dc-transport">
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <button
                    onClick={prevPanel}
                    disabled={currentIndex === 0}
                    className="ls-btn ls-btn-ghost"
                    style={{ padding: "8px 16px", opacity: currentIndex === 0 ? 0.4 : 1 }}
                  >
                    ← Previous
                  </button>

                  <button
                    onClick={() => {
                      setIsPlaying((p) => !p);
                      play("click");
                    }}
                    className="ls-btn"
                    style={{
                      padding: "8px 20px",
                      backgroundColor: isPlaying ? "#ff8800" : "#00f0ff",
                      color: "#000000",
                      fontWeight: 900,
                      border: isPlaying ? "1px solid #ffaa44" : "1px solid #00f0ff",
                      boxShadow: isPlaying ? "0 0 20px rgba(255, 136, 0, 0.7)" : "0 0 20px rgba(0, 240, 255, 0.7)",
                    }}
                  >
                    {isPlaying ? "⏸ Pause Cinema" : "▶ Auto-Play Comic"}
                  </button>

                  <button
                    onClick={nextPanel}
                    disabled={currentIndex === FLAT_PANELS.length - 1}
                    className="ls-btn ls-btn-amber"
                    style={{
                      padding: "8px 16px",
                      opacity: currentIndex === FLAT_PANELS.length - 1 ? 0.4 : 1,
                    }}
                  >
                    Next Panel →
                  </button>
                </div>

                {/* Speed Toggle */}
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-comic-title)",
                      fontSize: "0.95rem",
                      color: "#7dd3fc",
                    }}
                  >
                    CINEMA SPEED:
                  </span>
                  {[
                    { label: "3s", ms: 3000 },
                    { label: "5s", ms: 5000 },
                    { label: "8s", ms: 8000 },
                  ].map((s) => (
                    <button
                      key={s.ms}
                      onClick={() => {
                        setSpeed(s.ms);
                        play("click");
                      }}
                      style={{
                        fontFamily: "var(--font-comic-title)",
                        fontSize: "0.95rem",
                        padding: "4px 10px",
                        borderRadius: 6,
                        border: speed === s.ms ? "1px solid #00f0ff" : "1px solid rgba(0, 240, 255, 0.25)",
                        backgroundColor: speed === s.ms ? "#00f0ff" : "rgba(2, 6, 17, 0.6)",
                        color: speed === s.ms ? "#000000" : "#7dd3fc",
                        fontWeight: speed === s.ms ? 900 : 500,
                        boxShadow: speed === s.ms ? "0 0 12px rgba(0, 240, 255, 0.6)" : "none",
                        cursor: "pointer",
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          3. VIEW MODE 2: DC MULTI-PANEL COMIC SPREAD (Authentic Graphic Novel Pages)
         ========================================================================= */}
      {viewMode === "spread" && (
        <section className="ls-wrap">
          {/* Saga Switcher Tabs */}
          <div
            className="dc-issue-tabs"
            style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8 }}
          >
            {SAGAS.map((saga, sIdx) => {
              const isActive = sIdx === activeSagaSpread;
              const sagaSlug = saga.id || `saga-${sIdx + 1}`;
              return (
                <button
                  key={sagaSlug}
                  onClick={() => {
                    setActiveSagaSpread(sIdx);
                    setCurrentIndex(sIdx * 8);
                    play("click");
                  }}
                  style={{
                    fontFamily: "var(--font-comic-title)",
                    fontSize: "1.1rem",
                    padding: "8px 16px",
                    borderRadius: 10,
                    border: isActive ? "1.5px solid #00f0ff" : "1px solid rgba(0, 240, 255, 0.25)",
                    backgroundColor: isActive ? "#00f0ff" : "rgba(2, 7, 18, 0.85)",
                    color: isActive ? "#000000" : "#7dd3fc",
                    boxShadow: isActive ? "0 0 20px rgba(0, 240, 255, 0.6)" : "none",
                    fontWeight: isActive ? 900 : 500,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  Issue #{sIdx + 1}: {saga.title}
                </button>
              );
            })}
          </div>

          {/* Active Saga Graphic Novel 8-Panel Spread */}
          {(() => {
            const currentSaga = SAGAS[activeSagaSpread];
            const panels = currentSaga.panels;

            return (
              <div className="dc-comic-page" style={{ backgroundColor: "rgba(2, 7, 18, 0.94)", border: "1.5px solid rgba(0, 240, 255, 0.35)", borderRadius: 20, padding: 24, boxShadow: "0 0 35px rgba(0, 240, 255, 0.2)" }}>
                {/* Comic Issue Masthead Top Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1.5px solid rgba(0, 240, 255, 0.25)",
                    paddingBottom: 12,
                    marginBottom: 20,
                  }}
                >
                  <div>
                    <span className="ls-kicker" style={{ margin: 0, color: "#00f0ff", textShadow: "0 0 8px #00f0ff" }}>
                      ISSUE #{activeSagaSpread + 1} · {currentSaga.tag}
                    </span>
                    <h2 style={{ fontSize: "2.4rem", marginTop: 4, marginBottom: 0, color: "#ffffff", textShadow: "0 0 15px rgba(0, 240, 255, 0.8)" }}>
                      {currentSaga.number}: {currentSaga.title}
                    </h2>
                    <p style={{ fontStyle: "italic", fontWeight: 700, color: "#7dd3fc", margin: 0 }}>
                      {currentSaga.subtitle}
                    </p>
                  </div>

                  <Link
                    href={`/sagas/${currentSaga.id || `saga-${activeSagaSpread + 1}`}`}
                    className="ls-btn ls-btn-amber"
                    style={{ padding: "8px 18px", fontSize: "1rem" }}
                  >
                    Forensic Breakdown →
                  </Link>
                </div>

                {/* DC Graphic Novel Asymmetric 4-Tier Grid */}
                <div className="dc-page-gutter">
                  {/* TIER 1: Massive Hero Splash Panel (Panel 1) */}
                  <div className="dc-panel dc-spread-hero" style={{ border: "2px solid #00f0ff", boxShadow: "0 0 25px rgba(0, 240, 255, 0.35)", borderRadius: 14, overflow: "hidden" }}>
                    <div style={{ position: "relative", minHeight: 320 }}>
                      <Image
                        src={`/stories/gallery/${panels[0].filename}`}
                        alt={panels[0].title}
                        fill
                        unoptimized
                        sizes="(max-width: 900px) 100vw, 600px"
                        style={{ objectFit: "cover" }}
                      />
                      <span className="dc-panel-badge" style={{ backgroundColor: "#00f0ff", color: "#000000", fontWeight: 900 }}>SPLASH PANEL 1</span>
                    </div>

                    <div
                      style={{
                        padding: 24,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        backgroundColor: "rgba(2, 7, 18, 0.96)",
                        borderLeft: "2px solid #00f0ff",
                      }}
                    >
                      <h3 style={{ fontSize: "1.6rem", color: "#00f0ff", textShadow: "0 0 10px #00f0ff" }}>{panels[0].title}</h3>
                      <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "#e0f2fe", marginTop: 8 }}>
                        {panels[0].prose}
                      </p>
                    </div>
                  </div>

                  {/* TIER 2: Dual Action Battle Panels (Panels 2 & 3) */}
                  <div className="dc-spread-pair">
                    {[panels[1], panels[2]].map((p, pSubIdx) => (
                      <div key={p.filename} className="dc-panel" style={{ height: 320, border: "2px solid rgba(0, 240, 255, 0.4)", borderRadius: 12, overflow: "hidden", boxShadow: "0 0 20px rgba(0, 240, 255, 0.25)" }}>
                        <Image
                          src={`/stories/gallery/${p.filename}`}
                          alt={p.title}
                          fill
                          unoptimized
                          sizes="(max-width: 900px) 100vw, 500px"
                          style={{ objectFit: "cover" }}
                        />
                        <span className="dc-panel-badge" style={{ backgroundColor: "#00f0ff", color: "#000000", fontWeight: 900 }}>PANEL {pSubIdx + 2}</span>
                        <div className="dc-panel-caption" style={{ backgroundColor: "rgba(2, 6, 17, 0.95)", borderTop: "1.5px solid #00f0ff", color: "#ffffff" }}>
                          <strong style={{ color: "#00f0ff" }}>{p.title}:</strong> {p.prose}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* TIER 3: Panoramic Letterbox Panel (Panel 4) */}
                  <div
                    className="dc-panel"
                    style={{
                      height: 240,
                      position: "relative",
                      border: "2px solid #ff8800",
                      borderRadius: 12,
                      overflow: "hidden",
                      boxShadow: "0 0 25px rgba(255, 136, 0, 0.35)",
                    }}
                  >
                    <Image
                      src={`/stories/gallery/${panels[3].filename}`}
                      alt={panels[3].title}
                      fill
                      unoptimized
                      sizes="100vw"
                      style={{ objectFit: "cover" }}
                    />
                    <span className="dc-panel-badge" style={{ backgroundColor: "#ff8800", color: "#000000", fontWeight: 900 }}>CRISIS LETTERBOX · PANEL 4</span>
                    <div
                      className="dc-panel-caption"
                      style={{
                        background: "rgba(255, 136, 0, 0.92)",
                        color: "#000000",
                        fontWeight: 800,
                        borderTop: "2px solid #ffaa44",
                      }}
                    >
                      <strong>{panels[3].title}:</strong> {panels[3].prose}
                    </div>
                  </div>

                  {/* TIER 4: The Swarm Strikes! (Panels 5, 6, 7, 8 in 4-Column Grid) */}
                  <div style={{ marginTop: 12 }}>
                    <div
                      style={{
                        backgroundColor: "rgba(0, 240, 255, 0.15)",
                        color: "#00f0ff",
                        fontFamily: "var(--font-comic-title)",
                        fontSize: "1.2rem",
                        padding: "6px 16px",
                        border: "1px solid #00f0ff",
                        borderRadius: "8px 8px 0 0",
                        display: "inline-block",
                        boxShadow: "0 0 12px rgba(0, 240, 255, 0.4)",
                      }}
                    >
                      ★ THE SOVEREIGN DESK · PANELS 5 TO 8
                    </div>

                    <div
                      className="dc-spread-quad"
                      style={{
                        backgroundColor: "rgba(2, 7, 18, 0.94)",
                        border: "1.5px solid rgba(0, 240, 255, 0.35)",
                        padding: 16,
                        borderRadius: "0 12px 12px 12px",
                        boxShadow: "0 0 25px rgba(0, 240, 255, 0.15)",
                      }}
                    >
                      {panels.slice(4).map((p, pSubIdx) => (
                        <div
                          key={p.filename}
                          className="dc-panel"
                          style={{ height: 260, backgroundColor: "#000000", border: "1px solid rgba(0, 240, 255, 0.3)", borderRadius: 10, overflow: "hidden" }}
                        >
                          <Image
                            src={`/stories/gallery/${p.filename}`}
                            alt={p.title}
                            fill
                            unoptimized
                            sizes="(max-width: 900px) 50vw, 300px"
                            style={{ objectFit: "cover" }}
                          />
                          <span className="dc-panel-badge" style={{ backgroundColor: "#00f0ff", color: "#000000", fontWeight: 900 }}>
                            PANEL {pSubIdx + 5}
                          </span>
                          <div
                            className="dc-panel-caption"
                            style={{
                              background: "rgba(2, 6, 17, 0.95)",
                              borderTop: "1.5px solid #00f0ff",
                              color: "#ffffff",
                              fontSize: "0.85rem",
                            }}
                          >
                            <strong style={{ color: "#00f0ff" }}>{p.title}</strong>
                            <p style={{ margin: "4px 0 0 0", color: "#e0f2fe" }}>{p.prose.slice(0, 85)}...</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Page Turn Controls */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 24,
                    paddingTop: 16,
                    borderTop: "3px solid #090d16",
                  }}
                >
                  <button
                    onClick={() => {
                      if (activeSagaSpread > 0) {
                        setActiveSagaSpread((s) => s - 1);
                        setCurrentIndex((activeSagaSpread - 1) * 8);
                        play("click");
                      }
                    }}
                    disabled={activeSagaSpread === 0}
                    className="ls-btn ls-btn-ghost"
                    style={{ opacity: activeSagaSpread === 0 ? 0.4 : 1 }}
                  >
                    ← Issue #{activeSagaSpread}: {activeSagaSpread > 0 ? SAGAS[activeSagaSpread - 1].title : ""}
                  </button>

                  <span style={{ fontFamily: "var(--font-comic-title)", fontSize: "1.2rem" }}>
                    ISSUE {activeSagaSpread + 1} OF 7 · GRAPHIC NOVEL SPREAD
                  </span>

                  <button
                    onClick={() => {
                      if (activeSagaSpread < SAGAS.length - 1) {
                        setActiveSagaSpread((s) => s + 1);
                        setCurrentIndex((activeSagaSpread + 1) * 8);
                        play("click");
                      }
                    }}
                    disabled={activeSagaSpread === SAGAS.length - 1}
                    className="ls-btn ls-btn-blue"
                    style={{ opacity: activeSagaSpread === SAGAS.length - 1 ? 0.4 : 1 }}
                  >
                    Issue #{activeSagaSpread + 2}: {activeSagaSpread < SAGAS.length - 1 ? SAGAS[activeSagaSpread + 1].title : ""} →
                  </button>
                </div>
              </div>
            );
          })()}
        </section>
      )}

      {/* =========================================================================
          VIEW MODE 3: ALL 56 BOOK AUTHOR SAGA PANELS (COMPLETE COMIC GALLERY)
         ========================================================================= */}
      {viewMode === "gallery" && (
        <section className="ls-wrap">
          <div
            style={{
              backgroundColor: "rgba(2, 7, 18, 0.94)",
              border: "1.5px solid rgba(0, 240, 255, 0.35)",
              borderRadius: 20,
              padding: "28px 32px",
              boxShadow: "0 0 40px rgba(0, 240, 255, 0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16,
                marginBottom: 28,
                borderBottom: "1.5px solid rgba(0, 240, 255, 0.25)",
                paddingBottom: 16,
              }}
            >
              <div>
                <span className="ls-kicker" style={{ color: "#00f0ff", textShadow: "0 0 8px #00f0ff" }}>ALL 56 SAGA PANELS</span>
                <h2 style={{ fontSize: "2.4rem", margin: "4px 0 0 0", color: "#ffffff", textShadow: "0 0 15px rgba(0, 240, 255, 0.8)" }}>
                  The 56-Panel Author Sovereignty Anthology
                </h2>
                <p style={{ fontWeight: 700, color: "#7dd3fc", margin: "4px 0 0 0" }}>
                  Every chapter and turning point illustrated across the 7 Sagas. Click any panel to jump into Cinema Auto-Play.
                </p>
              </div>

              <div className="dc-onomatopoeia" style={{ fontSize: "1.1rem", backgroundColor: "#ff8800", color: "#000000", fontWeight: 900, border: "1px solid #ffaa44", boxShadow: "0 0 20px rgba(255, 136, 0, 0.7)" }}>
                *56 UNIQUE PANELS*
              </div>
            </div>

            {/* Render all 7 Sagas */}
            <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
              {SAGAS.map((saga, sIdx) => {
                const sagaSlug = saga.id || `saga-${sIdx + 1}`;
                return (
                  <div
                    key={sagaSlug}
                    style={{
                      border: "1.5px solid rgba(0, 240, 255, 0.3)",
                      borderRadius: 16,
                      padding: 24,
                      backgroundColor: "rgba(3, 9, 22, 0.85)",
                      boxShadow: "0 0 25px rgba(0, 240, 255, 0.12)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 12,
                        marginBottom: 18,
                        borderBottom: "1px solid rgba(0, 240, 255, 0.2)",
                        paddingBottom: 12,
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span
                            style={{
                              backgroundColor: "rgba(0, 240, 255, 0.15)",
                              color: "#00f0ff",
                              fontFamily: "var(--font-comic-title)",
                              fontSize: "0.95rem",
                              padding: "2px 8px",
                              borderRadius: 4,
                              border: "1px solid #00f0ff",
                              boxShadow: "0 0 8px rgba(0, 240, 255, 0.4)",
                            }}
                          >
                            ISSUE #{sIdx + 1}
                          </span>
                          <span className="ls-mark" style={{ backgroundColor: "rgba(255, 136, 0, 0.2)", color: "#ffaa44", border: "1px solid rgba(255, 136, 0, 0.4)" }}>
                            {saga.tag}
                          </span>
                        </div>
                        <h3 style={{ fontSize: "1.7rem", margin: "6px 0 2px 0", color: "#ffffff", textShadow: "0 0 10px rgba(0, 240, 255, 0.7)" }}>
                          {saga.number}: {saga.title}
                        </h3>
                        <span style={{ fontSize: "0.95rem", color: "#7dd3fc", fontWeight: 700, fontStyle: "italic" }}>
                          {saga.subtitle}
                        </span>
                      </div>

                      <Link
                        href={`/sagas/${sagaSlug}`}
                        className="ls-btn ls-btn-ghost"
                        style={{ padding: "6px 16px", fontSize: "0.95rem" }}
                      >
                        Open this issue →
                      </Link>
                    </div>

                    {/* 8 Panels Grid for this Saga */}
                    <div className="dc-gallery-grid">
                      {saga.panels.map((p, pIdx) => {
                        const globalIdx = sIdx * 8 + pIdx;
                        return (
                          <div
                            key={p.filename}
                            onClick={() => {
                              jumpToPanel(globalIdx);
                              setViewMode("cinema");
                            }}
                            className="dc-panel"
                            style={{
                              cursor: "pointer",
                              height: 290,
                              backgroundColor: "#000000",
                              border: "1px solid rgba(0, 240, 255, 0.35)",
                              borderRadius: 10,
                              overflow: "hidden",
                              boxShadow: "0 0 15px rgba(0, 240, 255, 0.15)",
                            }}
                            title={`Click to play Panel ${globalIdx + 1}: ${p.title} in Cinema Mode`}
                          >
                            <Image
                              src={`/stories/gallery/${p.filename}`}
                              alt={p.title}
                              fill
                              unoptimized
                              sizes="(max-width: 768px) 100vw, 260px"
                              style={{ objectFit: "cover" }}
                            />
                            <span
                              className="dc-panel-badge"
                              style={{
                                backgroundColor: "#00f0ff",
                                color: "#000000",
                                fontWeight: 900,
                                fontSize: "0.85rem",
                              }}
                            >
                              #{globalIdx + 1}
                            </span>

                            <div
                              className="dc-panel-caption"
                              style={{
                                fontSize: "0.82rem",
                                padding: "8px 10px",
                                backgroundColor: "rgba(2, 6, 17, 0.95)",
                                borderTop: "1px solid #00f0ff",
                                color: "#ffffff",
                              }}
                            >
                              <strong style={{ color: "#00f0ff" }}>{p.title}</strong>
                              <p style={{ margin: "2px 0 0 0", color: "#e0f2fe", fontSize: "0.78rem" }}>
                                {p.prose.slice(0, 68)}...
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {viewMode === "terminal" && (
        <section className="ls-wrap">
          <div
            style={{
              backgroundColor: "rgba(2, 7, 18, 0.94)",
              border: "1.5px solid rgba(0, 240, 255, 0.35)",
              borderRadius: 20,
              padding: "28px",
              boxShadow: "0 0 35px rgba(0, 240, 255, 0.2)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <span className="ls-kicker" style={{ backgroundColor: "rgba(0, 240, 255, 0.15)", borderColor: "#00f0ff", color: "#00f0ff", boxShadow: "0 0 10px rgba(0, 240, 255, 0.4)" }}>
                  THE SOVEREIGN DESK
                </span>
                <h2 style={{ fontSize: "2.2rem", marginTop: 4, marginBottom: 0, color: "#ffffff", textShadow: "0 0 15px rgba(0, 240, 255, 0.8)" }}>
                  Six offices for the founding three
                </h2>
                <p style={{ fontWeight: 700, color: "#7dd3fc" }}>
                  Real-time telemetry and countermeasure protocols for book authors.
                </p>
              </div>

              <div className="dc-onomatopoeia" style={{ backgroundColor: "#ff8800", color: "#000000", fontWeight: 900, border: "1px solid #ffaa44", boxShadow: "0 0 15px rgba(255, 136, 0, 0.6)" }}>
                *100% OPERATIONAL*
              </div>
            </div>

            {/* The 6 Agents Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: 18,
                marginBottom: 28,
              }}
            >
              {[
                {
                  name: "Fennick",
                  title: "The Courier",
                  jurisdiction: "BookFunnel & Magnet Delivery",
                  power: "99.8%",
                  latency: "18ms",
                  color: "#00f0ff",
                  action: "Deliver EPUB/PDF to Kindle with 0 friction",
                },
                {
                  name: "Nyxa",
                  title: "The Letter-Hall",
                  jurisdiction: "MailerLite Drip Campaigns",
                  power: "100%",
                  latency: "42ms",
                  color: "#38bdf8",
                  action: "Purge ghost lists and automate 54% open-rate sequences",
                },
                {
                  name: "Bramwell",
                  title: "The Herald",
                  jurisdiction: "Kindle KDP & Telegram Feeds",
                  power: "98.4%",
                  latency: "250ms",
                  color: "#ff8800",
                  action: "Bypass congested categories to capture Amazon page 1",
                },
                {
                  name: "Ottoline",
                  title: "The Analyst",
                  jurisdiction: "ARC Screening & Review Legion",
                  power: "96.5%",
                  latency: "80ms",
                  color: "#00f0ff",
                  action: "Screen advance readers. A review is never bought.",
                },
                {
                  name: "Thessaly",
                  title: "The Scribe",
                  jurisdiction: "Blurb & Email Copy Engine",
                  power: "99.1%",
                  latency: "95ms",
                  color: "#ffaa00",
                  action: "Synthesize high-conversion back-cover blurb copy",
                },
                {
                  name: "Corvinus",
                  title: "The Strategist",
                  jurisdiction: "Niche Discovery & Royalties",
                  power: "97.9%",
                  latency: "120ms",
                  color: "#0284c7",
                  action: "Protect 100% direct payments via Razorpay & PayPal",
                },
              ].map((agent) => (
                <div
                  key={agent.name}
                  style={{
                    backgroundColor: "rgba(3, 9, 24, 0.92)",
                    border: "1.5px solid rgba(0, 240, 255, 0.35)",
                    borderRadius: 14,
                    padding: 18,
                    boxShadow: "0 0 20px rgba(0, 240, 255, 0.15)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 8,
                          backgroundColor: agent.color,
                          color: "#000000",
                          fontFamily: "var(--font-comic-title)",
                          fontSize: "1.2rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          border: "1.5px solid #ffffff",
                          boxShadow: `0 0 10px ${agent.color}`,
                        }}
                      >
                        {agent.name[0]}
                      </div>
                      <div>
                        <h4 style={{ margin: 0, fontSize: "1.2rem", color: "#ffffff" }}>{agent.name}</h4>
                        <span style={{ fontSize: "0.8rem", fontWeight: 800, color: agent.color }}>
                          {agent.title}
                        </span>
                      </div>
                    </div>

                    <span
                      style={{
                        backgroundColor: "rgba(0, 240, 255, 0.1)",
                        color: "#00f0ff",
                        border: "1px solid rgba(0, 240, 255, 0.4)",
                        padding: "2px 8px",
                        borderRadius: 999,
                        fontSize: "0.78rem",
                        fontWeight: 800,
                        boxShadow: "0 0 10px rgba(0, 240, 255, 0.2)",
                      }}
                    >
                      ● {agent.power} POWER
                    </span>
                  </div>

                  <p style={{ fontSize: "0.92rem", fontWeight: 600, marginBlock: 12, color: "#cbd5e1" }}>
                    {agent.action}
                  </p>

                  <div
                    style={{
                      borderTop: "1px solid rgba(0, 240, 255, 0.15)",
                      paddingTop: 8,
                      fontSize: "0.8rem",
                      color: "#64748b",
                      fontWeight: 700,
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ color: "rgba(0, 240, 255, 0.7)" }}>Domain: {agent.jurisdiction}</span>
                    <span style={{ color: "#ff8800" }}>Sync: {agent.latency}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Swarm Live Diagnostic Simulator */}
            <div
              style={{
                backgroundColor: "#010612",
                border: "2px solid rgba(0, 240, 255, 0.4)",
                borderRadius: 14,
                padding: 20,
                color: "#00f0ff",
                fontFamily: "monospace",
                boxShadow: "0 0 30px rgba(0, 240, 255, 0.2)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ color: "#00f0ff", fontWeight: 900, fontFamily: "var(--font-comic-title)", fontSize: "1.1rem", textShadow: "0 0 10px rgba(0,240,255,0.5)" }}>
                  TRY THE DESK ON A GENRE
                </span>
                <span style={{ color: "#ff8800", fontSize: "0.85rem", fontWeight: 800, textShadow: "0 0 8px rgba(255,136,0,0.5)" }}>STATUS: LISTENING</span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                {["Dark Fantasy", "Cyberpunk", "Romance", "LitRPG", "Sci-Fi", "Psychological Thriller"].map((genre) => (
                  <button
                    key={genre}
                    onClick={() => runDiagnostics(genre)}
                    disabled={diagnosticRunning}
                    style={{
                      fontFamily: "var(--font-comic-title)",
                      fontSize: "0.95rem",
                      padding: "6px 14px",
                      borderRadius: 6,
                      border: "1.5px solid #00f0ff",
                      backgroundColor: selectedGenre === genre ? "#00f0ff" : "rgba(0, 240, 255, 0.08)",
                      color: selectedGenre === genre ? "#000000" : "#00f0ff",
                      boxShadow: selectedGenre === genre ? "0 0 15px rgba(0,240,255,0.6)" : "none",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    Run {genre} Ping
                  </button>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: "#000000",
                  padding: 14,
                  borderRadius: 8,
                  border: "1px solid rgba(0, 240, 255, 0.25)",
                  minHeight: 110,
                  fontSize: "0.9rem",
                  lineHeight: 1.5,
                }}
              >
                {diagnosticLog.length === 0 ? (
                  <span style={{ color: "#64748b" }}>
                    Pick a genre. The house shows how the letters, the file, and the launch week would be set.
                  </span>
                ) : (
                  diagnosticLog.map((line, idx) => (
                    <div key={idx} style={{ color: line.includes("COMPLETE") ? "#ff8800" : "#00f0ff", textShadow: line.includes("COMPLETE") ? "0 0 8px rgba(255,136,0,0.5)" : "none" }}>
                      {line}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          5. INTERACTIVE STORY WAYPOINTS (THE HERO TOYS)
         ========================================================================= */}

      {/* WAYPOINT 1 (Panels 12 to 24): The Hall of Justice / Secret Identity Dossier */}
      {currentIndex >= 12 && currentIndex <= 24 && (
        <section className="ls-wrap" style={{ marginTop: 32 }}>
          <div
            style={{
              backgroundColor: "rgba(2, 7, 18, 0.94)",
              border: "1.5px solid rgba(0, 240, 255, 0.35)",
              borderRadius: 18,
              padding: "28px 32px",
              boxShadow: "0 0 35px rgba(0, 240, 255, 0.2)",
              color: "#ffffff",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <span className="ls-kicker" style={{ color: "#00f0ff", textShadow: "0 0 8px #00f0ff" }}>SOVEREIGN IDENTITY REGISTRATION</span>
                <h3 style={{ fontSize: "1.8rem", marginTop: 4, marginBottom: 6, color: "#ffffff", textShadow: "0 0 12px rgba(0, 240, 255, 0.7)" }}>
                  Join the Author Sovereign Dossier
                </h3>
                <p style={{ fontWeight: 700, color: "#7dd3fc", maxWidth: "65ch" }}>
                  The first three founding authors leave a name. The house writes back about the letters, the file, and the launch desk.
                </p>
              </div>

              <div className="dc-corner-box" style={{ backgroundColor: "rgba(0, 240, 255, 0.08)", border: "1px solid rgba(0, 240, 255, 0.35)", borderRadius: 10, padding: 6 }}>
                <span className="dc-logo" style={{ color: "#00f0ff" }}>DOSSIER</span>
                <span className="dc-issue" style={{ color: "#ffaa44" }}>#AUTH</span>
                <span className="dc-price" style={{ color: "#7dd3fc" }}>SECURE</span>
              </div>
            </div>

            {dossierClaimed ? (
              <div
                style={{
                  marginTop: 20,
                  padding: 16,
                  backgroundColor: "rgba(0, 240, 255, 0.12)",
                  border: "1.5px solid #00f0ff",
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "0 0 20px rgba(0, 240, 255, 0.3)",
                }}
              >
                <div>
                  <h4 style={{ margin: 0, color: "#00f0ff", fontSize: "1.2rem", textShadow: "0 0 8px #00f0ff" }}>
                    ★ AUTHOR IDENTITY REGISTERED: {penName || authorName || authorEmail}
                  </h4>
                  <p style={{ margin: 0, color: "#e0f2fe", fontSize: "0.9rem", fontWeight: 700 }}>
                    Holographic Access Token: #LOYAL-2026-X. Welcome to author sovereignty!
                  </p>
                </div>
                <div className="dc-onomatopoeia" style={{ backgroundColor: "#00f0ff", color: "#000000", fontWeight: 900, border: "1px solid #ffffff", boxShadow: "0 0 15px rgba(0, 240, 255, 0.6)" }}>*REGISTERED!*</div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!authorEmail) return;
                  setDossierClaimed(true);
                  play("success");
                  triggerBurst("*REGISTERED!*");
                }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr)) auto",
                  gap: 12,
                  marginTop: 20,
                  alignItems: "center",
                }}
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 10,
                    border: "1px solid rgba(0, 240, 255, 0.35)",
                    backgroundColor: "rgba(2, 6, 17, 0.9)",
                    color: "#ffffff",
                    fontFamily: "var(--font-comic-body)",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                  }}
                />
                <input
                  type="text"
                  placeholder="Pen Name / Alias"
                  value={penName}
                  onChange={(e) => setPenName(e.target.value)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 10,
                    border: "1px solid rgba(0, 240, 255, 0.35)",
                    backgroundColor: "rgba(2, 6, 17, 0.9)",
                    color: "#ffffff",
                    fontFamily: "var(--font-comic-body)",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                  }}
                />
                <input
                  type="email"
                  required
                  placeholder="Author Dispatch Email *"
                  value={authorEmail}
                  onChange={(e) => setAuthorEmail(e.target.value)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 10,
                    border: "1px solid rgba(0, 240, 255, 0.35)",
                    backgroundColor: "rgba(2, 6, 17, 0.9)",
                    color: "#ffffff",
                    fontFamily: "var(--font-comic-body)",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                  }}
                />
                <button type="submit" className="ls-btn" style={{ height: "100%" }}>
                  Claim Access Token →
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* WAYPOINT 2 (Panels 44 to 56): The Climax, Royalties Vault & Store */}
      {currentIndex >= 44 && (
        <section className="ls-wrap" style={{ marginTop: 36 }}>
          <div
            style={{
              backgroundColor: "rgba(2, 7, 18, 0.94)",
              border: "1.5px solid rgba(0, 240, 255, 0.35)",
              borderRadius: 22,
              padding: "36px 32px",
              boxShadow: "0 0 45px rgba(0, 240, 255, 0.25)",
              color: "#ffffff",
            }}
          >
            {/* Tron Sovereign Dispatch Header */}
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: "#ff8800",
                  color: "#000000",
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1.4rem",
                  fontWeight: 900,
                  padding: "4px 20px",
                  border: "1px solid #ffaa44",
                  transform: "rotate(-1.5deg)",
                  boxShadow: "0 0 20px rgba(255, 136, 0, 0.6)",
                  marginBottom: 12,
                }}
              >
                ★ SPECIAL DISPATCH FOR BOOK AUTHORS ★
              </div>

              <h2 style={{ fontSize: "2.8rem", margin: 0, color: "#ffffff", textShadow: "0 0 20px rgba(0, 240, 255, 0.85)" }}>
                STOP PAYING 85% TAXES TO TRADITIONAL GATEKEEPERS!
              </h2>
              <p
                style={{
                  maxWidth: "68ch",
                  margin: "12px auto 0",
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  color: "#7dd3fc",
                }}
              >
                You witnessed the seven sagas. The house is opening the letters, the library, and the launch desk for the first three founding authors.
              </p>
            </div>

            {/* 3 Offer Columns (Netherfiend Free Read, Founding Launch, Ascendant Season) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                gap: 20,
              }}
            >
              {/* Card 1: Netherfiend (Free Novella) */}
              <div
                style={{
                  backgroundColor: "rgba(3, 9, 22, 0.9)",
                  border: "1.5px solid rgba(0, 240, 255, 0.3)",
                  borderRadius: 14,
                  padding: 24,
                  boxShadow: "0 0 25px rgba(0, 240, 255, 0.15)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
                    <div
                      style={{
                        position: "relative",
                        width: 68,
                        height: 68,
                        borderRadius: 12,
                        overflow: "hidden",
                        border: "2px solid #00f0ff",
                        boxShadow: "0 0 12px rgba(0, 240, 255, 0.5)",
                        flexShrink: 0,
                      }}
                    >
                      <Image
                        src="/stories/izno.jpg"
                        alt="Izno holding the celestial chronometer"
                        fill
                        unoptimized
                        sizes="68px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div>
                      <span className="ls-mark" style={{ backgroundColor: "rgba(0, 240, 255, 0.15)", color: "#00f0ff", border: "1px solid #00f0ff" }}>
                        FREE NOVELLA
                      </span>
                      <h3 style={{ fontSize: "1.5rem", margin: "4px 0 0 0", color: "#ffffff", textShadow: "0 0 8px rgba(0, 240, 255, 0.6)" }}>
                        Netherfiend
                      </h3>
                      <p style={{ fontSize: "0.85rem", fontWeight: 800, color: "#7dd3fc", margin: 0 }}>
                        By President Izno · Arcana Novella
                      </p>
                    </div>
                  </div>

                  <p style={{ fontSize: "0.98rem", fontWeight: 700, marginBlock: 12, color: "#e0f2fe" }}>
                    Experience the dark fantasy writing of Loyalties President Izno. Instant free access in the web reading room. No login or payment required.
                  </p>
                </div>

                <Link
                  href="/read/netherfiend"
                  className="ls-btn ls-btn-ghost"
                  style={{ width: "100%", textAlign: "center" }}
                >
                  Read Free in Web Reader →
                </Link>
              </div>

              {/* Card 2: Initiate / Founding Seat */}
              {TIERS[0] && (
                <div
                  style={{
                    backgroundColor: "rgba(3, 9, 22, 0.9)",
                    border: "1.5px solid rgba(0, 240, 255, 0.4)",
                    borderRadius: 14,
                    padding: 24,
                    boxShadow: "0 0 30px rgba(0, 240, 255, 0.2)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <span className="ls-mark" style={{ backgroundColor: "#00f0ff", color: "#000000", fontWeight: 900 }}>
                      FOUNDING AUTHOR LAUNCH
                    </span>
                    <h3 style={{ fontSize: "1.6rem", marginTop: 10, marginBottom: 4, color: "#ffffff", textShadow: "0 0 10px rgba(0, 240, 255, 0.7)" }}>
                      {TIERS[0].name} Launch
                    </h3>
                    <p style={{ fontSize: "1rem", fontWeight: 800, color: "#00f0ff" }}>
                      {formatMinor(TIERS[0].priceUsd * 100, "USD")}
                    </p>
                    <p style={{ fontSize: "0.98rem", fontWeight: 700, marginBlock: 14, color: "#e0f2fe" }}>
                      Full BookFunnel delivery magnet, MailerLite funnel automation, custom author website, and custom domain setup.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      cart.add(TIERS[0].slug);
                      play("success");
                      triggerBurst("*FOUNDING_ADDED!*");
                    }}
                    className="ls-btn"
                    style={{ width: "100%" }}
                  >
                    Add to Cart · {cart.items.find((i) => i.slug === TIERS[0].slug) ? "Added (1)" : "Unlock Founding Seat"}
                  </button>
                </div>
              )}

              {/* Card 3: Ascendant Swarm Season */}
              {TIERS[1] && (
                <div
                  style={{
                    backgroundColor: "rgba(3, 9, 22, 0.9)",
                    border: "1.5px solid #ff8800",
                    borderRadius: 14,
                    padding: 24,
                    boxShadow: "0 0 30px rgba(255, 136, 0, 0.35)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                  }}
                >
                  <div>
                    <span className="ls-mark" style={{ backgroundColor: "#ff8800", color: "#000000", fontWeight: 900 }}>
                      FOUNDING SEAT · ASCENDANT
                    </span>
                    <h3 style={{ fontSize: "1.6rem", marginTop: 10, marginBottom: 4, color: "#ffffff", textShadow: "0 0 10px rgba(255, 136, 0, 0.7)" }}>
                      {TIERS[1].name} Season
                    </h3>
                    <p style={{ fontSize: "1rem", fontWeight: 800, color: "#ffaa44" }}>
                      {formatMinor(TIERS[1].priceUsd * 100, "USD")}
                    </p>
                    <p style={{ fontSize: "0.98rem", fontWeight: 700, marginBlock: 14, color: "#e0f2fe" }}>
                      A ninety-day launch for a founding author: letters, advance readers, the retail week, and the royalties paid to you.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      cart.add(TIERS[1].slug);
                      play("success");
                      triggerBurst("*SEATED!*");
                    }}
                    className="ls-btn ls-btn-amber"
                    style={{ width: "100%" }}
                  >
                    Add to Cart · {cart.items.find((i) => i.slug === TIERS[1].slug) ? "Added (1)" : "Take the Ascendant seat"}
                  </button>
                </div>
              )}
            </div>

            {/* Instant Checkout Drawer Alert */}
            {cart.items.length > 0 && (
              <div
                style={{
                  marginTop: 28,
                  padding: 18,
                  backgroundColor: "rgba(0, 240, 255, 0.12)",
                  border: "1.5px solid #00f0ff",
                  borderRadius: 14,
                  boxShadow: "0 0 25px rgba(0, 240, 255, 0.4)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 16,
                }}
              >
                <div>
                  <h4 style={{ margin: 0, color: "#00f0ff", fontSize: "1.3rem", textShadow: "0 0 10px #00f0ff" }}>
                    ★ YOUR CART HOLDS {cart.count} ITEM(S)
                  </h4>
                  <p style={{ margin: 0, color: "#e0f2fe", fontWeight: 700, fontSize: "0.95rem" }}>
                    Direct checkout charged in US dollars.
                  </p>
                </div>

                <Link
                  href="/checkout"
                  className="ls-btn ls-btn-amber"
                  style={{ padding: "10px 24px" }}
                >
                  Proceed to Checkout Desk →
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* =========================================================================
          6. FLOATING COMMAND DECK MODAL (⌘K)
         ========================================================================= */}
      {commandOpen && (
        <div
          onClick={() => setCommandOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "rgba(2, 7, 18, 0.96)",
              border: "1.5px solid rgba(0, 240, 255, 0.45)",
              borderRadius: 18,
              boxShadow: "0 0 50px rgba(0, 240, 255, 0.35)",
              width: "min(680px, 100%)",
              maxHeight: "85vh",
              overflowY: "auto",
              padding: 24,
              color: "#ffffff",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <span className="ls-kicker" style={{ margin: 0, color: "#00f0ff" }}>
                  GRID OS // COMMAND DECK
                </span>
                <h3 style={{ fontSize: "1.6rem", margin: "4px 0 0 0", color: "#ffffff", textShadow: "0 0 10px rgba(0, 240, 255, 0.7)" }}>Quick Navigation Index</h3>
              </div>
              <button
                onClick={() => setCommandOpen(false)}
                style={{
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1.2rem",
                  padding: "4px 12px",
                  borderRadius: 6,
                  border: "1px solid #ff8800",
                  backgroundColor: "rgba(255, 136, 0, 0.2)",
                  color: "#ffaa44",
                  cursor: "pointer",
                }}
              >
                ✕ Close
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "#7dd3fc", textTransform: "uppercase" }}>
                Jump to Saga Issue:
              </div>

              {SAGAS.map((saga, sIdx) => (
                <button
                  key={saga.id || `saga-${sIdx + 1}`}
                  onClick={() => jumpToPanel(sIdx * 8)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 14px",
                    borderRadius: 8,
                    border: "1px solid rgba(0, 240, 255, 0.25)",
                    backgroundColor: "rgba(3, 9, 22, 0.8)",
                    color: "#ffffff",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(0, 240, 255, 0.2)";
                    e.currentTarget.style.borderColor = "#00f0ff";
                    e.currentTarget.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(3, 9, 22, 0.8)";
                    e.currentTarget.style.borderColor = "rgba(0, 240, 255, 0.25)";
                    e.currentTarget.style.transform = "none";
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: "var(--font-comic-title)", fontSize: "1.1rem", color: "#00f0ff" }}>
                      Issue #{sIdx + 1}: {saga.title}
                    </strong>
                    <div style={{ fontSize: "0.85rem", color: "#7dd3fc", fontWeight: 700 }}>
                      {saga.subtitle}
                    </div>
                  </div>
                  <span className="dc-onomatopoeia dc-burst-blue" style={{ fontSize: "0.85rem", padding: "2px 8px" }}>
                    Panel {sIdx * 8 + 1}
                  </span>
                </button>
              ))}

              <div style={{ height: 1, backgroundColor: "#e2e8f0", marginBlock: 8 }} />

              <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>
                Author Ecosystem & Community Hubs:
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 8 }}>
                {festivalsEnabled() && (
                  <Link
                    href="/festivals"
                    onClick={() => setCommandOpen(false)}
                    className="ls-btn ls-btn-blue"
                    style={{ padding: "8px 12px", fontSize: "0.95rem", textAlign: "center" }}
                  >
                    🎙️ Live · Events
                  </Link>
                )}
                {bookBankEnabled() && (
                  <Link
                    href="/library"
                    onClick={() => setCommandOpen(false)}
                    className="ls-btn ls-btn-yellow"
                    style={{ padding: "8px 12px", fontSize: "0.95rem", textAlign: "center" }}
                  >
                    📚 Your Library
                  </Link>
                )}
                {directoryEnabled() && (
                  <Link
                    href="/directory"
                    onClick={() => setCommandOpen(false)}
                    className="ls-btn ls-btn-emerald"
                    style={{ padding: "8px 12px", fontSize: "0.95rem", textAlign: "center" }}
                  >
                    👥 Author Directory & Swaps
                  </Link>
                )}
                {linkerEnabled() && (
                  <Link
                    href="/linker"
                    onClick={() => setCommandOpen(false)}
                    className="ls-btn"
                    style={{
                      padding: "8px 12px",
                      fontSize: "0.95rem",
                      textAlign: "center",
                      backgroundColor: "#7f1d1d",
                      color: "#ffffff",
                      border: "2px solid #090d16",
                      boxShadow: "2px 2px 0px #090d16",
                    }}
                  >
                    ⚡ Linker
                  </Link>
                )}
              </div>

              <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase", marginTop: 6 }}>
                Special Destinations & Desks:
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8 }}>
                <Link
                  href="/#premiere"
                  onClick={() => setCommandOpen(false)}
                  className="ls-btn ls-btn-yellow"
                  style={{ padding: "8px 12px", fontSize: "0.95rem", textAlign: "center" }}
                >
                  📺 Daily Premiere (Live)
                </Link>
                <Link
                  href="/library"
                  onClick={() => setCommandOpen(false)}
                  className="ls-btn ls-btn-ghost"
                  style={{ padding: "8px 12px", fontSize: "0.95rem", textAlign: "center" }}
                >
                  🏛️ Bookstore Shelf
                </Link>
                <Link
                  href="/read/netherfiend"
                  onClick={() => setCommandOpen(false)}
                  className="ls-btn ls-btn-ghost"
                  style={{ padding: "8px 12px", fontSize: "0.95rem", textAlign: "center" }}
                >
                  📖 Read Netherfiend
                </Link>
                <Link
                  href="/checkout"
                  onClick={() => setCommandOpen(false)}
                  className="ls-btn ls-btn-emerald"
                  style={{ padding: "8px 12px", fontSize: "0.95rem", textAlign: "center" }}
                >
                  🛒 Checkout Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global CSS for Comic Bursts & Grid */}
      <style jsx global>{`
        @keyframes burstPop {
          0% {
            transform: scale(0.3) rotate(-15deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.15) rotate(5deg);
            opacity: 1;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        @media (max-width: 900px) {
          .dc-cinema-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
