import type { Metadata } from "next";
import Link from "next/link";
import { Ink } from "@/components/comic/ink";
import { Caption, Stamp } from "@/components/comic/pieces";
import { ComicReader, type ReaderItem } from "@/components/comic/reader";
import { BookDownloads } from "@/components/storefront/book-downloads";
import { CoverPlate } from "@/components/storefront/art";
import { BOOK_HREF, BRAND_NAME, FLAGSHIP, HOUSE_LINE, HOUSE_NAME } from "@/config/storefront";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: `${BRAND_NAME}, a free book by Izno · loyalties.space` },
  description: `${BRAND_NAME} by Izno. ${FLAGSHIP.subtitle}. ${FLAGSHIP.logline}`,
  alternates: { canonical: absoluteUrl(BOOK_HREF) },
  openGraph: {
    title: `${BRAND_NAME} by Izno`,
    description: FLAGSHIP.logline,
    url: absoluteUrl(BOOK_HREF),
    siteName: "loyalties.space",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${BRAND_NAME} by Izno`,
    description: FLAGSHIP.tagline,
  },
};

const teasers: ReaderItem[] = FLAGSHIP.blurb.map((paragraph, index) => ({
  id: `tease-${index}`,
  span: index === 0 ? "splash" : "panel",
  panel: (
    <article className={`cb-panel ${index === 0 ? "cb-panel-splash" : ""}`}>
      <div className="cb-panel-art">
        <Ink scene={index === 2 ? "tomb" : "shard"} label={`${BRAND_NAME}, panel ${index + 1}`} />
        <span className="cb-panel-no">{index + 1}</span>
      </div>
      <h3 className="cb-panel-title">{index === 0 ? "The same night" : index === 1 ? "Who looked away" : "The tomb reads the cards"}</h3>
      <Caption>{paragraph}</Caption>
    </article>
  ),
}));

export default function NetherfiendBookPage() {
  return (
    <div className="cb-issue">
      <header className="cb-mast">
        <p className="cb-kicker">A free book · {FLAGSHIP.author}</p>
        <h1>{FLAGSHIP.title}</h1>
        <p className="cb-lede">{FLAGSHIP.subtitle}</p>
      </header>
      <article className="cb-panel cb-panel-splash">
        <div className="cb-panel-art ls-cover">
          <CoverPlate />
        </div>
        <Stamp tone="free">Free</Stamp>
        <p>{FLAGSHIP.logline}</p>
        <p className="cb-note">{FLAGSHIP.status}</p>
        <p className="cb-note">The EPUB and the PDF are free. No email is required.</p>
        <BookDownloads />
        <div className="cb-actions">
          <Link className="ls-btn ls-btn-ghost" href="/letters">
            Letters
          </Link>
          <Link className="ls-btn ls-btn-ghost" href="/sagas">
            Read the issue
          </Link>
        </div>
      </article>
      <ComicReader kicker={`${HOUSE_NAME} · ${BRAND_NAME}`} title="Teaser" lede={FLAGSHIP.tagline} items={teasers} />
      <p className="cb-note">
        {HOUSE_NAME}, {HOUSE_LINE}, keeps a launch for authors who want the same desk.
      </p>
      <div className="cb-actions">
        <Link className="ls-btn" href="/seats">
          Founding seat
        </Link>
      </div>
    </div>
  );
}
