import FillHoverLink from "@/components/ui/FillHoverLink";

export default function DiscoveryCallButton() {
  return (
    <FillHoverLink
      href="/contact"
      label="Book an AI Discovery Call"
      className="discovery-call-btn inline-flex min-h-[48px] items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold sm:px-7 sm:text-[16px]"
    />
  );
}
