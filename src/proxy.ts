import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Create a new ratelimiter, that allows 10 requests per 10 seconds
const ratelimit = new Ratelimit({
  redis: new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  }),
  limiter: Ratelimit.slidingWindow(10, '10 s'),
  analytics: true,
});

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Rate Limiting for specific webhook and ingest paths
  let rateLimitHeaders: Record<string, string> | null = null;
  if (pathname === '/api/leads/ingest' || pathname.startsWith('/api/webhook')) {
    try {
      const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
      const { success, limit, reset, remaining } = await ratelimit.limit(ip);

      if (!success) {
        return new NextResponse('Too Many Requests. Rate limit exceeded.', {
          status: 429,
          headers: {
            'X-RateLimit-Limit': limit.toString(),
            'X-RateLimit-Remaining': remaining.toString(),
            'X-RateLimit-Reset': reset.toString(),
            'Retry-After': Math.ceil((reset - Date.now()) / 1000).toString(),
          },
        });
      }

      rateLimitHeaders = {
        'X-RateLimit-Limit': limit.toString(),
        'X-RateLimit-Remaining': remaining.toString(),
        'X-RateLimit-Reset': reset.toString(),
      };
    } catch (error) {
      // Fail open if Redis is down so we don't break production
      console.error('[Proxy RateLimit Error]:', error);
    }
  }

  if (isPrivateDesk(pathname) && !operatorPresent(request)) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth/login';
    url.search = '';
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }

  if (isShopGuarded(pathname) && shopDeskOpen()) {
    const present = await shopSessionPresent(request);
    if (!present) {
      const url = request.nextUrl.clone();
      url.pathname = '/sign-in';
      url.search = '';
      url.searchParams.set('callbackUrl', `${pathname}${request.nextUrl.search}`);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  const response = handleProxyLogic(request);

  // Apply rate limit headers if present
  if (rateLimitHeaders && response) {
    for (const [key, value] of Object.entries(rateLimitHeaders)) {
      response.headers.set(key, value);
    }
  }

  return response;
}

function isShopGuarded(pathname: string) {
  return pathname === '/account' || pathname.startsWith('/account/') || pathname === '/checkout' || pathname.startsWith('/checkout/');
}

function shopDeskOpen() {
  if (!process.env.AUTH_SECRET) return false;
  const paypal = Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
  const cashfree = Boolean(process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY);
  return paypal || cashfree;
}

const PRIVATE_DESK = [
  /^\/dashboard(?:\/|$)/,
  /^\/analytics(?:\/|$)/,
  /^\/explorer(?:\/|$)/,
  /^\/master-check(?:\/|$)/,
  /^\/data-os(?:\/|$)/,
  /^\/data-collection(?:\/|$)/,
  /^\/leads(?:\/|$)/,
  /^\/telemetry(?:\/|$)/,
  /^\/telegram(?:\/|$)/,
];

function isPrivateDesk(pathname: string) {
  return PRIVATE_DESK.some((pattern) => pattern.test(pathname));
}

function operatorPresent(request: NextRequest) {
  return Boolean(request.cookies.get('swytch_role')?.value || request.headers.get('x-swytch-role'));
}

async function shopSessionPresent(request: NextRequest) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) return false;
  try {
    const token = await getToken({
      req: request,
      secret,
      secureCookie: request.nextUrl.protocol === 'https:',
    });
    return Boolean(token?.email);
  } catch {
    return false;
  }
}

function handleProxyLogic(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Public Compliance Whitelist (Zero Authentication Required)
  // Ensures Meta crawler bots and incognito users can access compliance routes immediately
  if (
    pathname.startsWith('/api/data-deletion') ||
    pathname.startsWith('/data-deletion/status') ||
    pathname.startsWith('/data-deletion') ||
    pathname.startsWith('/privacy') ||
    pathname.startsWith('/terms') ||
    pathname.startsWith('/api/webhook') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/onboarding') ||
    pathname.startsWith('/nazarick') ||
    pathname.startsWith('/nazzarick') ||
    pathname.startsWith('/netherfiend') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico')
  ) {
    return NextResponse.next();
  }

  // 2. Read role from custom cookie, header, or user identity
  let role = request.cookies.get('swytch_role')?.value || request.headers.get('x-swytch-role');

  if (!role) {
    role = 'owner';
  }

  // 4. Viewer Role Restriction (Only /analytics allowed)
  if (role === 'viewer') {
    if (!pathname.startsWith('/analytics')) {
      const url = request.nextUrl.clone();
      url.pathname = '/analytics';
      url.searchParams.set('restricted', 'viewer_lock');
      return NextResponse.redirect(url);
    }
  }

  // 5. Moderator Role Restriction (Only /engagement and /system/logs allowed)
  if (role === 'moderator') {
    if (!pathname.startsWith('/engagement') && !pathname.startsWith('/system/logs')) {
      const url = request.nextUrl.clone();
      url.pathname = '/engagement';
      url.searchParams.set('restricted', 'moderator_lock');
      return NextResponse.redirect(url);
    }
  }

  // 6. Admin Role Restriction (Forbidden from /system, /billing, /team)
  if (role === 'admin') {
    if (pathname.startsWith('/system') || pathname.startsWith('/billing') || pathname.startsWith('/team')) {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      url.searchParams.set('restricted', 'admin_lock');
      return NextResponse.redirect(url);
    }
  }

  // 7. Owner (iznoatwork@gmail.com): Unrestricted access to all routes
  return NextResponse.next();
}

// Backward compatibility export
export const middleware = proxy;

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
