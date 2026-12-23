import Image from "next/image";
import Link from "next/link";
import ServiceInquiryScrollButton from "@/components/ui/ServiceInquiryScrollButton";

export default function PageHero({
  image,
  imageAlt,
  badge,
  title,
  description,
  primaryCta,
  primaryCtaAnimated = false,
  secondaryCta,
  hireForm = false,
  imagePosition = "object-center",
  align = "left",
  bleedUnderHeader = false,
  tone = "dark",
  wash = "white",
  textWidth = "default",
}) {
  const isCentered = align === "center";
  const isRight = align === "right";
  const isLight = tone === "light";

  const bleedClasses = bleedUnderHeader
    ? " -mt-[4.25rem] pt-[4.25rem] sm:-mt-20 sm:pt-20 lg:-mt-[5.5rem] lg:pt-[5.5rem] xl:-mt-[5.75rem] xl:pt-[5.75rem] 2xl:-mt-24 2xl:pt-24"
    : "";

  return (
    <section
      data-no-scroll-reveal
      className={`relative flex w-full items-center justify-center overflow-hidden ${
        isLight
          ? "min-h-[560px] sm:min-h-[620px] lg:min-h-[760px]"
          : "min-h-[480px] sm:min-h-[560px] md:min-h-[620px] lg:min-h-[680px]"
      }${bleedClasses}`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        className={`object-cover ${isCentered ? "object-center" : imagePosition}`}
        priority
        fetchPriority="high"
        sizes="100vw"
      />

      {isLight && !isCentered && !isRight ? (
        wash === "lavender" ? (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(232,234,255,0.72)_0%,rgba(226,228,252,0.42)_46%,rgba(220,224,250,0.12)_74%,transparent_100%)] lg:hidden" />
            <div className="absolute inset-y-0 left-0 hidden w-full bg-[linear-gradient(to_right,rgba(232,234,255,0.58)_0%,rgba(226,228,252,0.28)_28%,rgba(220,224,250,0.08)_44%,transparent_58%)] lg:block" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.62)_42%,rgba(255,255,255,0.22)_72%,rgba(255,255,255,0.08)_100%)] lg:hidden" />
            <div className="absolute inset-y-0 left-0 hidden w-full bg-[linear-gradient(to_right,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.48)_26%,rgba(255,255,255,0.12)_42%,transparent_56%)] lg:block" />
          </>
        )
      ) : isCentered ? (
        <div className="absolute inset-0 bg-[#0b1220]/42" />
      ) : isRight ? (
        <div className="absolute inset-y-0 right-0 w-full bg-[linear-gradient(to_left,rgba(11,18,32,0.92)_0%,rgba(15,23,42,0.55)_38%,rgba(15,23,42,0.15)_58%,transparent_75%)]" />
      ) : (
        <>
          {/* Soft top vignette so bright sky doesn't wash under the floating navbar */}
          {bleedUnderHeader && (
            <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(11,18,32,0.28)_0%,transparent_100%)] sm:h-32" />
          )}
          {/* Stronger left scrim for readability on bright sky/wave */}
          <div className="absolute inset-y-0 left-0 w-full bg-[linear-gradient(to_right,rgba(11,18,32,0.94)_0%,rgba(15,23,42,0.62)_36%,rgba(15,23,42,0.22)_56%,transparent_74%)]" />
        </>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div
          className={`flex w-full flex-col${
            isCentered
              ? " mx-auto max-w-4xl items-center text-center"
              : isRight
                ? " ml-auto max-w-3xl items-end text-right"
                : isLight
                  ? textWidth === "wide"
                    ? " max-w-[18rem] items-start text-left sm:max-w-[24rem] lg:max-w-[34rem]"
                    : " max-w-[17rem] items-start text-left sm:max-w-[22rem] lg:max-w-[30rem]"
                  : " max-w-3xl items-start text-left"
          }`}
        >
          {badge && (
            <span className="hero-enter-animate mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-blue-200 backdrop-blur-sm">
              {badge}
            </span>
          )}

          <h1
            className={`hero-enter-animate hero-enter-delay-1 mb-6 font-bold leading-[1.12] text-balance${
              isLight ? " text-[#0b1220]" : " text-white"
            }${
              isCentered
                ? " text-[28px] sm:text-4xl lg:text-[50px]"
                : " text-3xl sm:text-4xl lg:text-[58px]"
            }`}
          >
            {title}
          </h1>

          <p
            className={`hero-enter-animate hero-enter-delay-2 mb-8 text-pretty text-base leading-relaxed sm:mb-10 sm:text-lg md:text-xl ${
              isLight ? "max-w-[28rem] text-slate-700" : "max-w-3xl text-gray-100"
            }`}
          >
            {description}
          </p>

          {(hireForm || primaryCta || secondaryCta) && (
            <div
              className={`hero-enter-animate hero-enter-delay-3 w-full${
                isCentered ? " flex justify-center" : isRight ? " flex justify-end" : ""
              }`}
            >
              {hireForm ? (
                <ServiceInquiryScrollButton />
              ) : (
                <div
                  className={`flex flex-col gap-4 sm:flex-row${
                    isCentered ? " justify-center" : isRight ? " justify-end" : ""
                  }`}
                >
                  {primaryCta && (
                    <Link
                      href={primaryCta.href}
                      className={`${primaryCtaAnimated ? "nexuron-cta-btn" : "nexuron-btn-primary"} inline-flex min-h-[44px] items-center justify-center rounded-full px-8 py-3.5 text-[16px] font-semibold text-white`}
                    >
                      <span className={primaryCtaAnimated ? "relative z-[1]" : undefined}>
                        {primaryCta.label}
                      </span>
                    </Link>
                  )}
                  {secondaryCta && (
                    <Link
                      href={secondaryCta.href}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-[16px] font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20"
                    >
                      {secondaryCta.label}
                    </Link>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
