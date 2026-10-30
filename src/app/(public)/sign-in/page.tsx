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
          Sign-in is currently bypassed. You have full, unrestricted access to the 7 Sagas Comic, Daily Premiere festivals, author storefronts, and reading rooms without logging in.
        </p>
      </header>
      <Frame>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <p style={{ fontWeight: 600, color: "#1e293b", margin: 0 }}>
            Enjoy the full comic book OS experience as a Sovereign Guest:
          </p>
          <div className="ls-actions" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
            <Link className="ls-btn" href="/">
              Explore 7 Sagas Comic
            </Link>
            <Link className="ls-btn" href="/premiere">
              Watch Daily Premiere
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
