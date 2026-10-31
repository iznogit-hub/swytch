import Link from "next/link";
import { notFound } from "next/navigation";
import { houseVoice, SAGAS } from "@/components/comic/saga-data";
import { DETAILED_SAGAS, getDetailedSagaBySlug } from "@/config/sagas-detail";

export function SeriesIndex() {
  return (
    <div className="st-page">
      <header>
        <p className="st-kicker">Series</p>
        <h1>Seven series.</h1>
        <p className="st-lede">Plain chapters from the house record. Open one to read it through.</p>
      </header>
      <div className="st-grid">
        {SAGAS.map((saga) => (
          <Link key={saga.id} href={`/sagas/${saga.id}`} className="st-card" style={{ textDecoration: "none", color: "inherit" }}>
            <img className="st-hero" src={`/stories/gallery/${saga.panels[0]?.filename ?? "panel_01.jpg"}`} alt="" />
            <p className="st-kicker">{saga.number}</p>
            <h2>{saga.title}</h2>
            <p className="st-note">{saga.subtitle}</p>
            <p className="st-note">{saga.panels.length} chapters</p>
          </Link>
        ))}
      </div>
      <p className="st-actions">
        <Link className="st-btn" href="/netherfiend">
          The free book
        </Link>
      </p>
    </div>
  );
}

export function SeriesChapter({ slug }: { slug: string }) {
  const detailed = getDetailedSagaBySlug(slug);
  if (!detailed) notFound();
  const saga = SAGAS.find((item) => item.id === detailed.slug);
  if (!saga) notFound();
  const index = DETAILED_SAGAS.findIndex((item) => item.slug === detailed.slug);
  const prev = index > 0 ? DETAILED_SAGAS[index - 1] : null;
  const next = index >= 0 && index < DETAILED_SAGAS.length - 1 ? DETAILED_SAGAS[index + 1] : null;

  return (
    <article className="st-page">
      <nav className="st-back" aria-label="Breadcrumb">
        <Link href="/sagas">All series</Link>
      </nav>
      <header>
        <p className="st-kicker">{saga.number}</p>
        <h1>{saga.title}</h1>
        <p className="st-lede">{saga.subtitle}</p>
        <p>{houseVoice(detailed.crisisSummary)}</p>
      </header>
      <ol className="st-grid">
        {saga.panels.map((panel) => (
          <li key={panel.panelNumber} className="st-card">
            <img className="st-hero" src={`/stories/gallery/${panel.filename}`} alt="" />
            <p className="st-kicker">Chapter {panel.panelNumber}</p>
            <h2>{panel.title}</h2>
            <p>{houseVoice(panel.prose)}</p>
          </li>
        ))}
      </ol>
      <div className="st-actions">
        {prev ? (
          <Link className="st-btn st-btn-ghost" href={`/sagas/${prev.slug}`}>
            Previous: {prev.title}
          </Link>
        ) : null}
        {next ? (
          <Link className="st-btn" href={`/sagas/${next.slug}`}>
            Next: {next.title}
          </Link>
        ) : (
          <Link className="st-btn" href="/netherfiend">
            The free book
          </Link>
        )}
      </div>
    </article>
  );
}
