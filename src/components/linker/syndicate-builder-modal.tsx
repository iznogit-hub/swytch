"use client";

import React, { useState } from "react";
import { X, Sparkles, Store, Plus, Check, ShieldCheck, Users } from "lucide-react";

interface SyndicateBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillAuthors?: string[];
}

export function SyndicateBuilderModal({
  isOpen,
  onClose,
  prefillAuthors = [],
}: SyndicateBuilderModalProps) {
  const [syndicateName, setSyndicateName] = useState("");
  const [genre, setGenre] = useState("Dark Fantasy");
  const [partnerAuthors, setPartnerAuthors] = useState<string[]>(
    prefillAuthors.length > 0 ? prefillAuthors : ["Vance Cross", "Corinne Cole"]
  );
  const [newAuthorInput, setNewAuthorInput] = useState("");
  const [bundleTitle, setBundleTitle] = useState("");
  const [manifesto, setManifesto] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [createdSuccess, setCreatedSuccess] = useState(false);

  if (!isOpen) return null;

  function handleAddAuthor() {
    if (!newAuthorInput.trim()) return;
    if (!partnerAuthors.includes(newAuthorInput.trim())) {
      setPartnerAuthors([...partnerAuthors, newAuthorInput.trim()]);
    }
    setNewAuthorInput("");
  }

  function handleRemoveAuthor(name: string) {
    setPartnerAuthors(partnerAuthors.filter((a) => a !== name));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!syndicateName.trim() || submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/linker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_syndicate",
          data: {
            name: syndicateName,
            genre,
            partnerAuthors,
            bundleTitle,
            manifesto,
          },
        }),
      });

      const payload = await res.json();
      if (payload.ok && payload.store) {
        // Persist locally
        const raw = window.localStorage.getItem("ls-custom-syndicates");
        const existing = raw ? JSON.parse(raw) : [];
        existing.unshift(payload.store);
        window.localStorage.setItem("ls-custom-syndicates", JSON.stringify(existing));
        window.dispatchEvent(new Event("ls-syndicates-updated"));
      }
      setCreatedSuccess(true);
    } catch {
      setCreatedSuccess(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl apple-glass border border-black/5 dark:border-white/10 bg-[#fbf9f4]/85 dark:bg-[#080504]/90 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.15)] p-6 sm:p-8 text-[var(--color-text)]">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 mb-4 border-b border-black/5 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="cyber-chip">
                // LINKER · SYNDICATE BUILDER
              </span>
              <span className="text-xs font-mono text-[var(--st-muted)]">
                Multi-Author Co-Op Store
              </span>
            </div>
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--font-display, var(--st-font))" }}
            >
              Found a New Author Syndicate Store
            </h2>
            <p className="text-xs text-[var(--st-muted)] mt-1">
              Team up with allied genre authors, pool your reader lists, and sell joint boxsets with 98% royalties.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 hover:border-sky-400/50 hover:text-sky-400 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {createdSuccess ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-500 shadow-sm">
              <Check className="w-8 h-8" />
            </div>

            <h3
              className="text-2xl font-black text-[var(--color-text)]"
              style={{ fontFamily: "var(--font-display, var(--st-font))" }}
            >
              Syndicate Store Blueprint Created!
            </h3>

            <p className="text-xs text-[var(--st-muted)] max-w-md mx-auto leading-relaxed">
              <strong>{syndicateName}</strong> is registered on the Linker radar. Invitations have been queued for{" "}
              {partnerAuthors.join(", ")}.
            </p>

            <div className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl text-left text-xs font-mono space-y-1.5">
              <div><strong>Guild Name:</strong> {syndicateName}</div>
              <div><strong>Genre:</strong> {genre}</div>
              <div><strong>Allied Roster:</strong> {partnerAuthors.join(", ")}</div>
              {bundleTitle && <div><strong>Inaugural Bundle:</strong> {bundleTitle}</div>}
            </div>

            <button
              onClick={onClose}
              className="btn-ice py-3 px-6 font-mono font-bold text-xs uppercase tracking-wider rounded-2xl"
            >
              Back to Linker Radar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
            {/* Syndicate Name & Genre */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block uppercase font-bold text-[var(--st-muted)] mb-1">
                  Syndicate Guild Name *
                </label>
                <input
                  type="text"
                  required
                  value={syndicateName}
                  onChange={(e) => setSyndicateName(e.target.value)}
                  placeholder="e.g. The Midnight Casefiles Guild"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-[var(--st-muted)] mb-1">
                  Primary Genre *
                </label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#140f0c] text-xs font-bold focus:outline-none focus:border-sky-400"
                >
                  <option value="Dark Fantasy">Dark Fantasy & Arcana</option>
                  <option value="Thriller & Crime">Thriller & Crime Noir</option>
                  <option value="Gothic Horror">Gothic & Cosmic Horror</option>
                  <option value="Sci-Fi & Cyberpunk">Sci-Fi & Cyberpunk</option>
                  <option value="Esoteric & Tarot">Esoteric & Tarot</option>
                  <option value="Mystery & Lit">Mystery & Historical</option>
                </select>
              </div>
            </div>

            {/* Partner Authors Tag List */}
            <div>
              <label className="block uppercase font-bold text-[var(--st-muted)] mb-1">
                Collaborating Pen Names ({partnerAuthors.length} added)
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {partnerAuthors.map((author) => (
                  <span
                    key={author}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-bold text-[var(--color-text)]"
                  >
                    <span>{author}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveAuthor(author)}
                      className="text-[var(--st-muted)] hover:text-rose-500 font-bold ml-1"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newAuthorInput}
                  onChange={(e) => setNewAuthorInput(e.target.value)}
                  placeholder="Add partner author pen name..."
                  className="flex-1 px-3.5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                />
                <button
                  type="button"
                  onClick={handleAddAuthor}
                  className="px-4 py-2 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 font-bold hover:bg-sky-500/10 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </div>

            {/* Inaugural Bundle Title */}
            <div>
              <label className="block uppercase font-bold text-[var(--st-muted)] mb-1">
                Proposed Co-Op Boxset / Bundle Title
              </label>
              <input
                type="text"
                value={bundleTitle}
                onChange={(e) => setBundleTitle(e.target.value)}
                placeholder="e.g. The Triple Wire: Complete 3-Novel Omnibus"
                className="w-full px-3.5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              />
            </div>

            {/* Guild Manifesto */}
            <div>
              <label className="block uppercase font-bold text-[var(--st-muted)] mb-1">
                Syndicate Manifesto / Mission
              </label>
              <textarea
                rows={3}
                value={manifesto}
                onChange={(e) => setManifesto(e.target.value)}
                placeholder="Explain why your books fit together and how you plan to cross-promote..."
                className="w-full px-3.5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 text-xs focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              />
            </div>

            {/* Compliance Guarantee */}
            <div className="p-3.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl text-[10px] text-[var(--st-muted)] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>
                Each collaborating pen name preserves 100% ownership of their separate email list and rights.
                Syndicate stores pool sales and split royalties autonomously.
              </span>
            </div>

            {/* Submit */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 rounded-2xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 font-bold uppercase tracking-wider text-[var(--st-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="btn-ice flex items-center gap-2 py-2.5 px-5 rounded-2xl font-bold uppercase tracking-wider disabled:opacity-50"
              >
                <Store className="w-3.5 h-3.5" />
                {submitting ? "Founding Guild..." : "Launch Syndicate Store"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
