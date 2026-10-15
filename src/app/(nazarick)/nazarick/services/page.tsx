import type { Metadata } from "next";
import Link from "next/link";
import { ShelfBadge } from "@/components/nazarick/badge";
import { COMING_SOON_LINES, shelfState } from "@/lib/nazarick/availability";
import { MODULES } from "@/lib/nazarick/catalog";
import { offeredModules } from "@/lib/nazarick/module-status";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Floors · Swytch presents Nazarick" },
  description: "Author modules and the Swytch studios that already run.",
  alternates: { canonical: absoluteUrl("/nazarick/services") },
};

const LINKS: Record<string, string> = {
  "Blurb optimizer": "/bookclicker/blurb-optimizer",
  "Caption alchemist": "/instagram/caption-alchemist",
  "Newsletter draft": "/mailerlite/newsletter-generator",
  "A+ content": "/bookclicker/aplus-generator",
  "Trailer studio": "/bookclicker/trailer-studio",
  "Press release": "/pr-distribution/ap-writer",
  "SEO planner": "/pr-distribution/seo-planner",
  "Sentiment, pasted reviews": "/bookclicker/sentiment-matrix",
  "Ads notes": "/facebook/roas-optimizer",
  "WhatsApp templates": "/whatsapp/template-generator",
  "Faceless reel": "/instagram/faceless-reels",
  "MailerLite group and subscriber": "/bookclicker/funnel-bridge",
};

export default function ServicesPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">Floors</p>
      <h1 className="nz-display" style={{ fontSize: "2.6rem", lineHeight: 1 }}>What the hall sells.</h1>
      <p className="nz-lede">
        Scrapers, group spinners, and cold messages stay in Swytch and are not on this shelf. Blurb polish and the SEO page are available. The list under them is coming soon.
      </p>
      <div className="nz-row" style={{ marginTop: 18 }}>
        <article className="nz-card">
          <ShelfBadge state="available" />
          <h2 className="nz-display">Blurb polish and SEO page</h2>
          <p className="nz-lede">These two are open. The studios call the existing Swytch routes.</p>
          <Link href="/nazarick/studio" className="nz-btn">Open the studios</Link>
        </article>
        <article className="nz-card">
          <ShelfBadge state="coming-soon" />
          <ul className="nz-lede">
            {COMING_SOON_LINES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </article>
        {offeredModules().filter((tool) => tool.name !== "Sentiment, pasted reviews").map((tool) => (
          <article key={tool.route} className="nz-card">
            <p className="nz-kicker">{tool.status === "needs-keys" ? `Needs ${tool.keys}` : tool.status}</p>
            <h2 className="nz-display" style={{ margin: "6px 0" }}>{tool.name}</h2>
            <p className="nz-lede">{tool.note}</p>
            <div className="nz-row">
              {LINKS[tool.name] ? <Link className="nz-btn ghost" href={LINKS[tool.name]}>Open the existing studio</Link> : null}
            </div>
          </article>
        ))}
        <Link href="/nazarick/studio" className="nz-btn">Try a book preset</Link>
      </div>
      <h2 className="nz-display" style={{ marginTop: 36 }}>À la carte</h2>
      <div className="nz-row">
        {MODULES.filter((mod) => mod.priceUsd > 0).map((mod) => (
          <article key={mod.id} className="nz-card">
            <p className="nz-kicker">{mod.id} · ${mod.priceUsd}{mod.cadence === "monthly" ? "/mo" : ""}</p>
            <ShelfBadge state={shelfState(mod.id)} />
            <h3 className="nz-display" style={{ margin: "4px 0" }}>{mod.name}</h3>
            <p className="nz-lede">{mod.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
