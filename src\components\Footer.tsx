import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border bg-brand-dark">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Image
              src="/logo.png"
              alt="YAMI DJ"
              width={200}
              height={80}
              className="h-16 w-auto"
            />
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              DJ &amp; Event Production company based in Miami, FL. Led by
              YAMI with a team of professional DJs. Over 8 years delivering
              premium sound for private events, boat parties, corporate
              functions, and more.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-muted">
              Pages
            </p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-brand-cream transition-colors hover:text-brand-gold"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-brand-cream transition-colors hover:text-brand-gold"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-sm text-brand-cream transition-colors hover:text-brand-gold"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/equipment"
                  className="text-sm text-brand-cream transition-colors hover:text-brand-gold"
                >
                  Equipment
                </Link>
              </li>
              <li>
                <Link
                  href="/programs"
                  className="text-sm text-brand-cream transition-colors hover:text-brand-gold"
                >
                  Referrals &amp; Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-brand-cream transition-colors hover:text-brand-gold"
                >
                  Services &amp; Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-muted">
              Get in Touch
            </p>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a
                  href="mailto:YAMILYAMIL10@HOTMAIL.COM"
                  className="text-brand-cream transition-colors hover:text-brand-gold"
                >
                  yamilyamil10@hotmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/yami_djs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-cream transition-colors hover:text-brand-gold"
                >
                  @yami_djs
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-border pt-6 text-center text-xs text-brand-muted">
          &copy; {currentYear} YAMI DJ. All rights reserved. Miami, FL.
        </div>
      </div>
    </footer>
  );
}
