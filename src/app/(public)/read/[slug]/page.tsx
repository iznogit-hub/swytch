import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { NetherfiendReader } from "@/components/reader/netherfiend-reader";
import { EmptyHall } from "@/components/storefront/empty-hall";
import { FLAGSHIP } from "@/config/storefront";
import { getBookBankBookById } from "@/lib/library/book-bank";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug === "netherfiend" ? `${FLAGSHIP.title}: ${FLAGSHIP.subtitle}` : "Reading Room",
    alternates: { canonical: absoluteUrl(`/read/${slug}`) },
  };
}

export default async function ReadSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // 1. Direct Netherfiend In-Browser Reader
  if (slug === "netherfiend") {
    return <NetherfiendReader />;
  }

  // 2. Redirect comic sagas to forensic comic viewer
  if (slug === "sagas" || slug === "comic") {
    redirect("/sagas");
  }

  if (slug.startsWith("saga-")) {
    redirect(`/sagas/${slug}`);
  }

  const numericIssue = Number(slug);
  if (!isNaN(numericIssue) && numericIssue >= 1 && numericIssue <= 7) {
    redirect(`/sagas/saga-${numericIssue}`);
  }

  // 3. Coming Soon placeholder
  if (slug === "aj-ghost") {
    return (
      <EmptyHall
        kicker="Coming Soon"
        title="AJ Ghost"
        body="A manuscript blurb has not yet been filed. Check back during the upcoming literary cycle."
      />
    );
  }

  // 4. Public domain Book Bank
  const match = /^pd-(\d+)$/.exec(slug);
  if (!match) {
    return (
      <EmptyHall
        kicker="Reading Room"
        title="This work is not on the shelf."
        body="The reading room holds our official graphic novel sagas, house novellas, and the rights-cleared book bank."
      />
    );
  }

  const book = await getBookBankBookById(Number(match[1]));
  if (!book) {
    return (
      <EmptyHall
        kicker="Book Bank"
        title="This work is not on the rights-cleared shelf."
        body="Only titles filed in the book bank open in the reading room."
      />
    );
  }

  redirect(`/library/${book.id}/read`);
}
