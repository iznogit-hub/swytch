"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/nazarick/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        message: form.get("message"),
        companyWebsite: form.get("companyWebsite") || "",
      }),
    });
    setStatus(response.ok ? "Message saved." : "Could not save that message.");
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <input name="companyWebsite" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="block text-sm">
        Name
        <input name="name" required className="mt-1 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      </label>
      <label className="block text-sm">
        Email
        <input name="email" type="email" required className="mt-1 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      </label>
      <label className="block text-sm">
        Message
        <textarea name="message" required minLength={10} rows={6} className="mt-1 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2" />
      </label>
      <button className="rounded-full bg-[#d4652f] px-5 py-2 text-[#1a100c]" type="submit">
        Send
      </button>
      {status && <p className="text-sm text-[#d9cbb8]">{status}</p>}
    </form>
  );
}
