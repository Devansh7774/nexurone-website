import { NextResponse } from 'next/server';
import { resolveConfigRedirect, resolveLegacyRedirect } from '@/lib/legacyRedirects';

function publicOrigin(hostname) {
  return `https://${hostname}`;
}

function redirectTo(hostname, pathname, search = '', hash = '') {
  return NextResponse.redirect(`${publicOrigin(hostname)}${pathname}${search}${hash}`, 308);
}

const INSIGHTS_FILTER_KEYS = ['category', 'tag', 'q'];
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
  for (const key of [...INSIGHTS_FILTER_KEYS, 'page']) next.delete(key);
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
  const isWww = hostname.startsWith('www.');
  const targetHost = isWww ? hostname.slice(4) : hostname;
  const hasTrailingSlash = pathname.length > 1 && pathname.endsWith('/');
  const normalizedPath = hasTrailingSlash ? pathname.replace(/\/+$/, '') || '/' : pathname;
  const qs = request.nextUrl.search || '';

  // Category, tag, and search query URLs create duplicate listing pages.
  // Redirect those to the canonical listing and keep the filter in the fragment.
  // Plain ?page= URLs stay crawlable so Google can reach every article.
  if (isInsightsPath(normalizedPath) && hasInsightsFilter(searchParams)) {
    return redirectTo(
      targetHost,
      '/insights',
      withoutInsightsFilters(searchParams),
      insightsFilterHash(searchParams),
    );
  }

  if (isInsightsPath(normalizedPath) && searchParams.has('page')) {
    const page = parseInt(searchParams.get('page') || '1', 10);
    if (!Number.isFinite(page) || page <= 1) {
      return redirectTo(targetHost, '/insights', withoutInsightsFilters(searchParams));
    }
  }

  // Old WordPress / marketing URLs → current Next routes (fixes GSC 404s).
  // Resolve these before the trailing-slash redirect so slash variants go
  // directly to the final page.
  const legacy = resolveLegacyRedirect(normalizedPath) || resolveConfigRedirect(normalizedPath);
  if (legacy) {
    const legacySearch = legacy.search || qs;
    return redirectTo(targetHost, legacy.pathname, legacySearch, legacy.hash || '');
  }

  if (isWww || hasTrailingSlash) {
    return redirectTo(targetHost, normalizedPath, qs);
  }

  // Collapse leftover WordPress query URLs that resolve to the homepage as soft duplicates.
  if (pathname === '/') {
    const wpKeys = ['p', 'page_id', 'rest_route', 'attachment_id', 'preview'];
    if (wpKeys.some((key) => searchParams.has(key))) {
      return redirectTo(hostname, '/');
    }
  }

  const response = NextResponse.next();

  // Forward pathname to layout via header so we can conditionally render Header/Footer
  response.headers.set('x-pathname', pathname);

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    // Old WordPress media URLs end in image extensions, so the main matcher skips them.
    '/wp-content/:path*',
    '/wp-includes/:path*',
  ],
};
