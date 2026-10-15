import { Fragment } from "react";
import type { Metadata } from "next";
import { authorFacingFeatures, CREDIT_PACKS, groupedAuthorFeatures, MODULES, TIERS } from "@/lib/nazarick/catalog";
import { comparisonCell } from "@/lib/nazarick/catalog";
import { absoluteUrl, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Pricing · Nazarick" },
  description: "Free $0, Plus $29/mo, Pro $99/mo. À-la-carte modules and credit packs. Billing is not connected.",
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
  const facing = authorFacingFeatures().length;
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#d4652f]">Price book v2</p>
      <h1 className="mt-3 font-serif text-5xl">Three tiers, then modules.</h1>
      <p className="mt-4 max-w-2xl text-[#d9cbb8]">
        One credit is one US dollar of service credit. It is not cash, not transferable, and it never buys a review.
        {facing} author-facing features are in the table. 26 excluded Swytch modules are not sold here.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {TIERS.map((tier) => (
          <article key={tier.id} className="border border-[#3a322b] bg-[#1b1714] p-6">
            <h2 className="font-serif text-3xl">{tier.name}</h2>
            <p className="mt-2 text-4xl">${tier.monthlyUsd}<span className="text-base text-[#b7aa98]">/mo</span></p>
            <p className="text-sm text-[#d9cbb8]">
              {tier.id === "free" ? "No annual plan" : `$${tier.annualMonthlyUsd}/mo annual`}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#efe4d4]">
              <li>{tier.includedCredits} included credits / month</li>
              <li>Spend cap {tier.spendCapUsd === null ? "—" : `$${tier.spendCapUsd}/mo`}</li>
              <li>{tier.books} book {tier.books === 1 ? "profile" : "profiles"}</li>
              <li>{tier.website}</li>
              <li>{tier.magnetBooks} free-chapter {tier.magnetBooks === 1 ? "book" : "books"}</li>
              <li>
                Overage {tier.overageDiscount ? `${tier.overageDiscount * 100}% off à-la-carte rates` : "à-la-carte rates"}
              </li>
            </ul>
          </article>
        ))}
      </div>

      <h2 className="mt-16 font-serif text-3xl">À la carte</h2>
      <p className="mt-2 max-w-2xl text-sm text-[#d9cbb8]">
        The author website unlocks with Plus, Pro, or any module priced at $29 or more. A $9 chapter page or a $25
        booking fee does not unlock it. Pass-through fees are never paid in credits.
      </p>
      <div className="mt-6 overflow-x-auto border border-[#3a322b]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-[#1b1714] text-[#c4b6a4]">
            <tr>
              <th className="px-3 py-2">Module</th>
              <th className="px-3 py-2">Price</th>
              <th className="px-3 py-2">Credits</th>
              <th className="px-3 py-2">Included</th>
            </tr>
          </thead>
          <tbody>
            {MODULES.filter((mod) => mod.priceUsd > 0).map((mod) => (
              <tr key={mod.id} className="border-t border-[#3a322b]">
                <td className="px-3 py-3">
                  <span className="text-[#d4652f]">{mod.id}</span> {mod.name}
                  <span className="mt-1 block text-[#b7aa98]">{mod.compliance}</span>
                </td>
                <td className="px-3 py-3">
                  ${mod.priceUsd}
                  {mod.cadence === "monthly" ? "/mo" : ""}
                  {mod.passThrough ? " + vendor fee at cost" : ""}
                </td>
                <td className="px-3 py-3">{mod.credits === null ? "Not sold in credits" : mod.credits}</td>
                <td className="px-3 py-3">{mod.includedIn.length ? mod.includedIn.join(", ") : "Add-on"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-16 font-serif text-3xl">Credit packs</h2>
      <p className="mt-2 text-sm text-[#d9cbb8]">Shown for the price book. There is no checkout, so packs cannot be bought yet.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        {CREDIT_PACKS.map((pack) => (
          <article key={pack.id} className="border border-[#3a322b] p-4">
            <h3 className="font-serif text-xl">{pack.label}</h3>
            <p className="mt-2">${pack.paysUsd}</p>
            <p className="text-sm text-[#d9cbb8]">{pack.credits} credits · bonus {pack.bonusLabel}</p>
            <p className="mt-3 text-xs uppercase tracking-wider text-[#b7aa98]">Billing not connected</p>
          </article>
        ))}
      </div>

      <h2 className="mt-16 font-serif text-3xl">Feature comparison</h2>
      <div className="mt-6 overflow-x-auto border border-[#3a322b]">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="sticky top-0 bg-[#1b1714] text-[#c4b6a4]">
            <tr>
              <th className="px-3 py-2">Feature</th>
              <th className="px-3 py-2">Free</th>
              <th className="px-3 py-2">Plus</th>
              <th className="px-3 py-2">Pro</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <Fragment key={group.group}>
                <tr className="bg-[#241c17]">
                  <td colSpan={4} className="px-3 py-2 text-xs uppercase tracking-[0.16em] text-[#d4652f]">
                    {group.group}
                  </td>
                </tr>
                {group.features.map((feature) => (
                  <tr key={feature.n} className="border-t border-[#2c261f]">
                    <td className="px-3 py-2">
                      {feature.name}
                      <span className="mt-1 block text-xs text-[#8f8376]">{feature.compliance}</span>
                    </td>
                    <td className="px-3 py-2">{mark(comparisonCell(feature, "free"))}</td>
                    <td className="px-3 py-2">{mark(comparisonCell(feature, "plus"))}</td>
                    <td className="px-3 py-2">{mark(comparisonCell(feature, "pro"))}</td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 space-y-3 text-sm leading-relaxed text-[#b7aa98]">
        <p>{LEGAL_PLACEHOLDERS.refunds}</p>
        <p>{LEGAL_PLACEHOLDERS.credits}</p>
        <p>{LEGAL_PLACEHOLDERS.jurisdiction}</p>
        <p>{LEGAL_PLACEHOLDERS.payments}</p>
      </div>
    </div>
  );
}
