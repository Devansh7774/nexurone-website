import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getExternalReviews } from "@/lib/externalReviews";
import DiscoveryCallButton from "@/components/home/DiscoveryCallButton";
import HeroStatsBar from "@/components/home/HeroStatsBar";

const HERO_IMAGE = "/heroes/futuristic-office-collaboration-sunrise.png";

const HERO_STYLES = `
/* Homepage hero artwork. The team sits in the right third of the image. */
.home-hero--photo {
  background: linear-gradient(180deg, #dcecff 0%, #eef5ff 45%, #d8e7ef 100%);
}

.home-hero-art {
  position: relative;
  flex: 1 0 auto;
  min-height: 270px;
  margin-top: 8px;
  margin-bottom: -28px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 82%, transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 82%, transparent 100%);
}

.home-hero-image {
  object-fit: cover;
  object-position: 100% 70%;
}

.home-hero-scrim {
  display: none;
}

@media (min-width: 640px) {
  .home-hero-art {
    min-height: 340px;
    margin-bottom: -40px;
  }

  .home-hero-image {
    object-position: 100% 70%;
  }
}

@media (min-width: 1024px) {
  .home-hero-art {
    position: absolute;
    inset: 0;
    z-index: 0;
    min-height: 0;
    margin: 0;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .home-hero-image {
    object-position: 100% 60%;
  }

  .home-hero-scrim {
    position: absolute;
    inset: 0;
    display: block;
    background: radial-gradient(
      ellipse 48% 60% at 16% 52%,
      rgba(240, 246, 255, 0.8) 0%,
      rgba(240, 246, 255, 0.66) 55%,
      rgba(240, 246, 255, 0) 100%
    );
  }

  .home-hero-body {
    flex: 1;
    padding-block: 24px 40px;
  }

  .home-hero-copy h1 {
    font-size: clamp(44px, min(4.6vw, 8.6vh), 66px);
  }

  .home-hero-copy h1 + p {
    max-width: min(36rem, 48vw);
    color: #1e293b;
  }
}

@media (min-width: 1024px) and (max-width: 1279px) {
  .home-hero-copy h1 + p {
    max-width: 44vw;
  }

  .home-hero-copy h1 + p + div {
    gap: 10px;
  }

  .home-hero-copy h1 + p + div a {
    padding-inline: 18px;
    font-size: 15px;
  }
}

@media (min-width: 1600px) {
  .home-hero-copy h1 {
    font-size: clamp(66px, 4vw, 76px);
  }

  .home-hero-copy h1 + p {
    max-width: 42rem;
    font-size: 19px;
  }
}
`;

export default async function Hero() {
  const reviews = await getExternalReviews();

  return (
    <section
      data-no-scroll-reveal
      className="home-hero home-hero--photo relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden -mt-[4.25rem] pt-[4.25rem] sm:-mt-20 sm:pt-20 lg:-mt-[5.5rem] lg:pt-[5.5rem] xl:-mt-[5.75rem] xl:pt-[5.75rem] 2xl:-mt-24 2xl:pt-24"
    >
      <style href="home-hero-backdrop" precedence="default">
        {HERO_STYLES}
      </style>

      <div className="home-hero-body relative z-10 flex items-start lg:items-center">
        <div className="mx-auto w-full max-w-[1680px] px-4 pt-9 sm:px-6 sm:pt-10 lg:px-10 lg:pt-0 xl:px-12">
          <div className="home-hero-copy max-w-[22.5rem] sm:max-w-[40rem] lg:max-w-[50rem] xl:max-w-[56rem]">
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

      <div className="home-hero-art">
        <Image
          src={HERO_IMAGE}
          alt="Team collaborating around a holographic globe in a futuristic office overlooking a city skyline at sunrise"
          fill
          className="home-hero-image"
          preload
          fetchPriority="high"
          sizes="100vw"
        />
        <div className="home-hero-scrim" />
      </div>

      <div className="hero-stats-wrap relative z-10 mx-auto w-full max-w-[1680px] px-4 pb-24 sm:px-5 sm:pb-24 lg:px-8 lg:pb-10 lg:pr-24 xl:px-10 xl:pr-28 2xl:px-12 2xl:pr-28">
        <HeroStatsBar reviews={reviews} />
      </div>
    </section>
  );
}
