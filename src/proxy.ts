import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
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
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico')
  ) {
    return NextResponse.next();
  }

  // 2. Read role from custom cookie, header, or user identity
  const userHeader = request.headers.get('x-swytch-user') || '';
  let role = request.cookies.get('swytch_role')?.value || request.headers.get('x-swytch-role');

  if (!role) {
    if (userHeader.toLowerCase() === 'iznoatwork@gmail.com') {
      role = 'owner';
    } else if (userHeader.toLowerCase().includes('naina')) {
      role = 'creator';
    } else {
      role = 'owner';
    }
  }

  // 3. Creator Role Restriction (@naina_850k: Easy Mode Lock - only / and /ugc allowed)
  if (role === 'creator') {
    if (pathname !== '/' && !pathname.startsWith('/ugc')) {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      url.searchParams.set('mode', 'easy');
      url.searchParams.set('restricted', 'creator_lock');
      return NextResponse.redirect(url);
    }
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
