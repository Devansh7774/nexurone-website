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
    <div className="flex items-center gap-0.5" role="img" aria-label={label}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-3 w-3 transition-colors duration-300 ${
            index < visible
              ? "fill-[#f5b400] text-[#f5b400]"
              : "fill-transparent text-white/35"
          }`}
          aria-hidden
        />
      ))}
    </div>
  );
}

function ReviewBadge({ mark, name, review, progress }) {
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
      className="flex items-center gap-2.5 rounded-xl px-1 py-0.5 transition-colors hover:bg-white/10"
      aria-label={`${name} reviews${score ? `: ${score}` : ""}${
        countLabel ? `, ${countLabel}` : ""
      }: open full reviews`}
    >
      {mark}
      <div>
        <p className="text-sm font-semibold text-white">{name}</p>
        <div className="mt-0.5 flex items-center gap-2">
          {score ? (
            <>
              <span className="min-w-[2.6rem] text-sm font-bold tabular-nums">
                {animatedScore}
              </span>
              <StarRow
                rating={review.rating}
                progress={progress}
                label={`${name} rating ${score.replace("/5", "")} out of 5 stars`}
              />
            </>
          ) : (
            <span className="text-sm font-medium text-white/85">View reviews</span>
          )}
        </div>
      </div>
    </a>
  );
}

function ClutchMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
      aria-hidden
      focusable="false"
    >
      <circle cx="16" cy="16" r="16" fill="#17313b" />
      <path
        d="M20.8 10.4c-1.2-1.1-2.6-1.6-4.3-1.6-3.7 0-6.5 2.8-6.5 7.2s2.8 7.2 6.5 7.2c1.7 0 3.2-.6 4.4-1.7l-1.8-2.1c-.7.6-1.5 1-2.5 1-2 0-3.4-1.6-3.4-4.4s1.4-4.4 3.4-4.4c.9 0 1.8.3 2.5 1l1.7-2.2z"
        fill="#fff"
      />
      <path
        d="M22.6 21.6c.9-.3 1.6.4 1.6 1.3 0 .8-.7 1.5-1.6 1.3-.8-.2-1.4-.9-1.3-1.7.1-.5.6-.8 1.3-.9z"
        fill="#ff3d2e"
      />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
      aria-hidden
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.3 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10.1 0 12s.5 3.8 1.4 5.5l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.7 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8z"
      />
    </svg>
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
    <div className="hero-stats-bar flex flex-col gap-3 rounded-[22px] border border-white/70 bg-white/45 p-3 shadow-[0_16px_48px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:rounded-[28px] sm:p-4 lg:flex-row lg:items-center lg:justify-between lg:gap-5 lg:px-4 lg:py-3.5">
      <ul className="grid grid-cols-3 gap-2 px-1 py-1 sm:gap-0 lg:flex lg:flex-1 lg:items-center">
        {STATS.map((stat, index) => {
          const Icon = stat.icon;
          const display = Math.round(stat.value * progress);

          return (
            <li
              key={stat.label}
              className={`hero-stat-item flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-3 sm:justify-center lg:flex-1 lg:justify-start lg:px-5 ${
                index > 0 ? "sm:border-l sm:border-slate-300/70" : ""
              }`}
              style={{ "--stat-index": index }}
            >
              <Icon
                className="hero-stat-icon h-6 w-6 shrink-0 text-[#0072ff] sm:h-7 sm:w-7"
                strokeWidth={1.7}
                aria-hidden
              />
              <div>
                <p className="text-base font-bold leading-none text-[#0b1220] tabular-nums sm:text-xl">
                  {display}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-[11px] font-medium leading-tight text-slate-600 sm:text-[13px]">
                  {stat.label}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hero-review-panel flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5 rounded-[18px] bg-[#0b1220]/70 px-3 py-2.5 text-white sm:flex-row sm:gap-4 sm:rounded-[22px] sm:px-4 sm:py-3 lg:min-w-[30rem] lg:flex-nowrap lg:px-5">
        <ReviewBadge
          mark={<ClutchMark />}
          name="Clutch"
          review={reviews.clutch}
          progress={progress}
        />

        <div className="hidden h-8 w-px bg-white/20 sm:block" aria-hidden />

        <ReviewBadge
          mark={<GoogleMark />}
          name="Google"
          review={reviews.google}
          progress={progress}
        />

        <div className="hidden h-8 w-px bg-white/20 lg:block" aria-hidden />

        <p className="hero-verified-badge inline-flex items-center gap-1.5 text-sm font-medium text-white">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0072ff]">
            <Check className="h-3.5 w-3.5" aria-hidden />
          </span>
          Verified Reviews
        </p>
      </div>
    </div>
  );
}
