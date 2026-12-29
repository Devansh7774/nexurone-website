import Image from "next/image";
import { Star } from "lucide-react";
import {
  CLUTCH_REVIEWS_URL,
  GOOGLE_REVIEWS_URL,
  formatReviewScore,
  getExternalReviews,
} from "@/lib/externalReviews";
import "./FooterReviews.css";

const PLATFORMS = [
  {
    key: "clutch",
    name: "Clutch",
    logo: "/logos/clutch-wordmark.svg",
    width: 56,
    height: 16,
  },
  {
    key: "google",
    name: "Google",
    logo: "/logos/google-wordmark.svg",
    width: 56,
    height: 19,
  },
];

function FooterReviewBadge({ platform, review }) {
  const score = formatReviewScore(review.rating);
  const filled = Math.max(0, Math.min(5, Math.round(review.rating || 0)));
  const countLabel =
    review.reviewCount == null
      ? null
      : `${review.reviewCount} ${review.reviewCount === 1 ? "review" : "reviews"}`;

  return (
    <a
      href={review.href}
      target="_blank"
      rel="noopener noreferrer"
      className="footer-review"
      aria-label={`${platform.name} reviews${score ? `: ${score}` : ""}${
        countLabel ? `, ${countLabel}` : ""
      }: open full reviews`}
    >
      <span className="footer-review-brand" aria-hidden="true">
        <Image
          src={platform.logo}
          alt=""
          width={platform.width}
          height={platform.height}
          unoptimized
          className={`footer-review-logo footer-review-logo-${platform.key}`}
        />
        {score && countLabel && (
          <span className="footer-review-count">{countLabel}</span>
        )}
      </span>
      <span className="footer-review-meta" aria-hidden="true">
        {score ? (
          <>
            <span className="footer-review-score">
              {review.rating.toFixed(1)}
              <span>/5</span>
            </span>
            <span className="footer-review-stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={11}
                  strokeWidth={1.8}
                  fill={index < filled ? "#f5b400" : "transparent"}
                  color={index < filled ? "#f5b400" : "rgba(255,255,255,0.35)"}
                />
              ))}
            </span>
          </>
        ) : (
          <span className="footer-review-fallback">View reviews</span>
        )}
      </span>
    </a>
  );
}

function FooterReviewsList({ reviews }) {
  return (
    <div className="footer-reviews">
      <h3 className="footer-reviews-heading">Rated by clients</h3>
      <div className="footer-reviews-list">
        {PLATFORMS.map((platform) => (
          <FooterReviewBadge
            key={platform.key}
            platform={platform}
            review={reviews[platform.key]}
          />
        ))}
      </div>
    </div>
  );
}

export function FooterReviewsFallback() {
  return (
    <FooterReviewsList
      reviews={{
        clutch: { rating: null, reviewCount: null, href: CLUTCH_REVIEWS_URL },
        google: { rating: null, reviewCount: null, href: GOOGLE_REVIEWS_URL },
      }}
    />
  );
}

export default async function FooterReviews() {
  const reviews = await getExternalReviews();
  return <FooterReviewsList reviews={reviews} />;
}
