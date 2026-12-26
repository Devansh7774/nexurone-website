"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getHomeCarouselItems } from "@/lib/caseStudies";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import ProjectCardSwap from "@/components/home/ProjectCardSwap";

const projectItems = getHomeCarouselItems();

export default function CaseStudies() {
  const swapRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const active = projectItems[activeIndex] ?? projectItems[0];
  const total = projectItems.length;

  return (
    <section
      className="overflow-x-hidden overflow-y-visible bg-[#f7f8fb] py-16 sm:py-20 lg:py-28"
      aria-labelledby="case-studies-heading"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 lg:mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#0072ff]">
            Selected work
          </p>
          <h2
            id="case-studies-heading"
            className="max-w-[720px] text-3xl font-bold leading-[1.15] tracking-tight text-[#111827] sm:text-4xl lg:text-[48px]"
          >
            Come have a look at some of our finest work
          </h2>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-10 xl:gap-14">
          <div className="order-2 lg:order-1">
            <p className="mb-4 text-sm font-semibold text-[#0072ff]">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="text-[#94a3b8]"> / {String(total).padStart(2, "0")}</span>
            </p>
            <h3 className="max-w-[34rem] text-[26px] font-bold leading-[1.15] tracking-tight text-[#0b1220] sm:text-[32px] lg:text-[36px]">
              {active.title}
            </h3>
            <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2667ff]">
              {active.tags}
            </p>
            <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-[#4b5563] line-clamp-4 sm:text-base">
              {active.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={active.href}
                className="nexuron-btn-primary inline-flex min-h-[48px] items-center justify-center rounded-full px-6 py-3 text-[14px] font-semibold"
              >
                Explore case study
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => swapRef.current?.prev()}
                  className="nexuron-btn-solid flex h-11 w-11 items-center justify-center rounded-full shadow-md"
                  aria-label="Previous project"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => swapRef.current?.next()}
                  className="nexuron-btn-solid flex h-11 w-11 items-center justify-center rounded-full shadow-md"
                  aria-label="Next project"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#64748b]">
              Drag the front card, or choose a card behind it.
            </p>
          </div>

          <div className="order-1 h-[360px] sm:h-[460px] lg:order-2 lg:h-[560px]">
            <ProjectCardSwap
              ref={swapRef}
              items={projectItems}
              onActiveIndexChange={setActiveIndex}
              reducedMotion={prefersReducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
