import type { Metadata } from "next";
import Link from "next/link";
import { OfferButton } from "@/components/storefront/offer-button";
import { MODULES, PRICE_NOTICE } from "@/config/storefront";
import { checkoutOpen } from "@/lib/shop/ready";

export const metadata: Metadata = {
  title: "Author Modules & Desks",
  description: "À la carte specialized author desks: BookFunnel delivery, ARC team legion, custom domain, and Amazon launch campaigns.",
};

const MODULE_TAGS: Record<string, string> = {
  site: "SOVEREIGN STORE",
  magnet: "AUDIENCE FUNNEL",
  arc: "LAUNCH LEGION",
  kdp: "RETAIL DESK",
  newsletter: "RETENTION",
  hall: "COMMUNITY",
  copy: "EDITORIAL",
  research: "OUTREACH",
  assets: "CREATIVE ASSETS",
  inbox: "DESK OPS",
  deliverability: "AUTHENTICATION",
  welcome: "AUTOMATION",
  report: "INTELLIGENCE",
};

export default function ModulesPage() {
  const pay = checkoutOpen();

  return (
    <section className="st-page ls-section" style={{ maxWidth: 1100, margin: "0 auto", paddingBottom: 64 }}>
      <header className="cb-mast" style={{ marginBottom: 40, textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "var(--font-display, var(--st-font))",
            fontSize: "clamp(2.4rem, 6vw, 4rem)",
            fontWeight: 900,
            letterSpacing: "-0.035em",
            lineHeight: 1.05,
            margin: "0 0 12px 0",
            color: "#ffffff",
            textShadow: "0 0 20px rgba(0, 240, 255, 0.8)",
          }}
        >
          Author Desks & Modules
        </h1>
        <p
          style={{
            fontSize: "1.15rem",
            fontWeight: 600,
            maxWidth: "68ch",
            margin: "0 auto 16px",
            color: "#7dd3fc",
            lineHeight: 1.5,
          }}
        >
          Select specialized modular desks for your book. BookFunnel delivery, ARC team legion, MailerLite automations, custom domain, and Amazon launch campaigns — with direct author checkout.
        </p>
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 9999,
            backgroundColor: "rgba(0, 240, 255, 0.1)",
            border: "1px solid rgba(0, 240, 255, 0.35)",
            color: "#00f0ff",
            fontSize: "0.88rem",
            fontWeight: 800,
            letterSpacing: "0.04em",
          }}
        >
          ⚡ {PRICE_NOTICE}
        </div>
      </header>

      {/* Grid of All 13 Modules */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
          gap: 22,
        }}
      >
        {MODULES.map((module) => {
          const isFeatured = module.id === "site" || module.id === "magnet" || module.id === "arc" || module.id === "kdp";
          const tag = MODULE_TAGS[module.id] ?? "SPECIALIZED DESK";

          return (
            <article
              key={module.id}
              style={{
                backgroundColor: "rgba(3, 9, 22, 0.92)",
                border: isFeatured ? "1.5px solid #00f0ff" : "1.5px solid rgba(0, 240, 255, 0.22)",
                borderRadius: 14,
                padding: 24,
                boxShadow: isFeatured ? "0 0 25px rgba(0, 240, 255, 0.22)" : "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span
                    className="ls-mark"
                    style={{
                      backgroundColor: isFeatured ? "#00f0ff" : "rgba(0, 240, 255, 0.15)",
                      color: isFeatured ? "#000000" : "#00f0ff",
                      border: isFeatured ? "none" : "1px solid rgba(0, 240, 255, 0.4)",
                      fontWeight: 800,
                      fontSize: "0.72rem",
                      letterSpacing: "0.06em",
                      padding: "3px 8px",
                      borderRadius: 4,
                    }}
                  >
                    {tag}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: "1.35rem",
                      fontWeight: 900,
                      color: isFeatured ? "#ffaa44" : "#00f0ff",
                      textShadow: isFeatured ? "0 0 10px rgba(255, 136, 0, 0.6)" : "0 0 8px rgba(0, 240, 255, 0.5)",
                    }}
                  >
                    ${module.fromUsd}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "1.45rem",
                    margin: "0 0 8px 0",
                    color: "#ffffff",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {module.name}
                </h3>

                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "#cbd5e1",
                    lineHeight: 1.45,
                    margin: "0 0 20px 0",
                  }}
                >
                  {module.summary}
                </p>
              </div>

              <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid rgba(0, 240, 255, 0.15)" }}>
                <OfferButton slug={module.slug} label={`Add Module · $${module.fromUsd}`} checkoutOpen={pay} />
              </div>
            </article>
          );
        })}
      </div>

      {/* Global Actions Footer */}
      <div
        style={{
          marginTop: 48,
          padding: 24,
          borderRadius: 14,
          border: "1.5px solid rgba(255, 136, 0, 0.4)",
          backgroundColor: "rgba(255, 136, 0, 0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 18,
        }}
      >
        <div>
          <h4 style={{ margin: 0, color: "#ffaa44", fontSize: "1.25rem", textShadow: "0 0 10px rgba(255, 136, 0, 0.5)" }}>
            Need custom scoping or multiple desks?
          </h4>
          <p style={{ margin: "4px 0 0 0", color: "#e2e8f0", fontSize: "0.95rem" }}>
            Book a strategy session with house strategists to plan your full launch campaign.
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="ls-btn" href="/netherfiend/authors/apply">
            Book Strategy Call
          </Link>
          <Link className="ls-btn ls-btn-amber" href="/checkout">
            Go to Checkout Desk →
          </Link>
        </div>
      </div>
    </section>
  );
}
