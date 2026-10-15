import type { Metadata } from "next";
import { StudioBench } from "@/components/nazarick/studio";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Studios · Swytch presents Nazarick" },
  description: "Book presets for the Swytch studios that already call Groq, xAI, and MailerLite.",
  alternates: { canonical: absoluteUrl("/nazarick/studio") },
  robots: { index: true, follow: true },
};

export default function StudioPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">Live studios</p>
      <h1 className="nz-display" style={{ fontSize: "2.4rem", lineHeight: 1 }}>Try a book, not a blank box.</h1>
      <p className="nz-lede">
        These buttons call the existing Swytch routes. If a key is missing, the route returns its own error and the studio stays as it is.
      </p>
      <div style={{ marginTop: 16 }}>
        <StudioBench />
      </div>
    </div>
  );
}
