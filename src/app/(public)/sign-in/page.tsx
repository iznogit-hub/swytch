import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { readerSession } from "@/auth";
import { Frame } from "@/components/storefront/shell";
import { safeCallback } from "@/lib/shop/origin";
import { signInWithEmail, signInWithGoogle } from "@/lib/shop/sign-in-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Sign in", description: "Sign in to loyalties.space to check out and see your orders." };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const params = await searchParams;
  const session = await readerSession();
  const callback = safeCallback(params.callbackUrl);
  if (session?.user?.email) redirect(callback);
  const googleReady = Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);
  const mailReady = Boolean(process.env.TRANSACTIONAL_EMAIL_API_KEY && process.env.TRANSACTIONAL_FROM);
  const error = params.error === "google" ? "Google did not complete sign-in." : params.error === "mail" ? "The letter could not be sent." : params.error ? "Sign-in did not complete." : "";

  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Account</p>
        <h1>Enter the reading room.</h1>
        <p className="ls-lede">Checkout and order history stay with the address you sign in on.</p>
      </header>
      <Frame>
        {error ? (
          <p className="ls-alert" role="alert">
            {error}
          </p>
        ) : null}
        {!googleReady && !mailReady ? <p>Sign-in is not open on this desk yet. Google and the letter link both wait on the house to finish setup.</p> : null}
        {googleReady ? (
          <form action={signInWithGoogle} className="ls-form">
            <input type="hidden" name="callbackUrl" value={callback} />
            <button className="ls-btn" type="submit">
              Continue with Google
            </button>
          </form>
        ) : null}
        {mailReady ? (
          <form action={signInWithEmail} className="ls-form">
            <input type="hidden" name="callbackUrl" value={callback} />
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
            </label>
            <button className="ls-btn ls-btn-ghost" type="submit">
              Email me a link
            </button>
          </form>
        ) : null}
      </Frame>
    </section>
  );
}
