import { NextResponse } from "next/server";
import { tokensEnabled } from "@/lib/nazarick/flags";
import { tokenStubStatus } from "@/lib/nazarick/tokens";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!tokensEnabled()) return NextResponse.json({ error: "Token ledger is off." }, { status: 404 });
  return NextResponse.json(tokenStubStatus());
}

export async function POST() {
  if (!tokensEnabled()) return NextResponse.json({ error: "Token ledger is off." }, { status: 404 });
  return NextResponse.json(
    { ...tokenStubStatus(), error: "No payment provider is connected. Credits were not minted." },
    { status: 501 },
  );
}
