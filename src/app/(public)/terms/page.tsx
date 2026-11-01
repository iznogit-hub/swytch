import type { Metadata } from "next";
import { Colophon } from "@/components/comic/colophon";
import { WEBSITE_INCLUDED } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms of author modules and free reads at loyalties.space.",
  alternates: { canonical: absoluteUrl("/terms") },
};

export default function TermsPage() {
  return (
    <Colophon kicker="Colophon · Terms" title="How a module is taken." notice="Counsel has not signed this page. Prices on modules are the listed desk prices.">
      <h2>The house</h2>
      <p>
        loyalties.space presents Netherfiend and markets books for authors. You approve the voice. The house does not buy reviews and does not rent a reader list.
      </p>
      <h2>Author modules</h2>
      <p>
        Modules start between $49 and $299. {WEBSITE_INCLUDED}
      </p>
      <h2>Payment</h2>
      <p>
        Razorpay charges US dollars. A return page reports the ledger. It does not invent a paid order.
      </p>
      <h2>Free reads</h2>
      <p>
        A free book is delivered only after you confirm the address, and only when the file is actually on the shelf. A coming-soon page is not a manuscript.
      </p>
    </Colophon>
  );
}
