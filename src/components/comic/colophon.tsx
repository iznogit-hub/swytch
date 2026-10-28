import type { ReactNode } from "react";
import { PublisherSeal } from "./seal";

export function Colophon({
  kicker,
  title,
  notice,
  children,
}: {
  kicker: string;
  title: string;
  notice?: string;
  children: ReactNode;
}) {
  return (
    <article className="cb-issue cb-colophon">
      <header className="cb-mast">
        <PublisherSeal />
        <p className="cb-kicker">{kicker}</p>
        <h1>{title}</h1>
        {notice ? <p className="cb-note">{notice}</p> : null}
      </header>
      <div className="cb-colophon-body">{children}</div>
    </article>
  );
}
