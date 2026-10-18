import type { Metadata } from "next";
import { GUARDIANS } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "The book · Swytch presents Nazarick" },
  alternates: { canonical: absoluteUrl("/nazarick/how-it-works") },
};

const CHAPTERS = [
  ["The house", "loyalties.space, presented by Swytch, keeps an author's launch: letters, delivery, the retail desk, and the week of publication."],
  ["The guardians", `${GUARDIANS.map((guardian) => guardian.name).join(", ")}. Each one keeps a single office.`],
  ["The work", "Rooms marked coming soon are not yet taking orders. The prices on the tier page are placeholders, and billing is not connected."],
  ["The book", "Nazarick by Izno is the free book. The opt-in on that page does not yet write a name into the list."],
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
