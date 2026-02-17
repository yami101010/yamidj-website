import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Referrals & Programs",
  description:
    "Earn 15% commission referring clients to YAMI DJ. Multi-event discounts up to 20% off. Dedicated programs for yacht owners, hospitality venues, wedding planners, and rental companies in Miami. In-house DJ solutions with multiple DJs available.",
  alternates: { canonical: "https://yamidj.com/programs" },
};

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
const MULTI_EVENT_TIERS = [
  {
    events: "2 Events",
    discount: "10% Off",
    description:
      "Book two events and save 10% on the total. Applies to any combination — two boat parties, a wedding and a corporate event, a dinner party and a festival. Mix and match.",
  },
  {
    events: "3 Events",
    discount: "15% Off",
    highlight: true,
    description:
      "Three bookings unlock 15% off the total. Ideal for clients with a recurring event calendar or multiple celebrations in the same season.",
  },
  {
    events: "4+ Events",
    discount: "20% Off",
    description:
      "Four or more events get the maximum discount at 20% off. For venues, companies, or individuals who need a reliable DJ throughout the year.",
  },
];

const INDUSTRY_PROGRAMS = [
  {
    title: "Yacht Owners & Charter Companies",
    description:
      "Have a yacht that hosts events regularly? YAMI offers dedicated in-house DJ arrangements for yacht owners and charter companies. Your guests get a consistent, premium experience every time they board. Our roster of DJs means full calendar coverage — even on back-to-back weekends.",
    benefits: [
      "Priority scheduling for your vessel",
      "Team of DJs trained to the same standard",
      "Multi-event pricing with volume discounts",
      "Full roster ensures no scheduling conflicts",
      "Equipment sized for marine environments",
    ],
  },
  {
    title: "Hospitality Venues & Restaurants",
    description:
      "Hotels, restaurants, rooftop bars, and lounges that need a regular DJ presence. YAMI provides in-house DJ solutions — weekly, biweekly, or monthly residencies. Our team of DJs rotates or stays dedicated based on your preference, each one familiar with your space and your clientele.",
    benefits: [
      "Residency pricing well below per-event rates",
      "Dedicated or rotating DJs who know your venue",
      "Full team for scheduling flexibility and backup",
      "Sound equipment can stay on-site",
      "Seamless integration with your operations",
    ],
  },
  {
    title: "Wedding Planners & Event Coordinators",
    description:
      "If you organize weddings or private events professionally, partner with YAMI for a reliable DJ source. Your clients get a premium experience from our team of DJs, you earn a 15% referral commission on every booking, and you never have to worry about the music falling through — even with multiple events on the same day.",
    benefits: [
      "15% referral commission per booking",
      "Multiple DJs available for same-day events",
      "Custom remixes for each couple or event",
      "Full equipment provided — one less vendor to coordinate",
      "Bilingual sets for diverse guest lists",
    ],
  },
  {
    title: "Property Managers & Rental Companies",
    description:
      "Manage vacation rentals, event spaces, or luxury properties? Offer your clients an in-house DJ as part of the experience. YAMI provides a full team of professional DJs for property managers who want to add entertainment to their offering — every weekend, every season.",
    benefits: [
      "Add-on entertainment for your rental listings",
      "Turnkey DJ service — no coordination needed",
      "Full DJ team to cover high-demand periods",
      "Equipment and setup fully handled",
      "Volume pricing for recurring bookings",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function ProgramsPage() {
  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="px-6 pb-12 pt-16 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
            Referrals &amp; Programs
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-brand-cream sm:text-5xl">
            Work with YAMI long-term
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-base">
            Referral commissions, multi-event discounts, and dedicated programs
            for yacht owners, hospitality venues, wedding planners, and rental
            companies. The more you work with YAMI, the more you save — and the
            better the experience gets.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  REFERRAL PROGRAM                                            */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left — info */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
                Referral Program
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-brand-cream sm:text-4xl">
                Earn 15% on every referral
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-brand-cream/75 sm:text-base">
                <p>
                  Know someone who needs a DJ for their event? Refer them to
                  YAMI and earn a 15% commission on the total booking value.
                  No cap, no limits, no fine print.
                </p>
                <p>
                  The person you refer gets the same premium experience — full
                  equipment, custom remixes, professional service. You get paid
                  for making the connection. Commissions are paid after the event
                  is completed.
                </p>
                <p>
                  This is open to anyone: past clients, venue managers, event
                  planners, friends, anyone. If the booking happens because of
                  you, you earn.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-8 inline-block rounded bg-brand-gold px-8 py-3 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light"
              >
                Refer a Client
              </Link>
            </div>

            {/* Right — how it works */}
            <div className="flex flex-col justify-center">
              <div className="rounded-lg border border-brand-gold/20 bg-brand-charcoal p-6 sm:p-8">
                <h3 className="mb-6 text-base font-semibold text-brand-cream">
                  How the referral works
                </h3>
                <div className="space-y-6">
                  {[
                    {
                      step: "01",
                      title: "You refer someone",
                      text: "Send them to YAMI via email, DM, or the contact form. Mention your name so we can track it.",
                    },
                    {
                      step: "02",
                      title: "They book an event",
                      text: "YAMI handles the consultation, quote, and booking directly with the client.",
                    },
                    {
                      step: "03",
                      title: "Event happens",
                      text: "YAMI delivers the full experience — music, equipment, setup, everything.",
                    },
                    {
                      step: "04",
                      title: "You get paid",
                      text: "15% of the total booking value is paid to you after the event is completed.",
                    },
                  ].map(({ step, title, text }) => (
                    <div key={step} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-gold text-xs font-bold text-brand-gold">
                        {step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-brand-cream">
                          {title}
                        </p>
                        <p className="mt-1 text-sm text-brand-cream/60">
                          {text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  MULTI-EVENT DISCOUNTS                                       */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Multi-Event Packages
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              Book more, save more
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-brand-muted">
              Planning multiple events? Lock in a discount. The more you book,
              the better the rate. All events get the same full-service
              treatment.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {MULTI_EVENT_TIERS.map(
              ({ events, discount, description, highlight }) => (
                <div
                  key={events}
                  className={`relative rounded-lg border p-6 transition-colors sm:p-8 ${
                    highlight
                      ? "border-brand-gold bg-brand-dark"
                      : "border-brand-border bg-brand-dark hover:border-brand-gold/40"
                  }`}
                >
                  {highlight && (
                    <span className="absolute -top-3 left-6 rounded-full bg-brand-gold px-3 py-1 text-xs font-semibold text-brand-black">
                      Most Popular
                    </span>
                  )}
                  <p className="text-3xl font-bold text-brand-gold">
                    {discount}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-brand-cream">
                    {events}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-brand-cream/65">
                    {description}
                  </p>
                </div>
              )
            )}
          </div>

          <p className="mt-8 text-center text-xs text-brand-muted">
            Discounts apply to the combined total of all booked events.
            Events do not need to happen on the same date.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  INDUSTRY PROGRAMS                                           */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Industry Partnerships
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              In-house DJ for your business
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-brand-muted">
              YAMI operates with a curated roster of professional DJs — each
              trained to the same standard, using the same professional-grade
              equipment, and held to the same level of quality. For businesses
              and venues that need consistent coverage, we provide full
              scheduling flexibility so your calendar is always covered.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {INDUSTRY_PROGRAMS.map(({ title, description, benefits }) => (
              <article
                key={title}
                className="rounded-lg border border-brand-border bg-brand-charcoal p-6 transition-colors hover:border-brand-gold/40 sm:p-8"
              >
                <h3 className="text-lg font-semibold text-brand-cream">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-cream/60">
                  {description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-brand-border pt-5">
                  {benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-sm text-brand-cream/70"
                    >
                      <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold/60" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA                                                         */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-cream sm:text-4xl">
            Ready to partner up?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
            Whether you want to refer a single client, book multiple events at a
            discount, or set up an in-house DJ arrangement for your business —
            reach out to start the conversation.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="rounded bg-brand-gold px-10 py-3.5 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light"
            >
              Get in Touch
            </Link>
            <a
              href="https://www.instagram.com/yami_djs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-brand-border px-10 py-3.5 text-sm tracking-wide text-brand-muted transition-colors hover:border-brand-gold hover:text-brand-cream"
            >
              DM on Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
