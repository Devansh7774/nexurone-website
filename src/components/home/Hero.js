import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getExternalReviews } from "@/lib/externalReviews";
import DiscoveryCallButton from "@/components/home/DiscoveryCallButton";
import HeroStatsBar from "@/components/home/HeroStatsBar";

const HERO_IMAGE = "/heroes/futuristic-blue-corporate-office-sunrise.jpg";

export default async function Hero() {
  const reviews = await getExternalReviews();

  return (
    <section
      data-no-scroll-reveal
      className="home-hero relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden -mt-[4.25rem] pt-[4.25rem] sm:-mt-20 sm:pt-20 lg:-mt-[5.5rem] lg:pt-[5.5rem] xl:-mt-[5.75rem] xl:pt-[5.75rem] 2xl:-mt-24 2xl:pt-24"
    >
      <Image
        src={HERO_IMAGE}
        alt="Futuristic blue corporate office overlooking a city skyline at sunrise"
        fill
        className="object-cover object-[72%_24%] sm:object-[center_40%]"
        priority
        fetchPriority="high"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.12)_38%,transparent_62%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0.28)_36%,rgba(255,255,255,0.08)_62%,rgba(226,238,246,0.42)_100%)] md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,rgba(255,255,255,0.22)_0%,transparent_100%)]" />

      <div className="relative z-10 flex flex-1 items-start lg:items-center">
        <div className="mx-auto w-full max-w-[1680px] px-4 pt-9 sm:px-6 sm:pt-10 lg:px-10 lg:pt-0 xl:px-12">
          <div className="max-w-[22.5rem] sm:max-w-[40rem] lg:max-w-[50rem] xl:max-w-[56rem]">
            <h1 className="hero-enter-animate text-[32px] font-bold leading-[1.08] tracking-tight text-[#0b1220] sm:text-5xl lg:text-[58px] xl:text-[66px]">
              AI-Assisted
              <br />
              Custom Software
              <br />
              <span className="text-[#0072ff]">Development</span> Company
            </h1>

            <p className="hero-enter-animate hero-enter-delay-2 mt-5 max-w-[56rem] text-pretty text-[15px] leading-relaxed text-slate-700 sm:mt-6 sm:text-base lg:text-[17px]">
              Nexuron builds production software with AI in the loop: custom
              platforms, AI agents, AI-powered SaaS products, and AI mobile apps
              for startups and enterprises across the USA and Canada.
            </p>

            <div className="hero-enter-animate hero-enter-delay-3 mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <DiscoveryCallButton />
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#0072ff] bg-white/90 px-6 py-3 text-[15px] font-semibold text-[#0072ff] backdrop-blur-md transition-colors hover:bg-white sm:bg-white/75 sm:px-7 sm:text-[16px]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stats-wrap relative z-10 mx-auto w-full max-w-[1680px] px-4 pb-24 sm:px-5 sm:pb-24 lg:px-8 lg:pb-10 lg:pr-24 xl:px-10 xl:pr-28 2xl:px-12 2xl:pr-28">
        <HeroStatsBar reviews={reviews} />
      </div>
    </section>
  );
}
