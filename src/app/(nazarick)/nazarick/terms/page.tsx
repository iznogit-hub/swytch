import type { Metadata } from "next";
import { absoluteUrl, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Terms draft · Swytch presents Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/terms") },
};

export default function TermsPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-draft">[DRAFT] Counsel has not signed this page.</p>
      <h1 className="nz-display">Terms</h1>
      <p className="nz-lede">
        Nazarick is presented by Swytch. Placing an order records a request. It does not buy a review, rent a list, or start a charge. Coming soon services are labeled and are not delivered by submitting the form.
      </p>
      <p className="nz-lede">{LEGAL_PLACEHOLDERS.jurisdiction}</p>
      <p className="nz-lede">{LEGAL_PLACEHOLDERS.payments}</p>
    </div>
  );
}
