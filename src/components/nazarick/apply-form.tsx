"use client";

import { useMemo, useState, type FormEvent } from "react";
import { MODULES, TIERS, quoteSelection, type TierId } from "@/lib/nazarick/catalog";
import { shelfState } from "@/lib/nazarick/availability";
import { LEGAL_PLACEHOLDERS } from "@/lib/nazarick/site";
import { ShelfBadge } from "@/components/nazarick/badge";
import { readUtmCookie } from "@/components/nazarick/utm";

interface BookDraft {
  title: string;
  genre: string;
  logline: string;
  summary: string;
  links: string;
  sampleKey?: string;
}

const emptyBook = (): BookDraft => ({ title: "", genre: "", logline: "", summary: "", links: "" });

export function ApplyForm() {
  const [tier, setTier] = useState<TierId>("plus");
  const [interval, setInterval] = useState<"monthly" | "annual">("monthly");
  const [moduleIds, setModuleIds] = useState<string[]>(["B1", "A3"]);
  const [books, setBooks] = useState<BookDraft[]>([emptyBook()]);
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const quote = useMemo(() => quoteSelection({ tier, interval, moduleIds }), [tier, interval, moduleIds]);
  const limit = TIERS.find((item) => item.id === tier)?.books ?? 1;

  function toggleModule(id: string) {
    setModuleIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  async function upload(index: number, file: File) {
    const body = new FormData();
    body.set("file", file);
    const response = await fetch("/api/nazarick/authors/upload", { method: "POST", body });
    const json = await response.json();
    if (!response.ok) {
      setStatus(json.error || "Upload failed.");
      return;
    }
    setBooks((current) => current.map((book, i) => (i === index ? { ...book, sampleKey: json.key } : book)));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus(null);
    const form = new FormData(event.currentTarget);
    const payload = {
      penName: String(form.get("penName") || ""),
      contactEmail: String(form.get("contactEmail") || ""),
      country: String(form.get("country") || ""),
      postalAddress: String(form.get("postalAddress") || ""),
      tier,
      interval,
      moduleIds,
      books: books.slice(0, limit).map((book) => ({
        title: book.title,
        genre: book.genre,
        logline: book.logline,
        summary: book.summary,
        links: book.links.split(/\s+/).map((link) => link.trim()).filter(Boolean),
        contentWarnings: [],
        sampleKey: book.sampleKey,
        status: "draft" as const,
      })),
      mailerlite: { wanted: form.get("mailerlite") === "on" },
      telegram: { wanted: form.get("telegram") === "on", channelUrl: "" },
      consent: {
        terms: form.get("terms") === "on",
        privacy: form.get("privacy") === "on",
        rights: form.get("rights") === "on",
        honestReview: form.get("honestReview") === "on",
        marketingOptIn: form.get("marketingOptIn") === "on",
      },
      formStartedAt: startedAt,
      companyWebsite: String(form.get("companyWebsite") || ""),
      utm: readUtmCookie(),
    };
    const response = await fetch("/api/nazarick/handoff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await response.json();
    setBusy(false);
    if (!response.ok) {
      setStatus(json.error || "Could not save.");
      return;
    }
    window.location.href = `/netherfiend/authors/thanks?ref=${json.reference}&status=${json.status}`;
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-8">
      <input name="companyWebsite" className="hidden" tabIndex={-1} autoComplete="off" />
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">Pen name<input name="penName" required className="mt-1 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" /></label>
        <label className="text-sm">Contact email<input name="contactEmail" type="email" required className="mt-1 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" /></label>
        <label className="text-sm">Country<input name="country" required className="mt-1 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" /></label>
        <label className="text-sm">Postal address (needed before marketing mail)<input name="postalAddress" className="mt-1 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" /></label>
      </fieldset>

      <fieldset>
        <legend className="font-serif text-2xl">Tier</legend>
        <div className="mt-3 flex gap-3 text-sm">
          <button type="button" onClick={() => setInterval("monthly")} className={interval === "monthly" ? "text-[#d4652f]" : ""}>Monthly</button>
          <button type="button" onClick={() => setInterval("annual")} className={interval === "annual" ? "text-[#d4652f]" : ""}>Annual</button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {TIERS.map((item) => (
            <label key={item.id} className={`border p-4 ${tier === item.id ? "border-[#d4652f]" : "border-[#3a322b]"}`}>
              <input type="radio" name="tier" className="mr-2" checked={tier === item.id} onChange={() => setTier(item.id)} />
              {item.name} · ${interval === "annual" ? item.annualMonthlyUsd : item.monthlyUsd}/mo
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-serif text-2xl">Modules</legend>
        <div className="mt-4 grid gap-2">
          {MODULES.filter((mod) => mod.priceUsd > 0).map((mod) => (
            <label key={mod.id} className="flex items-start gap-3 text-sm">
              <input type="checkbox" checked={moduleIds.includes(mod.id)} onChange={() => toggleModule(mod.id)} />
              <span>
                {mod.id} {mod.name} · ${mod.priceUsd}{mod.cadence === "monthly" ? "/mo" : ""}
                {mod.includedIn.includes(tier) ? " (included in this tier)" : ""}{" "}
                <ShelfBadge state={shelfState(mod.id)} />
              </span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#d9cbb8]">
          Author website: coming soon. The unlock rule is published (Plus, Pro, or a module of $29 or more) and is not live.
          Quote ${quote.recurringUsd}/mo plus ${quote.oneOffUsd} one-off and ${quote.extraMonthlyUsd}/mo extras. {LEGAL_PLACEHOLDERS.payments}
        </p>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-serif text-2xl">Books ({books.length}/{limit})</legend>
        {books.slice(0, limit).map((book, index) => (
          <div key={index} className="grid gap-3 border border-[#3a322b] p-4">
            <input required placeholder="Title" value={book.title} onChange={(event) => setBooks(books.map((item, i) => i === index ? { ...item, title: event.target.value } : item))} className="border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
            <input required placeholder="Genre" value={book.genre} onChange={(event) => setBooks(books.map((item, i) => i === index ? { ...item, genre: event.target.value } : item))} className="border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
            <input required placeholder="Logline" maxLength={280} value={book.logline} onChange={(event) => setBooks(books.map((item, i) => i === index ? { ...item, logline: event.target.value } : item))} className="border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
            <textarea required placeholder="Summary" value={book.summary} onChange={(event) => setBooks(books.map((item, i) => i === index ? { ...item, summary: event.target.value } : item))} className="border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
            <input placeholder="Existing links, separated by spaces" value={book.links} onChange={(event) => setBooks(books.map((item, i) => i === index ? { ...item, links: event.target.value } : item))} className="border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
            <label className="text-sm">Sample chapter
              <input type="file" accept=".pdf,.epub,.txt" className="mt-1 block" onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void upload(index, file);
              }} />
            </label>
            {book.sampleKey && <p className="text-xs text-[#b7aa98]">Stored privately.</p>}
          </div>
        ))}
        {books.length < limit && (
          <button type="button" className="text-sm text-[#d4652f]" onClick={() => setBooks([...books, emptyBook()])}>
            Add another book
          </button>
        )}
      </fieldset>

      <fieldset className="space-y-2 text-sm">
        <label className="flex gap-2"><input type="checkbox" name="mailerlite" /> Provision MailerLite hooks for a welcome sequence</label>
        <label className="flex gap-2"><input type="checkbox" name="telegram" /> Provision Telegram deep links</label>
        <label className="flex gap-2"><input type="checkbox" name="terms" required /> I agree to the agency terms as published on this site</label>
        <label className="flex gap-2"><input type="checkbox" name="privacy" required /> I have read the Netherfiend privacy note</label>
        <label className="flex gap-2"><input type="checkbox" name="rights" required /> I control the rights to the files I upload</label>
        <label className="flex gap-2"><input type="checkbox" name="honestReview" required /> ARC reviews stay voluntary, honest, and unpaid</label>
        <label className="flex gap-2"><input type="checkbox" name="marketingOptIn" /> You may email me about Netherfiend. This box starts unticked.</label>
      </fieldset>

      <button disabled={busy} className="rounded-full bg-[#d4652f] px-5 py-3 text-[#1a100c]" type="submit">
        {busy ? "Saving" : "Save my plan"}
      </button>
      {status && <p className="text-sm">{status}</p>}
      <p className="text-xs leading-relaxed text-[#b7aa98]">{LEGAL_PLACEHOLDERS.refunds}</p>
    </form>
  );
}
