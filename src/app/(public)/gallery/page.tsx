import type { Metadata } from "next";
import { listPublicArt } from "@/lib/studio/art";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Every cover, series plate, and house image on loyalties.space.",
  alternates: { canonical: absoluteUrl("/gallery") },
};

export default function GalleryPage() {
  const art = listPublicArt();
  const groups = [...new Set(art.map((item) => item.group))];

  return (
    <div className="st-page">
      <header>
        <p className="st-kicker">Gallery</p>
        <h1>Every image in the house.</h1>
        <p className="st-lede">
          {art.length} pictures from the series, the free book, the story files, and the older art desks. Each one is shown as a cover.
        </p>
      </header>
      {groups.map((group) => {
        const items = art.filter((item) => item.group === group);
        return (
          <section key={group}>
            <h2>{group}</h2>
            <div className="st-art-grid">
              {items.map((item) => (
                <figure key={item.src}>
                  <img src={item.src} alt="" />
                  <figcaption>{item.name}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
