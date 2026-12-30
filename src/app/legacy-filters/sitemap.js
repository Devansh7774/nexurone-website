import { absoluteUrl } from '@/lib/site';
import { LEGACY_INSIGHT_FILTER_PATHS } from '@/lib/legacyInsightFilterUrls';

const REDIRECTED_ON = '2026-12-30';

// Next writes `url` into <loc> verbatim, so `&` must be escaped here for valid XML.
const escapeXml = (value) => value.replace(/&/g, '&amp;');

export default function sitemap() {
  return LEGACY_INSIGHT_FILTER_PATHS.map((path) => ({
    url: escapeXml(absoluteUrl(path)),
    lastModified: REDIRECTED_ON,
  }));
}
