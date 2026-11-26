import { NextResponse } from 'next/server';

function publicOrigin(hostname) {
  return `https://${hostname}`;
}

function redirectTo(hostname, pathname, search = '') {
  return NextResponse.redirect(`${publicOrigin(hostname)}${pathname}${search}`, 308);
}

export function proxy(request) {
  const hostHeader = request.headers.get('host') || '';
  const hostname = hostHeader.split(':')[0].toLowerCase();
  const { pathname, searchParams } = request.nextUrl;

  // Collapse www to apex so Search Console does not treat them as duplicate hosts.
  // Build the Location from hostname + path only. Never reuse request.url: on
  // Hostinger that URL includes the internal :3000 port and creates alternate
  // URLs Google reports as "Alternate page with proper canonical tag".
  if (hostname.startsWith('www.')) {
    const apex = hostname.slice(4);
    const qs = request.nextUrl.search || '';
    return redirectTo(apex, pathname, qs);
  }

  // Normalize trailing slashes (except site root) to the non-slash canonical.
  if (pathname.length > 1 && pathname.endsWith('/')) {
    const qs = request.nextUrl.search || '';
    return redirectTo(hostname, pathname.replace(/\/+$/, ''), qs);
  }

  // Insights faceted URLs create GSC "Alternate page with proper canonical tag" rows.
  // Keep category / search filters for UX. Collapse tag-only and category+tag combos.
  if (pathname === '/insights') {
    const category = searchParams.get('category');
    const tag = searchParams.get('tag');

    if (category && tag) {
      return redirectTo(
        hostname,
        '/insights',
        `?category=${encodeURIComponent(category)}`,
      );
    }

    if (tag && !category) {
      return redirectTo(hostname, '/insights');
    }
  }

  const response = NextResponse.next();

  // Forward pathname to layout via header so we can conditionally render Header/Footer
  response.headers.set('x-pathname', pathname);

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
