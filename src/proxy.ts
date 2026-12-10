import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from '@/lib/security/adminAuth';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Root '/' localized redirect based on Accept-Language
  if (pathname === '/') {
    const acceptLang = request.headers.get('accept-language') || '';
    const prefersSpanish = /\bes\b/i.test(acceptLang);
    const targetLocale = prefersSpanish ? 'es' : 'en';
    return NextResponse.redirect(new URL(`/${targetLocale}`, request.url));
  }

  // 2. Protect /admin routes (excluding /admin/login) with full HMAC-SHA256 & expiry verification
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const sessionCookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!verifyAdminSessionToken(sessionCookie)) {
      const response = NextResponse.redirect(new URL('/admin/login', request.url));
      if (sessionCookie) {
        response.cookies.delete(ADMIN_COOKIE_NAME);
      }
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/admin/:path*'],
};
