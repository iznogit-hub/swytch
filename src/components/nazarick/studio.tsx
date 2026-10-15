"use client";

import { useState } from "react";

const GENRES = ["Fantasy", "Romance", "Thriller", "Mystery", "Memoir", "Science fiction", "Horror", "Historical"];

const PRESETS: Record<string, { title: string; synopsis: string }> = {
  Fantasy: {
    title: "The Quiet Gate",
    synopsis: "A cartographer inherits a gate that opens only for people who tell the truth about the city they left.",
  },
  Romance: {
    title: "Letters After Rain",
    synopsis: "Two booksellers trade unsigned letters through a returns bin and fall in love before they learn each other's names.",
  },
  Thriller: {
    title: "The Last Galley",
    synopsis: "A proofreader notices a murder hidden in the widow of a typeset page and becomes the next correction.",
  },
  Mystery: {
    title: "Index of the Missing",
    synopsis: "A librarian catalogs books that have not been written yet, until one of the entries is her own name.",
  },
  Memoir: {
    title: "Salt on the Stairs",
    synopsis: "A daughter reconstructs her mother's kitchen from recipes that were never written down.",
  },
  "Science fiction": {
    title: "Orbit of Paper",
    synopsis: "A archivist on a generation ship discovers the colony's history was printed with a second, invisible ink.",
  },
  Horror: {
    title: "The Binding That Breathes",
    synopsis: "A restorer of damaged books finds a signature that grows a new page every night.",
  },
  Historical: {
    title: "The Night Press",
    synopsis: "In 1911 a printer runs a banned pamphlet and has until dawn to decide whose name stays on it.",
  },
};

type ToolId = "blurb" | "captions" | "newsletter" | "press" | "seo" | "whatsapp";

const TOOLS: { id: ToolId; label: string }[] = [
  { id: "blurb", label: "Blurb" },
  { id: "captions", label: "Captions" },
  { id: "newsletter", label: "Newsletter" },
  { id: "press", label: "Press" },
  { id: "seo", label: "SEO page" },
  { id: "whatsapp", label: "WhatsApp" },
];

export function StudioBench() {
  const [genre, setGenre] = useState("Fantasy");
  const [tool, setTool] = useState<ToolId>("blurb");
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState("");
  const preset = PRESETS[genre];

  async function run() {
    setBusy(true);
    setOutput("");
    const requests: Record<ToolId, { url: string; body: unknown }> = {
      blurb: {
        url: "/api/bookclicker/blurb",
        body: { synopsis: preset.synopsis, genre, targetAudience: `${genre} readers` },
      },
      captions: {
        url: "/api/instagram/caption-generator",
        body: { mediaDescription: `${preset.title}: ${preset.synopsis}`, tone: "Literary and inviting" },
      },
      newsletter: {
        url: "/api/mailerlite/generate-newsletter",
        body: {
          topic: `A letter about ${preset.title}`,
          tone: "Warm and specific",
          targetAudience: `${genre} readers`,
          includeHeroImage: false,
          includeAudio: false,
        },
      },
      press: {
        url: "/api/pr-distribution/ap-writer",
        body: { companyName: preset.title, facts: preset.synopsis },
      },
      seo: {
        url: "/api/pr-distribution/seo-planner",
        body: { niche: `${genre} novel: ${preset.title}` },
      },
      whatsapp: {
        url: "/api/whatsapp/template-generator",
        body: { goal: `Tell readers that ${preset.title} is available`, variablesCount: 1 },
      },
    };
    const response = await fetch(requests[tool].url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(requests[tool].body),
    });
    const json = await response.json();
    setBusy(false);
    if (!response.ok) {
      setOutput(json.error || "The studio could not answer.");
      return;
    }
    setOutput(JSON.stringify(json, null, 2));
  }

  return (
    <div className="nz-row">
      <label>
        Genre preset
        <select className="nz-field" value={genre} onChange={(event) => setGenre(event.target.value)}>
          {GENRES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <p className="nz-lede">
        <strong>{preset.title}.</strong> {preset.synopsis}
      </p>
      <div className="nz-row">
        {TOOLS.map((item) => (
          <button key={item.id} type="button" className={tool === item.id ? "nz-btn" : "nz-btn ghost"} onClick={() => setTool(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <button type="button" className="nz-btn" disabled={busy} onClick={() => void run()}>
        {busy ? "Asking the studio" : "Run this preset"}
      </button>
      {output ? <pre className="nz-card" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{output}</pre> : null}
    </div>
  );
}
