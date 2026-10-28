import type { Metadata } from "next";
import Link from "next/link";
import { SagasViewer } from "@/components/storefront/sagas-viewer";

export const metadata: Metadata = {
  title: "The Sagas of Author Sovereignty",
  description:
    "An illustrated 7-saga graphic anthology documenting the book author's escape from the algorithmic meatgrinder with our autonomous multi-agent swarm.",
};

export default function StoryPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <span className="ls-kicker">Graphic Anthology</span>
        <h1 style={{ marginBottom: 12 }}>The 7 Sagas of Author Sovereignty.</h1>
        <p className="ls-lede">
          From debut invisibility and the 70% Amazon trap to email ghost-towns and sustainable artistic freedom.
          Explore how authors and our autonomous multi-agent swarm solve endless publishing problems hand-in-hand.
        </p>
      </header>

      <SagasViewer />

      <div className="ls-actions" style={{ justifyContent: "center", marginTop: 48 }}>
        <Link href="/#tech-guide" className="ls-btn ls-btn-blue">
          Read Tech for Dummies Guide →
        </Link>
        <Link href="/netherfiend" className="ls-btn ls-btn-ghost">
          Read Netherfiend by Izno
        </Link>
      </div>
    </section>
  );
}
