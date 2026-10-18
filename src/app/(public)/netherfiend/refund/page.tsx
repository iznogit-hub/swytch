import type { Metadata } from "next";
import { absoluteUrl, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Refund draft · Swytch presents Netherfiend" },
  alternates: { canonical: absoluteUrl("/netherfiend/refund") },
};

export default function RefundPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-draft">[DRAFT] This is not a refund policy.</p>
      <h1 className="nz-display">Refunds and credits</h1>
      <p className="nz-lede">{LEGAL_PLACEHOLDERS.refunds}</p>
      <p className="nz-lede">{LEGAL_PLACEHOLDERS.credits}</p>
    </div>
  );
}
