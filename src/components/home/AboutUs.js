import Image from 'next/image';
import YearsExperienceCounter from '@/components/home/YearsExperienceCounter';

const ABOUT_LAYOUT = `
.home-about-copy { width: 100%; }
.home-about-years > span:first-child { font-size: 112px; }
.home-about-years > span:last-child { font-size: 44px; margin-top: 6px; }
.home-about-art { width: 100%; max-width: 640px; margin-inline: auto; pointer-events: none; }
.home-about-art img { display: block; width: 100%; height: auto; }
@media (min-width: 1024px) {
  .home-about-copy { width: 53%; flex: none; }
  .home-about-art { flex: 1; min-width: 0; max-width: none; align-self: center; }
}
@media (min-width: 1024px) and (max-width: 1279px) {
  .home-about-copy { width: 60%; }
  .home-about-copy h2 { font-size: 44px; }
  .home-about-experience { width: 170px; padding-inline: 12px; }
  .home-about-years > span:first-child { font-size: 80px; }
  .home-about-years > span:last-child { font-size: 32px; margin-top: 4px; }
}
@media (min-width: 1600px) {
  .home-about-art { margin-right: -80px; }
}
`;

export default function AboutUs() {
  return (
    <section className="py-20 bg-white">
      <style href="home-about-layout" precedence="default">{ABOUT_LAYOUT}</style>
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#E6F0FF] text-[#0A2640] px-4 py-1.5 rounded-md font-semibold text-sm mb-6 inline-block">
          ABOUT US
        </div>

        <div className="flex flex-col lg:flex-row lg:items-stretch gap-10 lg:gap-6">
          {/* Left Content Column */}
          <div className="home-about-copy flex flex-col items-start text-left z-10">
            <h2 className="mb-6 max-w-full text-[32px] font-bold leading-[1.12] text-[#020617] sm:text-4xl md:text-5xl lg:text-[50px]">
              Innovating Technology{" "}
              <br className="hidden md:block" />
              Empowering Businesses
            </h2>
            
            <p className="text-gray-600 text-lg md:text-[19px] leading-relaxed mb-12 max-w-2xl">
              We believe in building smarter digital experiences that drive growth and efficiency. From custom web applications to mobile apps and next gen technologies like IoT and AI, our solutions are designed to transform ideas into reality. With a blend of creativity and technical expertise, we make technology work for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 w-full mt-auto">
              {/* Experience Card */}
              <div className="home-about-experience bg-[#E8EEF5] rounded-[6px] p-5 flex flex-col items-center justify-center w-full sm:w-[240px] flex-shrink-0">
                <div className="bg-[#1A2C38] text-white px-4 py-1.5 rounded-[4px] font-bold text-sm mb-6">
                  OUR EXPERTISE
                </div>
                <YearsExperienceCounter />
                <div className="text-[#1A2C38] font-bold text-sm tracking-widest mt-4 text-center">
                  YEARS OF EXPERIENCE
                </div>
              </div>

              {/* Services List Card */}
              <div className="bg-gradient-to-br from-[#2968ED] via-[#3346DF] to-[#3918C4] rounded-[6px] p-4 flex-1 text-white relative overflow-hidden flex flex-col justify-center shadow-lg min-h-[280px]">
                {/* Abstract wave lines overlay */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-overlay">
                  <div className="absolute top-0 left-0 h-full w-1/2">
                    <div className="relative h-full w-full">
                      <Image 
                        src="https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/nexuron-assets/22.png"
                        alt=""
                        fill
                        className="object-cover object-left-top"
                        sizes="50vw"
                        aria-hidden
                      />
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 h-full w-1/2">
                    <div className="relative h-full w-full">
                      <Image 
                        src="https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/nexuron-assets/22.png"
                        alt=""
                        fill
                        className="object-cover object-right-top"
                        sizes="50vw"
                        aria-hidden
                      />
                    </div>
                  </div>
                </div>
                
                <ul className="space-y-4 relative z-10 text-[15px] lg:text-[17px] font-semibold tracking-wide w-full">
                  <li className="flex items-center gap-3.5 text-white">
                    <div className="w-[24px] h-[24px] rounded-full bg-[#B2D1FF] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-[#0A2640]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    Full Stack web development
                  </li>
                  <li className="flex items-center gap-3.5 text-white">
                    <div className="w-[24px] h-[24px] rounded-full bg-[#B2D1FF] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-[#0A2640]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    Cross Platform mobile solutions
                  </li>
                  <li className="flex items-center gap-3.5 text-white">
                    <div className="w-[24px] h-[24px] rounded-full bg-[#B2D1FF] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-[#0A2640]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    Intelligent tech (AI, IoT, DevOps)
                  </li>
                  <li className="flex items-center gap-3.5 text-white">
                    <div className="w-[24px] h-[24px] rounded-full bg-[#B2D1FF] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-[#0A2640]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    Creative design & User experience
                  </li>
                  <li className="flex items-center gap-3.5 text-white">
                    <div className="w-[24px] h-[24px] rounded-full bg-[#B2D1FF] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-[#0A2640]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    Scalable Hosting & Cloud Solutions
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="home-about-art">
            <Image
              src="/images/about/tech-services.webp"
              alt="Isometric illustration of cloud infrastructure, mobile solutions, AI, analytics, and DevOps technology services"
              width={1081}
              height={875}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}