import type { Metadata } from "next";
import { Colophon } from "@/components/comic/colophon";
import { absoluteUrl, BRAND_LINE, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: `Terms draft · ${BRAND_LINE}` },
  alternates: { canonical: absoluteUrl("/netherfiend/terms") },
};

export default function TermsPage() {
  return (
    <Colophon kicker="Colophon · Terms draft" title="Terms" notice="[DRAFT] Counsel has not signed this page.">
      <p>
        {BRAND_LINE}. Placing an order records a request. It does not buy a review, rent a list, or start a charge. Coming soon services are labeled and are not delivered by submitting the form.
      </p>
      <p>{LEGAL_PLACEHOLDERS.jurisdiction}</p>
      <p>{LEGAL_PLACEHOLDERS.payments}</p>
    </Colophon>
  );
}
