import { auth } from "@/lib/better-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return auth.handler(request);
}

export async function POST(request: Request) {
  return auth.handler(request);
}
