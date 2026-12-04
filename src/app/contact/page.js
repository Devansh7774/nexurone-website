import ContactUs from "@/components/contact/ContactUs";
import ContactMap from "@/components/contact/ContactMap";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Nexuron | Software, AI Agents & SaaS Experts",
  description:
    "Talk to Nexuron about custom software, AI agent development, AI mobile apps, and AI-powered SaaS products. Call +1 (437) 366-6896 or email info@nexurontechnologies.com.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactUs />
      <ContactMap />
    </>
  );
}
