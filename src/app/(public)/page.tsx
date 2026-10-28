import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Frame, Rule } from "@/components/storefront/shell";
import { SagasViewer } from "@/components/storefront/sagas-viewer";
import { TechGuide } from "@/components/storefront/tech-guide";
import { SHELF, priceLabel } from "@/config/bookstore";
import {
  BOOK_HREF,
  BRAND_NAME,
  FLAGSHIP,
  GUARDIANS,
  HOUSE_LINE,
  HOUSE_NAME,
  NETHERFIEND_EPUB,
  NETHERFIEND_PDF,
} from "@/config/storefront";

export const metadata: Metadata = {
  title: "loyalties.space — The Autonomous Author Ecoverse & Tech Field Guide",
  description:
    "The 100% automated multi-agent pipeline for book authors: Kindle Amazon, BookFunnel, MailerLite, and direct reader sovereignty. Solved hand-in-hand.",
};

export default function HousePage() {
  return (
    <>
      {/* =========================================================================
          HERO SECTION: Graphic Novel Editorial Spread
         ========================================================================= */}
      <section className="ls-wrap ls-hero">
        <div>
          <div className="ls-hero-banner">
            <span>⚡ 100% Automated Multi-Agent Pipeline</span>
          </div>
          <h1 style={{ marginBottom: 16 }}>
            The Author&apos;s Guide to Tech, Autonomy & Infinite Reach.
          </h1>
          <p className="ls-lede">
            You write the books. Our autonomous multi-agent swarm handles the rest: BookFunnel delivery,
            MailerLite double opt-in funnels, Kindle KDP metadata, and direct-to-reader sales. No 70% tollbooths.
            No technical burnout.
          </p>

          <div className="ls-actions">
            <a className="ls-btn" href="#sagas">
              Explore the 7 Sagas
            </a>
            <a className="ls-btn ls-btn-blue" href="#tech-guide">
              Tech for Dummies Guide
            </a>
            <Link className="ls-btn ls-btn-ghost" href="/catalog">
              Browse Bookstore
            </Link>
          </div>

          {/* Quick Stats Banner */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              marginTop: 32,
              paddingTop: 24,
              borderTop: "2px solid #0f172a",
            }}
          >
            <div>
              <strong style={{ fontSize: "1.4rem", color: "#f43f5e", display: "block" }}>100%</strong>
              <span style={{ fontSize: "0.85rem", color: "#64748b", fontWeight: 600 }}>Automated Pipelines</span>
            </div>
            <div>
              <strong style={{ fontSize: "1.4rem", color: "#2563eb", display: "block" }}>95%+</strong>
              <span style={{ fontSize: "0.85rem", color: "#64748b", fontWeight: 600 }}>Direct Royalties Kept</span>
            </div>
            <div>
              <strong style={{ fontSize: "1.4rem", color: "#10b981", display: "block" }}>Sub-20ms</strong>
              <span style={{ fontSize: "0.85rem", color: "#64748b", fontWeight: 600 }}>In-Browser Streaming</span>
            </div>
          </div>
        </div>

        {/* Hero Card: Izno — President, Lead Author & Tech Sage */}
        <Frame className="ls-frame" style={{ padding: 24 }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", borderRadius: 12, overflow: "hidden", border: "2px solid #0f172a", boxShadow: "4px 4px 0px #0f172a" }}>
            <Image
              src="/story/izno.jpg"
              alt="Izno — President & Lead Author of Netherfiend"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
          <div style={{ marginTop: 16 }}>
            <span className="ls-office">President & Lead Author</span>
            <h3 style={{ fontSize: "1.4rem", marginTop: 4, marginBottom: 4 }}>Izno</h3>
            <p style={{ fontSize: "0.92rem", color: "#475569", lineHeight: 1.5 }}>
              Author of <em>Netherfiend</em> and architect of Loyalties. Engineering unhackable distribution pipes so writers never have to beg algorithms again.
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <Link href="/netherfiend" className="ls-btn ls-btn-ghost" style={{ padding: "8px 14px", fontSize: "0.85rem" }}>
                Read Netherfiend
              </Link>
              <a href="#swarm" className="ls-btn ls-btn-blue" style={{ padding: "8px 14px", fontSize: "0.85rem" }}>
                Meet the Swarm
              </a>
            </div>
          </div>
        </Frame>
      </section>

      <Rule />

      {/* =========================================================================
          SECTION 2: The 7 Sagas (56 Graphic Novel Panels)
         ========================================================================= */}
      <section id="sagas" className="ls-wrap ls-section">
        <header>
          <span className="ls-kicker">Illustrated Anthology</span>
          <h2>The 7 Sagas of Author Sovereignty.</h2>
          <p className="ls-lede">
            Every author faces the same algorithmic meatgrinder. Flip through the 7 graphic novel sagas below to see how
            authors join hand-in-hand with our autonomous multi-agent swarm to conquer every obstacle.
          </p>
        </header>

        <SagasViewer />
      </section>

      <Rule />

      {/* =========================================================================
          SECTION 3: The Autonomous Swarm (The 6 Guardians)
         ========================================================================= */}
      <section id="swarm" className="ls-wrap ls-section">
        <header>
          <span className="ls-kicker ls-kicker-amber">The Autonomous Guild</span>
          <h2>Six Specialized Agents. One Sovereign Mission.</h2>
          <p className="ls-lede">
            Built by Izno (the Tech Sage) and trained in high-conversion resonance by Hush (the Reformed Marketing Witch).
            Each agent automates a specific wing of your book launch.
          </p>
        </header>

        <div className="ls-grid ls-grid-3">
          {GUARDIANS.map((guardian) => (
            <div key={guardian.key} className="ls-guardian">
              <div className="ls-guardian-header">
                <div className="ls-sigil">{guardian.name.charAt(0)}</div>
                <div>
                  <span className="ls-office">{guardian.office}</span>
                  <h3 style={{ fontSize: "1.2rem", margin: 0 }}>{guardian.name}</h3>
                </div>
              </div>
              <p style={{ fontSize: "0.95rem", color: "#334155", lineHeight: 1.55 }}>
                {guardian.duty}
              </p>
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 10,
                  borderTop: "1.5px dashed #cbd5e1",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "#2563eb",
                }}
              >
                ⚡ 100% Autonomous Pipeline
              </div>
            </div>
          ))}
        </div>
      </section>

      <Rule />

      {/* =========================================================================
          SECTION 4: Tech for Dummies: Author Edition
         ========================================================================= */}
      <TechGuide />

      <Rule />

      {/* =========================================================================
          SECTION 5: Flagship Reading Room: Netherfiend by Izno
         ========================================================================= */}
      <section className="ls-wrap ls-section" id="netherfiend">
        <div
          className="ls-frame"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr",
            gap: 40,
            alignItems: "center",
            padding: 36,
            background: "linear-gradient(135deg, #ffffff 0%, #fff1f2 100%)",
          }}
        >
          <div>
            <span className="ls-kicker">Flagship Novella</span>
            <h2 style={{ fontSize: "2.4rem", marginBottom: 12 }}>{FLAGSHIP.title}</h2>
            <p style={{ fontSize: "1.1rem", fontWeight: 700, color: "#f43f5e", marginBottom: 12 }}>
              {FLAGSHIP.subtitle} · By {FLAGSHIP.author}
            </p>
            <p style={{ fontSize: "1rem", color: "#334155", lineHeight: 1.6, marginBottom: 20 }}>
              {FLAGSHIP.summary}
            </p>

            <div className="ls-actions">
              <Link href="/read/netherfiend" className="ls-btn">
                Read in Web Reader
              </Link>
              <a href={NETHERFIEND_EPUB} download className="ls-btn ls-btn-ghost">
                Download EPUB
              </a>
              <a href={NETHERFIEND_PDF} download className="ls-btn ls-btn-ghost">
                Download PDF
              </a>
            </div>
            <p className="ls-note" style={{ marginTop: 14 }}>
              100% Free & Ungated. No sign-in or email address required.
            </p>
          </div>

          <div style={{ position: "relative", width: "100%", aspectRatio: "3/4", maxHeight: 420, borderRadius: 16, overflow: "hidden", border: "3px solid #0f172a", boxShadow: "6px 6px 0px #0f172a" }}>
            <Image
              src="/stories/gallery/panel_28.jpg"
              alt="Netherfiend Artifact"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <Rule />

      {/* =========================================================================
          SECTION 6: The Bookstore Shelf Preview
         ========================================================================= */}
      <section className="ls-wrap ls-section">
        <header>
          <span className="ls-kicker ls-kicker-emerald">Direct-to-Reader Shelf</span>
          <h2>The Loyalties Bookstore.</h2>
          <p className="ls-lede">
            Discover independent releases hosted on sovereign author domains with multi-currency checkout.
          </p>
        </header>

        <div className="ls-grid ls-grid-3">
          {SHELF.slice(0, 6).map((book) => (
            <Frame key={book.slug} className="ls-card">
              <div className="ls-mini" data-wash={book.wash}>
                <span style={{ fontSize: "1.5rem" }}>📖</span>
                <span>{book.forSale ? "Available on Shelf" : "Free Novella"}</span>
              </div>
              <span className="ls-office">{book.genre}</span>
              <h3 style={{ marginTop: 4, marginBottom: 4 }}>
                <Link href={`/books/${book.slug}`}>{book.title}</Link>
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#64748b" }}>{book.author}</p>
              <p style={{ marginTop: 10, fontWeight: 700, color: "#0f172a" }}>
                {priceLabel(book)}
              </p>
            </Frame>
          ))}
        </div>

        <div className="ls-actions" style={{ justifyContent: "center", marginTop: 36 }}>
          <Link className="ls-btn ls-btn-blue" href="/catalog">
            View All Shelf Titles →
          </Link>
        </div>
      </section>

      <Rule />

      {/* =========================================================================
          SECTION 7: Author Onboarding Call-to-Action
         ========================================================================= */}
      <section className="ls-wrap ls-section">
        <div
          className="ls-frame"
          style={{
            textAlign: "center",
            padding: "48px 32px",
            background: "linear-gradient(135deg, #eff6ff 0%, #fefce8 100%)",
            border: "3px solid #0f172a",
            boxShadow: "6px 6px 0px #0f172a",
          }}
        >
          <span className="ls-kicker">Join the Ecoverse</span>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginTop: 8, marginBottom: 16 }}>
            Ready to Hand Over the Machine & Just Write?
          </h2>
          <p className="ls-lede" style={{ marginInline: "auto", maxWidth: "60ch" }}>
            Connect your manuscript with Izno and Hush. Let our autonomous multi-agent swarm build your BookFunnel delivery,
            Kindle KDP launch, and MailerLite audience while you create your next masterpiece.
          </p>
          <div className="ls-actions" style={{ justifyContent: "center", marginTop: 28 }}>
            <Link className="ls-btn" href={`${BOOK_HREF}/authors/apply`}>
              Schedule Strategy Call with Hush
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/library">
              Enter the Reader Library
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
