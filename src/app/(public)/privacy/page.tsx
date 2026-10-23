import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { HOUSE_EMAIL } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What loyalties.space collects on the public house, and what it does not.",
  alternates: { canonical: absoluteUrl("/privacy") },
};

export default function PrivacyPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Privacy</p>
        <h1>What the house keeps.</h1>
        <p className="ls-notice">Counsel has not signed this page. It describes the storefront as it works today.</p>
      </header>
      <Frame>
        <h2>What a form collects</h2>
        <p>
          A name, an email, and the notes you type. A campaign tag on the link you followed may be stored with that request. A honeypot field is ignored. Addresses are not written into the server log.
        </p>
        <h2>Email subscribers</h2>
        <p>
          A Netherfiend letter signup collects an email and, if you type one, a first name. MailerLite is the processor for that list. The address is sent as unconfirmed. A confirmation letter has to be accepted before it is treated as opted in. The free EPUB and PDF are not part of that signup. Downloading them does not add you to the list.
        </p>
        <p>
          Every letter carries a one-click unsubscribe link. You can also read <Link href="/unsubscribe">how to unsubscribe</Link>. To ask for deletion of a subscriber record, write to <a href={`mailto:${HOUSE_EMAIL}`}>{HOUSE_EMAIL}</a> from that address, or use the <Link href="/data-deletion">data deletion</Link> page.
        </p>
        <h2>Other lists</h2>
        <p>
          When a list desk is connected, a signup is sent as unconfirmed. The Halloween letter, a free-book claim, and the AJ Ghost newsletter are separate lists. An unticked box is not an opt-in.
        </p>
        <h2>Accounts and orders</h2>
        <p>
          A magic-link sign-in stores the email you confirm. An order stores the seat or module, the currency, and the payment reference returned by Razorpay. The house does not store a card number.
        </p>
        <h2>The library</h2>
        <p>
          Reading progress is saved in this browser, and on your account when you are signed in and the ledger is connected. Public-domain text is fetched from Project Gutenberg. Narration uses the browser voice unless a narration desk is configured.
        </p>
        <h2>Asking for a copy or a deletion</h2>
        <p>
          Write to the house from the address on the account. The data-deletion page explains the request. This page does not claim a record is already gone.
        </p>
      </Frame>
    </section>
  );
}
