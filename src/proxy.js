import { NextResponse } from 'next/server';

export function proxy(request) {
  const hostHeader = request.headers.get('host') || '';
  const hostname = hostHeader.split(':')[0].toLowerCase();

  // Collapse www to apex so Search Console does not treat them as duplicate hosts.
  if (hostname.startsWith('www.')) {
    const url = new URL(request.url);
    url.hostname = hostname.slice(4);
    url.protocol = 'https:';
    return NextResponse.redirect(url, 308);
  }

  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // Forward pathname to layout via header so we can conditionally render Header/Footer
  response.headers.set('x-pathname', pathname);

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
