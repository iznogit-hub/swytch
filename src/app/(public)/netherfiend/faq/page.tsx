import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { FAQS } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Questions",
  description: "Who owns the list, what a seat includes, and how US and India payments work.",
};

export default function FaqPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Questions</p>
        <h1>Before you take a seat.</h1>
      </header>
      <div className="ls-grid">
        {FAQS.map((item) => (
          <Frame key={item.q}>
            <h2>{item.q}</h2>
            <p>{item.a}</p>
          </Frame>
        ))}
      </div>
      <div className="ls-actions">
        <Link className="ls-btn" href="/netherfiend/authors/apply">
          Book a strategy call
        </Link>
      </div>
    </section>
  );
}
