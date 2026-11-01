import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { Ratelimit } from "@upstash/ratelimit";
import { isAdminEmail } from "@/lib/admin-auth";
import { getRedis, redisConfigured } from "@/lib/redis";

const ratelimit = redisConfigured()
  ? new Ratelimit({
      redis: getRedis()!,
      limiter: Ratelimit.slidingWindow(10, "10 s"),
      analytics: true,
    })
  : null;

const PUBLIC_PAGES = [
  /^\/$/,
  /^\/services(?:\/|$)/,
  /^\/tiers(?:\/|$)/,
  /^\/modules(?:\/|$)/,
  /^\/catalog(?:\/|$)/,
  /^\/books(?:\/|$)/,
  /^\/cart(?:\/|$)/,
  /^\/checkout(?:\/|$)/,
  /^\/account(?:\/|$)/,
  /^\/sign-in(?:\/|$)/,
  /^\/library(?:\/|$)/,
  /^\/sagas(?:\/|$)/,
  /^\/story(?:\/|$)/,
  /^\/seats(?:\/|$)/,
  /^\/letters(?:\/|$)/,
  /^\/read(?:\/|$)/,
  /^\/arc(?:\/|$)/,
  /^\/a(?:\/|$)/,
  /^\/netherfiend(?:\/|$)/,
  /^\/nazarick(?:\/|$)/,
  /^\/nazzarick(?:\/|$)/,
  /^\/privacy(?:\/|$)/,
  /^\/terms(?:\/|$)/,
  /^\/unsubscribe(?:\/|$)/,
  /^\/data-deletion(?:\/|$)/,
  /^\/monitoring(?:\/|$)/,
  /^\/premiere(?:\/|$)/,
  /^\/search(?:\/|$)/,
  /^\/festivals(?:\/|$)/,
  /^\/directory(?:\/|$)/,
  /^\/authors(?:\/|$)/,
  /^\/linker(?:\/|$)/,
  /^\/book-bank(?:\/|$)/,
  /^\/gallery(?:\/|$)/,
  /^\/(?:advisor|niche|auth|blog|explore|vip|settings)(?:\/|$)/,
];

const PUBLIC_API = [
  /^\/api\/auth(?:\/|$)/,
  /^\/api\/shop\/orders$/,
  /^\/api\/shop\/razorpay\/(?:webhook|confirm)$/,
  /^\/api\/data-deletion(?:\/|$)/,
  /^\/api\/library\/(?:progress|narrate)$/,
  /^\/api\/library\/read(?:\/|$)/,
  /^\/api\/directory(?:\/|$)/,
  /^\/api\/festivals(?:\/|$)/,
  /^\/api\/nazarick\/subscribe$/,
  /^\/api\/nazarick\/contact$/,
  /^\/api\/nazarick\/book-opt-in$/,
  /^\/api\/nazarick\/confirm$/,
  /^\/api\/nazarick\/resend$/,
  /^\/api\/nazarick\/authors\/(?:submit|founding|upload)$/,
  /^\/api\/nazarick\/arc\/(?:apply|review)$/,
  /^\/api\/nazarick\/dl(?:\/|$)/,
  /^\/api\/nazarick\/go(?:\/|$)/,
  /^\/api\/nazarick\/grant(?:\/|$)/,
  /^\/api\/nazarick\/analytics$/,
  /^\/api\/nazarick\/telegram(?:\/|$)/,
  /^\/api\/nazarick\/cron(?:\/|$)/,
  /^\/api\/nazarick\/portal\/write$/,
  /^\/api\/nazarick\/portal$/,
  /^\/api\/monitoring(?:\/|$)/,
];

export async function proxy(request: NextRequest) {
  const canonical = canonicalHostRedirect(request);
  if (canonical) return canonical;
  const path = request.nextUrl.pathname;
  if (path === "/premiere" || path.startsWith("/premiere/")) {
    const dest = new URL(request.url);
    dest.pathname = "/";
    dest.search = "";
    dest.hash = "premiere";
    return new NextResponse(null, { status: 307, headers: { Location: dest.toString() } });
  }
  const book = bookFileRedirect(request);
  if (book) return book;

  const { pathname } = request.nextUrl;
  const limited = await limitOrNull(request, pathname);
  if (limited) return limited;

  if (isPublicAsset(pathname) || isPublicPage(pathname) || isPublicApi(pathname)) {
    return withShopGate(request, pathname);
  }

  return denyClosedDesk(request, pathname);
}

async function limitOrNull(request: NextRequest, pathname: string) {
  if (!ratelimit) return null;
  if (!pathname.startsWith("/api/nazarick/") && !pathname.startsWith("/api/shop/")) return null;
  try {
    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const { success, limit, reset, remaining } = await ratelimit.limit(ip);
    if (!success) {
      return new NextResponse("Too Many Requests. Rate limit exceeded.", {
        status: 429,
        headers: {
          "X-RateLimit-Limit": limit.toString(),
          "X-RateLimit-Remaining": remaining.toString(),
          "X-RateLimit-Reset": reset.toString(),
          "Retry-After": Math.ceil((reset - Date.now()) / 1000).toString(),
        },
      });
    }
  } catch (error) {
    console.error("[Proxy RateLimit Error]:", error);
  }
  return null;
}

function canonicalHostRedirect(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  if (host !== "loyalties.space") return null;
  const url = request.nextUrl.clone();
  url.protocol = "https:";
  url.hostname = "www.loyalties.space";
  url.port = "";
  return NextResponse.redirect(url, 308);
}

function bookFileRedirect(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path !== "/netherfiend.epub" && path !== "/netherfiend.pdf") return null;
  const url = request.nextUrl.clone();
  url.pathname = path === "/netherfiend.epub" ? "/books/netherfiend.epub" : "/books/netherfiend.pdf";
  return NextResponse.redirect(url, 308);
}

function isPublicAsset(pathname: string) {
  return /\.(?:ico|png|jpe?g|svg|webp|gif|avif|txt|xml|webmanifest|js|css|map|woff2?|ttf|otf|epub|pdf|mp3|m4a|mp4|webm)$/.test(pathname);
}

function isPublicPage(pathname: string) {
  return PUBLIC_PAGES.some((pattern) => pattern.test(pathname));
}

function isPublicApi(pathname: string) {
  return PUBLIC_API.some((pattern) => pattern.test(pathname));
}

async function withShopGate(request: NextRequest, pathname: string) {
  // Free guest access enabled: do not gate or redirect to /sign-in
  return NextResponse.next();
}

async function denyClosedDesk(request: NextRequest, pathname: string) {
  const email = await sessionEmail(request);
  if (email && isAdminEmail(email)) return NextResponse.next();
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "This desk is closed." }, { status: email ? 403 : 401 });
  }
  // Allow all pages without forcing sign-in redirect
  return NextResponse.next();
}

async function sessionEmail(request: NextRequest): Promise<string | null> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) return null;
  try {
    const token = await getToken({
      req: request,
      secret,
      secureCookie: request.nextUrl.protocol === "https:",
    });
    return typeof token?.email === "string" ? token.email : null;
  } catch {
    return null;
  }
}

export const middleware = proxy;

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
