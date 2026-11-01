"use client";

import { useState, type FormEvent } from "react";
import { MODULES } from "@/config/storefront";

export function StrategyCallForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (String(form.get("companyWebsite") || "")) {
      setStatus("sent");
      return;
    }
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const book = String(form.get("book") || "").trim();
    const seat = String(form.get("seat") || "").trim();
    const note = String(form.get("note") || "").trim();
    const message = [`Strategy call for ${book || "a book still untitled"}.`, `Seat of interest: ${seat || "not chosen"}.`, note]
      .filter(Boolean)
      .join(" ");
    setPending(true);
    const response = await fetch("/api/nazarick/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message, companyWebsite: "" }),
    });
    setPending(false);
    setStatus(response.ok ? "sent" : "error");
  }

  if (status === "sent") {
    return <p className="ls-alert" role="status">The house has the note. A strategist will answer at the address you gave.</p>;
  }

  return (
    <form className="ls-form" onSubmit={submit}>
      {status === "error" ? (
        <p className="ls-alert" role="alert">The note did not go through. Check the name, email, and a few words about the book.</p>
      ) : null}
      <label>
        Name
        <input name="name" required autoComplete="name" maxLength={120} />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Book title
        <input name="book" maxLength={200} />
      </label>
      <label>
        Module / Desk of interest
        <select name="seat" defaultValue="Reader magnet and BookFunnel">
          {MODULES.map((module) => (
            <option key={module.id} value={module.name}>{module.name} (${module.fromUsd})</option>
          ))}
          <option value="Multiple Desks">Multiple Desks / Full Campaign</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </label>
      <label>
        What should the call cover?
        <input name="note" required minLength={10} maxLength={2000} placeholder="Launch month, list size, the help you want" />
      </label>
      <label className="ls-hp">
        Company
        <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="ls-btn" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Book a strategy call"}
      </button>
    </form>
  );
}
