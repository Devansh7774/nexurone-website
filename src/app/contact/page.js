import ContactUs from "@/components/contact/ContactUs";
import ContactMap from "@/components/contact/ContactMap";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Nexuron Technologies | Software & AI Experts",
  description:
    "Talk to Nexuron Technologies about custom software, mobile apps, cloud, and AI. Call +1 (437) 366-6896 or email info@nexurontechnologies.com.",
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
