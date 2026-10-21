import type { ReactNode } from "react";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";

export function EmptyHall({ kicker, title, body, children }: { kicker: string; title: string; body: string; children?: ReactNode }) {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="ls-lede">{body}</p>
      </header>
      <Frame>
        {children}
        <div className="ls-actions">
          <Link className="ls-btn" href="/library">
            Open the library
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/netherfiend">
            Back to Netherfiend
          </Link>
        </div>
      </Frame>
    </section>
  );
}
