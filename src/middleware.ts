import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Whitelist webhooks, public legal pages, data deletion, and static assets
  if (
    pathname.startsWith('/api/webhook') ||
    pathname.startsWith('/api/data-deletion') ||
    pathname.startsWith('/data-deletion') ||
    pathname.startsWith('/privacy') ||
    pathname.startsWith('/terms') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico')
  ) {
    return NextResponse.next();
  }

  // 2. Read role from custom cookie or authorization header
  const role = request.cookies.get('swytch_role')?.value || request.headers.get('x-swytch-role') || 'owner';

  // 3. Creator Role Restriction (Easy Mode Lock)
  if (role === 'creator') {
    const adminRoutes = ['/system', '/billing', '/settings', '/events', '/live'];
    const isRestricted = adminRoutes.some((route) => pathname.startsWith(route));

    if (isRestricted) {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      url.searchParams.set('mode', 'easy');
      url.searchParams.set('restricted', 'creator_lock');
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
