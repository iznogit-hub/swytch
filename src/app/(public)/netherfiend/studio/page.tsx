import type { Metadata } from "next";
import { StudioBench } from "@/components/nazarick/studio";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Studios · Swytch presents Netherfiend" },
  description: "Book presets for the studios that are already running.",
  alternates: { canonical: absoluteUrl("/netherfiend/studio") },
  robots: { index: true, follow: true },
};

export default function StudioPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">Live studios</p>
      <h1 className="nz-display" style={{ fontSize: "2.4rem", lineHeight: 1 }}>Try a book, not a blank box.</h1>
      <p className="nz-lede">
        These benches call routes the house already runs. If a key is missing, the route returns its own error and the studio stays as it is.
      </p>
      <div style={{ marginTop: 16 }}>
        <StudioBench />
      </div>
    </div>
  );
}
