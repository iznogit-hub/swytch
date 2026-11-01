import type { Metadata } from "next";
import Link from "next/link";
import { PIPELINE_LINE, TIMELINE, WEBSITE_INCLUDED } from "@/config/storefront";

export const metadata: Metadata = {
  title: "How it works",
  description: "Six steps of the founding desk. You approve the voice. The house keeps the rest.",
};

const STEP_LINKS = ["/sagas", "/letters", "/library", "/services", "/modules", "/read"] as const;

export default function HowItWorksPage() {
  return (
    <>
      <section className="st-page">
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
              <Link href={STEP_LINKS[index] ?? "/"}>Open that page</Link>
            </li>
          ))}
        </ol>
        <div className="cb-actions">
          <Link className="ls-btn" href="/netherfiend/authors/apply">
            Book a strategy call
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/modules">
            The modules
          </Link>
        </div>
      </section>
    </>
  );
}
