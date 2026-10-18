import type { Metadata } from "next";
import { absoluteUrl, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy draft · Swytch presents Netherfiend" },
  alternates: { canonical: absoluteUrl("/netherfiend/privacy") },
};

export default function NazarickPrivacyPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-draft">[DRAFT] Counsel has not signed this page.</p>
      <h1 className="nz-display">Privacy</h1>
      <p className="nz-lede">
        Forms on these pages collect the name, email, and notes you submit. Campaign tags on the link you followed may be stored with that request. A signed-in author portal, when it is open, reads only that account.
      </p>
      <p className="nz-lede">
        Coming soon rooms (the author website, chapter downloads, Telegram, ARC, inbox watch, cross-promo, and sentiment insights) are not opened by submitting the form.
      </p>
      <p className="nz-lede">
        Where a list is open, a signup is sent to MailerLite as unconfirmed until you confirm the email. The free-book form on this site does not yet write to that list. Telegram messages, when that room opens, go only to people who choose to enter.
      </p>
      <p className="nz-lede">{LEGAL_PLACEHOLDERS.jurisdiction}</p>
    </div>
  );
}
