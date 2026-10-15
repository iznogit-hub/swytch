import { evaluateGate, type GateDecision } from "./approvals";
import { nazarickDb } from "./db";

export async function gateOutbound(input: {
  kind: string;
  targetId?: string;
  payload: unknown;
  requestedBy: string;
}): Promise<GateDecision & { approvalId: string }> {
  const db = nazarickDb();
  const preview = evaluateGate({
    kind: input.kind,
    payload: input.payload,
    existingApproved: false,
  });

  const existing = await db.nzApproval.findFirst({
    where: { payloadHash: preview.payloadHash, kind: input.kind, verdict: "approved" },
    orderBy: { createdAt: "desc" },
  });

  const decision = evaluateGate({
    kind: input.kind,
    payload: input.payload,
    existingApproved: Boolean(existing),
  });

  if (decision.action === "allow_existing" && existing) {
    return { ...decision, approver: existing.approvedBy, approvalId: existing.id };
  }

  const pending = await db.nzApproval.findFirst({
    where: { payloadHash: decision.payloadHash, kind: input.kind, verdict: "pending" },
    orderBy: { createdAt: "desc" },
  });

  if (decision.action === "hold" && pending) {
    return { ...decision, approvalId: pending.id };
  }

  const row = await db.nzApproval.create({
    data: {
      kind: input.kind,
      targetId: input.targetId,
      payloadHash: decision.payloadHash,
      payload: input.payload as object,
      requestedBy: input.requestedBy,
      approvedBy: decision.allow ? decision.approver : null,
      verdict: decision.allow ? "approved" : "pending",
      reason: decision.reason,
    },
  });

  return { ...decision, approvalId: row.id };
}

export async function recordVerdict(input: {
  kind: string;
  targetId?: string;
  payloadHash: string;
  payload?: unknown;
  approver: string;
  verdict: "approved" | "rejected";
  reason?: string;
}) {
  return nazarickDb().nzApproval.create({
    data: {
      kind: input.kind,
      targetId: input.targetId,
      payloadHash: input.payloadHash,
      payload: (input.payload ?? { payloadHash: input.payloadHash }) as object,
      requestedBy: input.approver,
      approvedBy: input.verdict === "approved" ? input.approver : null,
      verdict: input.verdict,
      reason: input.reason ?? "Recorded by an approver.",
    },
  });
}
