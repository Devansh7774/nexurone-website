export const INSIGHTS_PAGE_SIZE = 9;

/** Category and search stay in the fragment. Plain pagination uses crawlable ?page= URLs. */
export function insightsFilterHref({ category, q, page } = {}) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (q && q.trim()) params.set('q', q.trim());
  if (page && page > 1) params.set('page', String(page));
  const value = params.toString();
  if (category || (q && q.trim())) {
    return value ? `/insights#${value}` : '/insights';
  }
  if (page && page > 1) return `/insights?page=${page}`;
  return '/insights';
}

export function insightsPageHref(page) {
  return page > 1 ? `/insights?page=${page}` : '/insights';
}

export function readInsightsFilter(hash) {
  const params = new URLSearchParams(String(hash || '').replace(/^#/, ''));
  const page = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);
  return {
    category: (params.get('category') || '').trim() || null,
    q: (params.get('q') || '').trim() || null,
    page,
  };
}

/** Update the fragment on /insights and notify listeners, including when the fragment is cleared. */
export function setInsightsFilter(href) {
  if (typeof window === 'undefined') return;
  const next = new URL(href, window.location.origin);
  if (window.location.pathname.replace(/\/+$/, '') !== '/insights') {
    window.location.assign(`${next.pathname}${next.hash}`);
    return;
  }
  window.history.pushState(window.history.state, '', `${next.pathname}${next.search}${next.hash}`);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

export function isPlainLeftClick(event) {
  return !(
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}
