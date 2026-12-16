import { NextResponse } from 'next/server';
import { resolveLegacyRedirect } from '@/lib/legacyRedirects';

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

  // Old WordPress / marketing URLs → current Next routes (fixes GSC 404s).
  const legacy = resolveLegacyRedirect(pathname);
  if (legacy) {
    return redirectTo(hostname, legacy.pathname, legacy.search);
  }

  // Collapse leftover WordPress query URLs that resolve to the homepage as soft duplicates.
  if (pathname === '/') {
    const wpKeys = ['p', 'page_id', 'rest_route', 'attachment_id', 'preview'];
    if (wpKeys.some((key) => searchParams.has(key))) {
      return redirectTo(hostname, '/');
    }
  }

  // Insights faceted URLs create GSC "Alternate page with proper canonical tag" rows.
  // Keep known category / search filters for UX. Collapse tag and junk categories.
  if (pathname === '/insights') {
    const category = searchParams.get('category');
    const tag = searchParams.get('tag');
    const page = searchParams.get('page');
    const q = searchParams.get('q');
    const junkCategories = new Set(['uncategorized', 'uncategorised', 'hello', 'sdfsf', 'test']);

    if (category && junkCategories.has(category.toLowerCase())) {
      return redirectTo(hostname, '/insights');
    }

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

    // Drop empty / junk query params that create crawl variants.
    const hasEmptyCategory = searchParams.has('category') && !(category && category.trim());
    const hasEmptyQuery = searchParams.has('q') && !(q && q.trim());
    const hasRedundantPage = page === '1' || page === '0';
    // tag alone / with category already handled above; stray tag= should not remain.
    if (hasEmptyCategory || hasEmptyQuery || hasRedundantPage || searchParams.has('tag')) {
      const next = new URLSearchParams();
      if (category && category.trim()) next.set('category', category.trim());
      if (q && q.trim()) next.set('q', q.trim());
      if (page && page !== '1' && page !== '0') next.set('page', page);
      const qs = next.toString();
      const currentQs = request.nextUrl.search || '';
      const nextQs = qs ? `?${qs}` : '';
      if (nextQs !== currentQs) {
        return redirectTo(hostname, '/insights', nextQs);
      }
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
