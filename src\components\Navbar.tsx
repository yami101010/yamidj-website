"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/equipment", label: "Equipment" },
  { href: "/programs", label: "Referrals" },
  { href: "/contact", label: "Book Now" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-brand-border bg-brand-black/90 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Logo */}
        <Link
          href="/"
          className="block shrink-0 transition-opacity hover:opacity-80"
          aria-label="YAMI DJ — Home"
        >
          <Image
            src="/logo.png"
            alt="YAMI DJ"
            width={200}
            height={80}
            className="h-12 w-auto sm:h-16 lg:h-20"
            priority
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-5 lg:flex lg:gap-7">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            const isBookNow = href === "/contact";
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={
                    isBookNow
                      ? "rounded border border-brand-gold px-5 py-2 text-sm font-medium tracking-wide text-brand-gold transition-colors hover:bg-brand-gold hover:text-brand-black"
                      : `link-underline text-sm tracking-wide transition-colors ${
                          isActive
                            ? "text-brand-gold"
                            : "text-brand-muted hover:text-brand-cream"
                        }`
                  }
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex flex-col gap-1.5 lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <span
            className={`block h-0.5 w-6 bg-brand-cream transition-transform ${
              mobileOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-brand-cream transition-opacity ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-brand-cream transition-transform ${
              mobileOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-brand-border bg-brand-black/95 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col items-center gap-5 px-6 py-8">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = pathname === href;
              const isBookNow = href === "/contact";
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={
                      isBookNow
                        ? "rounded border border-brand-gold px-6 py-2.5 text-sm font-medium tracking-wide text-brand-gold transition-colors hover:bg-brand-gold hover:text-brand-black"
                        : `text-base tracking-wide transition-colors ${
                            isActive
                              ? "text-brand-gold"
                              : "text-brand-muted hover:text-brand-cream"
                          }`
                    }
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
