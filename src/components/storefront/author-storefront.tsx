"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/storefront/cart";
import { useSfx } from "@/hooks/use-sfx";
import { useReaderPoints } from "@/hooks/use-reader-points";
import { ComicThemeToggle } from "@/components/comic/theme-toggle";

export interface StorefrontAuthorData {
  slug: string;
  penName: string;
  tagline: string;
  bio: string;
  location: string;
  avatar: string;
  coverImage?: string;
  standingScore: number;
  genre: string;
  royaltyPercentage: number; // 98%
  subscriberCount: number;
  books: Array<{
    id: string;
    title: string;
    cover: string;
    format: string;
    priceUsd: number;
    priceInr: number;
    logline: string;
    hasMagnet: boolean;
    magnetSlug?: string;
  }>;
  signedCopies: Array<{
    id: string;
    title: string;
    priceUsd: number;
    priceInr: number;
    perk: string;
    remaining: number;
  }>;
  merch: Array<{
    id: string;
    name: string;
    priceUsd: number;
    priceInr: number;
    description: string;
  }>;
  bonusChapters: Array<{
    id: string;
    title: string;
    costPoints: number;
    teaser: string;
  }>;
  tarotTieIn?: {
    card: string;
    meaning: string;
    shiningTarotUrl: string;
  };
  audienceClustering: {
    bingers: number; // percentage
    nextReleaseFans: number;
    reviewers: number;
    quietReaders: number;
  };
}

// Built-in author profiles for festival headliners
export const AUTHOR_PROFILES: Record<string, StorefrontAuthorData> = {
  izno: {
    slug: "izno",
    penName: "President Izno",
    tagline: "President of Loyalties · Lead Author of Netherfiend · System Architect",
    bio: "Lead author of Netherfiend: A Novella of the Arcana. Tinkerer, grimdark author, and architect of the autonomous sovereign pipeline.",
    location: "Sanctum Core",
    avatar: "/stories/izno.jpg",
    coverImage: "/stories/gallery/panel_56.jpg",
    standingScore: 100,
    genre: "Grimdark Dark Fantasy & Arcana",
    royaltyPercentage: 98,
    subscriberCount: 12450,
    books: [
      {
        id: "book-netherfiend",
        title: "Netherfiend: A Novella of the Arcana",
        cover: "/stories/gallery/panel_56.jpg",
        format: "DRM-Free EPUB + PDF + Web Reader",
        priceUsd: 0,
        priceInr: 0,
        logline: "Three broken survivors carry cursed purple glass into a city where ruling houses looked away, and an ancient tomb that reads the Arcana as law decides their fate.",
        hasMagnet: true,
        magnetSlug: "netherfiend",
      },
    ],
    signedCopies: [
      {
        id: "signed-netherfiend",
        title: "Netherfiend Hardcover Edition · Hand-Numbered 1/100",
        priceUsd: 28,
        priceInr: 2299,
        perk: "Stamped with the skull sovereign seal and inscribed with a custom tarot reading",
        remaining: 14,
      },
    ],
    merch: [
      {
        id: "merch-tarot-deck",
        name: "Netherfiend Major Arcana 22-Card Foil Deck",
        priceUsd: 22,
        priceInr: 1799,
        description: "Heavy 350gsm metallic violet foil cards designed in collaboration with Shining Tarot.",
      },
      {
        id: "merch-keychain",
        name: "Ossiran Skull Key Brass Charm",
        priceUsd: 10,
        priceInr: 799,
        description: "Antique solid brass key replica matching the Witch-Seneschal's bone hair pins.",
      },
    ],
    bonusChapters: [
      {
        id: "bonus-riel-cut",
        title: "The Lower City Chasm: Riegel's Unabridged Confession",
        costPoints: 100,
        teaser: "The 12-page deleted prelude detailing why Riegel let his brother hold the knife.",
      },
    ],
    tarotTieIn: {
      card: "Major Arcana XIII · The Skull Sovereign",
      meaning: "Transformation through sovereign will. The closing of false doors and the opening of autonomous ground.",
      shiningTarotUrl: "https://shiningtarot.com",
    },
    audienceClustering: {
      bingers: 42,
      nextReleaseFans: 38,
      reviewers: 15,
      quietReaders: 5,
    },
  },
  "vance-cross": {
    slug: "vance-cross",
    penName: "Vance Cross",
    tagline: "High-stakes crime fiction & industrial harbor noir",
    bio: "Former investigative journalist turned thriller novelist. Writes razor-sharp cat-and-mouse crime novels set in rain-slicked industrial harbors.",
    location: "Chicago, IL",
    avatar: "/stories/gallery/panel_41.jpg",
    coverImage: "/stories/gallery/panel_43.jpg",
    standingScore: 98,
    genre: "Noir Thriller & Procedural",
    royaltyPercentage: 98,
    subscriberCount: 8900,
    books: [
      {
        id: "book-concrete-alibi",
        title: "The Concrete Alibi",
        cover: "/stories/gallery/panel_43.jpg",
        format: "Paperback & eBook",
        priceUsd: 14,
        priceInr: 1199,
        logline: "An anonymous confession is phoned into homicide dispatch 12 minutes before the murder happens.",
        hasMagnet: true,
      },
    ],
    signedCopies: [
      {
        id: "signed-alibi",
        title: "The Concrete Alibi · Hand-Signed Crime Casebook",
        priceUsd: 24,
        priceInr: 1999,
        perk: "Includes spiral-bound police investigation case file with authentic crime scene photos",
        remaining: 9,
      },
    ],
    merch: [
      {
        id: "merch-pin",
        name: "District 9 Homicide Cold Case Enamel Pin",
        priceUsd: 8,
        priceInr: 650,
        description: "Matte gunmetal badge pin worn by Vance's detective protagonist.",
      },
    ],
    bonusChapters: [
      {
        id: "bonus-raynor-tape",
        title: "The 911 Dispatch Audio Transcript (Full Uncensored Audio)",
        costPoints: 100,
        teaser: "The complete 8-minute call recording between Detective Raynor and the caller at Pier 4.",
      },
    ],
    audienceClustering: {
      bingers: 55,
      nextReleaseFans: 30,
      reviewers: 12,
      quietReaders: 3,
    },
  },
  "morrigan-vance": {
    slug: "morrigan-vance",
    penName: "Morrigan Vance",
    tagline: "Gothic occult fantasy & forbidden tarot mysteries",
    bio: "Occult folklorist and fantasy author. Specializes in dark gothic worlds where tarot archetypes are literal natural laws that govern reality.",
    location: "Edinburgh, Scotland",
    avatar: "/stories/gallery/panel_27.jpg",
    coverImage: "/stories/gallery/panel_28.jpg",
    standingScore: 99,
    genre: "Gothic Dark Fantasy",
    royaltyPercentage: 98,
    subscriberCount: 9400,
    books: [
      {
        id: "book-glass-coven",
        title: "The Glass Coven",
        cover: "/stories/gallery/panel_28.jpg",
        format: "Omnibus Edition (eBook + Audio)",
        priceUsd: 12,
        priceInr: 999,
        logline: "In a city where mirrors are outlawed, a rogue apprentice steals the Mirror of the Moon and summons the court that ruled three centuries ago.",
        hasMagnet: true,
      },
    ],
    signedCopies: [
      {
        id: "signed-glass-coven",
        title: "The Glass Coven · Violet Foil Hardcover",
        priceUsd: 26,
        priceInr: 2199,
        perk: "Stamped with dry wax seal and signed in metallic silver ink",
        remaining: 18,
      },
    ],
    merch: [
      {
        id: "merch-coven-tarot",
        name: "Shining Tarot Glass Mirror Bookmark",
        priceUsd: 7,
        priceInr: 550,
        description: "Silver foil reflective bookmark etched with the Mirror of the Moon.",
      },
    ],
    bonusChapters: [
      {
        id: "bonus-moon-mirror",
        title: "The Mirror's Confession: The Lost Spell of 1684",
        costPoints: 100,
        teaser: "An ancient grimoire passage translated from the Old Edinburgh dial-script.",
      },
    ],
    tarotTieIn: {
      card: "The High Priestess & The Moon",
      meaning: "Hidden knowledge, intuition, unmasking corporate illusions.",
      shiningTarotUrl: "https://shiningtarot.com",
    },
    audienceClustering: {
      bingers: 48,
      nextReleaseFans: 36,
      reviewers: 14,
      quietReaders: 2,
    },
  },
};

export function AuthorStorefront({ authorSlug }: { authorSlug: string }) {
  const author = AUTHOR_PROFILES[authorSlug] || AUTHOR_PROFILES["izno"];
  const [emailInput, setEmailInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeTab, setActiveTab] = useState<"books" | "signed" | "merch" | "vault" | "arc" | "audience">("books");
  const [bonusClaimed, setBonusClaimed] = useState<Record<string, boolean>>({});

  const cart = useCart();
  const { play } = useSfx();
  const { points, spendPoints } = useReaderPoints();

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!emailInput) return;
    play("success");
    setSubscribed(true);
    setEmailInput("");
  }

  function handleAddToCart(itemTitle: string) {
    cart.add("founding-initiate");
    play("success");
    alert(`"${itemTitle}" added to your cart! 98% of this payment routes directly to ${author.penName}.`);
  }

  function handleUnlockBonus(bonusId: string, costPoints: number) {
    const success = spendPoints(costPoints, bonusId);
    if (success) {
      setBonusClaimed((prev) => ({ ...prev, [bonusId]: true }));
      alert(`★ Bonus Chapter Unlocked! -${costPoints} points spent. Enjoy the secret lore.`);
    } else {
      alert(`You need ${costPoints} Reader Points to unlock this chapter. Earn points by collecting daily festival pieces!`);
    }
  }

  return (
    <div className="ls-author-storefront" style={{ paddingBottom: 80 }}>
      {/* =========================================================================
          1. AUTHOR MASTHEAD & 98% ROYALTY COVENANT
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginTop: 20, marginBottom: 24 }}>
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "3.5px solid var(--border-ink)",
            borderRadius: 22,
            padding: "28px 32px",
            boxShadow: "var(--shadow-comic-xl)",
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            gap: 24,
            alignItems: "center",
            backgroundImage: "radial-gradient(circle, rgba(203, 213, 225, 0.4) 1.5px, transparent 1.5px)",
            backgroundSize: "16px 16px",
          }}
        >
          {/* Author Portrait */}
          <div
            style={{
              position: "relative",
              width: 100,
              height: 100,
              borderRadius: 18,
              overflow: "hidden",
              border: "3.5px solid var(--border-ink)",
              boxShadow: "var(--shadow-comic)",
              flexShrink: 0,
            }}
          >
            <Image
              src={author.avatar}
              alt={author.penName}
              fill
              unoptimized
              sizes="100px"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Author Info & Standings */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
              <span className="ls-mark" style={{ backgroundColor: "var(--color-primary, #38bdf8)", color: "#000000" }}>
                SOVEREIGN AUTHOR STOREFRONT
              </span>
              <span
                style={{
                  backgroundColor: "var(--wash-blue, rgba(56, 189, 248, 0.1))",
                  color: "var(--color-primary, #38bdf8)",
                  border: "1px solid var(--color-border-cyan, rgba(56, 189, 248, 0.35))",
                  borderRadius: 999,
                  padding: "2px 10px",
                  fontSize: "0.82rem",
                  fontWeight: 900,
                  boxShadow: "0 0 10px rgba(56, 189, 248, 0.2)",
                }}
              >
                ★ Standing: {author.standingScore}% Reliable
              </span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--ink-muted)" }}>
                {author.location} · {author.subscriberCount.toLocaleString()} Reader Coven
              </span>
            </div>

            <h1 style={{ fontFamily: "var(--font-display, var(--st-font))", fontSize: "clamp(2.6rem, 6.5vw, 4.2rem)", fontWeight: 900, letterSpacing: "-0.035em", lineHeight: 1.05, margin: "4px 0 8px 0" }}>
              {author.penName}
            </h1>
            <p style={{ fontSize: "1.08rem", fontWeight: 700, color: "var(--ink-secondary)", margin: 0, maxWidth: "60ch" }}>
              {author.tagline}
            </p>
          </div>

          {/* 98% Royalty Guarantee Badge */}
          <div
            style={{
              backgroundColor: "var(--wash-amber)",
              border: "3px solid var(--dc-yellow)",
              borderRadius: 16,
              padding: "16px 20px",
              textAlign: "center",
              boxShadow: "var(--shadow-comic-sm)",
              minWidth: 180,
            }}
          >
            <span style={{ fontFamily: "var(--font-comic-title)", fontSize: "1.6rem", color: "#b45309", display: "block" }}>
              98% DIRECT
            </span>
            <span style={{ fontSize: "0.78rem", fontWeight: 900, textTransform: "uppercase", color: "#854d0e" }}>
              AUTHOR ROYALTIES
            </span>
            <p style={{ margin: "4px 0 0 0", fontSize: "0.75rem", color: "#a16207", fontWeight: 700 }}>
              Low 2% host fee. You keep almost everything you earn.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. STOREFRONT NAVIGATION TABS
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginBottom: 28 }}>
        <div
          style={{
            display: "flex",
            gap: 10,
            overflowX: "auto",
            borderBottom: "3px solid var(--border-ink)",
            paddingBottom: 12,
          }}
        >
          {[
            { id: "books", label: "📚 Books & eBooks", count: author.books.length },
            { id: "signed", label: "✍️ Signed Copies", count: author.signedCopies.length },
            { id: "merch", label: "🎁 Official Merch", count: author.merch.length },
            { id: "vault", label: "🔒 Secret Vault (Points)", count: author.bonusChapters.length },
            { id: "arc", label: "⭐ ARC Legion Desk", count: "Apply" },
            { id: "audience", label: "⚡ Reader notes", count: "House desk" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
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
                  backgroundColor: isActive ? "var(--dc-yellow)" : "var(--bg-card)",
                  color: "var(--ink-primary)",
                  boxShadow: isActive ? "var(--shadow-comic-sm)" : "none",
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
                    backgroundColor: isActive ? "var(--border-ink)" : "var(--wash-neutral)",
                    color: isActive ? "#ffffff" : "var(--ink-secondary)",
                    padding: "2px 6px",
                    borderRadius: 4,
                  }}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          3. TAB 1: BOOKS FOR SALE
         ========================================================================= */}
      {activeTab === "books" && (
        <section className="ls-wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {author.books.map((b) => (
              <div
                key={b.id}
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "3.5px solid var(--border-ink)",
                  borderRadius: 18,
                  padding: 24,
                  boxShadow: "var(--shadow-comic)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "1 / 1",
                      borderRadius: 12,
                      overflow: "hidden",
                      border: "3px solid var(--border-ink)",
                      marginBottom: 16,
                      backgroundColor: "#000000",
                    }}
                  >
                    <Image
                      src={b.cover}
                      alt={b.title}
                      fill
                      unoptimized
                      style={{ objectFit: "cover" }}
                    />
                    <span className="dc-panel-badge">{b.format}</span>
                  </div>

                  <h3 style={{ fontSize: "1.5rem", margin: "6px 0 4px 0" }}>{b.title}</h3>
                  <div style={{ fontSize: "1.4rem", fontFamily: "var(--font-comic-title)", color: "#1d4ed8", marginBottom: 8 }}>
                    {b.priceUsd === 0 ? "FREE NOVELLA" : `$${b.priceUsd}`}
                  </div>
                  <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--ink-secondary)", lineHeight: 1.5 }}>
                    {b.logline}
                  </p>
                </div>

                <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
                  {b.priceUsd === 0 ? (
                    <Link
                      href="/read/netherfiend"
                      className="ls-btn ls-btn-yellow"
                      style={{ flex: 1, textAlign: "center" }}
                    >
                      Read Free in Web Reader →
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(b.title)}
                      className="ls-btn ls-btn-blue"
                      style={{ flex: 1 }}
                    >
                      Add to Cart (98% Royalty)
                    </button>
                  )}
                  {b.hasMagnet && (
                    <Link
                      href={b.magnetSlug ? `/read/${b.magnetSlug}` : "#"}
                      className="ls-btn ls-btn-ghost"
                    >
                      Sample Chapter
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================================
          4. TAB 2: SIGNED COPIES
         ========================================================================= */}
      {activeTab === "signed" && (
        <section className="ls-wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {author.signedCopies.map((s) => (
              <div
                key={s.id}
                style={{
                  backgroundColor: "var(--wash-coral)",
                  border: "3.5px solid var(--border-ink)",
                  borderRadius: 18,
                  padding: 24,
                  boxShadow: "var(--shadow-comic)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span className="ls-mark" style={{ backgroundColor: "#ff9b21", color: "#000000", boxShadow: "0 0 10px rgba(255,155,33,0.4)" }}>
                      HAND-SIGNED EDITION
                    </span>
                    <span style={{ fontSize: "0.85rem", fontWeight: 900, color: "#ff9b21" }}>
                      ★ Only {s.remaining} Remaining
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.6rem", margin: "6px 0" }}>{s.title}</h3>
                  <div style={{ fontSize: "1.5rem", fontFamily: "var(--font-comic-title)", color: "#38bdf8", textShadow: "0 0 12px rgba(56,189,248,0.5)", marginBottom: 10 }}>
                    ${s.priceUsd}
                  </div>
                  <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--ink-secondary)" }}>
                    {s.perk}
                  </p>
                </div>

                <button
                  onClick={() => handleAddToCart(s.title)}
                  className="ls-btn"
                  style={{ width: "100%", marginTop: 16 }}
                >
                  Order Signed Copy →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================================
          5. TAB 3: OFFICIAL AUTHOR MERCH
         ========================================================================= */}
      {activeTab === "merch" && (
        <section className="ls-wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {author.merch.map((m) => (
              <div
                key={m.id}
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "3px solid var(--border-ink)",
                  borderRadius: 16,
                  padding: 20,
                  boxShadow: "var(--shadow-comic)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <span className="ls-mark" style={{ backgroundColor: "#7c3aed" }}>
                    OFFICIAL MERCH
                  </span>
                  <h4 style={{ fontSize: "1.35rem", margin: "8px 0 4px 0" }}>{m.name}</h4>
                  <div style={{ fontSize: "1.3rem", fontFamily: "var(--font-comic-title)", color: "#7c3aed", marginBottom: 6 }}>
                    ${m.priceUsd}
                  </div>
                  <p style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--ink-secondary)" }}>
                    {m.description}
                  </p>
                </div>

                <button
                  onClick={() => handleAddToCart(m.name)}
                  className="ls-btn ls-btn-ghost"
                  style={{ width: "100%", marginTop: 14 }}
                >
                  Add Merch to Cart
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================================
          6. TAB 4: SECRET VAULT & BONUS CHAPTERS (POINTS REDEMPTION)
         ========================================================================= */}
      {activeTab === "vault" && (
        <section className="ls-wrap">
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              border: "3.5px solid var(--border-ink)",
              borderRadius: 20,
              padding: 28,
              boxShadow: "var(--shadow-comic)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <span className="ls-kicker">READER POINTS VAULT</span>
                <h3 style={{ fontSize: "1.8rem", margin: "4px 0 0 0" }}>
                  Unlock Deleted Scenes & Secret Lore
                </h3>
                <p style={{ fontWeight: 700, color: "var(--ink-secondary)", margin: 0 }}>
                  Spend your festival reader points to unlock unreleased drafts and confidential character confessions.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "var(--dc-yellow)",
                  border: "2px solid var(--border-ink)",
                  borderRadius: 10,
                  padding: "6px 14px",
                  fontFamily: "var(--font-comic-title)",
                  fontSize: "1.1rem",
                }}
              >
                🪙 YOUR BALANCE: {points} PTS
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {author.bonusChapters.map((ch) => {
                const isUnlocked = bonusClaimed[ch.id];
                return (
                  <div
                    key={ch.id}
                    style={{
                      backgroundColor: isUnlocked ? "var(--wash-blue, rgba(56, 189, 248, 0.08))" : "var(--wash-neutral)",
                      border: isUnlocked ? "1px solid var(--color-primary, #38bdf8)" : "1px solid var(--border-ink)",
                      boxShadow: isUnlocked ? "0 0 15px rgba(56, 189, 248, 0.2)" : "none",
                      borderRadius: 14,
                      padding: 18,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 12,
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: "1.2rem", display: "block" }}>{ch.title}</strong>
                      <p style={{ margin: "2px 0 0 0", fontSize: "0.92rem", color: "var(--ink-secondary)", fontWeight: 700 }}>
                        {ch.teaser}
                      </p>
                    </div>

                    <div>
                      {isUnlocked ? (
                        <span style={{ color: "var(--color-primary, #38bdf8)", fontWeight: 900, fontSize: "1rem" }}>
                          ✓ UNLOCKED & READY TO READ
                        </span>
                      ) : (
                        <button
                          onClick={() => handleUnlockBonus(ch.id, ch.costPoints)}
                          className="ls-btn ls-btn-yellow"
                          style={{ padding: "8px 18px", fontSize: "1rem" }}
                        >
                          Unlock for {ch.costPoints} Pts →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          7. TAB 5: ARC LEGION DESK
         ========================================================================= */}
      {activeTab === "arc" && (
        <section className="ls-wrap">
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              border: "3.5px solid var(--border-ink)",
              borderRadius: 20,
              padding: 28,
              boxShadow: "var(--shadow-comic)",
            }}
          >
            <span className="ls-kicker">OTTOLINE ARC DESK</span>
            <h3 style={{ fontSize: "1.8rem", margin: "4px 0 8px 0" }}>
              Join {author.penName}&apos;s Advance Reader Legion
            </h3>
            <p style={{ fontSize: "1rem", fontWeight: 700, color: "var(--ink-secondary)", maxWidth: "65ch", marginBottom: 20 }}>
              Ottoline screens every reader application. We never buy reviews, and we never ask for promised stars.
              If selected, you receive watermarked advance review copies 3 weeks before launch.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                play("success");
                alert(`★ Application received! Ottoline will review your reading history and notify your dispatch.`);
              }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr)) auto",
                gap: 12,
                alignItems: "center",
              }}
            >
              <input
                type="text"
                required
                placeholder="Your Name *"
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
                placeholder="Reviewer Email *"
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
                type="url"
                required
                placeholder="Goodreads / Amazon Reviewer Profile URL *"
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
              <button type="submit" className="ls-btn ls-btn-blue">
                Apply for ARC Legion →
              </button>
            </form>
          </div>
        </section>
      )}

      {/* =========================================================================
          8. TAB 6: SMART EMAIL TELEMETRY (GROG BOT BEHAVIORAL CLUSTERING)
         ========================================================================= */}
      {activeTab === "audience" && (
        <section className="ls-wrap">
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              border: "3.5px solid var(--border-ink)",
              borderRadius: 20,
              padding: 28,
              boxShadow: "var(--shadow-comic)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <span className="ls-kicker">GROG BOT BEHAVIORAL SEGMENTATION</span>
                <h3 style={{ fontSize: "1.8rem", margin: "4px 0 0 0" }}>
                  Smarter Email Paths for {author.penName}
                </h3>
                <p style={{ fontWeight: 700, color: "var(--ink-secondary)", margin: 0 }}>
                  Instead of writing the whole list at once, the desk groups readers by what they actually do.
                </p>
              </div>
              <div className="dc-onomatopoeia dc-burst-green">*ZERO_LIST_BLASTS*</div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
                marginTop: 20,
              }}
            >
              {[
                {
                  segment: "Bingers",
                  pct: author.audienceClustering.bingers,
                  desc: "Devour entire backlist in 48 hours. Receive automatic boxset discounts & VIP early links.",
                  color: "#ff9b21",
                },
                {
                  segment: "Waiting Fans",
                  pct: author.audienceClustering.nextReleaseFans,
                  desc: "Anticipating the next release. Receive intimate lore updates and pre-order alerts.",
                  color: "var(--color-primary, #38bdf8)",
                },
                {
                  segment: "Reviewers / ARC",
                  pct: author.audienceClustering.reviewers,
                  desc: "Vetted readers who leave honest reviews. Receive watermarked advance digital copies.",
                  color: "var(--color-amber, #ff9b21)",
                },
                {
                  segment: "Quiet / Hibernating",
                  pct: author.audienceClustering.quietReaders,
                  desc: "Readers who have gone quiet. Nurtured with calm, non-salesy reconnection letters.",
                  color: "var(--color-text-muted, #64748b)",
                },
              ].map((c) => (
                <div
                  key={c.segment}
                  style={{
                    backgroundColor: "var(--wash-neutral)",
                    border: "1px solid var(--border-ink)",
                    borderRadius: 14,
                    padding: 18,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <h4 style={{ margin: 0, fontSize: "1.2rem", color: c.color }}>{c.segment}</h4>
                    <span style={{ fontFamily: "var(--font-comic-title)", fontSize: "1.3rem" }}>
                      {c.pct}%
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--ink-secondary)", margin: 0 }}>
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          9. DIRECT NEWSLETTER SUBSCRIPTION (NYXA / MAILERLITE)
         ========================================================================= */}
      <section className="ls-wrap" style={{ marginTop: 36 }}>
        <div
          style={{
            backgroundColor: "var(--wash-blue)",
            border: "1px solid var(--color-border-cyan, rgba(56, 189, 248, 0.35))",
            borderRadius: 20,
            padding: "32px",
            boxShadow: "var(--card-shadow)",
            textAlign: "center",
          }}
        >
          <span className="ls-mark" style={{ backgroundColor: "var(--color-primary, #38bdf8)", color: "#000000" }}>
            DIRECT AUTHOR COVEN
          </span>
          <h2 style={{ fontSize: "2.3rem", margin: "10px 0 6px 0" }}>
            Join {author.penName}&apos;s Private Reader Dispatch
          </h2>
          <p
            style={{
              maxWidth: "60ch",
              margin: "0 auto 20px",
              fontSize: "1.08rem",
              fontWeight: 700,
              color: "var(--ink-secondary)",
            }}
          >
            Direct letters from the author&apos;s desk. Zero algorithm filtering. No spam. You receive free preview chapters
            and invitation to monthly premiere nights.
          </p>

          {subscribed ? (
            <div
              style={{
                display: "inline-block",
                padding: "12px 24px",
                backgroundColor: "var(--wash-blue, rgba(56, 189, 248, 0.1))",
                border: "1px solid var(--color-primary, #38bdf8)",
                borderRadius: 12,
                color: "var(--color-primary, #38bdf8)",
                boxShadow: "0 0 15px rgba(56, 189, 248, 0.25)",
                fontWeight: 900,
              }}
            >
              ★ Welcome to the Coven! Double opt-in confirmation dispatched by Nyxa.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "inline-flex",
                maxWidth: 480,
                width: "100%",
                gap: 8,
              }}
            >
              <input
                type="email"
                required
                placeholder="Enter your reader dispatch email..."
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  borderRadius: 10,
                  border: "2.5px solid var(--border-ink)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  backgroundColor: "var(--bg-card)",
                  color: "var(--ink-primary)",
                }}
              />
              <button type="submit" className="ls-btn ls-btn-blue">
                Subscribe →
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
