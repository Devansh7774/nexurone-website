import PageHero from "@/components/ui/PageHero";

const HERO_IMAGE =
  "https://pub-010e8de3204a4ed28c74880b1d5e91d3.r2.dev/ChatGPT%20Image%20Jun%2024%2C%202026%2C%2012_33_13%20PM.png";

export default function Hero() {
  return (
    <PageHero
      image={HERO_IMAGE}
      imageAlt="Nexuron team building AI-powered software and digital products"
      title={
        <>
          AI-Assisted Custom Software<br />
          Development Company
        </>
      }
      description="Nexuron builds production software with AI in the loop: custom platforms, AI agents, AI-powered SaaS products, and AI mobile apps for startups and enterprises across the USA and Canada."
      primaryCta={{ href: "/contact", label: "Book an AI Discovery Call" }}
      primaryCtaAnimated
      // secondaryCta={{ href: "/about-us", label: "Learn About Us" }}
    />
  );
}
