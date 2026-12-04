import InspireGrowth from "@/components/career/InspireGrowth";
import JobOpenings from "@/components/career/JobOpenings";
import CareerForm from "@/components/career/CareerForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Career | Nexuron Technologies",
  description:
    "Join Nexuron Technologies and build a future in software, AI, and SaaS product development.",
  path: "/career",
});

export default function CareerPage() {
  return (
    <div className="bg-white">
      <InspireGrowth />
      <JobOpenings />
      <CareerForm />
    </div>
  );
}
