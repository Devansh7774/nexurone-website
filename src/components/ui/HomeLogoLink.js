"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HomeLogoLink({ children, ...props }) {
  const pathname = usePathname();

  function handleNavigate(event) {
    if (pathname !== "/") return;
    event.preventDefault();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Wait a frame so a closing mobile menu can release its scroll lock first.
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    });
  }

  return (
    <Link href="/" onNavigate={handleNavigate} {...props}>
      {children}
    </Link>
  );
}
