"use client";

import { useState, type FormEvent } from "react";

export function ReviewForm({ applicationId }: { applicationId: string }) {
  const [message, setMessage] = useState<string | null>(null);
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/nazarick/arc/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        applicationId,
        platform: form.get("platform"),
        url: form.get("url"),
        disclosurePresent: form.get("disclosurePresent") === "on",
      }),
    });
    const json = await response.json();
    setMessage(response.ok ? "Link saved. The rating is not recorded." : json.error || "Could not save.");
  }
  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-3">
      <input name="platform" required placeholder="Platform" className="w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      <input name="url" type="url" required placeholder="https://" className="w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      <label className="flex gap-2 text-sm"><input type="checkbox" name="disclosurePresent" /> The disclosure sentence is in the review</label>
      <button className="rounded-full bg-[#d4652f] px-4 py-2 text-[#1a100c]" type="submit">Save link</button>
      {message && <p className="text-sm">{message}</p>}
    </form>
  );
}
