import Link from "next/link";
import { DESKS, type DeskItem } from "./desk-catalog";

export function DeskScreen({
  route,
  title,
  lede,
  items,
}: {
  route: string;
  title?: string;
  lede?: string;
  items?: DeskItem[];
}) {
  const record = route ? DESKS[route] : undefined;
  const heading = title || record?.title || "Desk";
  const note = lede || record?.lede || "This desk is part of the house. Nothing sends until an account is connected.";
  const cards = items || record?.items || [];

  return (
    <div className="st-page">
      <p className="st-kicker">Desk</p>
      <h1>{heading}</h1>
      <p className="st-lede">{note}</p>
      <p className="st-note">Connections stay on the server. This page does not show keys, tokens, or private addresses. Live counts are not published here.</p>
      <div className="st-grid">
        {cards.map((item) => (
          <article key={`${item.title}-${item.href}`} className="st-card">
            <h2>{item.title}</h2>
            <p className="st-note">{item.detail}</p>
            {item.href.startsWith("/") ? (
              <Link className="st-btn" href={item.href}>
                Open
              </Link>
            ) : null}
          </article>
        ))}
      </div>
      <div className="st-actions">
        <Link className="st-btn st-btn-ghost" href="/">
          Home
        </Link>
        <Link className="st-btn st-btn-ghost" href="/modules">
          Modules
        </Link>
        <Link className="st-btn st-btn-ghost" href="/checkout">
          Checkout
        </Link>
      </div>
    </div>
  );
}
