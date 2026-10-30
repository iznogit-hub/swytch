"use client";

import { useState } from "react";

const GENRES = ["Fantasy", "Romance", "Thriller", "Mystery", "Memoir", "Science fiction", "Horror", "Historical"];

const PRESETS: Record<string, { title: string; synopsis: string; blurb: string; letter: string; arc: string; launch: string }> = {
  Fantasy: {
    title: "The Quiet Gate",
    synopsis: "A cartographer inherits a gate that opens only for people who tell the truth about the city they left.",
    blurb: "Every map is a promise. Every border is a lie. When master cartographer Corin inherits the Gate of Calice, he discovers the city within only permits entry to those who confess their darkest betrayal. The ruling houses want it sealed. The arcane syndicate wants it broken. And the skull sovereigns are reading the arcana as law.",
    letter: "Dear Reader,\n\nThank you for entering the quiet room. In a world of infinite noise and manufactured reviews, craftsmanship still matters. 'The Quiet Gate' was written across three years of solitary research. Your signed chapter download is ready in your library.",
    arc: "Exclusive ARC Invitation: Advance reader copies for 'The Quiet Gate' are now allocated. We ask only for your genuine, honest impressions—reviews are never bought or coerced in this house.",
    launch: "Official Premiere: 'The Quiet Gate' is live tonight on Loyalties.space at 40% festival discount with bonus author commentary.",
  },
  Romance: {
    title: "Letters After Rain",
    synopsis: "Two booksellers trade unsigned letters through a returns bin and fall in love before they learn each other's names.",
    blurb: "They never met in daylight. But on rainy Thursdays beneath the damp awning of Merrow & Sons, two solitary souls poured their unspoken grief into the returns desk. Some love stories are found in the margins of borrowed books.",
    letter: "Dear Reader,\n\nWelcome to our literary circle. 'Letters After Rain' is a slow-burn romance dedicated to anyone who ever found solace between the pages of an old book.",
    arc: "ARC Desk: We invite passionate romance readers to read the first five chapters of 'Letters After Rain'. Your honest reflection is cherished.",
    launch: "Festival Premiere: 'Letters After Rain' premieres tonight on Heartbreak Hotel. Meet author and get an exclusive signed bookplate.",
  },
  Thriller: {
    title: "The Last Galley",
    synopsis: "A proofreader notices a murder hidden in the widow of a typeset page and becomes the next correction.",
    blurb: "A missing semicolon was a typo. A dead investigator's badge number disguised in a paragraph widow was a warning. When proofreader Anna uncovers the coded hit list typeset across a major publisher's autumn catalog, she has 48 hours to escape the printing press.",
    letter: "Dear Reader,\n\nYou have unlocked the proof copy of 'The Last Galley'. Keep this communication private.",
    arc: "ARC Protocol: 50 Advance Reader Copies released under watermarked security tokens. Read and review with honesty.",
    launch: "Midnight Manhunt: 'The Last Galley' premieres tonight with a live author Q&A desk.",
  },
  Mystery: {
    title: "Index of the Missing",
    synopsis: "A librarian catalogs books that have not been written yet, until one of the entries is her own name.",
    blurb: "Deep in the basement of the Calice archives sits an iron ledger containing titles from the next century. When head librarian Maeve finds her own name alongside a date stamped 72 hours from today, the investigation turns personal.",
    letter: "Dear Reader,\n\nThe library welcomes those who look beyond the catalog cards.",
    arc: "ARC Advance Unit: Unravel the mystery of the iron ledger before the book reaches retail shelves.",
    launch: "Debut Night Premiere: 'Index of the Missing' goes live with exclusive reader points rewards.",
  },
  Memoir: {
    title: "Salt on the Stairs",
    synopsis: "A daughter reconstructs her mother's kitchen from recipes that were never written down.",
    blurb: "A lyrical, heartbreaking exploration of memory, heritage, and the sensory architecture of grief.",
    letter: "Dear Reader,\n\nThank you for holding space for these true stories. May they bring warmth to your own table.",
    arc: "ARC Reflection: Early review copies available for literary memoir readers.",
    launch: "Story Circle Spotlight: Join tonight's live reading from 'Salt on the Stairs'.",
  },
  "Science fiction": {
    title: "Orbit of Paper",
    synopsis: "An archivist on a generation ship discovers the colony's history was printed with a second, invisible ink.",
    blurb: "Three hundred years into deep space, the colonists believed they left Earth united. But the ship's foundational codex hides a forbidden frequency between the printed fibers that points toward an unauthorized destination.",
    letter: "Dear Reader,\n\nSignal acquired. Welcome to the generational archive.",
    arc: "Sci-Fi Legion: Read the advance manuscript of 'Orbit of Paper' and share your analytical review.",
    launch: "Worldbuilders Premiere: 'Orbit of Paper' launches tonight with interactive schematic maps.",
  },
  Horror: {
    title: "The Binding That Breathes",
    synopsis: "A restorer of damaged books finds a signature that grows a new page every night.",
    blurb: "The leather was warm to the touch. The spine had a pulse. Restorer Julian knew antique bindings, but nothing in history prepared him for the grimoire that writes its reader into its own final chapter.",
    letter: "Dear Reader,\n\nEnter at your own peril. The dark remembers.",
    arc: "Horror Street Team: Test your nerves with the advance uncorrected proof.",
    launch: "Haunted Hours: 'The Binding That Breathes' premieres at midnight.",
  },
  Historical: {
    title: "The Night Press",
    synopsis: "In 1911 a printer runs a banned pamphlet and has until dawn to decide whose name stays on it.",
    blurb: "Ink, lead, and revolution under cover of darkness. One night to change the course of an empire.",
    letter: "Dear Reader,\n\nThe freedom of the press begins in the quiet shadows of brave workshops.",
    arc: "Historical Fiction Guild: Advance reader copies ready for historical fiction enthusiasts.",
    launch: "Story Circle: 'The Night Press' headlines our Sunday celebration of indie authors.",
  },
};

type ToolId = "blurb" | "letter" | "arc" | "launch";

const TOOLS: { id: ToolId; label: string }[] = [
  { id: "blurb", label: "Book Blurb" },
  { id: "letter", label: "Reader Magnet Letter" },
  { id: "arc", label: "ARC Invitation" },
  { id: "launch", label: "Launch Premiere" },
];

export function StudioBench() {
  const [genre, setGenre] = useState("Fantasy");
  const [tool, setTool] = useState<ToolId>("blurb");
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState("");
  const preset = PRESETS[genre] || PRESETS.Fantasy;

  function run() {
    setBusy(true);
    setTimeout(() => {
      setOutput(preset[tool]);
      setBusy(false);
    }, 250);
  }

  return (
    <div className="nz-row">
      <label>
        Genre preset
        <select className="nz-field" value={genre} onChange={(event) => { setGenre(event.target.value); setOutput(""); }}>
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
          <button key={item.id} type="button" className={tool === item.id ? "nz-btn" : "nz-btn ghost"} onClick={() => { setTool(item.id); setOutput(""); }}>
            {item.label}
          </button>
        ))}
      </div>
      <button type="button" className="nz-btn" disabled={busy} onClick={() => run()}>
        {busy ? "Drafting with Guardians..." : "Generate Author Draft"}
      </button>
      {output ? <pre className="nz-card" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontFamily: "var(--font-comic-body)", fontWeight: 600, fontSize: "0.95rem", lineHeight: 1.6 }}>{output}</pre> : null}
    </div>
  );
}
