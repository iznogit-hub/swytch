"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();
  return (
    <section className="st-page" style={{ padding: "12vh 24px" }}>
      <p className="st-kicker">404</p>
      <h1>This page is not on file.</h1>
      <p className="st-lede">Nothing is published at {pathname}.</p>
      <div className="st-actions">
        <Link className="st-btn" href="/">
          Home
        </Link>
        <Link className="st-btn st-btn-ghost" href="/search">
          Search
        </Link>
      </div>
    </section>
  );
}
