import type { Metadata } from "next";
import Link from "next/link";
import { SagaPath } from "@/components/comic/saga-walk";
import { PIPELINE_LINE, TIMELINE, WEBSITE_INCLUDED } from "@/config/storefront";

export const metadata: Metadata = {
  title: "How it works",
  description: "The seven issues, one panel each, then the six steps of the founding desk.",
};

const STEP_LINKS = ["/", "/letters", "/", "/services", "/seats", "/modules"] as const;

export default function HowItWorksPage() {
  return (
    <>
      <SagaPath lede="Start at the cinema. Each next room holds the next saga, for the first three founding authors." />
      <section className="cb-issue">
        <header className="cb-mast">
          <p className="cb-kicker">How the desk is set</p>
          <h2>{PIPELINE_LINE}</h2>
          <p className="cb-lede">Six steps. You approve the voice. The house keeps the rest of the desk.</p>
          <p className="cb-note">{WEBSITE_INCLUDED}</p>
        </header>
        <ol className="cb-note-stack">
          {TIMELINE.map((step, index) => (
            <li key={step.name} className="cb-caption">
              <p className="cb-kicker">Step {index + 1}</p>
              <h3>{step.name}</h3>
              <p>{step.detail}</p>
              <Link href={STEP_LINKS[index] ?? "/"}>Read that issue</Link>
            </li>
          ))}
        </ol>
        <div className="cb-actions">
          <Link className="ls-btn" href="/netherfiend/authors/apply">
            Book a strategy call
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/seats">
            The seats
          </Link>
        </div>
      </section>
    </>
  );
}
