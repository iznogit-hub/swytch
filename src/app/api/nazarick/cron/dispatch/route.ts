import { NextResponse } from "next/server";
import { cronAuthorized } from "@/lib/nazarick/admin-auth";
import { gateOutbound } from "@/lib/nazarick/approval-store";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_APPROVALS_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  if (!cronAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const due = await nazarickDb().nzOutbound.findMany({
    where: { status: { in: ["held", "approved"] }, scheduledFor: { lte: new Date() } },
    take: 25,
    orderBy: { scheduledFor: "asc" },
  });
  const results = [];
  for (const item of due) {
    const gate = await gateOutbound({
      kind: item.kind,
      targetId: item.bookId ?? undefined,
      payload: item.payload as object,
      requestedBy: "cron",
    });
    if (!gate.allow) {
      results.push({ id: item.id, status: "held" });
      continue;
    }
    const key = process.env.TRANSACTIONAL_EMAIL_API_KEY;
    const from = process.env.TRANSACTIONAL_FROM;
    const payload = item.payload as { subject?: string; body?: string; email?: string };
    if (!key || !from || !payload.email) {
      await nazarickDb().nzOutbound.update({
        where: { id: item.id },
        data: { status: "approved", approvalId: gate.approvalId },
      });
      results.push({ id: item.id, status: "approved_unsent" });
      continue;
    }
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: payload.email,
        subject: payload.subject ?? "A note from Netherfiend",
        text: payload.body ?? "",
      }),
    });
    await nazarickDb().nzOutbound.update({
      where: { id: item.id },
      data: { status: "sent", approvalId: gate.approvalId },
    });
    results.push({ id: item.id, status: "sent" });
  }
  return NextResponse.json({ ok: true, results });
}
