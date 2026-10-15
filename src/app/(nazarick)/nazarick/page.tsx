import Link from "next/link";
import { Crest } from "@/components/nazarick/crest";
import { ShelfBadge } from "@/components/nazarick/badge";
import { COMING_SOON_LINES } from "@/lib/nazarick/availability";
import { TIERS } from "@/lib/nazarick/catalog";
import { GUARDIANS } from "@/lib/nazarick/guardians";
import { featureEnabled } from "@/lib/nazarick/flags";
import { LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";
import { trackedTelegramGoUrl } from "@/lib/nazarick/telegram";

export default function NazarickHomePage() {
  const telegramHref = featureEnabled("NAZARICK_TELEGRAM_ENABLED") ? trackedTelegramGoUrl("visit") : null;
  return (
    <div className="nz-wrap nz-book">
      <nav className="nz-contents" aria-label="Chapters">
        <a href="#gates">I Gates</a>
        <a href="#guardians">II Guardians</a>
        <a href="#work">III Work</a>
        <a href="#launch">IV Launch</a>
      </nav>

      <section className="nz-chapter" id="gates">
        <p className="nz-kicker">Chapter I</p>
        <Crest />
        <h1 className="nz-display" style={{ fontSize: "clamp(2.7rem, 12vw, 4.2rem)", lineHeight: 0.92, margin: "8px 0" }}>
          The Gates
        </h1>
        <p className="nz-lede" style={{ fontSize: "1.2rem" }}>
          Swytch presents Nazarick. You open the book, name the work, and choose a seat. Billing is not connected. Nothing on this page charges a card.
        </p>
        <div className="nz-row" style={{ marginTop: 16 }}>
          <Link href="/nazarick/authors/apply" className="nz-btn">Begin the book</Link>
          <Link href="/nazarick/authors/apply?utm_campaign=founding_authors" className="nz-btn ghost">Free blurb or SEO page</Link>
          {telegramHref ? (
            <a href={telegramHref} className="nz-btn ghost">Kazua on Telegram</a>
          ) : null}
          <Link href="#launch" className="nz-btn ghost">Turn to the prices</Link>
        </div>
      </section>

      <section className="nz-chapter" id="guardians">
        <p className="nz-kicker">Chapter II</p>
        <h2 className="nz-display" style={{ fontSize: "2.4rem", margin: "8px 0" }}>The Guardians</h2>
        <p className="nz-lede">They are the staff of the book, not a menu of buttons. Each one does one job.</p>
        {GUARDIANS.map((guardian) => (
          <article key={guardian.name} className="nz-leaf">
            <p className="nz-kicker">{guardian.seal} · {guardian.name}</p>
            <p>{guardian.plain}</p>
            {guardian.soon ? <ShelfBadge state="coming-soon" /> : null}
            {!guardian.soon && (guardian.name === "Marrow" || guardian.name === "Index") ? <ShelfBadge state="available" /> : null}
          </article>
        ))}
      </section>

      <section className="nz-chapter" id="work">
        <p className="nz-kicker">Chapter III</p>
        <h2 className="nz-display" style={{ fontSize: "2.4rem", margin: "8px 0" }}>The Work</h2>
        <p className="nz-lede">Two jobs are open today. The rest of this chapter is still being set in type.</p>
        <article className="nz-leaf">
          <ShelfBadge state="available" />
          <h3 className="nz-display">Blurb polish</h3>
          <p className="nz-lede">Marrow can rewrite the back-cover copy from a synopsis you paste. The studio that does it is already running.</p>
          <Link href="/nazarick/studio" className="nz-btn">Open the blurb studio</Link>
        </article>
        <article className="nz-leaf">
          <ShelfBadge state="available" />
          <h3 className="nz-display">SEO page</h3>
          <p className="nz-lede">Index can draft the single page readers should find. One book, one page. Not a drip of hundreds.</p>
          <Link href="/nazarick/studio" className="nz-btn ghost">Open the SEO studio</Link>
        </article>
        <article className="nz-leaf">
          <ShelfBadge state="coming-soon" />
          <ul className="nz-lede">
            {COMING_SOON_LINES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="nz-chapter" id="launch">
        <p className="nz-kicker">Chapter IV</p>
        <h2 className="nz-display" style={{ fontSize: "2.4rem", margin: "8px 0" }}>The Launch</h2>
        <p className="nz-lede">The prices are final. The author website those prices unlock is coming soon.</p>
        <div className="nz-scroller">
          {TIERS.map((tier) => (
            <article key={tier.id} className="nz-tier">
              <h3 className="nz-display" style={{ margin: 0 }}>{tier.name}</h3>
              <p className="nz-price">${tier.monthlyUsd}<span style={{ fontSize: "1rem" }}>/mo</span></p>
              <p className="nz-lede">{tier.id === "free" ? "No annual plan" : `$${tier.annualMonthlyUsd}/mo annual`}</p>
              <p>{tier.includedCredits} credits · cap {tier.spendCapUsd === null ? "none" : `$${tier.spendCapUsd}`}</p>
              <p className="nz-lede">{tier.website}</p>
              <p><ShelfBadge state="coming-soon" /> Author website</p>
            </article>
          ))}
        </div>
        <p className="nz-lede" style={{ marginTop: 16 }}>{LEGAL_PLACEHOLDERS.payments}</p>
        <p className="nz-draft">{LEGAL_PLACEHOLDERS.refunds}</p>
      </section>
    </div>
  );
}
