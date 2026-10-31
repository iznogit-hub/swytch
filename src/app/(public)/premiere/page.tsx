import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Premiere",
  description:
    "A new premiere every night: Monday Thrillers, Tuesday Dark Fantasy, Wednesday Debut, Thursday Horror, Friday Romance, Saturday Worldbuilders, and Sunday Story Circle.",
  alternates: { canonical: absoluteUrl("/premiere") },
};

const NIGHTS = [
  ["Monday", "Thrillers"],
  ["Tuesday", "Dark fantasy"],
  ["Wednesday", "Debut"],
  ["Thursday", "Horror"],
  ["Friday", "Romance"],
  ["Saturday", "Worldbuilders"],
  ["Sunday", "Story circle"],
] as const;

export default function PremierePage() {
  return (
    <section className="st-page">
      <p className="st-kicker">Premiere</p>
      <h1>A new premiere every night.</h1>
      <p className="st-lede">The week is named. Tonight’s title is not published on this page yet.</p>
      <ul className="st-grid">
        {NIGHTS.map(([day, shelf]) => (
          <li key={day} className="st-card">
            <p className="st-kicker">{day}</p>
            <h2>{shelf}</h2>
          </li>
        ))}
      </ul>
      <p className="st-note">Placeholder. This page does not name a title for tonight. The library and the festival roster are the lists on file.</p>
      <div className="st-actions">
        <Link className="st-btn" href="/library">
          Library
        </Link>
        <Link className="st-btn st-btn-ghost" href="/festivals">
          Festivals
        </Link>
      </div>
    </section>
  );
}
