import type { Metadata } from "next";
import { absoluteUrl, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy draft · Swytch presents Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/privacy") },
};

export default function NazarickPrivacyPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-draft">[DRAFT] Counsel has not signed this page.</p>
      <h1 className="nz-display">Privacy</h1>
      <p className="nz-lede">
        The storefront collects the pen name, email, book notes, and the modules you select, then hands that order to the guardian webhook when it is configured. UTM tags from the link you followed are stored with the page view. The author portal reads a Firebase sign-in and only the progress the bots have written for that account.
      </p>
      <p className="nz-lede">
        Coming soon rooms (the author website, chapter downloads, Telegram, ARC, inbox watch, cross-promo, and sentiment insights) are not opened by submitting the form.
      </p>
      <p className="nz-lede">
        The founding-author form stores your name, email, book title, genre, the offer you chose, and the campaign tags on the link you followed. That signup is sent to MailerLite as unconfirmed until you confirm the email. Kazua on Telegram only messages people who start the bot. /stop, or blocking the bot, ends those messages.
      </p>
      <p className="nz-lede">{LEGAL_PLACEHOLDERS.jurisdiction}</p>
    </div>
  );
}
