import { NextResponse } from "next/server";
import { bearerToken, verifyFirebaseIdToken } from "@/lib/nazarick/firebase-session";
import { readPortal } from "@/lib/nazarick/portal-store";
import { rateLimit } from "@/lib/nazarick/rate";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`portal-read:${ip}`, 60, 60 * 1000)) {
    return NextResponse.json({ error: "Slow down." }, { status: 429 });
  }

  const token = bearerToken(request);
  if (!token) return NextResponse.json({ error: "Sign in with Firebase." }, { status: 401 });

  try {
    const session = await verifyFirebaseIdToken(token);
    if (session.role === "banned") {
      return NextResponse.json({ error: "This account cannot enter the hall." }, { status: 403 });
    }
    const portal = await readPortal(session.uid);
    return NextResponse.json({
      role: session.role,
      emailVerified: session.emailVerified,
      ...portal,
      email: portal.email ?? session.email,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Sign-in could not be verified.";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}
