/**
 * Legacy WordPress / old-site URL maps for 301/308 redirects.
 * Kept separate so next.config and proxy can share the same targets.
 */

export const KNOWN_INSIGHT_CATEGORY_SLUGS = new Set([
  'ai-automation',
  'aiml',
  'analysis',
  'business-entrepreneurship',
  'consulting',
  'devops-cloud',
  'finance',
  'full-stack-development',
  'it-software-development',
  'it-solutions',
  'marketing',
  'security',
  'seo-digital-marketing',
  'startup-saas-resources',
  'technology',
  'technology-trends',
  'uiux-design',
  'web-development',
]);

/** Published insight slugs (also used to catch root-level WP permalinks). */
export const KNOWN_INSIGHT_SLUGS = new Set([
  'how-much-does-an-ai-chatbot-cost-to-build-for-your-business-2026-guide',
  'how-much-does-custom-software-development-cost-in-the-usa-2026-guide',
  '5-major-ai-technology-developments-to-know-this-week',
  'the-ai-shift-is-accelerating-5-major-developments-reshaping-tech-in-2026',
  'ai-agents-in-2026-how-businesses-can-automate-real-work-not-just-chat',
  'mern-stack-vs-net-which-technology-is-better-for-your-business-in-2026',
  'white-label-technology-development-how-agencies-can-scale-without-building-an-in-house-development-team',
  'what-is-white-label-software-development-a-complete-guide-for-digital-agencies',
  'building-a-smart-parking-management-platform-with-react-lessons-from-a-real-project',
  '7-signs-your-business-needs-digital-transformation',
  'cybersecurity-tips-for-small-businesses-in-2026',
  'ai-automation-empower-small-businesses-in-2026',
  'digital-marketing-branding-in-2026-the-complete-guide-to-building-a-brand-that-customers-remember',
  'software-development-cloud-automation-in-2026-the-complete-guide-to-building-smarter-scalable-businesses',
  'web-app-development-in-2026-the-complete-guide-to-building-digital-products-that-scale',
  'how-to-build-an-mvp-in-2026-the-complete-guide-for-startup-founders-and-small-business-owners',
  'digital-transformation-for-small-business-in-2026-the-practical-roadmap-that-actually-works',
  'custom-software-vs-off-the-shelf-software-in-2026-which-is-right-for-your-business',
  'flutter-vs-react-native-in-2026-which-one-should-you-choose-for-your-app',
  'how-to-hire-a-software-development-company-in-2026-the-complete-guide-for-small-business-owners',
  'low-code-no-code-development-in-2026-smart-software-for-small-businesses',
  'ai-agents-in-2026-what-small-business-owners-must-know',
  'chatgpt-vs-claude-vs-gemini-comparison-2025',
  'it-support-to-it-strategy-business-transformation-2025',
  'green-it-trends-sustainable-tech-for-smarter-businesses',
  'the-future-of-it-in-2025-ai-cloud-cybersecurity',
]);

export const KNOWN_CASE_STUDY_SLUGS = new Set([
  'neonify-ai-content-platform',
  'rx-incident-safety-platform',
  'clause-room-legal-platform',
  'ai-enhanced-lead-management',
  'modernizing-legacy-software',
  'seamless-salon-experience',
]);

/** Old marketing landers → current service pages. */
export const LEGACY_SERVICE_PATHS = {
  'mean-mern-development': '/services/mean-mern',
  'mean-mern': '/services/mean-mern',
  'mern-development': '/services/mean-mern',
  'mean-development': '/services/mean-mern',
  'dot-net-development': '/services/dot-net',
  'dotnet-development': '/services/dot-net',
  'net-development': '/services/dot-net',
  'laravel-development': '/services/laravel',
  'php-development': '/services/php',
  'wordpress-development': '/services/wordpress',
  'frontend-development': '/services/frontend',
  'flutter-development': '/services/flutter',
  'react-native-development': '/services/react-native',
  'android-development': '/services/android',
  'ios-development': '/services/ios',
  'iot-development': '/services/iot',
  'devops-development': '/services/devops',
  devops: '/services/devops',
  'ai-ml-development': '/services/ai-ml',
  'aiml-development': '/services/ai-ml',
  'ai-ml': '/services/ai-ml',
  'ui-ux-development': '/services/ui-ux',
  'uiux-development': '/services/ui-ux',
  'graphic-design-development': '/services/graphic',
  'graphic-development': '/services/graphic',
  'graphic-design': '/services/graphic',
  '3d-design': '/services/3d',
  'web-app-development': '/services/mean-mern',
  'software-cloud-automation': '/services/devops',
};

/** Old “experts” landers → hire pages. */
export const LEGACY_HIRE_EXPERT_PATHS = {
  'javascript-development-experts': '/hire/javascript-developer',
  'angular-development-experts': '/hire/angular-developer',
  'react-development-experts': '/hire/react-developer',
  'vuejs-development-experts': '/hire/vuejs-developer',
  'vue-js-development-experts': '/hire/vuejs-developer',
  'wordpress-development-experts': '/hire/wordpress-developer',
  'woocommerce-development-experts': '/hire/woocommerce-developer',
  'wix-development-experts': '/hire/wix-developer',
  'shopify-development-experts': '/hire/shopify-developer',
  'dotnet-development-experts': '/hire/dotnet-developer',
  'dot-net-development-experts': '/hire/dotnet-developer',
  'net-development-experts': '/hire/dotnet-developer',
  'laravel-development-experts': '/hire/laravel-developer',
  'nodejs-development-experts': '/hire/nodejs-developer',
  'node-development-experts': '/hire/nodejs-developer',
  'php-development-experts': '/hire/php-developer',
  'python-development-experts': '/hire/python-developer',
  'devops-development-experts': '/hire/devops-developer',
  'devops-experts': '/hire/devops-developer',
  'ai-development-experts': '/hire/ai-developer',
  'n8n-development-experts': '/hire/n8n-developer',
  'zapier-development-experts': '/hire/zapier-developer',
  'python-aiml-development-experts': '/hire/python-aiml-developer',
  'flutter-development-experts': '/hire/flutter-developer',
  'react-native-development-experts': '/hire/react-native-developer',
};

/** High-value WP tags / renamed posts → specific insight. */
export const LEGACY_SLUG_TO_INSIGHT = {
  'digital-transformation-for-small-business':
    'digital-transformation-for-small-business-in-2026-the-practical-roadmap-that-actually-works',
  'green-it-2025-sustainable-technology':
    'green-it-trends-sustainable-tech-for-smarter-businesses',
  'chatgpt-vs-claude-vs-gemini-a-complete-comparison':
    'chatgpt-vs-claude-vs-gemini-comparison-2025',
};

/**
 * Common marketing / WP aliases that still 404 in Search Console.
 * Keep destinations as real indexed routes only.
 */
export const LEGACY_ALIAS_PATHS = {
  blog: '/insights',
  portfolio: '/case-study',
  'case-studies': '/case-study',
  industries: '/industry/healthcare',
  industry: '/industry/healthcare',
  home: '/',
  'index.php': '/',
  'contact-us': '/contact',
  careers: '/career',
  privacy: '/',
  'privacy-policy': '/',
  terms: '/',
  'terms-of-service': '/',
  sitemap: '/sitemap.xml',
  'sitemap_index.xml': '/sitemap.xml',
};

/** App route prefixes that must never be treated as legacy root posts. */
export const RESERVED_ROOT_SEGMENTS = new Set([
  'insights',
  'services',
  'hire',
  'case-study',
  'about-us',
  'about',
  'contact',
  'career',
  'industry',
  'greenvelly',
  'shiv_admin',
  'shiv_admin_login',
  'api',
  'blogs',
  'login',
  'admin',
  'project',
  'our-work',
  'our-works',
  'tag',
  'category',
  'author',
  'feed',
  'wp-admin',
  'wp-content',
  'wp-json',
  'xmlrpc.php',
  'sitemap.xml',
  'robots.txt',
  'manifest.webmanifest',
  'favicon.ico',
  '_next',
]);

function dest(pathname, search = '', hash = '') {
  return { pathname, search, hash };
}

/** Redirects that previously lived in next.config redirects(). */
export function resolveConfigRedirect(pathname) {
  if (!pathname) return null;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') || '/' : pathname;

  const exact = {
    '/login': '/shiv_admin_login',
    '/admin/login': '/shiv_admin_login',
    '/admin': '/shiv_admin',
    '/about': '/about-us',
    '/our-works': '/case-study',
    '/our-work': '/case-study',
    '/blogs': '/insights',
    '/project': '/contact',
    '/services': '/services/mean-mern',
    '/hire': '/hire/javascript-developer',
    '/sitemap-pages.xml': '/sitemap.xml',
    '/sitemap-posts.xml': '/sitemap.xml',
    '/sitemap-categories.xml': '/sitemap.xml',
    '/index.html': '/',
    '/rss': '/insights',
    '/rss.xml': '/insights',
    '/atom.xml': '/insights',
    '/insights/feed': '/insights',
    '/blog/feed': '/insights',
    '/trackback': '/insights',
  };
  if (exact[path]) return dest(exact[path]);

  if (path.startsWith('/admin/')) return dest(`/shiv_admin/${path.slice('/admin/'.length)}`);

  const ourWork = path.match(/^\/our-work\/(.+)$/);
  if (ourWork) return dest(`/case-study/${ourWork[1]}`);

  if (/^\/blogs\/page\/[^/]+$/.test(path)) return dest('/insights');
  const blog = path.match(/^\/blogs\/([^/]+)$/);
  if (blog) return dest(`/insights/${blog[1]}`);

  const brand = path.match(/^\/(.+)-nexuron-technologies$/);
  if (brand) return dest(`/insights/${brand[1]}`);

  for (const rule of getLegacyConfigRedirects()) {
    if (!rule.source.includes(':') && rule.source === path) return dest(rule.destination);
  }

  const nestedFeed = [
    ['/feed/', '/insights'],
    ['/comments/feed/', '/insights'],
    ['/wp-admin/', '/'],
    ['/wp-content/', '/'],
    ['/wp-includes/', '/'],
    ['/wp-json/', '/'],
  ];
  for (const [prefix, target] of nestedFeed) {
    if (path.startsWith(prefix)) return dest(target);
  }
  if (/^\/page\/[^/]+$/.test(path) || /^\/insights\/page\/[^/]+$/.test(path)) return dest('/insights');

  return null;
}

/**
 * Resolve a legacy pathname (no trailing slash) to a destination path+search,
 * or null when this request is not a known legacy URL.
 */
export function resolveLegacyRedirect(pathname) {
  if (!pathname || pathname === '/') return null;

  let path = pathname.length > 1 && pathname.endsWith('/')
    ? pathname.replace(/\/+$/, '')
    : pathname;

  // Strip junk host-suffixed crawls: /foo/nexurontechnologies.com
  if (/\/nexurontechnologies\.com$/i.test(path)) {
    path = path.replace(/\/nexurontechnologies\.com$/i, '') || '/';
    if (path === '/') return dest('/');
  }

  // WP date archives
  if (/^\/20\d{2}(?:\/\d{1,2})?(?:\/\d{1,2})?$/i.test(path)) {
    return dest('/insights');
  }

  // Old WP pagination and comment feeds
  if (path === '/page' || /^\/page\/\d+$/i.test(path)) {
    return dest('/insights');
  }
  if (path === '/insights/page' || /^\/insights\/page\/\d+$/i.test(path)) {
    return dest('/insights');
  }
  if (path === '/comments/feed' || /^\/comments\/feed\//i.test(path)) {
    return dest('/insights');
  }

  // Abandoned WP filesystem / API endpoints → home (stop soft-404 crawl waste)
  if (
    path === '/wp-content' ||
    path === '/wp-includes' ||
    path === '/wp-json' ||
    /^\/wp-content\//i.test(path) ||
    /^\/wp-includes\//i.test(path) ||
    /^\/wp-json\//i.test(path)
  ) {
    return dest('/');
  }

  // /tag/:slug → insight or insights index
  const tagMatch = path.match(/^\/tag\/([^/]+)(?:\/.*)?$/i);
  if (tagMatch) {
    const slug = decodeURIComponent(tagMatch[1]).toLowerCase();
    const insight = LEGACY_SLUG_TO_INSIGHT[slug];
    if (insight) return dest(`/insights/${insight}`);
    return dest('/insights');
  }
  if (path === '/tag') return dest('/insights');

  // /category/:slug(/junk) → insights, with the category kept in the fragment.
  const categoryMatch = path.match(/^\/category\/([^/]+)(?:\/.*)?$/i);
  if (categoryMatch) {
    const slug = decodeURIComponent(categoryMatch[1]).toLowerCase();
    if (KNOWN_INSIGHT_CATEGORY_SLUGS.has(slug)) {
      return dest('/insights', '', `#category=${encodeURIComponent(slug)}`);
    }
    return dest('/insights');
  }
  if (path === '/category') return dest('/insights');

  // /author/:slug → insights
  if (path === '/author' || /^\/author\//i.test(path)) {
    return dest('/insights');
  }

  // Prefixed legacy landers still crawled as /services/*-development and /hire/*-experts.
  // Skip when the map target is already this path (e.g. /services/mean-mern).
  const servicesLegacy = path.match(/^\/services\/([^/]+)(?:\/.*)?$/i);
  if (servicesLegacy) {
    const key = decodeURIComponent(servicesLegacy[1]).toLowerCase();
    const target = LEGACY_SERVICE_PATHS[key];
    if (target && target !== path) return dest(target);
  }
  const hireLegacy = path.match(/^\/hire\/([^/]+)(?:\/.*)?$/i);
  if (hireLegacy) {
    const key = decodeURIComponent(hireLegacy[1]).toLowerCase();
    const target = LEGACY_HIRE_EXPERT_PATHS[key];
    if (target && target !== path) return dest(target);
  }

  // Root WP posts with brand suffix: /{slug}-nexuron-technologies
  const brandSuffix = path.match(/^\/([^/]+)-nexuron-technologies$/i);
  if (brandSuffix) {
    const slug = brandSuffix[1];
    const first = slug.split('/')[0].toLowerCase();
    if (!RESERVED_ROOT_SEGMENTS.has(first)) {
      return dest(`/insights/${slug}`);
    }
  }

  // Single-segment legacy landers
  const single = path.match(/^\/([^/]+)$/);
  if (single) {
    const key = decodeURIComponent(single[1]).toLowerCase();

    if (LEGACY_ALIAS_PATHS[key]) {
      return dest(LEGACY_ALIAS_PATHS[key]);
    }
    if (LEGACY_HIRE_EXPERT_PATHS[key]) {
      return dest(LEGACY_HIRE_EXPERT_PATHS[key]);
    }
    if (LEGACY_SERVICE_PATHS[key]) {
      return dest(LEGACY_SERVICE_PATHS[key]);
    }
    if (KNOWN_CASE_STUDY_SLUGS.has(key)) {
      return dest(`/case-study/${key}`);
    }
    if (KNOWN_INSIGHT_SLUGS.has(key)) {
      return dest(`/insights/${key}`);
    }
    if (LEGACY_SLUG_TO_INSIGHT[key]) {
      return dest(`/insights/${LEGACY_SLUG_TO_INSIGHT[key]}`);
    }
    // Abandoned draft / junk paths from old WP / old marketing microsites
    if (
      key === 'final-1' ||
      key === 'final' ||
      key === 'test' ||
      key === 'hello' ||
      key === 'nexuron-tech-green-valley-palace'
    ) {
      return dest('/');
    }
  }

  // Experts / services with an extra junk segment already stripped above; also
  // handle /react-development-experts/something-else → hire page
  const expertsNested = path.match(/^\/([^/]+-development-experts)(?:\/.*)?$/i);
  if (expertsNested) {
    const key = expertsNested[1].toLowerCase();
    if (LEGACY_HIRE_EXPERT_PATHS[key]) return dest(LEGACY_HIRE_EXPERT_PATHS[key]);
  }

  const serviceNested = path.match(/^\/([^/]+-development)(?:\/.*)?$/i);
  if (serviceNested) {
    const key = serviceNested[1].toLowerCase();
    if (LEGACY_SERVICE_PATHS[key]) return dest(LEGACY_SERVICE_PATHS[key]);
  }

  return null;
}

/** Flat list for next.config redirects(). */
export function getLegacyConfigRedirects() {
  const entries = [
    ...Object.entries(LEGACY_SERVICE_PATHS),
    ...Object.entries(LEGACY_HIRE_EXPERT_PATHS),
    ...Object.entries(LEGACY_ALIAS_PATHS),
  ];

  const insightRoots = [...KNOWN_INSIGHT_SLUGS].map((slug) => ({
    source: `/${slug}`,
    destination: `/insights/${slug}`,
    permanent: true,
  }));

  const caseStudyRoots = [...KNOWN_CASE_STUDY_SLUGS].map((slug) => ({
    source: `/${slug}`,
    destination: `/case-study/${slug}`,
    permanent: true,
  }));

  const renamed = Object.entries(LEGACY_SLUG_TO_INSIGHT).map(([source, slug]) => ({
    source: `/${source}`,
    destination: `/insights/${slug}`,
    permanent: true,
  }));

  // Prefixed copies: /services/mean-mern-development, /hire/react-development-experts
  // Omit identity redirects (e.g. mean-mern → /services/mean-mern).
  const servicesPrefixed = Object.entries(LEGACY_SERVICE_PATHS)
    .filter(([source, destination]) => destination !== `/services/${source}`)
    .map(([source, destination]) => ({
      source: `/services/${source}`,
      destination,
      permanent: true,
    }));
  const hirePrefixed = Object.entries(LEGACY_HIRE_EXPERT_PATHS)
    .filter(([source, destination]) => destination !== `/hire/${source}`)
    .map(([source, destination]) => ({
      source: `/hire/${source}`,
      destination,
      permanent: true,
    }));

  return [
    ...entries.map(([source, destination]) => ({
      source: `/${source}`,
      destination,
      permanent: true,
    })),
    ...servicesPrefixed,
    ...hirePrefixed,
    ...insightRoots,
    ...caseStudyRoots,
    ...renamed,
    // Pattern archives (/tag/*, /category/*, /author/*, /20xx/*) are handled in
    // src/proxy.js so category slugs can keep the category in a URL fragment.
    { source: '/tag', destination: '/insights', permanent: true },
    { source: '/category', destination: '/insights', permanent: true },
    { source: '/author', destination: '/insights', permanent: true },
    { source: '/feed', destination: '/insights', permanent: true },
    { source: '/feed/:path*', destination: '/insights', permanent: true },
    { source: '/page', destination: '/insights', permanent: true },
    { source: '/page/:page', destination: '/insights', permanent: true },
    { source: '/insights/page', destination: '/insights', permanent: true },
    { source: '/insights/page/:page', destination: '/insights', permanent: true },
    { source: '/comments/feed', destination: '/insights', permanent: true },
    { source: '/comments/feed/:path*', destination: '/insights', permanent: true },
    { source: '/wp-admin', destination: '/', permanent: true },
    { source: '/wp-admin/:path*', destination: '/', permanent: true },
    { source: '/wp-content', destination: '/', permanent: true },
    { source: '/wp-content/:path*', destination: '/', permanent: true },
    { source: '/wp-includes', destination: '/', permanent: true },
    { source: '/wp-includes/:path*', destination: '/', permanent: true },
    { source: '/wp-json', destination: '/', permanent: true },
    { source: '/wp-json/:path*', destination: '/', permanent: true },
    { source: '/wp-login.php', destination: '/', permanent: true },
    { source: '/xmlrpc.php', destination: '/', permanent: true },
    { source: '/final-1', destination: '/', permanent: true },
    {
      source: '/nexuron-tech-green-valley-palace',
      destination: '/',
      permanent: true,
    },
  ];
}
