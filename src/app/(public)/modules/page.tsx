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
            color: "var(--color-text-primary, #0a0f1d)",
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
            color: "var(--color-text-secondary, #0369a1)",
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
            backgroundColor: "var(--wash-blue, rgba(2, 132, 199, 0.08))",
            border: "1px solid var(--color-border-cyan, rgba(2, 132, 199, 0.25))",
            color: "var(--color-primary, #0284c7)",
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
              className="st-card"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                border: isFeatured ? "1.5px solid var(--color-primary, #0284c7)" : undefined,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span
                    className="ls-mark"
                    style={{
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
                      color: isFeatured ? "var(--color-amber, #ea580c)" : "var(--color-primary, #0284c7)",
                    }}
                  >
                    ${module.fromUsd}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "1.45rem",
                    margin: "0 0 8px 0",
                    color: "var(--color-text-primary, #0a0f1d)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {module.name}
                </h3>

                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--color-text-muted, #475569)",
                    lineHeight: 1.45,
                    margin: "0 0 20px 0",
                  }}
                >
                  {module.summary}
                </p>
              </div>

              <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--color-border-glass, rgba(2, 132, 199, 0.15))" }}>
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
          border: "1.5px solid var(--color-border-amber, rgba(234, 88, 12, 0.3))",
          backgroundColor: "var(--wash-amber, rgba(234, 88, 12, 0.05))",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 18,
        }}
      >
        <div>
          <h4 style={{ margin: 0, color: "var(--color-text-amber, #ea580c)", fontSize: "1.25rem" }}>
            Need custom scoping or multiple desks?
          </h4>
          <p style={{ margin: "4px 0 0 0", color: "var(--color-text-muted, #475569)", fontSize: "0.95rem" }}>
            Book a strategy session with house strategists to plan your full launch campaign.
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="ls-btn ls-btn-ghost" href="/netherfiend/authors/apply">
            Book Strategy Call
          </Link>
          <Link className="ls-btn" href="/checkout">
            Go to Checkout Desk →
          </Link>
        </div>
      </div>
    </section>
  );
}
