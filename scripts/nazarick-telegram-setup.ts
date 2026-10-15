/**
 * Operator-only. Registers the Kazua webhook and bot commands.
 * Do not run this from CI, deploy, or a cron. Telegram allows one delivery method per token.
 *
 *   npm run nazarick:telegram-setup
 *
 * Requires NZ_TELEGRAM_BOT_TOKEN and NZ_TELEGRAM_WEBHOOK_SECRET in the environment.
 * This script prints status only. It does not print the token or the secret.
 */
import { registerTelegramWebhook } from "../src/lib/nazarick/telegram";

function publicResult(result: { ok: boolean; status?: number; description?: string; skipped?: string }) {
  return {
    ok: result.ok,
    status: result.status ?? null,
    description: result.description ?? null,
    skipped: result.skipped ?? null,
  };
}

async function main() {
  const result = await registerTelegramWebhook();
  console.log(
    JSON.stringify(
      {
        webhook: publicResult(result.webhook),
        commands: publicResult(result.commands),
      },
      null,
      2,
    ),
  );
  if (!result.webhook.ok || !result.commands.ok) process.exitCode = 1;
}

void main();
