import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";
import AboutUs from "@/components/home/AboutUs";
import Features from "@/components/home/Features";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import { auditPageMetadata } from "@/lib/auditMetadata";

const Services = dynamic(() => import("@/components/home/Services"));
const ExpertiseCommitment = dynamic(() => import("@/components/home/ExpertiseCommitment"));
const CaseStudies = dynamic(() => import("@/components/home/CaseStudies"));
const Testimonials = dynamic(() => import("@/components/home/Testimonials"));
const BlogInsights = dynamic(() => import("@/components/home/BlogInsights"));

export const metadata = auditPageMetadata("/");

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Nexuron Technologies",
  image: "https://nexurontechnologies.com/logo-dark-t-e1756917561911.png",
  "@id": "https://nexurontechnologies.com/#organization",
  url: "https://nexurontechnologies.com",
  telephone: "+1-437-366-6896",
  email: "info@nexurontechnologies.com",
  priceRange: "$$",
  description:
    "AI-assisted custom software development, AI agent development, AI-powered SaaS products, and AI mobile app development for startups and enterprises.",
  areaServed: ["US", "CA", "IN"],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "2230 Brightoncrest Common SE",
      addressLocality: "Calgary",
      addressRegion: "AB",
      addressCountry: "CA",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "FF-70,71 Hanumant Plaza, Nr. Vadvala Hanumandada Temple",
      addressLocality: "Kadi",
      addressRegion: "GJ",
      postalCode: "384440",
      addressCountry: "IN",
    },
  ],
  knowsAbout: [
    "AI-assisted software development",
    "Custom software development",
    "AI development",
    "AI agent development",
    "AI mobile app development",
    "SaaS product development",
    "Generative AI",
    "Fix AI-built applications",
  ],
  sameAs: [
    "https://www.facebook.com/nexuron.tech",
    "https://www.instagram.com/nexuron.technologies/",
    "https://ca.linkedin.com/company/nexuron-technologies",
  ],
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <Hero />
      <Services />
      <AboutUs />
      <Features />
      <WhyChooseUs />
      <ExpertiseCommitment />
      <CaseStudies />
      <Testimonials />
      <BlogInsights />
    </div>
  );
}
