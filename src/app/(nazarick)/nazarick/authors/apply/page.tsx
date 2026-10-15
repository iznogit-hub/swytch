import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "@/components/nazarick/apply-form";
import { FoundingAuthorForm } from "@/components/nazarick/founding-form";
import { firstQuery, isFoundingAuthorLanding } from "@/lib/nazarick/founding";
import { absoluteUrl } from "@/lib/nazarick/site";

type ApplySearch = Record<string, string | string[] | undefined>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<ApplySearch>;
}): Promise<Metadata> {
  const params = await searchParams;
  if (isFoundingAuthorLanding(params)) {
    return {
      title: { absolute: "Free offer · Swytch presents Nazarick" },
      description: "Ask for a free blurb polish or SEO page. Confirm your email before anything is sent.",
      alternates: { canonical: absoluteUrl("/nazarick/authors/apply") },
      robots: { index: false, follow: true },
    };
  }
  return {
    title: { absolute: "Begin · Swytch presents Nazarick" },
    description: "Choose a tier and the modules that are open. Coming soon items are labeled. Billing is not connected.",
    alternates: { canonical: absoluteUrl("/nazarick/authors/apply") },
  };
}

export default async function ApplyPage({ searchParams }: { searchParams: Promise<ApplySearch> }) {
  const params = await searchParams;
  if (isFoundingAuthorLanding(params)) {
    const offerParam = firstQuery(params.offer);
    const offer = offerParam === "seo" || offerParam === "blurb" ? offerParam : "";
    return (
      <div className="nz-wrap">
        <p className="nz-kicker">Founding authors</p>
        <h1 className="nz-display" style={{ fontSize: "2.2rem" }}>A free pass at the page.</h1>
        <p className="nz-lede">
          Pick a blurb polish or an SEO page. Kazua and the cold email both land here. You confirm by email before anything is sent, and you can unsubscribe from that email.
        </p>
        <FoundingAuthorForm
          offer={offer}
          src={firstQuery(params.src)}
          leadRef={firstQuery(params.ref)}
          utm={{
            utm_source: firstQuery(params.utm_source),
            utm_medium: firstQuery(params.utm_medium),
            utm_campaign: firstQuery(params.utm_campaign),
            utm_content: firstQuery(params.utm_content),
            utm_term: firstQuery(params.utm_term),
          }}
        />
      </div>
    );
  }

  return (
    <div className="nz-wrap">
      <p className="nz-kicker">The order</p>
      <h1 className="nz-display" style={{ fontSize: "2.4rem" }}>Leave your place in the book.</h1>
      <p className="nz-lede">
        Blurb polish and the SEO page can be requested now. The author website, chapter pages, portal, Telegram, ARC, inbox watch, cross-promo, and sentiment insights are coming soon. This does not charge a card.
      </p>
      <p className="nz-lede">
        <Link href="/nazarick/authors/apply?utm_campaign=founding_authors">Here for the free blurb polish or SEO page?</Link>
      </p>
      <ApplyForm />
    </div>
  );
}
