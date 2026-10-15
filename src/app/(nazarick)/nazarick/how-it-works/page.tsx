import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "The book · Swytch presents Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/how-it-works") },
};

const CHAPTERS = [
  ["The Gates", "You arrive, name the book, and pick Free, Plus, or Pro. The prices are live. The charge is not."],
  ["The Guardians", "Marrow, Index, Regent, Grog, Oath, Lumen, Kite, and Moth each do one job. Some of them are still coming."],
  ["The Work", "Blurb polish and the SEO page can run today. The author website, chapter pages, portal, Telegram, ARC, inbox watch, cross-promo, and sentiment insights are marked coming soon."],
  ["The Launch", "A new Nazarick order is handed to the guardian webhook. Existing Swytch studios stay on their own routes."],
];

export default function HowPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">Contents</p>
      <h1 className="nz-display" style={{ fontSize: "2.4rem" }}>How the book is read</h1>
      <ol className="nz-row" style={{ marginTop: 18 }}>
        {CHAPTERS.map(([title, body], index) => (
          <li key={title} className="nz-chapter" style={{ minHeight: 0 }}>
            <p className="nz-kicker">Chapter {index + 1}</p>
            <h2 className="nz-display">{title}</h2>
            <p className="nz-lede">{body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
