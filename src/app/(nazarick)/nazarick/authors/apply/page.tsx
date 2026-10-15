import type { Metadata } from "next";
import { ApplyForm } from "@/components/nazarick/apply-form";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Begin · Swytch presents Nazarick" },
  description: "Choose a tier and the modules that are open. Coming soon items are labeled. Billing is not connected.",
  alternates: { canonical: absoluteUrl("/nazarick/authors/apply") },
};

export default function ApplyPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">The order</p>
      <h1 className="nz-display" style={{ fontSize: "2.4rem" }}>Leave your place in the book.</h1>
      <p className="nz-lede">
        Blurb polish and the SEO page can be requested now. The author website, chapter pages, portal, Telegram, ARC, inbox watch, cross-promo, and sentiment insights are coming soon. This does not charge a card.
      </p>
      <ApplyForm />
    </div>
  );
}
