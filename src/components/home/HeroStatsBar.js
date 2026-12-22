"use client";

import { useLayoutEffect, useState } from "react";
import { BadgeCheck, Check, Shield, Star, Users } from "lucide-react";
import { formatReviewScore } from "@/lib/externalReviews";

const STATS = [
  { icon: Shield, value: 12, suffix: "+", label: "Years Experience" },
  { icon: Users, value: 50, suffix: "+", label: "Global Clients" },
  { icon: BadgeCheck, value: 100, suffix: "+", label: "Projects Delivered" },
];

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

function usePrefersReducedMotionNow() {
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function useCountProgress(enabled, duration = 1500, delay = 520) {
  const [progress, setProgress] = useState(enabled ? 0 : 1);

  useLayoutEffect(() => {
    if (!enabled) {
      setProgress(1);
      return undefined;
    }

    setProgress(0);
    let frame = 0;
    let start = 0;
    const timeout = window.setTimeout(() => {
      const tick = (now) => {
        if (!start) start = now;
        const next = Math.min(1, (now - start) / duration);
        setProgress(easeOutCubic(next));
        if (next < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeout);
      window.cancelAnimationFrame(frame);
    };
  }, [enabled, duration, delay]);

  return progress;
}

function StarRow({ rating, label, progress }) {
  const filled = Math.max(0, Math.min(5, Math.round(rating || 0)));
  const visible = Math.round(filled * progress);

  return (
    <div className="hero-review-stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }).map((_, index) => {
        const on = index < visible;
        return (
          <Star
            key={index}
            className="hero-review-star"
            fill={on ? "#f5b400" : "transparent"}
            color={on ? "#f5b400" : "rgba(255,255,255,0.38)"}
            strokeWidth={1.8}
            aria-hidden
          />
        );
      })}
    </div>
  );
}

function ReviewBadge({ logoSrc, logoClass, name, review, progress }) {
  const score = formatReviewScore(review.rating);
  const animatedScore =
    review.rating == null ? null : `${(review.rating * progress).toFixed(1)}/5`;
  const countLabel =
    review.reviewCount == null
      ? null
      : `${review.reviewCount} ${review.reviewCount === 1 ? "review" : "reviews"}`;

  return (
    <a
      href={review.href}
      target="_blank"
      rel="noopener noreferrer"
      className="hero-review-badge"
      aria-label={`${name} reviews${score ? `: ${score}` : ""}${
        countLabel ? `, ${countLabel}` : ""
      }: open full reviews`}
    >
      <img
        src={logoSrc}
        alt=""
        width={name === "Google" ? 78 : 74}
        height={name === "Google" ? 26 : 22}
        className={logoClass}
      />
      <span className="hero-review-meta">
        {score ? (
          <>
            <span className="hero-review-score">{animatedScore}</span>
            <StarRow
              rating={review.rating}
              progress={progress}
              label={`${name} rating ${score.replace("/5", "")} out of 5 stars`}
            />
          </>
        ) : (
          <span className="hero-review-fallback">View reviews</span>
        )}
      </span>
    </a>
  );
}

export default function HeroStatsBar({ reviews }) {
  const reducedMotion = usePrefersReducedMotionNow();
  const [animate, setAnimate] = useState(false);

  useLayoutEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const progress = useCountProgress(animate && !reducedMotion);

  return (
    <div className="hero-stats-bar">
      <ul className="hero-stat-list">
        {STATS.map((stat, index) => {
          const Icon = stat.icon;
          const display = Math.round(stat.value * progress);

          return (
            <li
              key={stat.label}
              className="hero-stat-item"
              style={{ "--stat-index": index }}
            >
              <Icon className="hero-stat-icon" strokeWidth={1.7} aria-hidden />
              <div className="hero-stat-copy">
                <p className="hero-stat-value">
                  {display}
                  {stat.suffix}
                </p>
                <p className="hero-stat-label">{stat.label}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hero-review-panel">
        <ReviewBadge
          logoSrc="/logos/clutch-wordmark.svg"
          logoClass="hero-review-logo hero-review-logo-clutch"
          name="Clutch"
          review={reviews.clutch}
          progress={progress}
        />

        <span className="hero-review-divider" aria-hidden />

        <ReviewBadge
          logoSrc="/logos/google-wordmark.svg"
          logoClass="hero-review-logo hero-review-logo-google"
          name="Google"
          review={reviews.google}
          progress={progress}
        />

        <span className="hero-review-divider hero-review-divider-verified" aria-hidden />

        <p className="hero-verified-badge">
          <span className="hero-verified-icon">
            <Check aria-hidden />
          </span>
          Verified Reviews
        </p>
      </div>
    </div>
  );
}
