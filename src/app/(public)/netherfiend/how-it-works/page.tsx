import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { PIPELINE_LINE, TIMELINE } from "@/config/storefront";

export const metadata: Metadata = {
  title: "How it works",
  description: "From the strategy call to the weekly report. The guardians run the launch while you write.",
};

export default function HowItWorksPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">How it works</p>
        <h1>{PIPELINE_LINE}</h1>
        <p className="ls-lede">Six steps. You approve the voice. The guardians keep the rest of the desk.</p>
      </header>
      <ol className="ls-grid">
        {TIMELINE.map((step, index) => (
          <Frame key={step.name}>
            <p className="ls-office">Step {index + 1}</p>
            <h2>{step.name}</h2>
            <p>{step.detail}</p>
          </Frame>
        ))}
      </ol>
      <div className="ls-actions">
        <Link className="ls-btn" href="/netherfiend/authors/apply">
          Book a strategy call
        </Link>
        <Link className="ls-btn ls-btn-ghost" href="/netherfiend/faq">
          Read the questions
        </Link>
      </div>
    </section>
  );
}
