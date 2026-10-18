import type { Metadata } from "next";
import { PortalView } from "@/components/nazarick/portal";
import { BRAND_LINE } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: `Portal · ${BRAND_LINE}` },
  robots: { index: false, follow: false },
};

export default function PortalPage() {
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">Your copy of the book</p>
      <h1 className="nz-display" style={{ fontSize: "2.4rem" }}>The portal</h1>
      <PortalView />
    </div>
  );
}
