import type { Metadata } from "next";
import { Colophon } from "@/components/comic/colophon";
import { absoluteUrl, BRAND_LINE, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: `Privacy draft · ${BRAND_LINE}` },
  alternates: { canonical: absoluteUrl("/netherfiend/privacy") },
};

export default function NazarickPrivacyPage() {
  return (
    <Colophon kicker="Colophon · Privacy draft" title="Privacy" notice="[DRAFT] Counsel has not signed this page.">
      <p>
        Forms on these pages collect the name, email, and notes you submit. Campaign tags on the link you followed may be stored with that request. A signed-in author portal, when it is open, reads only that account.
      </p>
      <p>
        Coming soon rooms (the author website, chapter downloads, Telegram, ARC, inbox watch, cross-promo, and sentiment insights) are not opened by submitting the form.
      </p>
      <p>
        Where a list is open, a signup is sent to MailerLite as unconfirmed until you confirm the email. The free-book form on this site does not yet write to that list. Telegram messages, when that room opens, go only to people who choose to enter.
      </p>
      <p>{LEGAL_PLACEHOLDERS.jurisdiction}</p>
    </Colophon>
  );
}
