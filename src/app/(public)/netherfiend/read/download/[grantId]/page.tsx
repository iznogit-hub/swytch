import { grantStatus } from "@/lib/nazarick/delivery";
import { notFound } from "next/navigation";

export default async function DownloadPage({ params }: { params: Promise<{ grantId: string }> }) {
  const { grantId } = await params;
  const status = await grantStatus(grantId);
  if (!status) notFound();
  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.16em] text-[#d4652f]">{status.penName}</p>
      <h1 className="mt-3 font-serif text-4xl">{status.bookTitle}</h1>
      {status.expired ? (
        <p className="mt-6">This link is used up or expired. Go back to the chapter page and request a new one with the same email.</p>
      ) : (
        <>
          <p className="mt-6 text-sm text-[#d9cbb8]">
            Expires {status.expiresAt}. Downloads left: {status.remaining}. {status.watermark}
          </p>
          <ul className="mt-4 space-y-2">
            {status.links.map((link) => (
              <li key={link.fmt}>
                <a className="text-[#d4652f]" href={link.href}>Download {link.fmt.toUpperCase()}</a>
              </li>
            ))}
          </ul>
        </>
      )}
      {status.telegram && (
        <p className="mt-6 text-sm">
          <a href={`/api/nazarick/go/telegram?url=${encodeURIComponent(status.telegram)}`}>Telegram</a>
        </p>
      )}
    </div>
  );
}
