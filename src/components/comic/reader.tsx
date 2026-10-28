"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { buildSpreads } from "./spreads";

export interface ReaderItem {
  id: string;
  span: "panel" | "splash";
  panel: ReactNode;
}

export function ComicReader({
  kicker,
  title,
  lede,
  items,
}: {
  kicker: string;
  title: string;
  lede?: string;
  items: readonly ReaderItem[];
}) {
  const [columns, setColumns] = useState(1);
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<"next" | "prev">("next");
  const touchX = useRef(0);
  const pages = buildSpreads(items, columns);
  const last = Math.max(0, pages.length - 1);
  const index = Math.min(page, last);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px)");
    const apply = () => setColumns(media.matches ? 2 : 1);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    setPage((current) => Math.min(current, last));
  }, [last]);

  function go(next: number) {
    setTurn(next > index ? "next" : "prev");
    setPage(Math.min(last, Math.max(0, next)));
  }

  return (
    <section className="cb-reader" aria-label={title}>
      <header className="cb-mast">
        <p className="cb-kicker">{kicker}</p>
        <h1>{title}</h1>
        {lede ? <p className="cb-lede">{lede}</p> : null}
      </header>
      <div
        className={`cb-spread is-${turn}`}
        key={`${columns}-${index}`}
        onTouchStart={(event) => {
          touchX.current = event.changedTouches[0]?.clientX ?? 0;
        }}
        onTouchEnd={(event) => {
          const end = event.changedTouches[0]?.clientX ?? touchX.current;
          const delta = end - touchX.current;
          if (delta < -48) go(index + 1);
          if (delta > 48) go(index - 1);
        }}
      >
        {pages[index]?.map((item) => (
          <div key={item.id} className={item.span === "splash" ? "cb-slot cb-slot-splash" : "cb-slot"}>
            {item.panel}
          </div>
        ))}
      </div>
      <div className="cb-pager">
        <button type="button" className="cb-page-btn" onClick={() => go(index - 1)} disabled={index === 0}>
          Prev
        </button>
        <p className="cb-page-count">
          Page {index + 1} of {pages.length}
        </p>
        <button type="button" className="cb-page-btn" onClick={() => go(index + 1)} disabled={index === last}>
          Next
        </button>
      </div>
    </section>
  );
}
