import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "@/components/nazarick/apply-form";
import { FoundingAuthorForm } from "@/components/nazarick/founding-form";
import { Frame } from "@/components/storefront/shell";
import { StrategyCallForm } from "@/components/storefront/strategy-call";

export const metadata: Metadata = {
  title: "Book a strategy call",
  description: "Tell loyalties.space about the book. A strategist answers. Nothing is charged on this form.",
};

export default function ApplyPage() {
  return (
    <section className="st-page ls-section">
      <header>
        <p className="ls-kicker">Authors</p>
        <h1>Book a strategy call.</h1>
        <p className="ls-lede">
          Say who you are and which book is ready. The house writes back. This form does not charge a card. Author modules are selected and paid in US dollars on the modules page.
        </p>
      </header>
      <p className="st-actions">
        <Link className="st-btn" href="/modules">
          Browse Author Modules
        </Link>
      </p>
      <Frame>
        <StrategyCallForm />
      </Frame>
      <Frame>
        <FoundingAuthorForm offer="" src="apply" leadRef="" utm={{}} />
      </Frame>
      <Frame>
        <ApplyForm />
      </Frame>
    </section>
  );
}
