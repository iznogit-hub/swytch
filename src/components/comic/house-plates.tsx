import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export type HousePlate = {
  file: string;
  title: string;
  caption: string;
  stamp?: string;
  kicker?: string;
};

export const FOUNDING_LINE =
  "The house is setting the letters, the library, and the launch desk for the first three founding authors. You approve the voice. The book stays yours.";

export function plateFile(panel: number): string {
  const index = ((panel - 1) % 56) + 1;
  return `panel_${String(index).padStart(2, "0")}.jpg`;
}

export const SEAT_PLATES: Record<string, HousePlate> = {
  initiate: {
    file: plateFile(5),
    title: "Initiate",
    stamp: "ONE",
    kicker: "First founding author",
    caption: "A single book. The sample, the welcome, and a site with its own domain. This is the first desk the house sets.",
  },
  ascendant: {
    file: plateFile(13),
    title: "Ascendant",
    stamp: "TWO",
    kicker: "Second founding author",
    caption: "The launch season: letters, the reader hall, the retail week, and a report that comes back in plain language.",
  },
  sovereign: {
    file: plateFile(52),
    title: "Sovereign",
    stamp: "THREE",
    kicker: "Third founding author",
    caption: "The series desk. A strategist of your own, weekly notes from the house, and a seat that outlasts one publication week.",
  },
};

const SERVICE_PANELS: Record<string, number> = {
  research: 28,
  copy: 5,
  mailerlite: 19,
  bookfunnel: 6,
  arc: 45,
  kdp: 36,
  telegram: 51,
  inbox: 20,
  deliverability: 18,
  analytics: 40,
};

export function servicePlate(service: { key: string; name: string; detail: string }): HousePlate {
  return {
    file: plateFile(SERVICE_PANELS[service.key] ?? 1),
    title: service.name,
    stamp: "DESK",
    kicker: "For the founding three",
    caption: service.detail,
  };
}

const GUARDIAN_PANELS: Record<string, number> = {
  scribe: 4,
  strategist: 12,
  inbox: 19,
  courier: 6,
  analyst: 44,
  herald: 36,
};

export function guardianPlate(guardian: { key: string; name: string; office: string; duty: string }): HousePlate {
  return {
    file: plateFile(GUARDIAN_PANELS[guardian.key] ?? 8),
    title: guardian.name,
    stamp: "OFFICE",
    kicker: guardian.office,
    caption: guardian.duty,
  };
}

const TIMELINE_PANELS = [3, 28, 6, 45, 36, 40];

export function timelinePlate(step: { name: string; detail: string }, index: number): HousePlate {
  return {
    file: plateFile(TIMELINE_PANELS[index] ?? index + 1),
    title: step.name,
    stamp: String(index + 1),
    kicker: "Founding desk",
    caption: step.detail,
  };
}

const MODULE_PANELS: Record<string, number> = {
  report: 40,
  newsletter: 19,
  deliverability: 18,
  welcome: 7,
  copy: 5,
  inbox: 20,
  magnet: 6,
  hall: 51,
  research: 28,
  arc: 45,
  assets: 37,
  kdp: 36,
  site: 13,
};

export function modulePlate(moduleOffer: { id: string; name: string; summary: string }): HousePlate {
  return {
    file: plateFile(MODULE_PANELS[moduleOffer.id] ?? 1),
    title: moduleOffer.name,
    stamp: "MODULE",
    kicker: "Founding desk",
    caption: moduleOffer.summary,
  };
}

export const LIBRARY_PLATES: HousePlate[] = [
  {
    file: plateFile(49),
    title: "Netherfiend",
    stamp: "FREE",
    kicker: "House title",
    caption: "Izno's novella. The EPUB and the PDF are free. No address is required.",
  },
  {
    file: plateFile(32),
    title: "AJ Ghost",
    stamp: "SOON",
    kicker: "House title",
    caption: "A blurb has not been filed. This plate stays on the wall until the book is real.",
  },
];

export const LETTER_PLATE: HousePlate = {
  file: plateFile(19),
  title: "The letter",
  stamp: "POST",
  kicker: "Letters",
  caption: "The book is free without an address. A letter is a separate choice, and a confirmation comes first.",
};

export const NETHERFIEND_PANELS = [49, 50, 55] as const;

export const SHELF_PANELS = [21, 22, 23, 24, 25, 26, 27, 29, 30, 31];

export function shelfPlate(title: string, caption: string, index: number): HousePlate {
  return {
    file: plateFile(SHELF_PANELS[index % SHELF_PANELS.length] ?? 21),
    title,
    caption,
    stamp: "SHELF",
    kicker: "Public domain",
  };
}

export function GalleryPlate({
  plate,
  href,
  priority = false,
  footer,
}: {
  plate: HousePlate;
  href?: string;
  priority?: boolean;
  footer?: ReactNode;
}) {
  const body = (
    <>
      <div className="cb-plate-art">
        <Image
          src={`/stories/gallery/${plate.file}`}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 720px) 100vw, (max-width: 1080px) 50vw, 360px"
          style={{ objectFit: "cover" }}
        />
        {plate.stamp ? <span className="cb-plate-stamp">{plate.stamp}</span> : null}
        <p className="cb-plate-ribbon">{plate.title}</p>
      </div>
      {plate.kicker ? <p className="cb-kicker">{plate.kicker}</p> : null}
      <p className="cb-caption">{plate.caption}</p>
      {footer}
    </>
  );

  if (href) {
    return (
      <Link href={href} className="cb-plate">
        {body}
      </Link>
    );
  }

  return <article className="cb-plate">{body}</article>;
}

export function GalleryStrip({
  plates,
  columns = 2,
  label,
}: {
  plates: readonly HousePlate[];
  columns?: 2 | 3;
  label?: string;
}) {
  return (
    <div className={`cb-plate-grid${columns === 3 ? " cols-3" : ""}`} aria-label={label}>
      {plates.map((plate, index) => (
        <GalleryPlate key={`${plate.file}-${plate.title}`} plate={plate} priority={index === 0} />
      ))}
    </div>
  );
}

export function FoundingCallout({ children }: { children: ReactNode }) {
  return (
    <aside className="dc-caption-box cb-founding-callout">
      <div className="dc-caption-header">
        <span>★ FOUNDING THREE</span>
      </div>
      <p>{children}</p>
    </aside>
  );
}
