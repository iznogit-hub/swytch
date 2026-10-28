"use client";

import { useState } from "react";
import { FLAGSHIP } from "@/config/storefront";
import { Ink } from "./ink";
import { Balloon, Caption } from "./pieces";
import { ComicReader, type ReaderItem } from "./reader";

function splash(id: string, title: string, lede: string, scene: "tomb" | "houses" | "shard") {
  return {
    id,
    span: "splash" as const,
    panel: (
      <article className="cb-panel cb-panel-splash">
        <div className="cb-panel-art">
          <Ink scene={scene} label={title} />
        </div>
        <p className="cb-kicker">Netherfiend · {FLAGSHIP.author}</p>
        <h2 className="cb-issue-title">{title}</h2>
        <Caption>{lede}</Caption>
      </article>
    ),
  };
}

const chapters: { id: string; label: string; kicker: string; title: string; lede: string; items: ReaderItem[] }[] = [
  {
    id: "corners",
    label: "The three corners",
    kicker: "Sagas · Netherfiend",
    title: "The three corners",
    lede: FLAGSHIP.tagline,
    items: [
      splash("corners-splash", FLAGSHIP.title, FLAGSHIP.subtitle, "shard"),
      ...FLAGSHIP.blurb.map((paragraph, index) => ({
        id: `blurb-${index}`,
        span: "panel" as const,
        panel: (
          <article className="cb-panel" key={paragraph}>
            <div className="cb-panel-art">
              <Ink scene={index === 2 ? "tomb" : "shard"} label={`Page of ${FLAGSHIP.title}`} />
              <span className="cb-panel-no">{index + 1}</span>
            </div>
            <h3 className="cb-panel-title">{index === 0 ? "The same night" : index === 1 ? "The houses looked away" : FLAGSHIP.title}</h3>
            <Caption>{paragraph}</Caption>
          </article>
        ),
      })),
    ],
  },
  {
    id: "houses",
    label: "Four houses",
    kicker: "Sagas · The tomb",
    title: "Four houses",
    lede: FLAGSHIP.taglineAlt,
    items: [
      splash("houses-splash", "Four houses", "And the tomb apart from them.", "houses"),
      {
        id: "setting",
        span: "splash",
        panel: (
          <article className="cb-panel cb-panel-splash">
            <div className="cb-panel-art">
              <Ink scene="houses" label="Four houses under the Concord." />
            </div>
            <h3 className="cb-panel-title">The Concord</h3>
            <Caption>{FLAGSHIP.setting}</Caption>
          </article>
        ),
      },
      ...FLAGSHIP.characters.map((person) => ({
        id: person.name,
        span: "panel" as const,
        panel: (
          <article className="cb-panel" key={person.name}>
            <div className="cb-panel-art">
              <Ink scene="author" label={person.name} />
            </div>
            <h3 className="cb-panel-title">{person.name}</h3>
            <Balloon speaker={person.name}>{person.note}</Balloon>
          </article>
        ),
      })),
      ...FLAGSHIP.antagonists.map((person) => ({
        id: person.name,
        span: "panel" as const,
        panel: (
          <article className="cb-panel" key={person.name}>
            <div className="cb-panel-art">
              <Ink scene="crown" label={person.name} />
            </div>
            <h3 className="cb-panel-title">{person.name}</h3>
            <Caption>{person.note}</Caption>
          </article>
        ),
      })),
    ],
  },
];

export function SagaIssue() {
  const [chapterId, setChapterId] = useState(chapters[0].id);
  const chapter = chapters.find((item) => item.id === chapterId) ?? chapters[0];
  return (
    <div className="cb-issue">
      <div className="cb-chapters" role="tablist" aria-label="Chapters">
        {chapters.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === chapter.id}
            className="cb-page-btn"
            onClick={() => setChapterId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ComicReader key={chapter.id} kicker={chapter.kicker} title={chapter.title} lede={chapter.lede} items={chapter.items} />
    </div>
  );
}
