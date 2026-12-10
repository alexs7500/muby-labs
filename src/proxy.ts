import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ADMIN_COOKIE_NAME = 'muby_admin_session';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Root '/' localized redirect based on Accept-Language
  if (pathname === '/') {
    const acceptLang = request.headers.get('accept-language') || '';
    const prefersSpanish = /\bes\b/i.test(acceptLang);
    const targetLocale = prefersSpanish ? 'es' : 'en';
    return NextResponse.redirect(new URL(`/${targetLocale}`, request.url));
  }

  // 2. Protect /admin routes (excluding /admin/login)
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const sessionCookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!sessionCookie || !sessionCookie.includes('.')) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/admin/:path*'],
};
