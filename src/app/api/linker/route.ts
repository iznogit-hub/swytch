import { NextRequest, NextResponse } from "next/server";
import { loadAllSyndicates, loadAllPings, loadAIMatches, type SyndicateStore, type SyndicateAuthorSummary } from "@/lib/linker/load";
import { linkerEnabled } from "@/lib/flags";
import { keepOneHouse, penHouse, textNamesBothHouses, type HouseTag } from "@/lib/pen-names";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!linkerEnabled()) {
    return NextResponse.json({ error: "SIGNAL_LOST: Feature disabled" }, { status: 404 });
  }

  const { searchParams } = request.nextUrl;
  const type = searchParams.get("type"); // "syndicates" | "pings" | "matches" | all

  const [allSyndicates, allPings, allMatches] = await Promise.all([
    loadAllSyndicates(),
    loadAllPings(),
    loadAIMatches(),
  ]);
  const syndicates = keepOneHouse(allSyndicates, (store): HouseTag => {
    const names = store.authors.map((author) => author.penName).join(" ");
    if (textNamesBothHouses(names)) return "both";
    return penHouse(names);
  });
  const pings = keepOneHouse(allPings, (ping): HouseTag => penHouse(ping.authorName));
  const matches = keepOneHouse(allMatches, (match): HouseTag => {
    const blob = `${match.author1} ${match.author2}`;
    if (textNamesBothHouses(blob)) return "both";
    return penHouse(blob);
  });

  if (type === "syndicates") return NextResponse.json({ syndicates });
  if (type === "pings") return NextResponse.json({ pings });
  if (type === "matches") return NextResponse.json({ matches });

  return NextResponse.json({
    syndicates,
    pings,
    matches,
  });
}

export async function POST(request: NextRequest) {
  if (!linkerEnabled()) {
    return NextResponse.json({ error: "SIGNAL_LOST: Feature disabled" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const action = body?.action;

    if (action === "create_syndicate") {
      const { name, genre, partnerAuthors, bundleTitle, manifesto } = body.data || {};
      if (!name || typeof name !== "string") {
        return NextResponse.json({ error: "Name is required" }, { status: 400 });
      }

      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const authorsList: SyndicateAuthorSummary[] = (Array.isArray(partnerAuthors) && partnerAuthors.length > 0 ? partnerAuthors : ["Author Sovereign"]).map(
        (penName: string) => ({
          penName: String(penName).trim(),
          slug: String(penName).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          tagline: "Founding Author Member",
          avatarUrl: "/authors/avatar-placeholder.jpg",
          subscriberCount: "10K+",
        })
      );

      const store: SyndicateStore = {
        id: `syn-${Date.now()}`,
        slug: slug || `syndicate-${Date.now()}`,
        name: name.trim(),
        tagline: manifesto ? String(manifesto).slice(0, 100) : "Independent Author Co-Op Guild Store",
        genre: genre || "Speculative Fiction",
        bannerColor: "#1e1b4b",
        accentColor: "#e23b4e",
        authorSlugs: authorsList.map((a) => a.slug),
        authors: authorsList,
        combinedSubscribers: `${authorsList.length * 12}K+`,
        manifesto: manifesto || "United for author sovereignty and direct reader relationships.",
        bundles: [
          {
            id: `bnd-${Date.now()}`,
            title: bundleTitle || `${name} Inaugural Boxset`,
            description: "Exclusive combined boxset curated by the syndicate authors.",
            books: ["Complete Omnibus Edition", "Author Notes & Epilogue"],
            retailPriceUsd: 19.99,
            syndicatePriceUsd: 9.99,
            discountPercent: 50,
            perk: "Direct author letter & digital art prints included",
          },
        ],
      };

      return NextResponse.json({ ok: true, store });
    }

    if (action === "respond_ping") {
      const { pingId, authorName } = body;
      return NextResponse.json({
        ok: true,
        message: `Collaboration response dispatched to ${authorName || "author"}.`,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
