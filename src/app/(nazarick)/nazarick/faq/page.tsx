import type { Metadata } from "next";
import { absoluteUrl, LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "FAQ · Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/faq") },
};

const FAQ = [
  ["Who is Nazarick?", "Nazarick is the author-agency product. Swytch is the parent company. The public site is loyalties.space."],
  ["What does Free include?", "Onboarding, one book profile, and a website preview. The site unlocks with Plus, Pro, or any module priced at $29 or more."],
  ["Do you pay for reviews?", "No. ARC copy says an honest review is welcome and not required. Nothing is offered in exchange. Star ratings are not stored."],
  ["Do you scrape?", "No. Scrapers, group spinners, spintax, sender pools, and review-farming tools are excluded from this offer. They are not deleted from Swytch."],
  ["Can I pay today?", LEGAL_PLACEHOLDERS.payments],
  ["What about refunds?", LEGAL_PLACEHOLDERS.refunds],
  ["Who approves a send?", "The approval log does. It is on by default. A named rule can auto-approve a kind later. The record stays."],
  ["Is there an indexing API?", "No. New pages are listed in the Nazarick sitemap only."],
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-5xl">FAQ</h1>
      <div className="mt-10 space-y-8">
        {FAQ.map(([q, a]) => (
          <section key={q}>
            <h2 className="font-serif text-2xl">{q}</h2>
            <p className="mt-2 leading-relaxed text-[#d9cbb8]">{a}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
