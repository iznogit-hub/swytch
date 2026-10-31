"use client";

import React, { useState, useEffect } from "react";
import { X, Mail, Copy, Check, Send, Sparkles, ShieldCheck } from "lucide-react";
import type { DirectoryAuthor } from "@/lib/directory/load";

interface SwapModalProps {
  author: DirectoryAuthor | null;
  onClose: () => void;
}

export function SwapModal({ author, onClose }: SwapModalProps) {
  const [copied, setCopied] = useState(false);
  const [logged, setLogged] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderBook, setSenderBook] = useState("");
  const [proposedDate, setProposedDate] = useState("");
  const [customNote, setCustomNote] = useState("");

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!author) return null;

  const subject = `[Newsletter Swap Proposal] Cross-Promo with ${author.penName}`;
  const bodyText = `Hi ${author.penName},

I saw your books on the Loyalties.space Author Directory and love your work in ${author.primaryGenre}.

I would love to propose a newsletter swap or cross-promotion:
- My Pen Name: ${senderName || "[Your Pen Name]"}
- My Book: ${senderBook || "[Your Book Title]"}
- Proposed Week/Dates: ${proposedDate || "[e.g. Next Month / Mid-Launch]"}

${customNote ? customNote + "\n\n" : ""}Looking forward to connecting and supporting each other's launches!

Best regards,
${senderName || "[Your Name]"}`;

  const mailtoUrl = `mailto:${author.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyText)}`;

  function recordProposal() {
    if (!author) return;
    const proposal = {
      id: `swap-${Date.now()}`,
      recipientPenName: author.penName,
      recipientEmail: author.email,
      senderName: senderName || "Anonymous Sovereign",
      senderBook: senderBook || "Current Release",
      proposedDate: proposedDate || "Upcoming season",
      note: customNote,
      createdAt: new Date().toISOString(),
    };
    try {
      void fetch("/api/directory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "propose_swap", ...proposal }),
      });
      const raw = window.localStorage.getItem("ls-sent-swaps");
      const list = raw ? JSON.parse(raw) : [];
      list.unshift(proposal);
      window.localStorage.setItem("ls-sent-swaps", JSON.stringify(list));
      window.dispatchEvent(new Event("ls-swaps-updated"));
      setLogged(true);
    } catch {
      /* ignore */
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(bodyText);
    setCopied(true);
    recordProposal();
    setTimeout(() => setCopied(false), 3000);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="swap-modal-title"
    >
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border-4 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[8px_8px_0_var(--cb-gutter)] p-6 text-[var(--cb-ink)]">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 mb-4 border-b-2 border-[var(--cb-line)]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[var(--cb-crimson)] text-white">
                DIRECT AUTHOR OUTREACH
              </span>
              <span className="text-xs font-mono text-[var(--cb-ink-soft)]">
                Opt-in Swap Network
              </span>
            </div>
            <h3
              id="swap-modal-title"
              className="text-2xl font-bold leading-tight"
              style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
            >
              Connect with {author.penName}
            </h3>
            <p className="text-xs font-mono text-[var(--cb-ink-soft)] mt-0.5">
              Direct inbox: <strong>{author.email}</strong>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] hover:bg-[var(--cb-crimson)] hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Inputs for Customizing the Message */}
        <div className="space-y-3 mb-4 text-xs font-mono">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
                Your Pen Name:
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Amber K."
                className="w-full px-3 py-2 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs focus:outline-none focus:border-[var(--cb-crimson)]"
              />
            </div>

            <div>
              <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
                Your Featured Book:
              </label>
              <input
                type="text"
                value={senderBook}
                onChange={(e) => setSenderBook(e.target.value)}
                placeholder="e.g. Netherfiend"
                className="w-full px-3 py-2 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs focus:outline-none focus:border-[var(--cb-crimson)]"
              />
            </div>
          </div>

          <div>
            <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
              Proposed Swap Window:
            </label>
            <input
              type="text"
              value={proposedDate}
              onChange={(e) => setProposedDate(e.target.value)}
              placeholder="e.g. Mid-November launch week"
              className="w-full px-3 py-2 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs focus:outline-none focus:border-[var(--cb-crimson)]"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
              Personal Note (Optional):
            </label>
            <textarea
              rows={2}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Mention what you love about their book or your audience demographics..."
              className="w-full px-3 py-2 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs focus:outline-none focus:border-[var(--cb-crimson)]"
            />
          </div>
        </div>

        {/* Message Preview Box */}
        <div className="mb-4 p-3.5 rounded-xl border-2 border-dashed border-[var(--cb-line)] bg-[var(--cb-paper)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--cb-crimson)] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Generated Proposal Letter
            </span>
            <button
              onClick={handleCopy}
              className="text-[11px] font-mono font-bold flex items-center gap-1 hover:underline text-[var(--cb-ink)]"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" /> Copy Text
                </>
              )}
            </button>
          </div>
          <pre className="text-xs whitespace-pre-wrap font-sans text-[var(--cb-ink-soft)] leading-relaxed max-h-36 overflow-y-auto">
            {bodyText}
          </pre>
        </div>

        {/* Compliance Guardrail Note */}
        <div className="mb-5 p-2.5 rounded border border-[var(--cb-line)] bg-[var(--cb-paper)]/50 text-[10px] font-mono text-[var(--cb-ink-soft)] flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
          <span>
            Strict opt-in directory. Personal outreach only; automated spamming or list-scraping is strictly forbidden by house law.
          </span>
        </div>

        {logged ? (
          <div className="mb-4 p-2.5 rounded bg-emerald-100 border border-emerald-800 text-emerald-950 text-xs font-mono font-bold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-700" />
            <span>Proposal recorded in your sent outreach history!</span>
          </div>
        ) : null}

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href={mailtoUrl}
            onClick={recordProposal}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-lg border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
          >
            <Send className="w-3.5 h-3.5" />
            Launch Email Client
          </a>
          <button
            onClick={onClose}
            className="py-3 px-4 border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-mono font-bold uppercase tracking-wider rounded-lg hover:bg-stone-200"
          >
            {logged ? "Done" : "Cancel"}
          </button>
        </div>
      </div>
    </div>
  );
}
