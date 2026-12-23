"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getHomeCarouselItems } from "@/lib/caseStudies";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

const projectItems = getHomeCarouselItems();

export default function CaseStudies() {
  const [swiperRef, setSwiperRef] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(1);
  const prefersReducedMotion = usePrefersReducedMotion();
  const totalSlides = projectItems.length;
  const modules = prefersReducedMotion ? [] : [Autoplay];

  return (
    <section className="overflow-hidden bg-[#f8f9fa] py-16 sm:py-20 lg:py-28" aria-labelledby="case-studies-heading">
      <div className="mx-auto mb-10 max-w-[1340px] px-4 sm:mb-12 sm:px-6 lg:mb-16 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-8">
          <h2
            id="case-studies-heading"
            className="max-w-[650px] text-3xl font-bold leading-[1.2] tracking-tight text-[#111827] sm:text-4xl md:text-5xl lg:text-[52px]"
          >
            Come have a look at some of our finest work
          </h2>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => swiperRef?.slidePrev()}
              className="nexuron-btn-solid flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full shadow-lg sm:h-[50px] sm:w-[50px]"
              aria-label="Previous project"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <div className="text-xl font-bold text-[#111827] min-w-[3.5rem] text-center">
              {currentSlide} / {totalSlides}
            </div>
            <button
              type="button"
              onClick={() => swiperRef?.slideNext()}
              className="nexuron-btn-solid flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full shadow-lg sm:h-[50px] sm:w-[50px]"
              aria-label="Next project"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="w-full">
        <Swiper
          modules={modules}
          loop={totalSlides > 3}
          grabCursor
          speed={prefersReducedMotion ? 0 : 800}
          centeredSlides
          slidesPerView={1.05}
          spaceBetween={16}
          autoplay={
            prefersReducedMotion
              ? false
              : { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }
          }
          onSwiper={setSwiperRef}
          onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex + 1)}
          breakpoints={{
            640: { slidesPerView: 1.3, spaceBetween: 30 },
            1024: { slidesPerView: 1.6, spaceBetween: 40 },
            1280: { slidesPerView: 1.8, spaceBetween: 50 },
            1536: { slidesPerView: 2.1, spaceBetween: 60 },
          }}
          className="!overflow-visible"
        >
          {projectItems.map((item) => (
            <SwiperSlide key={item.slug}>
              {({ isActive }) => (
                <div
                  className={`group relative w-full overflow-hidden rounded-2xl transition-all duration-700 ease-out border max-md:aspect-auto md:aspect-[16/10] md:max-h-[550px] xl:aspect-[1.8/1] ${
                    isActive
                      ? "border-[#e5e7eb] shadow-[0_8px_30px_rgb(0,0,0,0.06)] bg-white scale-100 opacity-100 z-10 p-3 sm:p-4"
                      : "border-transparent bg-transparent scale-[0.92] opacity-50 z-0 p-0"
                  }`}
                >
                  <div className="relative w-full overflow-hidden rounded-xl bg-gray-100 max-md:flex max-md:flex-col md:h-full md:min-h-[220px]">
                    <div className="relative w-full max-md:h-[210px] md:absolute md:inset-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        loading="lazy"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 70vw, 50vw"
                      />
                      {!isActive && (
                        <div className="absolute inset-0 z-10 bg-[#000033] opacity-40 transition-opacity duration-700" />
                      )}
                    </div>

                    <div
                      className={`z-20 bg-white transition-all duration-700 delay-100 max-md:relative max-md:w-full max-md:rounded-none md:absolute md:-bottom-[2px] md:-left-[2px] md:w-[65%] md:rounded-tr-2xl lg:w-[55%] ${
                        isActive
                          ? "translate-y-0 opacity-100 p-5 pb-4 sm:p-8 sm:pb-4"
                          : "max-md:hidden md:translate-y-12 md:opacity-0 md:p-6"
                      }`}
                    >
                      <div
                        className="absolute left-[2px] top-[-16px] z-30 hidden h-4 w-4 transition-opacity duration-700 delay-100 md:block"
                        style={{
                          background: "radial-gradient(circle at top right, rgba(255,255,255,0) 15.5px, white 16px)",
                          opacity: isActive ? 1 : 0,
                        }}
                      />
                      <div
                        className="absolute bottom-[2px] right-[-16px] z-30 hidden h-4 w-4 transition-opacity duration-700 delay-100 md:block"
                        style={{
                          background: "radial-gradient(circle at top right, rgba(255,255,255,0) 15.5px, white 16px)",
                          opacity: isActive ? 1 : 0,
                        }}
                      />

                      <h3 className="mb-2 text-[16px] font-bold leading-snug tracking-tight text-[#111827] line-clamp-2 sm:text-[18px]">
                        {item.title}
                      </h3>
                      <span className="mb-3 block text-[11px] font-medium uppercase tracking-wide text-[#2667ff] sm:text-[12px]">
                        {item.tags}
                      </span>
                      <p className="mb-5 text-[12px] leading-snug text-[#4b5563] line-clamp-2 sm:text-[13px]">
                        {item.description}
                      </p>

                      <Link
                        href={item.href}
                        className="nexuron-btn-primary inline-flex items-center justify-center rounded-full px-6 py-3 text-[13px] font-medium sm:text-[14px]"
                      >
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
