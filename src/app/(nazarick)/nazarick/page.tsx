import Link from "next/link";
import { TIERS } from "@/lib/nazarick/catalog";
import { LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export default function NazarickHomePage() {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#d4652f]">loyalties.space</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] text-[#f7f1e8] sm:text-6xl">
            Nazarick, presented by Swytch.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#d9cbb8]">
            An author agency you can start without a meeting. You pick Free, Plus, or Pro, add modules if you want
            them, and Nazarick writes the per-author config: chapter page, opt-in, welcome sequence, Telegram hooks,
            and an ARC desk when you buy one.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/nazarick/authors/apply" className="rounded-full bg-[#d4652f] px-5 py-3 font-medium text-[#1a100c]">
              Onboard
            </Link>
            <Link href="/nazarick/pricing" className="rounded-full border border-[#6a5c50] px-5 py-3 text-[#f4efe6]">
              See the three tiers
            </Link>
          </div>
        </div>
        <aside className="border border-[#3a322b] bg-[#1b1714] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[#c4b6a4]">What a reader gets</p>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#efe4d4]">
            <li>1. An unticked consent box and a privacy link.</li>
            <li>2. A confirmation email before any file.</li>
            <li>3. A watermarked copy that expires.</li>
            <li>4. No request for a star rating, and no gift for a review.</li>
          </ol>
        </aside>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 md:grid-cols-3">
        {TIERS.map((tier) => (
          <article key={tier.id} className="border border-[#3a322b] bg-[#1b1714] p-6">
            <h2 className="font-serif text-3xl">{tier.name}</h2>
            <p className="mt-3 text-3xl text-[#f4efe6]">
              ${tier.monthlyUsd}
              <span className="text-base text-[#b7aa98]">/mo</span>
            </p>
            {tier.id !== "free" && (
              <p className="mt-1 text-sm text-[#d9cbb8]">${tier.annualMonthlyUsd}/mo billed annually</p>
            )}
            <p className="mt-4 text-sm text-[#d9cbb8]">{tier.website}</p>
            <p className="mt-2 text-sm text-[#b7aa98]">
              {tier.includedCredits} credits included · cap {tier.spendCapUsd === null ? "none" : `$${tier.spendCapUsd}`}
            </p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl">How it runs</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-4">
          {[
            ["01", "You onboard", "Pen name, books, sample, links, and consent."],
            ["02", "You pick a tier", "Free, Plus, or Pro, plus any à-la-carte module."],
            ["03", "Config is written", "Landing, welcome blueprint, Telegram, and ARC if purchased."],
            ["04", "Sends wait on the log", "The approval gate is on. A rule can auto-approve later."],
          ].map(([n, title, body]) => (
            <div key={n}>
              <p className="text-[#d4652f]">{n}</p>
              <h3 className="mt-2 font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#d9cbb8]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8">
        <p className="max-w-3xl text-sm leading-relaxed text-[#b7aa98]">{LEGAL_PLACEHOLDERS.payments}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#b7aa98]">{LEGAL_PLACEHOLDERS.refunds}</p>
      </section>
    </div>
  );
}
