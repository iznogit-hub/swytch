import Image from "next/image";
import Link from "next/link";
import { FOUNDING_LINE, FoundingCallout } from "./house-plates";
import { houseVoice, ISSUE_PATH, sagaById, SAGAS } from "./saga-data";

export function SagaWalk({
  sagaId,
  kicker,
  lede,
  from,
  to,
}: {
  sagaId: string;
  kicker?: string;
  lede?: string;
  from?: number;
  to?: number;
}) {
  const saga = sagaById(sagaId);
  const panels = saga.panels.filter((panel) => {
    if (from != null && panel.panelNumber < from) return false;
    if (to != null && panel.panelNumber > to) return false;
    return true;
  });
  const index = ISSUE_PATH.findIndex((item) => item.sagaId === sagaId);
  const next = index >= 0 ? ISSUE_PATH[index + 1] : undefined;

  return (
    <section className="cb-walk" aria-label={saga.title}>
      <header className="cb-mast">
        <p className="cb-kicker">{kicker ?? `${saga.number} · ${houseVoice(saga.tag)}`}</p>
        <h1>{saga.title}</h1>
        <p className="cb-lede">{lede ?? houseVoice(saga.subtitle)}</p>
      </header>
      <FoundingCallout>{FOUNDING_LINE}</FoundingCallout>
      <ol className="cb-walk-list">
        {panels.map((panel, panelIndex) => (
          <li key={panel.filename} className={panelIndex === 0 ? "cb-walk-panel is-splash" : "cb-walk-panel"}>
            <div className="cb-plate-art">
              <Image
                src={`/stories/gallery/${panel.filename}`}
                alt=""
                fill
                priority={panelIndex === 0}
                sizes="(max-width: 720px) 100vw, 720px"
                style={{ objectFit: "cover" }}
              />
              <span className="cb-plate-stamp">{panel.panelNumber}</span>
              <p className="cb-plate-ribbon">{houseVoice(panel.title)}</p>
            </div>
            <p className="cb-caption">{houseVoice(panel.prose)}</p>
          </li>
        ))}
      </ol>
      <IssuePath current={ISSUE_PATH[index]?.href} />
      {next ? (
        <div className="cb-actions">
          <Link className="ls-btn" href={next.href}>
            Continue · {next.label}
          </Link>
        </div>
      ) : null}
    </section>
  );
}

/** One opening panel from each saga, so a route can point at the chapter instead of repeating it. */
export function SagaPath({ lede }: { lede?: string }) {
  return (
    <section className="cb-walk" aria-label="The seven issues">
      <header className="cb-mast">
        <p className="cb-kicker">The seven issues</p>
        <h1>Walk the sagas.</h1>
        <p className="cb-lede">
          {lede ??
            "Each room of the house holds the next chapter. The cinema opens Saga I. The seats, letters, library, modules, services, and the book carry the rest."}
        </p>
      </header>
      <FoundingCallout>{FOUNDING_LINE}</FoundingCallout>
      <ol className="cb-walk-list">
        {ISSUE_PATH.map((stop) => {
          const saga = SAGAS.find((item) => item.id === stop.sagaId);
          const panel = saga?.panels[0];
          if (!saga || !panel) return null;
          return (
            <li key={stop.href} className="cb-walk-panel">
              <Link href={stop.href} className="cb-walk-link">
                <div className="cb-plate-art">
                  <Image
                    src={`/stories/gallery/${panel.filename}`}
                    alt=""
                    fill
                    sizes="(max-width: 720px) 100vw, 360px"
                    style={{ objectFit: "cover" }}
                  />
                  <span className="cb-plate-stamp">{panel.panelNumber}</span>
                  <p className="cb-plate-ribbon">{houseVoice(panel.title)}</p>
                </div>
                <p className="cb-kicker">{stop.label}</p>
                <p className="cb-caption">
                  {saga.number}: {saga.title}. {houseVoice(saga.subtitle)}
                </p>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function IssuePath({ current }: { current?: string }) {
  return (
    <nav className="cb-issue-path" aria-label="Saga path">
      {ISSUE_PATH.map((item) => (
        <Link key={item.href} href={item.href} aria-current={item.href === current ? "page" : undefined}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
