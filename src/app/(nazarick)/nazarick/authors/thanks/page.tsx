import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Sent · Swytch presents Nazarick" },
  robots: { index: false, follow: false },
};

export default async function ThanksPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; status?: string; token?: string }>;
}) {
  const params = await searchParams;
  const stubbed = params.status !== "accepted";
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">Chapter IV</p>
      <h1 className="nz-display" style={{ fontSize: "2.4rem" }}>The order left the page.</h1>
      <p className="nz-lede">
        Reference {params.ref || params.token || "pending"}.{" "}
        {stubbed
          ? "The guardian webhook is not connected, so this stayed a stub. Nothing was charged and the coming-soon rooms were not opened."
          : "The guardians accepted it. Progress shows in the portal when they write it back. The portal itself is still coming soon."}
      </p>
      <Link href="/nazarick/pricing" className="nz-btn ghost">Back to the prices</Link>
    </div>
  );
}
