import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { EXTRAS, PIPELINE_LINE, TIMELINE, WEBSITE_INCLUDED } from "@/config/storefront";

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
        <p className="ls-notice">{WEBSITE_INCLUDED}</p>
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
      <h2>Included, and what comes later</h2>
      <div className="ls-grid ls-grid-3">
        {EXTRAS.map((extra) => (
          <Frame key={extra.name}>
            <p className="ls-mark">{extra.status}</p>
            <h3>{extra.name}</h3>
            <p>{extra.detail}</p>
          </Frame>
        ))}
      </div>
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
