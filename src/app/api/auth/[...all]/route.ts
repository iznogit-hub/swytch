import { auth as betterAuth } from "@/lib/better-auth";
import { handlers as nextAuthHandlers } from "@/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const res = await betterAuth.handler(request);
    if (res && res.status !== 404) return res;
  } catch {
    // Graceful fallback to next-auth handler if needed
  }
  return nextAuthHandlers.GET(request);
}

export async function POST(request: Request) {
  try {
    const res = await betterAuth.handler(request);
    if (res && res.status !== 404) return res;
  } catch {
    // Graceful fallback to next-auth handler if needed
  }
  return nextAuthHandlers.POST(request);
}
