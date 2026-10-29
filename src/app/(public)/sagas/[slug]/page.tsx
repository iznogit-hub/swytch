import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DETAILED_SAGAS, getDetailedSagaBySlug } from "@/config/sagas-detail";
import { Frame } from "@/components/storefront/frame";
import { ComicThemeToggle } from "@/components/comic/theme-toggle";
import { houseVoice } from "@/components/comic/saga-data";

export function generateStaticParams() {
  const params: { slug: string }[] = [];
  DETAILED_SAGAS.forEach((saga) => {
    params.push({ slug: saga.slug });
    params.push({ slug: String(saga.issueNumber) });
  });
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const saga = getDetailedSagaBySlug(slug);
  if (!saga) return { title: "Saga Not Found" };
  return {
    title: `${saga.romanNumeral}: ${saga.title} · DC Comic OS Issue #${saga.issueNumber}`,
    description: `${houseVoice(saga.subtitle)}. The house sets the desk for this chapter.`,
  };
}

export default async function SagaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const saga = getDetailedSagaBySlug(slug);
  if (!saga) notFound();

  const prevIssue = saga.issueNumber > 1 ? DETAILED_SAGAS[saga.issueNumber - 2] : null;
  const nextIssue = saga.issueNumber < DETAILED_SAGAS.length ? DETAILED_SAGAS[saga.issueNumber] : null;

  return (
    <div className="ls-saga-detail-page" style={{ paddingBlock: 24 }}>
      <div className="ls-wrap">
        {/* =========================================================================
            DC COMIC OS BREADCRUMB & ISSUE HEADER
           ========================================================================= */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <Link
            href="/"
            className="ls-btn ls-btn-ghost"
            style={{ padding: "6px 16px", fontSize: "1rem", display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            ← Return to Main Comic Video (56 Panels)
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ComicThemeToggle />
            <span className="dc-onomatopoeia dc-burst-yellow" style={{ fontSize: "0.85rem", padding: "3px 10px" }}>
              *FORENSIC_DOSSIER*
            </span>
            <div className="dc-corner-box" style={{ minWidth: 68 }}>
              <span className="dc-logo">DC / LOYAL</span>
              <div
                style={{
                  position: "relative",
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  overflow: "hidden",
                  margin: "3px auto",
                  border: "2px solid #090d16",
                  boxShadow: "1px 1px 0px #090d16",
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
              <span className="dc-issue">#{saga.issueNumber}</span>
              <span className="dc-price">100% ROYALTY</span>
            </div>
          </div>
        </div>

        {/* DC Issue Cover Banner */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "4px solid #090d16",
            borderRadius: 20,
            padding: "32px 36px",
            boxShadow: "8px 8px 0px #090d16",
            marginBottom: 36,
            backgroundImage: "radial-gradient(circle, rgba(203, 213, 225, 0.4) 1.5px, transparent 1.5px), linear-gradient(135deg, #ffffff 0%, #fff1f2 100%)",
            backgroundSize: "16px 16px, 100% 100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
                <span className="ls-kicker">{saga.heroKicker}</span>
                <span
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: "#ecfdf5",
                    color: "#059669",
                    border: "2px solid #059669",
                    fontFamily: "var(--font-comic-title)",
                    letterSpacing: "0.04em",
                  }}
                >
                  Desk: {houseVoice(saga.primaryAgent)}
                </span>
              </div>

              <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 3.8rem)", marginBottom: 8, color: "#090d16" }}>
                {saga.romanNumeral}: {saga.title}
              </h1>
              <p style={{ fontSize: "1.35rem", fontWeight: 700, color: "#dc2626", marginBottom: 16, fontStyle: "italic" }}>
                {saga.subtitle}
              </p>
            </div>

            <div className="dc-code-seal">
              <span className="seal-top">APPROVED BY</span>
              <span className="seal-star">★ ★ ★</span>
              <span className="seal-bot">IZNO & HUSH</span>
            </div>
          </div>

          <div
            className="dc-issue-split"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              marginTop: 20,
              paddingTop: 20,
              borderTop: "3px solid #090d16",
            }}
          >
            <div style={{ backgroundColor: "#fff5f5", border: "2.5px solid #dc2626", borderRadius: 12, padding: 18, boxShadow: "3px 3px 0px #dc2626" }}>
              <strong style={{ color: "#b91c1c", fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "var(--font-comic-title)" }}>
                ⚠️ The Author Crisis:
              </strong>
              <p style={{ fontSize: "1rem", color: "#7f1d1d", marginTop: 6, lineHeight: 1.5, fontWeight: 700 }}>
                {saga.crisisSummary}
              </p>
            </div>

            <div style={{ backgroundColor: "#f0fdf4", border: "2.5px solid #10b981", borderRadius: 12, padding: 18, boxShadow: "3px 3px 0px #10b981" }}>
              <strong style={{ color: "#047857", fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "var(--font-comic-title)" }}>
                ★ The house desk:
              </strong>
              <p style={{ fontSize: "1rem", color: "#064e3b", marginTop: 6, lineHeight: 1.5, fontWeight: 700 }}>
                {houseVoice(saga.swarmSolutionSummary)}
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            COMIC OS LIVE PIPELINE TERMINAL (Simulated Swarm Activity)
           ========================================================================= */}
        <div
          style={{
            backgroundColor: "#090d16",
            color: "#22c55e",
            borderRadius: 16,
            border: "3.5px solid #090d16",
            boxShadow: "6px 6px 0px #090d16",
            padding: 24,
            marginBottom: 48,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1.5px solid #334155", paddingBottom: 12, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ef4444", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#f59e0b", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10b981", display: "inline-block" }} />
              <span style={{ fontSize: "0.92rem", fontWeight: 800, color: "#fde047", marginLeft: 8, fontFamily: "var(--font-comic-title)" }}>
                HOUSE DESK · {saga.slug.toUpperCase()}
              </span>
            </div>
            <span style={{ fontSize: "0.8rem", color: "#10b981", fontWeight: 800 }}>● ALL ENGINES LIVE</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {saga.simulatedLogs.map((log, idx) => (
              <div key={idx} style={{ fontSize: "0.92rem", display: "flex", gap: 12 }}>
                <span style={{ color: "#64748b" }}>[{String(idx + 1).padStart(2, "0")}]</span>
                <span style={{ color: log.includes("SECURED") || log.includes("OK") || log.includes("VERIFIED") ? "#38bdf8" : log.includes("READY") || log.includes("COMPLETE") ? "#fde047" : "#22c55e" }}>
                  {houseVoice(log)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            THE 8 PANELS: Detailed Comic & Pipeline Breakdown
           ========================================================================= */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontSize: "2.2rem", margin: 0, color: "#090d16" }}>
            Full 8-Panel Forensic Pipeline Breakdown:
          </h2>
          <span className="dc-onomatopoeia dc-burst-blue" style={{ fontSize: "0.95rem" }}>
            *8_PANEL_DEEP_DIVE*
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          {saga.panels.map((p, idx) => (
            <Frame
              key={p.panelNumber}
              className="ls-frame dc-panel-split"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(280px, 380px) 1fr",
                gap: 32,
                alignItems: "start",
                padding: 28,
                backgroundColor: "#ffffff",
                border: "3.5px solid #090d16",
                boxShadow: "6px 6px 0px #090d16",
              }}
            >
              {/* Left Column: Comic Artwork */}
              <div>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1/1",
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "3.5px solid #090d16",
                    boxShadow: "5px 5px 0px #090d16",
                  }}
                >
                  <Image
                    src={`/stories/gallery/${p.filename}`}
                    alt={p.title}
                    fill
                    unoptimized
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                  />
                  <span className="dc-panel-badge">
                    PANEL {idx + 1}/8
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                  <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "#64748b" }}>
                    Illustration #{p.panelNumber} of 56
                  </span>
                  <span
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 800,
                      backgroundColor: p.agentInCharge.color,
                      color: "#ffffff",
                      padding: "2px 10px",
                      borderRadius: 6,
                      fontFamily: "var(--font-comic-title)",
                      border: "1.5px solid #090d16",
                    }}
                  >
                    {houseVoice(p.agentInCharge.name)}
                  </span>
                </div>
              </div>

              {/* Right Column: Narrative & Detailed Technical Breakdown */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Comic Caption Box */}
                <div className="dc-caption-box">
                  <span style={{ fontSize: "0.8rem", fontWeight: 900, textTransform: "uppercase", color: "#dc2626", fontFamily: "var(--font-comic-title)" }}>
                    ★ STORY NARRATIVE & DIALOGUE
                  </span>
                  <h3 style={{ fontSize: "1.5rem", margin: "4px 0 8px 0", color: "#090d16" }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: "1.1rem", fontWeight: 700, color: "#090d16", lineHeight: 1.5 }}>
                    &ldquo;{houseVoice(p.storyProse)}&rdquo;
                  </p>
                </div>

                {/* The Technical Problem */}
                <div style={{ backgroundColor: "#f8fafc", border: "2px solid #cbd5e1", borderRadius: 10, padding: 14 }}>
                  <strong style={{ fontSize: "0.88rem", textTransform: "uppercase", color: "#b91c1c", letterSpacing: "0.06em", fontFamily: "var(--font-comic-title)" }}>
                    The Technical Friction / Gatekeeper Tax:
                  </strong>
                  <p style={{ fontSize: "0.95rem", color: "#334155", marginTop: 4, fontWeight: 600 }}>
                    {p.problem}
                  </p>
                </div>

                {/* How We Tackle It (Step-by-Step) */}
                <div style={{ backgroundColor: "#f0fdf4", border: "2px solid #10b981", borderRadius: 10, padding: 14 }}>
                  <strong style={{ fontSize: "0.88rem", textTransform: "uppercase", color: "#047857", letterSpacing: "0.06em", fontFamily: "var(--font-comic-title)" }}>
                    ★ How the house sets this desk:
                  </strong>
                  <ul style={{ margin: "6px 0 0 0", paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4 }}>
                    {p.howWeTackleIt.map((step, sIdx) => (
                      <li key={sIdx} style={{ fontSize: "0.95rem", color: "#064e3b", fontWeight: 700 }}>
                        {houseVoice(step)}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Meta details footer */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 4, paddingTop: 10, borderTop: "2px dashed #cbd5e1", fontSize: "0.88rem" }}>
                  <div>
                    <span style={{ color: "#64748b" }}>Mechanism: </span>
                    <strong style={{ color: "#090d16" }}>{p.technicalMechanism}</strong>
                  </div>
                  <div>
                    <span style={{ color: "#64748b" }}>Time Saved: </span>
                    <strong style={{ color: "#16a34a" }}>{p.timeSaved}</strong>
                  </div>
                  <div>
                    <span style={{ color: "#64748b" }}>Author Input: </span>
                    <strong style={{ color: "#1d4ed8" }}>0 Minutes (1-Click Autopilot)</strong>
                  </div>
                </div>
              </div>
            </Frame>
          ))}
        </div>

        {/* =========================================================================
            BOTTOM ISSUE NAVIGATION & ACTION
           ========================================================================= */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            marginTop: 48,
            paddingTop: 32,
            borderTop: "3.5px solid #090d16",
          }}
        >
          <div>
            {prevIssue ? (
              <Link href={`/sagas/${prevIssue.slug}`} className="ls-btn ls-btn-ghost">
                ← Previous: Issue #{prevIssue.issueNumber} ({prevIssue.romanNumeral})
              </Link>
            ) : (
              <Link href="/" className="ls-btn ls-btn-ghost">
                ← Back to Comic Landing
              </Link>
            )}
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <Link href="/" className="ls-btn ls-btn-blue">
              ▶ Watch Continuous Comic Video
            </Link>
            {nextIssue ? (
              <Link href={`/sagas/${nextIssue.slug}`} className="ls-btn">
                Next: Issue #{nextIssue.issueNumber} ({nextIssue.romanNumeral}) →
              </Link>
            ) : (
              <Link href="/checkout" className="ls-btn ls-btn-emerald">
                Claim Author Seat →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
