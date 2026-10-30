import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/storefront/shell";

export const metadata: Metadata = { title: "Check your letter", description: "A sign-in link was requested." };

export default function CheckLetterPage() {
  return (
    <section className="ls-wrap ls-section">
      <header>
        <p className="ls-kicker">Account</p>
        <h1>Look for the letter.</h1>
      </header>
      <Frame>
        <p>If that address can receive mail from the house, a sign-in link is on its way. It lasts a day. This page did not keep the address.</p>
        <div className="ls-actions">
          <Link className="ls-btn" href="/">
            Enter 7 Sagas Comic
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/premiere">
            Daily Premiere
          </Link>
        </div>
      </Frame>
    </section>
  );
}
