import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { readerSession } from "@/auth";
import { Frame } from "@/components/storefront/shell";
import { safeCallback } from "@/lib/shop/origin";
import { signInWithEmail } from "@/lib/shop/sign-in-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Sign in", description: "A letter with a sign-in link for loyalties.space." };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const params = await searchParams;
  const session = await readerSession();
  const callback = safeCallback(params.callbackUrl);
  if (session?.user?.email) redirect(callback);
  const mailReady = Boolean(process.env.AUTH_SECRET && process.env.TRANSACTIONAL_EMAIL_API_KEY && process.env.TRANSACTIONAL_FROM);
  const error = params.error === "mail" ? "The letter could not be sent." : params.error ? "Sign-in did not complete." : "";

  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Account</p>
        <h1>Enter the reading room.</h1>
        <p className="ls-lede">A letter carries the link. Checkout and the reading progress stay with that address.</p>
      </header>
      <Frame>
        {error ? (
          <p className="ls-alert" role="alert">
            {error}
          </p>
        ) : null}
        {!mailReady ? <p>Sign-in is not open on this desk yet. The letter link waits on the house to finish setup. Nothing here asks for a password.</p> : null}
        {mailReady ? (
          <form action={signInWithEmail} className="ls-form">
            <input type="hidden" name="callbackUrl" value={callback} />
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
            </label>
            <button className="ls-btn" type="submit">
              Email me a link
            </button>
          </form>
        ) : null}
      </Frame>
    </section>
  );
}
