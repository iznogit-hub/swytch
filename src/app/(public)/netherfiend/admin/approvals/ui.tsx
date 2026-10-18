"use client";

import { useState } from "react";

export default function ApprovalsAdmin() {
  const [token, setToken] = useState("");
  const [rows, setRows] = useState("");

  async function load() {
    const response = await fetch("/api/nazarick/admin/approvals", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setRows(await response.text());
  }

  async function decide(verdict: "approved" | "rejected") {
    const payloadHash = window.prompt("Payload hash") ?? "";
    const kind = window.prompt("Kind", "welcome") ?? "welcome";
    await fetch("/api/nazarick/admin/approvals", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ payloadHash, kind, verdict }),
    });
    await load();
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-4xl">Approval log</h1>
      <p className="mt-3 text-sm text-[#d9cbb8]">
        This page does not trust the operator role cookie. Paste the server admin token. Records are append-only.
      </p>
      <input
        type="password"
        value={token}
        onChange={(event) => setToken(event.target.value)}
        className="mt-4 w-full border border-[#3a322b] bg-[#1b1714] px-3 py-2"
        placeholder="Admin token"
      />
      <div className="mt-3 flex gap-3 text-sm">
        <button type="button" onClick={() => void load()}>Load</button>
        <button type="button" onClick={() => void decide("approved")}>Approve hash</button>
        <button type="button" onClick={() => void decide("rejected")}>Reject hash</button>
      </div>
      <pre className="mt-6 overflow-x-auto text-xs text-[#d9cbb8]">{rows}</pre>
    </div>
  );
}
