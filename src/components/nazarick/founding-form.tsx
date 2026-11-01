"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { readUtmCookie } from "@/components/nazarick/utm";
import { FOUNDING_CONSENT_TEXT } from "@/lib/nazarick/schemas";

const GENRES = ["Fantasy", "Romance", "Thriller", "Mystery", "Science fiction", "Horror", "Literary", "Young adult", "Memoir", "Nonfiction"];

export function FoundingAuthorForm({
  offer,
  src,
  leadRef,
  utm,
}: {
  offer: "" | "blurb" | "seo";
  src: string;
  leadRef: string;
  utm: Record<string, string>;
}) {
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus(null);
    const form = new FormData(event.currentTarget);
    const params = new URLSearchParams(window.location.search);
    const cookie = readUtmCookie();
    const picked = String(form.get("offer") || "");
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      bookTitle: String(form.get("bookTitle") || ""),
      genre: String(form.get("genre") || ""),
      offer: picked,
      consent: form.get("consent") === "on",
      consentText: FOUNDING_CONSENT_TEXT,
      src: src || params.get("src") || "",
      ref: leadRef || params.get("ref") || "",
      utm: {
        utm_source: utm.utm_source || params.get("utm_source") || cookie.utm_source || "",
        utm_medium: utm.utm_medium || params.get("utm_medium") || cookie.utm_medium || "",
        utm_campaign: utm.utm_campaign || params.get("utm_campaign") || cookie.utm_campaign || "",
        utm_content: utm.utm_content || params.get("utm_content") || cookie.utm_content || "",
        utm_term: utm.utm_term || params.get("utm_term") || cookie.utm_term || "",
      },
      formStartedAt: startedAt,
      companyWebsite: String(form.get("companyWebsite") || ""),
    };
    const response = await fetch("/api/nazarick/authors/founding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await response.json().catch(() => ({}));
    setBusy(false);
    if (!response.ok) {
      setStatus(typeof json.error === "string" ? json.error : "Could not save.");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div className="nz-leaf">
        <h2 className="nz-display" style={{ fontSize: "1.8rem" }}>Check your email.</h2>
        <p className="nz-lede">
          We asked MailerLite to send a confirmation. You are not on the list until you confirm. Nothing else is sent before that. Author modules are selected and paid in US dollars on the modules page.
        </p>
        <Link className="ls-btn" href="/modules">
          Browse Author Modules
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6" style={{ display: "grid", gap: 14 }}>
      <input name="companyWebsite" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label style={{ display: "block" }}>
        Name
        <input name="name" required autoComplete="name" maxLength={120} className="nz-field" style={{ marginTop: 6, fontSize: 16 }} />
      </label>
      <label style={{ display: "block" }}>
        Email
        <input name="email" type="email" required autoComplete="email" inputMode="email" maxLength={200} className="nz-field" style={{ marginTop: 6, fontSize: 16 }} />
      </label>
      <label style={{ display: "block" }}>
        Book title
        <input name="bookTitle" required maxLength={200} className="nz-field" style={{ marginTop: 6, fontSize: 16 }} />
      </label>
      <label style={{ display: "block" }}>
        Genre
        <input name="genre" required list="nz-genres" maxLength={120} className="nz-field" style={{ marginTop: 6, fontSize: 16 }} />
      </label>
      <datalist id="nz-genres">
        {GENRES.map((genre) => (
          <option key={genre} value={genre} />
        ))}
      </datalist>
      <fieldset style={{ border: 0, margin: 0, padding: 0, display: "grid", gap: 8 }}>
        <legend className="nz-kicker">Free offer</legend>
        <label className="nz-check">
          <input type="radio" name="offer" value="blurb" required defaultChecked={offer === "blurb"} />
          Free blurb polish
        </label>
        <label className="nz-check">
          <input type="radio" name="offer" value="seo" required defaultChecked={offer === "seo"} />
          Free SEO page
        </label>
      </fieldset>
      <label className="nz-check" style={{ alignItems: "flex-start" }}>
        <input type="checkbox" name="consent" required style={{ marginTop: 2 }} />
        <span>{FOUNDING_CONSENT_TEXT}</span>
      </label>
      <p className="nz-lede" style={{ fontSize: "0.95rem" }}>
        Netherfiend stores your name, email, book title, genre, the offer you chose, and the link you followed (utm tags and src). The signup is sent to MailerLite as unconfirmed until you confirm. Read the <Link href="/netherfiend/privacy">privacy note</Link>.
      </p>
      <button disabled={busy} className="nz-btn" type="submit">
        {busy ? "Sending" : "Email me the confirmation"}
      </button>
      {status ? <p role="alert">{status}</p> : null}
      <p className="nz-lede" style={{ fontSize: "0.95rem" }}>
        <Link href="/netherfiend/authors/apply">Looking for a full plan? Begin the book.</Link>
      </p>
    </form>
  );
}
