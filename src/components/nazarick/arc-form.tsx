"use client";

import { useState, type FormEvent } from "react";

const PLATFORMS = ["Amazon", "Goodreads", "StoryGraph", "BookBub", "blog", "Instagram/TikTok/YouTube"];

export function ArcForm({ slug }: { slug: string }) {
  const [startedAt] = useState(() => Date.now());
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/nazarick/arc/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookSlug: slug,
        email: form.get("email"),
        name: form.get("name"),
        country: form.get("country"),
        format: form.get("format"),
        platforms: form.getAll("platforms"),
        profileUrls: String(form.get("profileUrls") || "").split(/\s+/).filter(Boolean),
        reviewLinks: [],
        genres: String(form.get("genres") || "").split(",").map((item) => item.trim()).filter(Boolean),
        warningsAck: form.get("warningsAck") === "on",
        canReviewIn21: form.get("canReviewIn21") === "yes",
        age18: form.get("age18") === "on",
        policyAck: form.get("policyAck") === "on",
        marketingOptIn: form.get("marketingOptIn") === "on",
        formStartedAt: startedAt,
        companyWebsite: "",
      }),
    });
    const json = await response.json();
    setMessage(response.ok ? json.message : json.error || "Could not apply.");
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4 text-sm">
      <input name="name" required placeholder="Name on the review platform" className="w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      <input name="email" type="email" required placeholder="Email" className="w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      <input name="country" required placeholder="Country" className="w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      <select name="format" className="w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2">
        <option value="pdf">PDF</option>
        <option value="epub">EPUB</option>
      </select>
      <fieldset>
        <legend>Where you might review</legend>
        {PLATFORMS.map((platform) => (
          <label key={platform} className="mt-1 flex gap-2">
            <input type="checkbox" name="platforms" value={platform} /> {platform}
          </label>
        ))}
      </fieldset>
      <input name="profileUrls" required placeholder="Profile URL" className="w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      <input name="genres" required placeholder="Genres you enjoy, comma separated" className="w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      <label className="flex gap-2"><input type="checkbox" name="warningsAck" required /> I have read the content notes</label>
      <label className="flex gap-2"><input type="radio" name="canReviewIn21" value="yes" required /> I can review within about 21 days</label>
      <label className="flex gap-2"><input type="radio" name="canReviewIn21" value="no" /> I cannot promise 21 days</label>
      <label className="flex gap-2"><input type="checkbox" name="age18" required /> I am 18 or older</label>
      <label className="flex gap-2"><input type="checkbox" name="policyAck" required /> I understand reviews are voluntary and honest. No compensation.</label>
      <label className="flex gap-2"><input type="checkbox" name="marketingOptIn" /> Optional marketing email, separate from ARC mail</label>
      <button className="rounded-full bg-[#d4652f] px-5 py-2 text-[#1a100c]" type="submit">Apply</button>
      {message && <p>{message}</p>}
    </form>
  );
}
