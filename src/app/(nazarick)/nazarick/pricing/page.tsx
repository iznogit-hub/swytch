import type { Metadata } from "next";
import Link from "next/link";
import { ShelfBadge } from "@/components/nazarick/badge";
import { COMING_SOON_LINES, shelfState } from "@/lib/nazarick/availability";
import { CREDIT_PACKS, MODULES, TIERS, authorFacingFeatures, comparisonCell, groupedAuthorFeatures } from "@/lib/nazarick/catalog";
import { absoluteUrl, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Tiers · Swytch presents Nazarick" },
  description: "Free $0, Plus $29/mo, Pro $99/mo. Modules and credit packs. Billing is not connected.",
  alternates: { canonical: absoluteUrl("/nazarick/pricing") },
};

function mark(cell: ReturnType<typeof comparisonCell>) {
  if (cell === "yes") return "Yes";
  if (cell === "basic") return "Basic";
  if (cell === "addon") return "Add-on";
  return "—";
}

export default function PricingPage() {
  const groups = groupedAuthorFeatures();
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">Price book v2</p>
      <h1 className="nz-display" style={{ fontSize: "2.6rem", lineHeight: 1 }}>Three seats in the hall.</h1>
      <p className="nz-lede">
        One credit is one US dollar of service credit. It is not cash and it never buys a review. {authorFacingFeatures().length} author-facing features sit below. Excluded tools are not sold here.
      </p>
      <div className="nz-scroller" style={{ marginTop: 18 }}>
        {TIERS.map((tier) => (
          <article key={tier.id} className="nz-tier">
            <h2 className="nz-display" style={{ margin: 0 }}>{tier.name}</h2>
            <p className="nz-price">${tier.monthlyUsd}<span style={{ fontSize: "1rem" }}>/mo</span></p>
            <p>{tier.id === "free" ? "No annual plan" : `$${tier.annualMonthlyUsd}/mo annual`}</p>
            <p>{tier.includedCredits} credits / month</p>
            <p>Spend cap {tier.spendCapUsd === null ? "—" : `$${tier.spendCapUsd}`}</p>
            <p>{tier.books} book {tier.books === 1 ? "profile" : "profiles"}</p>
            <p>{tier.website}</p>
            <p><ShelfBadge state="coming-soon" /> Author website</p>
            <p>Overage {tier.overageDiscount ? "10% off" : "à-la-carte rates"}</p>
          </article>
        ))}
      </div>
      <Link href="/nazarick/authors/apply" className="nz-btn" style={{ marginTop: 8 }}>
        Choose this on the next step
      </Link>

      <h2 className="nz-display" style={{ marginTop: 36 }}>Modules</h2>
      <p className="nz-lede">
        <ShelfBadge state="coming-soon" /> The website unlock rule stays in the price book: Plus, Pro, or any module of $29 or more. It is not live. A $9 chapter page would not unlock it.
      </p>
      <ul className="nz-lede">
        {COMING_SOON_LINES.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <div className="nz-row" style={{ marginTop: 12 }}>
        {MODULES.filter((mod) => mod.priceUsd > 0 || mod.id === "A2" || mod.id === "B4").map((mod) => (
          <article key={mod.id} className="nz-card">
            <p className="nz-kicker">{mod.id}</p>
            <ShelfBadge state={shelfState(mod.id)} />
            <h3 className="nz-display" style={{ margin: "4px 0" }}>{mod.name}</h3>
            <p>${mod.priceUsd}{mod.cadence === "monthly" ? "/mo" : ""}{mod.passThrough ? " + vendor fee" : ""}</p>
            <p className="nz-lede">{mod.summary}</p>
            <p className="nz-lede">{mod.includedIn.length ? `Included in ${mod.includedIn.join(", ")}` : "Add-on"} · {mod.credits === null ? "not sold in credits" : `${mod.credits} credits`}</p>
          </article>
        ))}
      </div>

      <h2 className="nz-display" style={{ marginTop: 36 }}>Credit packs</h2>
      <p className="nz-lede">Shown only. There is no checkout.</p>
      <div className="nz-row">
        {CREDIT_PACKS.map((pack) => (
          <article key={pack.id} className="nz-card">
            <h3 className="nz-display" style={{ margin: 0 }}>{pack.label}</h3>
            <p>${pack.paysUsd} → {pack.credits} credits · bonus {pack.bonusLabel}</p>
          </article>
        ))}
      </div>

      <h2 className="nz-display" style={{ marginTop: 36 }}>Comparison</h2>
      {groups.map((group) => (
        <details key={group.group} className="nz-fold">
          <summary>{group.group}</summary>
          {group.features.map((feature) => (
            <div key={feature.n} className="nz-compare">
              <span>{feature.name}</span>
              <span>{mark(comparisonCell(feature, "free"))}</span>
              <span>{mark(comparisonCell(feature, "plus"))}</span>
              <span>{mark(comparisonCell(feature, "pro"))}</span>
            </div>
          ))}
        </details>
      ))}
      <div className="nz-lede" style={{ marginTop: 20 }}>
        <p className="nz-draft">[DRAFT] {LEGAL_PLACEHOLDERS.refunds}</p>
        <p>{LEGAL_PLACEHOLDERS.credits}</p>
        <p>{LEGAL_PLACEHOLDERS.jurisdiction}</p>
        <p>{LEGAL_PLACEHOLDERS.payments}</p>
      </div>
    </div>
  );
}
