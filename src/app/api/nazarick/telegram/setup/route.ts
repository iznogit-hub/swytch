import { NextResponse } from "next/server";
import { adminAuthorized } from "@/lib/nazarick/admin-auth";
import { featureEnabled } from "@/lib/nazarick/flags";
import { registerTelegramWebhook } from "@/lib/nazarick/telegram";

export const dynamic = "force-dynamic";

function publicResult(result: { ok: boolean; status?: number; description?: string; skipped?: string }) {
  return {
    ok: result.ok,
    status: result.status,
    description: result.description,
    skipped: result.skipped,
  };
}

/** Operator-only. Registers the webhook and commands. Do not call this from deploy. */
export async function POST(request: Request) {
  if (!featureEnabled("NAZARICK_TELEGRAM_ENABLED")) {
    return NextResponse.json({ error: "Off." }, { status: 404 });
  }
  if (!adminAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const result = await registerTelegramWebhook();
  const ok = result.webhook.ok && result.commands.ok;
  return NextResponse.json(
    { ok, webhook: publicResult(result.webhook), commands: publicResult(result.commands) },
    { status: ok ? 200 : 502 },
  );
}
