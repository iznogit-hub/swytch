import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadFestivalById, type FestivalDetails } from "@/lib/festivals/load";
import { venuesNear } from "@/lib/places/load";
import { festivalsEnabled } from "@/lib/flags";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

const FIELDS: { key: keyof FestivalDetails; label: string }[] = [
  { key: "organizer", label: "Organizer" },
  { key: "venue", label: "Venue" },
  { key: "format", label: "Format" },
  { key: "founded_year", label: "Founded" },
  { key: "duration_days", label: "Duration (days)" },
  { key: "next_edition_dates", label: "Next edition" },
  { key: "submission_deadline", label: "Submission deadline" },
  { key: "author_participation", label: "Author participation" },
  { key: "ticket_info", label: "Tickets" },
  { key: "typical_attendance", label: "Attendance published by the festival" },
  { key: "audience_profile", label: "Audience" },
  { key: "age_policy", label: "Age policy" },
  { key: "accessibility", label: "Accessibility" },
  { key: "language_notes", label: "Language notes" },
  { key: "genres_focus_notes", label: "Genre notes" },
  { key: "programme_highlights", label: "Programme" },
  { key: "awards_given", label: "Awards" },
  { key: "exhibitor_or_table_info", label: "Tables and exhibitors" },
  { key: "notable_past_guests", label: "Past guests" },
  { key: "past_editions", label: "Past editions" },
  { key: "nearest_airport_and_transport", label: "Travel" },
  { key: "accommodation_notes", label: "Stay" },
];

function filled(value: unknown): string | null {
  if (value == null) return null;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value === "string" && value.trim()) return value.trim();
  if (Array.isArray(value)) {
    const parts = value.map((item) => (item == null ? "" : String(item).trim())).filter(Boolean);
    return parts.length ? parts.join(", ") : null;
  }
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const festival = await loadFestivalById(id);
  if (!festival) return { title: "Festival" };
  return {
    title: festival.name,
    description: festival.description || `${festival.name} in ${festival.city}, ${festival.country}.`,
    alternates: { canonical: absoluteUrl(`/festivals/${festival.id}`) },
  };
}

export default async function FestivalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  if (!festivalsEnabled()) notFound();
  const { id } = await params;
  const festival = await loadFestivalById(id);
  if (!festival) notFound();

  const details = festival.details ?? null;
  const rows = FIELDS.map((field) => ({ label: field.label, value: filled(details?.[field.key]) })).filter(
    (row): row is { label: string; value: string } => Boolean(row.value)
  );
  const nearby = (await venuesNear(festival.country, festival.city)).slice(0, 8);
  const sources = (details?.sources ?? []).map((source) => source.trim()).filter((source) => /^https?:\/\//i.test(source));

  return (
    <article className="cb-issue" style={{ maxWidth: 880 }}>
      <header className="cb-mast mb-6">
        <p className="cb-kicker">
          <Link href="/festivals" className="underline">
            Live · Events
          </Link>
        </p>
        <h1 className="text-4xl sm:text-5xl font-black" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
          {festival.name}
        </h1>
        <p className="cb-lede">
          {festival.city}, {festival.country}
          {festival.month ? ` · ${festival.dates}` : " · Dates TBA"}
          {` · ${festival.tier_label}`}
        </p>
      </header>

      <p className="mb-6 text-sm leading-relaxed">{festival.description || "The roster line is filed. A longer note was not on the card."}</p>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm">
        <div className="p-3 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]">
          <dt className="text-[11px] font-mono uppercase text-[var(--cb-ink-soft)]">Language</dt>
          <dd>{festival.language}</dd>
        </div>
        <div className="p-3 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]">
          <dt className="text-[11px] font-mono uppercase text-[var(--cb-ink-soft)]">Genres</dt>
          <dd>{festival.genres.join(", ") || "Unlisted"}</dd>
        </div>
        {rows.map((row) => (
          <div key={row.label} className="p-3 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]">
            <dt className="text-[11px] font-mono uppercase text-[var(--cb-ink-soft)]">{row.label}</dt>
            <dd className="whitespace-pre-wrap">{row.value}</dd>
          </div>
        ))}
      </dl>

      {festival.url.startsWith("http") ? (
        <p className="mb-8">
          <a href={festival.url} target="_blank" rel="noopener noreferrer" className="underline font-bold text-[var(--cb-crimson)]">
            Festival site
          </a>
        </p>
      ) : null}

      {sources.length > 0 ? (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
            Sources
          </h2>
          <ul className="text-sm space-y-1">
            {sources.map((source) => (
              <li key={source}>
                <a href={source} target="_blank" rel="noopener noreferrer" className="underline break-all">
                  {source}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {nearby.length > 0 ? (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
            Bookshops and libraries
          </h2>
          <ul className="text-sm space-y-2">
            {nearby.map((venue) => (
              <li key={venue.id} className="p-3 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]">
                <strong>{venue.name}</strong>
                <span className="text-[var(--cb-ink-soft)]">
                  {" "}
                  · {venue.category} · {venue.city}
                </span>
                {venue.website ? (
                  <div>
                    <a href={venue.website} target="_blank" rel="noopener noreferrer" className="underline">
                      Site
                    </a>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] font-mono text-[var(--cb-ink-soft)]">
            ©{" "}
            <a href="https://www.openstreetmap.org/copyright" className="underline">
              OpenStreetMap contributors
            </a>
            , ODbL.
          </p>
        </section>
      ) : null}
    </article>
  );
}
