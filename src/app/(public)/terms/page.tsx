import type { Metadata } from "next";
import { Frame } from "@/components/storefront/shell";
import { WEBSITE_INCLUDED } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms of a founding seat, a module, and a free read at loyalties.space.",
  alternates: { canonical: absoluteUrl("/terms") },
};

export default function TermsPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Terms</p>
        <h1>How a seat is taken.</h1>
        <p className="ls-notice">Counsel has not signed this page. Prices on the tiers are the listed founding prices.</p>
      </header>
      <Frame>
        <h2>The house</h2>
        <p>
          loyalties.space presents Netherfiend and markets books for authors. You approve the voice. The house does not buy reviews and does not rent a reader list.
        </p>
        <h2>Seats and modules</h2>
        <p>
          Initiate is $199, Ascendant is $999, and Sovereign is $1,999. India pays the listed rupee amount. Modules start between $49 and $299. {WEBSITE_INCLUDED}
        </p>
        <h2>Payment</h2>
        <p>
          Razorpay takes US dollars or Indian rupees. Checkout stays closed until that desk is connected. A return page reports the ledger. It does not invent a paid order.
        </p>
        <h2>Free reads</h2>
        <p>
          A free book is delivered only after you confirm the address, and only when the file is actually on the shelf. A coming-soon page is not a manuscript.
        </p>
        <h2>The founding cohort</h2>
        <p>The cohort is limited to 10 paid seats. The live remaining count is shown only when the ledger can be read.</p>
      </Frame>
    </section>
  );
}
