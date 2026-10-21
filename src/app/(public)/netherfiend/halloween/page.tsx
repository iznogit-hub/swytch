import type { Metadata } from "next";
import Link from "next/link";
import { readerSession } from "@/auth";
import { Crest } from "@/components/nazarick/crest";
import { CoverPlate } from "@/components/storefront/art";
import { Countdown } from "@/components/storefront/countdown";
import { Frame } from "@/components/storefront/shell";
import { HALLOWEEN_END_MS, halloweenPhase } from "@/lib/campaign/halloween";
import { joinHalloween } from "@/lib/campaign/actions";
import { foundingSeats, seatForEmail } from "@/lib/campaign/seats";
import { TIERS, WEBSITE_INCLUDED } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Halloween vigil",
  description: "21–31 October 2026. A free Netherfiend read, and a founding cohort of 10 authors.",
  alternates: { canonical: absoluteUrl("/netherfiend/halloween") },
};

const RESULT: Record<string, string> = {
  unconfirmed: "Check your inbox to confirm. Nothing is delivered before you confirm.",
  held: "Your request is in the house ledger. The confirmation letter is not sending yet, because the list desk is not connected.",
  unstored: "The list desk is not open. Your address was not stored.",
  error: "The name, email, or consent could not be read.",
  slow: "Too many attempts from this connection. Wait a little, then try again.",
};

export default async function HalloweenPage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  const params = await searchParams;
  const phase = halloweenPhase(Date.now());
  const seats = await foundingSeats();
  const session = await readerSession();
  const held = session?.user?.email ? await seatForEmail(session.user.email) : null;
  const note = params.result ? RESULT[params.result] : "";
  const nextTier = held === "initiate" ? "ascendant" : held === "ascendant" ? "sovereign" : held === "sovereign" ? null : "ascendant";

  return (
    <section className="ls-wrap ls-section ls-vigil">
      <header className="ls-rise">
        <p className="ls-kicker">21–31 October 2026</p>
        <h1>The Halloween vigil.</h1>
        <p className="ls-lede">
          loyalties.space presents Netherfiend. For these eleven nights the free read waits in the library, and the founding cohort is held at ten authors.
        </p>
      </header>

      <div className="ls-vigil-stage">
        <Frame className="ls-vigil-clock-frame">
          <p className="ls-office">Closes 31 October, 11:59 p.m. US Eastern</p>
          {phase === "before" ? <p>The vigil has not opened.</p> : null}
          {phase === "closed" ? <p>The vigil has closed. The seats and the library remain.</p> : null}
          {phase === "open" ? <Countdown endsAt={HALLOWEEN_END_MS} /> : null}
          <span className="ls-vigil-flame" aria-hidden="true" />
        </Frame>
        <Frame>
          <div className="ls-cover">
            <CoverPlate />
            <p className="ls-cover-note">Free read</p>
            <p className="ls-display" style={{ fontSize: "1.6rem" }}>Netherfiend</p>
          </div>
          <p className="ls-lede">Every card is a door. The novella is listed in the library. Where the manuscript is not on the shelf yet, the page says so.</p>
          <div className="ls-actions">
            <Link className="ls-btn" href="/read/netherfiend">
              Open the free read
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/library">
              The whole library
            </Link>
          </div>
        </Frame>
      </div>

      <Frame className="ls-vigil-seats">
        <Crest className="ls-tier-crest" />
        <p className="ls-kicker">Founding cohort</p>
        <h2>Ten seats. No invented tally.</h2>
        {seats ? (
          <p className="ls-price" aria-live="polite">
            {seats.remaining} <span>seats remaining of {seats.limit}</span>
          </p>
        ) : (
          <p className="ls-notice">The ledger is not connected, so this page will not guess how many seats remain.</p>
        )}
        <p>{WEBSITE_INCLUDED}</p>
        {held ? <p className="ls-mark">Your recorded seat: {held}</p> : null}
      </Frame>

      <div className="ls-tier-stair" aria-label="Founding seats">
        {TIERS.map((tier) => {
          const current = held === tier.id;
          const urged = nextTier === tier.id;
          return (
            <Frame key={tier.id} className={urged ? "ls-tier ls-tier-popular" : "ls-tier"}>
              {current ? <p className="ls-mark">Your seat</p> : urged ? <p className="ls-mark">Next seat</p> : <p className="ls-office">{tier.name}</p>}
              <h2>{tier.name}</h2>
              <p className="ls-price">
                ${tier.priceUsd.toLocaleString("en-US")} <span>founding</span>
              </p>
              <div className="ls-actions">
                <Link className="ls-btn" href={`/tiers#${tier.id}`}>
                  {current ? "Review this seat" : `Take ${tier.name}`}
                </Link>
              </div>
            </Frame>
          );
        })}
      </div>

      <Frame id="opt-in">
        <p className="ls-kicker">The list</p>
        <h2>Ask for the vigil letter.</h2>
        <p className="ls-lede">
          This is a separate opt-in for the Halloween note. It uses double opt-in when the list desk is connected. The box starts unticked. Leaving it unticked sends nothing.
        </p>
        {phase === "closed" ? <p className="ls-notice">The vigil has closed. This form no longer takes names.</p> : null}
        {note ? (
          <p className="ls-alert" role="status">
            {note}
          </p>
        ) : null}
        {phase !== "closed" ? (
          <form action={joinHalloween} className="ls-form">
            <label className="ls-hp">
              Company
              <input name="company" type="text" tabIndex={-1} autoComplete="off" />
            </label>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required maxLength={120} />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required maxLength={200} />
            </label>
            <fieldset className="ls-choice">
              <legend>Seat you are considering, if any</legend>
              <label>
                <input type="radio" name="tier" value="" defaultChecked /> Not yet
              </label>
              <label>
                <input type="radio" name="tier" value="initiate" /> Initiate
              </label>
              <label>
                <input type="radio" name="tier" value="ascendant" /> Ascendant
              </label>
              <label>
                <input type="radio" name="tier" value="sovereign" /> Sovereign
              </label>
            </fieldset>
            <label className="ls-check">
              <input type="checkbox" name="consent" />
              <span>Send me the Halloween letter. I understand a confirmation comes first, and that this is not the same as buying a seat.</span>
            </label>
            <button className="ls-btn" type="submit">
              Request the letter
            </button>
          </form>
        ) : null}
      </Frame>
    </section>
  );
}
