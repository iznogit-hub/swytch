"use client";

import { useState, type FormEvent } from "react";

export function ReaderForm({ slug, consentText }: { slug: string; consentText: string }) {
  const [startedAt] = useState(() => Date.now());
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/nazarick/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookSlug: slug,
        email: form.get("email"),
        consent: form.get("consent") === "on",
        consentText,
        formStartedAt: startedAt,
        companyWebsite: form.get("companyWebsite") || "",
      }),
    });
    const json = await response.json();
    if (!response.ok) {
      setMessage(json.error || "Could not start opt-in.");
      return;
    }
    setMessage(
      json.confirmUrl
        ? `Development only: ${json.confirmUrl}`
        : "Check your inbox. Nothing is delivered before you confirm.",
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <input name="companyWebsite" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="block text-sm">
        Email
        <input name="email" type="email" required className="mt-1 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      </label>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="consent" required />
        <span>{consentText}</span>
      </label>
      <p className="text-xs text-[#b7aa98]">
        <a href="/netherfiend/privacy">Privacy</a>. The box starts unticked.
      </p>
      <button className="rounded-full bg-[#d4652f] px-5 py-2 text-[#1a100c]" type="submit">
        Send the confirmation
      </button>
      {message && <p className="text-sm">{message}</p>}
    </form>
  );
}
