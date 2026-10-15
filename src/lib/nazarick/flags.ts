/**
 * Nazarick feature flags. Defaults keep the agency site on and the token
 * stub off. Sends stay behind the approval policy unless a rule matches.
 */

function envFlag(name: string, defaultOn: boolean): boolean {
  const value = process.env[name];
  if (value === "true" || value === "1") return true;
  if (value === "false" || value === "0") return false;
  return defaultOn;
}

export function nazarickEnabled(): boolean {
  return envFlag("NAZARICK_ENABLED", true);
}

export function featureEnabled(name: string): boolean {
  if (!nazarickEnabled()) return false;
  return envFlag(name, true);
}

/** Token ledger is a stub. Off unless NAZARICK_TOKENS_ENABLED=true. */
export function tokensEnabled(): boolean {
  if (!nazarickEnabled()) return false;
  return envFlag("NAZARICK_TOKENS_ENABLED", false);
}

/** Approval gate. On unless NAZARICK_APPROVAL_REQUIRED=false. */
export function approvalRequired(): boolean {
  return envFlag("NAZARICK_APPROVAL_REQUIRED", true);
}

export function autoApproveKinds(): string[] {
  return (process.env.NAZARICK_AUTO_APPROVE_KINDS ?? "")
    .split(",")
    .map((kind) => kind.trim())
    .filter(Boolean);
}

export function revealConfirmLinks(): boolean {
  return (
    process.env.NODE_ENV !== "production" &&
    process.env.NAZARICK_DEV_REVEAL_CONFIRM === "true"
  );
}
