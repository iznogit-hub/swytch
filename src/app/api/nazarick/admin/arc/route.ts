import { NextResponse } from "next/server";
import { adminAuthorized } from "@/lib/nazarick/admin-auth";
import { recordVerdict } from "@/lib/nazarick/approval-store";
import { arcEmail } from "@/lib/nazarick/arc";
import { hashPayload } from "@/lib/nazarick/crypto";
import { nazarickDb } from "@/lib/nazarick/db";
import { featureEnabled } from "@/lib/nazarick/flags";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_ARC_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  if (!adminAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const applicationId = typeof body?.applicationId === "string" ? body.applicationId : "";
  const verdict = body?.verdict;
  if (!applicationId || !["approved", "rejected", "waitlisted"].includes(verdict)) {
    return NextResponse.json({ error: "applicationId and verdict are required." }, { status: 400 });
  }
  const application = await nazarickDb().nzArcApplication.findUnique({
    where: { id: applicationId },
    include: { campaign: { include: { book: { include: { author: true } } } } },
  });
  if (!application) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const book = application.campaign.book;
  const payload = { applicationId, verdict, bookId: book.id };
  const payloadHash = hashPayload(payload);
  const approval = await recordVerdict({
    kind: "arc_approve",
    targetId: applicationId,
    payloadHash,
    payload,
    approver: "admin-token",
    verdict: verdict === "approved" ? "approved" : "rejected",
    reason: typeof body?.notes === "string" ? body.notes : verdict,
  });
  await nazarickDb().nzArcApplication.update({
    where: { id: applicationId },
    data: { state: verdict === "approved" ? "approved" : verdict, notes: body?.notes ?? null },
  });

  if (verdict === "approved") {
    const mail = arcEmail({
      day: 0,
      bookTitle: book.title,
      firstName: application.name.split(" ")[0] || application.name,
      penName: book.author.penName,
      postalAddress: book.author.postalAddress || "[postal address required before send]",
      downloadLink: absoluteUrl(`/netherfiend/read/${book.slug}`),
      resendLink: absoluteUrl(`/netherfiend/read/${book.slug}`),
      reviewLink: absoluteUrl(`/netherfiend/arc/${book.slug}/review?application=${applicationId}`),
      leaveLink: absoluteUrl(`/netherfiend/arc/${book.slug}`),
      stayLink: absoluteUrl(`/netherfiend/arc/${book.slug}`),
      dueDate: "21 days",
      launchDate: "the launch date on the book page",
    });
    const sendPayload = { kind: "arc_approval_email", applicationId, subject: mail.subject, body: mail.body };
    const sendHash = hashPayload(sendPayload);
    const sendApproval = await recordVerdict({
      kind: "arc_approval_email",
      targetId: applicationId,
      payloadHash: sendHash,
      payload: sendPayload,
      approver: "admin-token",
      verdict: "approved",
      reason: "Same approver as the ARC decision.",
    });
    await nazarickDb().nzOutbound.create({
      data: {
        kind: "arc_approval_email",
        bookId: book.id,
        payload: sendPayload,
        payloadHash: sendHash,
        status: "approved",
        approvalId: sendApproval.id,
        scheduledFor: new Date(),
      },
    });
    for (const day of [7, 14, 21] as const) {
      const reminder = arcEmail({
        day,
        bookTitle: book.title,
        firstName: application.name.split(" ")[0] || application.name,
        penName: book.author.penName,
        postalAddress: book.author.postalAddress || "[postal address required before send]",
        downloadLink: absoluteUrl(`/netherfiend/read/${book.slug}`),
        resendLink: absoluteUrl(`/netherfiend/read/${book.slug}`),
        reviewLink: absoluteUrl(`/netherfiend/arc/${book.slug}/review?application=${applicationId}`),
        leaveLink: absoluteUrl(`/netherfiend/arc/${book.slug}`),
        stayLink: absoluteUrl(`/netherfiend/arc/${book.slug}`),
        dueDate: "21 days",
        launchDate: "the launch date on the book page",
      });
      const reminderPayload = { kind: "arc_reminder", day, applicationId, subject: reminder.subject, body: reminder.body };
      const reminderHash = hashPayload(reminderPayload);
      await nazarickDb().nzArcReminder.create({
        data: {
          applicationId,
          day,
          scheduledAt: new Date(Date.now() + day * 24 * 60 * 60 * 1000),
          payloadHash: reminderHash,
        },
      });
      await nazarickDb().nzOutbound.create({
        data: {
          kind: "arc_reminder",
          bookId: book.id,
          payload: reminderPayload,
          payloadHash: reminderHash,
          status: "held",
          scheduledFor: new Date(Date.now() + day * 24 * 60 * 60 * 1000),
        },
      });
    }
  }

  return NextResponse.json({ ok: true, approvalId: approval.id });
}
