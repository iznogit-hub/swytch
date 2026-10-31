import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";
import { signInWithEmail } from "@/lib/shop/sign-in-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { 
  title: "Sign in", 
  description: "Email a sign-in link. The shelves stay open without an account." 
};

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ error?: string; callbackUrl?: string }> }) {
  const params = await searchParams;
  const callback = params.callbackUrl || "/account";
  return (
    <section className="st-page ls-section">
      <header>
        <p className="st-kicker">Account</p>
        <h1>Sign in</h1>
        <p className="st-lede">
          The library stays open without an account. A sign-in link uses the mail desk already configured for this house.
        </p>
      </header>
      <Frame>
        {params.error === "mail" ? <p className="ls-alert">The sign-in link could not be sent. Check the address and try again.</p> : null}
        <form action={signInWithEmail} className="ls-form">
          <input type="hidden" name="callbackUrl" value={callback} />
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={200} />
          </label>
          <button className="ls-btn" type="submit">
            Email a sign-in link
          </button>
        </form>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <p style={{ fontWeight: 600, margin: 0 }}>Or continue without an account:</p>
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
