"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import HomeLogoLink from "@/components/ui/HomeLogoLink";
import { ChevronDown, Search, X } from "lucide-react";

const MOBILE_NAV_ID = "mobile-primary-navigation";

function sectionLinks(section) {
  return section.links ?? [];
}

export default function MobileNavOverlay({
  open,
  onClose,
  pathname,
  sections,
}) {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [openSection, setOpenSection] = useState(null);
  const closeRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setOpenSection(null);
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus();
    }, 20);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];

    const seen = new Set();
    const matches = [];

    sections.forEach((section) => {
      sectionLinks(section).forEach((link) => {
        if (seen.has(link.href)) return;
        if (!link.name.toLowerCase().includes(needle)) return;
        seen.add(link.href);
        matches.push(link);
      });
    });

    return matches;
  }, [query, sections]);

  if (!mounted || !open) return null;

  const searching = query.trim().length > 0;

  return createPortal(
    <div
      className="mobile-nav-overlay lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      onClick={onClose}
    >
      <div
        className="mobile-nav-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mobile-nav-top">
          <HomeLogoLink onClick={onClose} className="mobile-nav-logo">
            <Image
              src="/logo-dark-t-e1756917561911.png"
              alt="Nexuron"
              width={532}
              height={153}
              className="h-8 w-auto"
              priority
            />
          </HomeLogoLink>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="mobile-nav-close"
            aria-label="Close menu"
            aria-controls={MOBILE_NAV_ID}
          >
            <X className="h-5 w-5" strokeWidth={2.2} aria-hidden />
          </button>
        </div>

        <label className="mobile-nav-search">
          <Search className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
          <span className="sr-only">Search the menu</span>
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="What do you want to build?"
            autoComplete="off"
          />
        </label>

        <nav id={MOBILE_NAV_ID} aria-label="Mobile" className="mobile-nav-body">
          {searching ? (
            results.length ? (
              <ul className="mobile-nav-results">
                {results.map((link) => {
                  const active =
                    pathname === link.href || pathname.startsWith(`${link.href}/`);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className={active ? "is-active" : undefined}
                      >
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mobile-nav-empty">No matches for that search.</p>
            )
          ) : (
            <ul className="mobile-nav-list">
              {sections.map((section) => {
                const expanded = openSection === section.id;
                const links = sectionLinks(section);
                const active = links.some(
                  (link) =>
                    pathname === link.href || pathname.startsWith(`${link.href}/`),
                );

                if (!links.length && section.href) {
                  return (
                    <li key={section.id}>
                      <Link
                        href={section.href}
                        onClick={onClose}
                        className={`mobile-nav-row ${active ? "is-active" : ""}`}
                      >
                        {section.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      className={`mobile-nav-row ${expanded || active ? "is-active" : ""}`}
                      aria-expanded={expanded}
                      onClick={() =>
                        setOpenSection((current) =>
                          current === section.id ? null : section.id,
                        )
                      }
                    >
                      <span>{section.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          expanded ? "rotate-180" : ""
                        }`}
                        aria-hidden
                      />
                    </button>
                    {expanded ? (
                      <ul className="mobile-nav-sublist">
                        {links.map((link) => {
                          const linkActive =
                            pathname === link.href ||
                            pathname.startsWith(`${link.href}/`);
                          return (
                            <li key={`${section.id}-${link.href}`}>
                              <Link
                                href={link.href}
                                onClick={onClose}
                                className={linkActive ? "is-active" : undefined}
                              >
                                {link.name}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </nav>

        <div className="mobile-nav-footer">
          <Link href="/contact" onClick={onClose} className="mobile-nav-contact">
            Contact Us
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export { MOBILE_NAV_ID };
