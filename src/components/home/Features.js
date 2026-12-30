"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ScrollExpand from "@/components/home/ScrollExpand";

const features = [
  {
    id: 1,
    title: "Web & App\nDevelopment",
    description:
      "Modern, scalable websites and mobile apps built with the latest frameworks (MEAN/MERN, Laravel, .NET, Flutter, React Native) to deliver secure and seamless experiences.",
    image: "https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/18107c16-b013-4042-aeef-33cce6138e40.png",
    icon: (
      <svg className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="url(#icon-gradient-1)" strokeWidth="1.5">
        <defs>
          <linearGradient id="icon-gradient-1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="10" r="8" />
        <ellipse cx="12" cy="10" rx="3.5" ry="8" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <rect x="5" y="8" width="6" height="6" rx="1" fill="white" stroke="url(#icon-gradient-1)" />
        <path d="M6.5 8V6.5a1.5 1.5 0 013 0V8" />
        <circle cx="8" cy="11" r="0.5" fill="url(#icon-gradient-1)" stroke="none" />
        <line x1="12" y1="18" x2="12" y2="21" />
        <rect x="10" y="21" width="4" height="2" fill="white" stroke="url(#icon-gradient-1)" />
        <line x1="7" y1="22" x2="10" y2="22" />
        <line x1="14" y1="22" x2="17" y2="22" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Software, Cloud &\nAutomation",
    description:
      "Optimize your business operations with custom software, secure cloud storage solutions, and intelligent automation that drives efficiency and growth.",
    image: "/images/features/cloud-storage.webp",
    icon: (
      <svg className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="url(#icon-gradient-2)" strokeWidth="1.5">
        <defs>
          <linearGradient id="icon-gradient-2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "AI & Machine\nLearning",
    description:
      "Put AI to work with AI agents, generative AI, LLMs, and intelligent automation that streamline operations and help your business grow.",
    image: "/images/features/ai-machine-learning.webp",
    mobileImagePosition: "50% 90%",
    icon: (
      <svg className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="url(#icon-gradient-3)" strokeWidth="1.5">
        <defs>
          <linearGradient id="icon-gradient-3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <rect x="5" y="5" width="14" height="14" rx="2.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 15l2-6 2 6M9.2 13h2.6M15 9v6" />
      </svg>
    ),
  },
];

function FeatureCards({ mobile = false }) {
  return (
    <div className="features-expand__grid">
      {features.map((feature) => (
        <article key={feature.id} className="features-expand__card group">
          <div className="features-expand__media">
            <Image
              src={feature.image}
              alt={feature.title.replace("\n", " ")}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
              style={mobile && feature.mobileImagePosition ? { objectPosition: feature.mobileImagePosition } : undefined}
            />
            <div className="features-expand__hover">
              <div className="features-expand__hover-icon">
                <span>{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </div>
          <div className="features-expand__bar">
            <div className="features-expand__icon">{feature.icon}</div>
            <h3 className="features-expand__name">{feature.title}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Features() {
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    let lastWidth = window.innerWidth;
    const sync = () => setDesktop(window.innerWidth >= 768);
    const onResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      sync();
    };
    sync();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section className="features-expand bg-[#f4f6f8]" data-no-scroll-reveal>
      {desktop ? (
        <ScrollExpand
          src={features[1].image}
          alt="Software, cloud, and automation"
          title={
            <>
              <span className="features-expand__eyebrow">OUR FEATURES</span>
              <span className="block">Smart IT Solutions for Your Business Growth</span>
            </>
          }
          scrollHint="Scroll to expand"
          startWidth={68}
          startHeight={56}
          startRadius={28}
          endRadius={0}
          mediaZoom={1.28}
          scrollDistance={1.05}
          holdDistance={0.55}
          smoothing={0.12}
          overlayScrim={0.62}
          useWindowScroll
          enabled
        >
          <div className="features-expand__panel">
            <FeatureCards />
          </div>
        </ScrollExpand>
      ) : (
        <div className="features-expand__static">
          <div className="features-expand__static-frame">
            <img
              src={features[1].image}
              alt="Software, cloud, and automation"
              className="features-expand__static-image"
              decoding="async"
            />
            <div className="features-expand__static-copy">
              <span className="features-expand__eyebrow">OUR FEATURES</span>
              <h2>Smart IT Solutions for Your Business Growth</h2>
            </div>
          </div>
          <FeatureCards mobile />
        </div>
      )}
    </section>
  );
}
