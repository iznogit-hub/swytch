import { approvalRequired, autoApproveKinds } from "./flags";
import { hashPayload } from "./crypto";

export interface ApprovalRule {
  id: string;
  kinds: string[];
  enabled: boolean;
  reason: string;
}

/** Transactional double opt-in may proceed without a person. Marketing sends do not. */
export const BUILTIN_RULES: ApprovalRule[] = [
  {
    id: "transactional_doi",
    kinds: ["doi_email", "download_resend"],
    enabled: true,
    reason: "Double opt-in and confirmed-link resend are transactional.",
  },
];

export type GateAction = "allow_existing" | "allow_rule" | "allow_policy_off" | "hold";

export interface GateDecision {
  action: GateAction;
  allow: boolean;
  approver: string | null;
  reason: string;
  payloadHash: string;
}

export function rulesInForce(): ApprovalRule[] {
  const extra = autoApproveKinds();
  const fromEnv: ApprovalRule[] =
    extra.length === 0
      ? []
      : [
          {
            id: "env_auto_approve",
            kinds: extra,
            enabled: true,
            reason: "NAZARICK_AUTO_APPROVE_KINDS",
          },
        ];
  return [...BUILTIN_RULES, ...fromEnv];
}

export function matchingRule(kind: string, rules = rulesInForce()): ApprovalRule | undefined {
  return rules.find((rule) => rule.enabled && rule.kinds.includes(kind));
}

/**
 * Pure gate. The caller writes an NzApproval row for every decision, including holds.
 * Policy off still records an approval (approver policy:disabled) so the log is never skipped.
 */
export function evaluateGate(input: {
  kind: string;
  payload: unknown;
  existingApproved: boolean;
  policyRequired?: boolean;
  rules?: ApprovalRule[];
}): GateDecision {
  const payloadHash = hashPayload(input.payload);
  const policyOn = input.policyRequired ?? approvalRequired();
  const rules = input.rules ?? rulesInForce();

  if (input.existingApproved) {
    return {
      action: "allow_existing",
      allow: true,
      approver: null,
      reason: "Matching approved record already exists.",
      payloadHash,
    };
  }

  const rule = matchingRule(input.kind, rules);
  if (rule && policyOn) {
    return {
      action: "allow_rule",
      allow: true,
      approver: `rule:${rule.id}`,
      reason: rule.reason,
      payloadHash,
    };
  }

  if (!policyOn) {
    return {
      action: "allow_policy_off",
      allow: true,
      approver: "policy:disabled",
      reason: "NAZARICK_APPROVAL_REQUIRED is off. The send is logged, not blocked.",
      payloadHash,
    };
  }

  return {
    action: "hold",
    allow: false,
    approver: null,
    reason: "Held until an approver or an auto-approval rule matches this payload.",
    payloadHash,
  };
}
