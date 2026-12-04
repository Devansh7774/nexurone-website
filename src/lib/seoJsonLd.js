import { absoluteUrl } from '@/lib/site';

/** FAQPage schema for accordion content. */
export function buildFaqPageJsonLd(faqs = []) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** Service schema for marketing service pages. */
export function buildServiceJsonLd({
  name,
  description,
  path,
  serviceType,
  areaServed = ['United States', 'Canada', 'India'],
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: serviceType || name,
    description,
    url: absoluteUrl(path),
    provider: {
      '@type': 'Organization',
      name: 'Nexuron Technologies',
      url: absoluteUrl('/'),
    },
    areaServed: areaServed.map((name) => ({
      '@type': 'Country',
      name,
    })),
  };
}
