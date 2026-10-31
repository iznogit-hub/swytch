import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { 
  title: "Open Access", 
  description: "Sign-in bypassed: full open access to loyalties.space." 
};

export default function SignInPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Open Access</p>
        <h1>Direct Access Enabled</h1>
        <p className="ls-lede">
          Sign-in is currently bypassed. The library, series, festivals, and reading room are open without an account.
        </p>
      </header>
      <Frame>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <p style={{ fontWeight: 600, margin: 0 }}>Open a room:</p>
          <div className="ls-actions" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
            <Link className="ls-btn" href="/">
              Home
            </Link>
            <Link className="ls-btn" href="/library">
              Library
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/catalog">
              Bookstore Shelf
            </Link>
            <Link className="ls-btn ls-btn-ghost" href="/read/netherfiend">
              Read Netherfiend Free
            </Link>
          </div>
        </div>
      </Frame>
    </section>
  );
}
