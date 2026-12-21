import { NextResponse } from 'next/server';
import { resolveLegacyRedirect } from '@/lib/legacyRedirects';

function publicOrigin(hostname) {
  return `https://${hostname}`;
}

function redirectTo(hostname, pathname, search = '', hash = '') {
  return NextResponse.redirect(`${publicOrigin(hostname)}${pathname}${search}${hash}`, 308);
}

const INSIGHTS_FILTER_KEYS = ['category', 'tag', 'q', 'page'];
const JUNK_INSIGHT_CATEGORIES = new Set(['uncategorized', 'uncategorised', 'hello', 'sdfsf', 'test']);

function isInsightsPath(pathname) {
  return pathname === '/insights' || pathname === '/insights/';
}

function hasInsightsFilter(searchParams) {
  return INSIGHTS_FILTER_KEYS.some((key) => searchParams.has(key));
}

/** Keep filter state in a fragment, which search engines do not treat as a separate URL. */
function insightsFilterHash(searchParams) {
  const hash = new URLSearchParams();
  const category = (searchParams.get('category') || '').trim();
  const q = (searchParams.get('q') || '').trim();
  const page = parseInt(searchParams.get('page') || '1', 10);

  if (category && !JUNK_INSIGHT_CATEGORIES.has(category.toLowerCase())) {
    hash.set('category', category);
  }
  if (q) hash.set('q', q);
  if (Number.isFinite(page) && page > 1 && !searchParams.has('tag')) hash.set('page', String(page));

  const value = hash.toString();
  return value ? `#${value}` : '';
}

function withoutInsightsFilters(searchParams) {
  const next = new URLSearchParams(searchParams);
  for (const key of INSIGHTS_FILTER_KEYS) next.delete(key);
  const qs = next.toString();
  return qs ? `?${qs}` : '';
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
    if (isInsightsPath(pathname) && hasInsightsFilter(searchParams)) {
      return redirectTo(apex, '/insights', withoutInsightsFilters(searchParams), insightsFilterHash(searchParams));
    }
    const qs = request.nextUrl.search || '';
    return redirectTo(apex, pathname, qs);
  }

  // Normalize trailing slashes (except site root) to the non-slash canonical.
  if (pathname.length > 1 && pathname.endsWith('/')) {
    if (isInsightsPath(pathname) && hasInsightsFilter(searchParams)) {
      return redirectTo(hostname, '/insights', withoutInsightsFilters(searchParams), insightsFilterHash(searchParams));
    }
    const qs = request.nextUrl.search || '';
    return redirectTo(hostname, pathname.replace(/\/+$/, ''), qs);
  }

  // Old WordPress / marketing URLs → current Next routes (fixes GSC 404s).
  const legacy = resolveLegacyRedirect(pathname);
  if (legacy) {
    return redirectTo(hostname, legacy.pathname, legacy.search, legacy.hash || '');
  }

  // Collapse leftover WordPress query URLs that resolve to the homepage as soft duplicates.
  if (pathname === '/') {
    const wpKeys = ['p', 'page_id', 'rest_route', 'attachment_id', 'preview'];
    if (wpKeys.some((key) => searchParams.has(key))) {
      return redirectTo(hostname, '/');
    }
  }

  // Insights query URLs create GSC "Alternate page with proper canonical tag" rows.
  // Redirect every category, tag, search, and pagination variant to the canonical listing.
  // Category and search state moves into the fragment so visitors keep the same filter.
  if (pathname === '/insights' && hasInsightsFilter(searchParams)) {
    return redirectTo(hostname, '/insights', withoutInsightsFilters(searchParams), insightsFilterHash(searchParams));
  }

  const response = NextResponse.next();

  // Forward pathname to layout via header so we can conditionally render Header/Footer
  response.headers.set('x-pathname', pathname);

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
