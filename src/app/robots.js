import { absoluteUrl } from '@/lib/site';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/shiv_admin/',
          '/api/',
          '/shiv_admin_login',
          // Faceted Insights filters: keep them out of crawl budget (canonical + noindex also set in app).
          '/insights?',
          '/insights?*',
        ],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
