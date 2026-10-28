import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DETAILED_SAGAS, getDetailedSagaBySlug } from "@/config/sagas-detail";
import { Frame } from "@/components/storefront/frame";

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
    title: `${saga.romanNumeral}: ${saga.title} · Comic OS Issue #${saga.issueNumber}`,
    description: `${saga.subtitle}. How our autonomous multi-agent swarm solves this author crisis in forensic detail.`,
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
    <div className="ls-saga-detail-page" style={{ paddingBlock: 32 }}>
      <div className="ls-wrap">
        {/* =========================================================================
            COMIC OS BREADCRUMB & ISSUE HEADER
           ========================================================================= */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <Link
            href="/"
            className="ls-btn ls-btn-ghost"
            style={{ padding: "6px 14px", fontSize: "0.85rem", display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            ← Return to Main Comic Video
          </Link>
          <span
            style={{
              fontSize: "0.82rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#2563eb",
              backgroundColor: "#eff6ff",
              padding: "4px 12px",
              borderRadius: 999,
              border: "1.5px solid #2563eb",
            }}
          >
            LOYALTIES COMIC OS · ISSUE #{saga.issueNumber}
          </span>
        </div>

        {/* Issue Banner */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "3px solid #0f172a",
            borderRadius: 20,
            padding: "32px 36px",
            boxShadow: "6px 6px 0px #0f172a",
            marginBottom: 36,
            background: "linear-gradient(135deg, #ffffff 0%, #fff1f2 100%)",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            <span className="ls-kicker">{saga.heroKicker}</span>
            <span
              style={{
                fontSize: "0.78rem",
                fontWeight: 800,
                textTransform: "uppercase",
                padding: "4px 10px",
                borderRadius: 999,
                backgroundColor: "#ecfdf5",
                color: "#059669",
                border: "1px solid #059669",
              }}
            >
              Primary: {saga.primaryAgent}
            </span>
          </div>

          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginBottom: 8, color: "#0f172a" }}>
            {saga.romanNumeral}: {saga.title}
          </h1>
          <p style={{ fontSize: "1.25rem", fontWeight: 700, color: "#f43f5e", marginBottom: 16 }}>
            {saga.subtitle}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              marginTop: 20,
              paddingTop: 20,
              borderTop: "2px solid #0f172a",
            }}
          >
            <div style={{ backgroundColor: "#fff5f5", border: "1.5px solid #ef4444", borderRadius: 12, padding: 16 }}>
              <strong style={{ color: "#b91c1c", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                ⚠️ The Author Crisis
              </strong>
              <p style={{ fontSize: "0.95rem", color: "#7f1d1d", marginTop: 4, lineHeight: 1.5 }}>
                {saga.crisisSummary}
              </p>
            </div>

            <div style={{ backgroundColor: "#f0fdf4", border: "1.5px solid #10b981", borderRadius: 12, padding: 16 }}>
              <strong style={{ color: "#047857", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                ⚡ The Autonomous Swarm Solution
              </strong>
              <p style={{ fontSize: "0.95rem", color: "#064e3b", marginTop: 4, lineHeight: 1.5 }}>
                {saga.swarmSolutionSummary}
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            COMIC OS LIVE PIPELINE TERMINAL (Simulated Swarm Activity)
           ========================================================================= */}
        <div
          style={{
            backgroundColor: "#0f172a",
            color: "#f8fafc",
            borderRadius: 16,
            border: "3px solid #0f172a",
            boxShadow: "6px 6px 0px #0f172a",
            padding: 24,
            marginBottom: 48,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #334155", paddingBottom: 12, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ef4444", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#f59e0b", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10b981", display: "inline-block" }} />
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#94a3b8", marginLeft: 8 }}>
                SWARM PIPELINE MONITOR · {saga.slug.toUpperCase()}
              </span>
            </div>
            <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 800 }}>● ALL ENGINES LIVE</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {saga.simulatedLogs.map((log, idx) => (
              <div key={idx} style={{ fontSize: "0.88rem", display: "flex", gap: 12 }}>
                <span style={{ color: "#64748b" }}>[{String(idx + 1).padStart(2, "0")}]</span>
                <span style={{ color: log.includes("SECURED") || log.includes("OK") || log.includes("VERIFIED") ? "#38bdf8" : log.includes("READY") || log.includes("COMPLETE") ? "#4ade80" : "#f1f5f9" }}>
                  {log}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            THE 8 PANELS: Detailed Comic & Pipeline Breakdown
           ========================================================================= */}
        <h2 style={{ fontSize: "1.8rem", marginBottom: 24, color: "#0f172a" }}>
          Full 8-Panel Pipeline Breakdown:
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {saga.panels.map((p, idx) => (
            <Frame
              key={p.panelNumber}
              className="ls-frame"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(280px, 380px) 1fr",
                gap: 32,
                alignItems: "start",
                padding: 28,
                backgroundColor: "#ffffff",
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
                    border: "3px solid #0f172a",
                    boxShadow: "5px 5px 0px #0f172a",
                  }}
                >
                  <Image
                    src={`/stories/gallery/${p.filename}`}
                    alt={p.title}
                    fill
                    sizes="380px"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                  <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "#64748b" }}>
                    Panel {idx + 1} of 8 (Image #{p.panelNumber})
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      backgroundColor: p.agentInCharge.color,
                      color: "#ffffff",
                      padding: "2px 8px",
                      borderRadius: 6,
                    }}
                  >
                    {p.agentInCharge.name}
                  </span>
                </div>
              </div>

              {/* Right Column: Narrative & Detailed Technical Breakdown */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Comic Caption Box */}
                <div
                  style={{
                    backgroundColor: "#fef9c3",
                    border: "2px solid #0f172a",
                    borderRadius: 10,
                    padding: "14px 18px",
                    boxShadow: "3px 3px 0px #0f172a",
                  }}
                >
                  <span style={{ fontSize: "0.72rem", fontWeight: 900, textTransform: "uppercase", color: "#854d0e" }}>
                    Story Narrative
                  </span>
                  <h3 style={{ fontSize: "1.3rem", margin: "2px 0 6px 0", color: "#1c1917" }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: "1.05rem", fontWeight: 600, color: "#292524", lineHeight: 1.5 }}>
                    &ldquo;{p.storyProse}&rdquo;
                  </p>
                </div>

                {/* The Technical Problem */}
                <div style={{ backgroundColor: "#f8fafc", border: "1.5px solid #cbd5e1", borderRadius: 10, padding: 14 }}>
                  <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", color: "#b91c1c", letterSpacing: "0.06em" }}>
                    The Technical Friction:
                  </strong>
                  <p style={{ fontSize: "0.92rem", color: "#334155", marginTop: 4 }}>
                    {p.problem}
                  </p>
                </div>

                {/* How We Tackle It (Step-by-Step) */}
                <div style={{ backgroundColor: "#f0fdf4", border: "1.5px solid #10b981", borderRadius: 10, padding: 14 }}>
                  <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", color: "#047857", letterSpacing: "0.06em" }}>
                    ⚡ How the Autonomous Swarm Tackles It:
                  </strong>
                  <ul style={{ margin: "6px 0 0 0", paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4 }}>
                    {p.howWeTackleIt.map((step, sIdx) => (
                      <li key={sIdx} style={{ fontSize: "0.92rem", color: "#064e3b", fontWeight: 600 }}>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Meta details footer */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 4, paddingTop: 10, borderTop: "1.5px dashed #cbd5e1", fontSize: "0.82rem" }}>
                  <div>
                    <span style={{ color: "#64748b" }}>Mechanism: </span>
                    <strong style={{ color: "#0f172a" }}>{p.technicalMechanism}</strong>
                  </div>
                  <div>
                    <span style={{ color: "#64748b" }}>Time Saved: </span>
                    <strong style={{ color: "#16a34a" }}>{p.timeSaved}</strong>
                  </div>
                  <div>
                    <span style={{ color: "#64748b" }}>Author Input Required: </span>
                    <strong style={{ color: "#2563eb" }}>0 Minutes (1-Click Approval)</strong>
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
            borderTop: "3px solid #0f172a",
          }}
        >
          <div>
            {prevIssue ? (
              <Link href={`/sagas/${prevIssue.slug}`} className="ls-btn ls-btn-ghost">
                ← Previous: {prevIssue.romanNumeral}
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
                Next Issue: {nextIssue.romanNumeral} →
              </Link>
            ) : (
              <Link href="/catalog" className="ls-btn">
                Browse Bookstore →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
