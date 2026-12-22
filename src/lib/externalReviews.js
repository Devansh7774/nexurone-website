const FETCH_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml",
  "Accept-Language": "en-US,en;q=0.9",
};

export const CLUTCH_REVIEWS_URL =
  "https://clutch.co/profile/nexuron-technologies#reviews";
export const GOOGLE_REVIEWS_URL =
  "https://search.google.com/local/reviews?placeid=ChIJKXL_a8cjXDkR8DEp0fwGG2o&q=Nexuron+Technologies&hl=en&gl=IN";

const CLUTCH_WIDGET_URL =
  "https://widget.clutch.co/widgets/get/2?ref_domain=nexurontechnologies.com&uid=2595192&ref_path=/";

const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3664.7032093744224!2d72.3303512751003!3d23.290231478987018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c23c76bff7229%3A0x6a1b06fcd12931f0!2sNexuron%20Technologies!5e0!3m2!1sen!2sin!4v1757496361638!5m2!1sen!2sin";

function toRating(value) {
  const rating = Number(value);
  if (!Number.isFinite(rating) || rating <= 0 || rating > 5) return null;
  return Math.round(rating * 10) / 10;
}

function toCount(value) {
  const count = Number(value);
  if (!Number.isFinite(count) || count < 0) return null;
  return Math.round(count);
}

export function formatReviewScore(rating) {
  if (rating == null) return null;
  return `${rating.toFixed(1)}/5`;
}

async function fetchHtml(url) {
  const response = await fetch(url, {
    headers: FETCH_HEADERS,
    next: { revalidate: 3600 },
  });
  if (!response.ok) {
    throw new Error(`Review source returned ${response.status}`);
  }
  return response.text();
}

function parseClutchWidget(html) {
  const ratingMatch =
    html.match(/class="[^"]*rating[^"]*"[^>]*>\s*([0-9]+(?:\.[0-9]+)?)/i) ||
    html.match(/rating["']?\s*[:=]\s*["']?([0-9]+(?:\.[0-9]+)?)/i);
  const countMatch =
    html.match(/([0-9]+)\s+reviews?/i) ||
    html.match(/reviewCount["']?\s*[:=]\s*["']?([0-9]+)/i);

  const rating = toRating(ratingMatch?.[1]);
  if (rating == null) return null;

  return {
    source: "clutch",
    rating,
    reviewCount: toCount(countMatch?.[1]),
    href: CLUTCH_REVIEWS_URL,
  };
}

function parseGoogleMapsEmbed(html) {
  const match = html.match(
    /"Nexuron Technologies",\[[^\]]*\],(\d+(?:\.\d+)?),"(\d+) reviews"/
  );
  if (!match) return null;

  const rating = toRating(match[1]);
  if (rating == null) return null;

  return {
    source: "google",
    rating,
    reviewCount: toCount(match[2]),
    href: GOOGLE_REVIEWS_URL,
  };
}

async function loadClutchReviews() {
  try {
    return parseClutchWidget(await fetchHtml(CLUTCH_WIDGET_URL));
  } catch {
    return null;
  }
}

async function loadGoogleReviews() {
  try {
    return parseGoogleMapsEmbed(await fetchHtml(GOOGLE_MAPS_EMBED_URL));
  } catch {
    return null;
  }
}

export async function getExternalReviews() {
  const [clutch, google] = await Promise.all([
    loadClutchReviews(),
    loadGoogleReviews(),
  ]);

  return {
    clutch: clutch ?? { source: "clutch", rating: null, reviewCount: null, href: CLUTCH_REVIEWS_URL },
    google: google ?? { source: "google", rating: null, reviewCount: null, href: GOOGLE_REVIEWS_URL },
  };
}
