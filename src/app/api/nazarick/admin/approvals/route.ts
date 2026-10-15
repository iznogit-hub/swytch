import { NextResponse } from "next/server";
import { adminAuthorized } from "@/lib/nazarick/admin-auth";
import { recordVerdict } from "@/lib/nazarick/approval-store";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!featureEnabled("NAZARICK_APPROVALS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  if (!adminAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const rows = await nazarickDb().nzApproval.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  return NextResponse.json({ approvals: rows });
}

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_APPROVALS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  if (!adminAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const kind = typeof body?.kind === "string" ? body.kind : "";
  const payloadHash = typeof body?.payloadHash === "string" ? body.payloadHash : "";
  const verdict = body?.verdict === "rejected" ? "rejected" : body?.verdict === "approved" ? "approved" : "";
  if (!kind || !payloadHash || !verdict) {
    return NextResponse.json({ error: "kind, payloadHash, and verdict are required." }, { status: 400 });
  }
  const row = await recordVerdict({
    kind,
    payloadHash,
    targetId: typeof body?.targetId === "string" ? body.targetId : undefined,
    approver: "admin-token",
    verdict,
    reason: typeof body?.reason === "string" ? body.reason : undefined,
  });
  if (verdict === "approved") {
    await nazarickDb().nzOutbound.updateMany({
      where: { payloadHash, kind, status: "held" },
      data: { status: "approved", approvalId: row.id },
    });
  }
  return NextResponse.json({ ok: true, id: row.id });
}
