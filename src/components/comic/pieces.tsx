"use client";

import { useState, type ReactNode } from "react";
import { Ink, type InkScene } from "./ink";

export function Caption({ children }: { children: ReactNode }) {
  return <p className="cb-caption">{children}</p>;
}

export function Balloon({ children, tone = "pink", speaker }: { children: ReactNode; tone?: "pink" | "yellow"; speaker?: string }) {
  return (
    <p className={`cb-balloon cb-balloon-${tone}`}>
      {speaker ? <span className="cb-speaker">{speaker}</span> : null}
      {children}
    </p>
  );
}

export function Stamp({ children, tone = "free" }: { children: ReactNode; tone?: "free" | "founding" | "soon" }) {
  return <span className={`cb-stamp cb-stamp-${tone}`}>{children}</span>;
}

export function Sfx({ children }: { children: ReactNode }) {
  return <p className="cb-sfx">{children}</p>;
}

export function Panel({
  title,
  no,
  scene,
  artLabel,
  span = "panel",
  children,
  reveal,
}: {
  title: string;
  no?: string;
  scene: InkScene;
  artLabel: string;
  span?: "panel" | "splash";
  children: ReactNode;
  reveal?: ReactNode;
}) {
  return (
    <PanelFrame title={title} no={no} span={span} reveal={reveal} art={<Ink scene={scene} label={artLabel} />}>
      {children}
    </PanelFrame>
  );
}

export function PanelFrame({
  title,
  no,
  span = "panel",
  art,
  children,
  reveal,
}: {
  title: string;
  no?: string;
  span?: "panel" | "splash";
  art: ReactNode;
  children: ReactNode;
  reveal?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <article
      className={`cb-panel ${span === "splash" ? "cb-panel-splash" : ""}`}
      data-open={open ? "1" : undefined}
      onClick={(event) => {
        if (!reveal || open) return;
        const target = event.target as HTMLElement | null;
        if (target?.closest("a, button")) return;
        setOpen(true);
      }}
    >
      <div className="cb-panel-art">
        {art}
        {no ? <span className="cb-panel-no">{no}</span> : null}
      </div>
      <h3 className="cb-panel-title">{title}</h3>
      <div className="cb-panel-copy">{children}</div>
      {reveal && open ? <div className="cb-reveal">{reveal}</div> : null}
      {reveal && !open ? (
        <button type="button" className="cb-reveal-btn" onClick={() => setOpen(true)}>
          Tap the panel
        </button>
      ) : null}
    </article>
  );
}
