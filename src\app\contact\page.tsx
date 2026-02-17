import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Services & Booking",
  description:
    "Book YAMI — professional DJ and event producer in Miami. DJ services, sound equipment rental, and full event production for private events, boat parties, corporate functions, and weddings. Premium Pioneer CDJ setup included.",
  alternates: { canonical: "https://yamidj.com/contact" },
};

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
const SERVICES = [
  {
    title: "DJ Performance",
    price: "From $400/hr",
    points: [
      "Open-format live mixing — any genre, any crowd",
      "Custom remixes, song remakes, and original production",
      "Bilingual sets (English & Spanish)",
      "Pre-event consultation — plan every detail together",
      "Recreate viral tracks, YouTube shorts, or any song on request",
    ],
  },
  {
    title: "Sound & Lighting Equipment",
    price: "Included or standalone rental",
    points: [
      "Pioneer XDJ-RX3 DJ controller",
      "2× EV EKX 12P speakers + 2× QSC KW181 subwoofers",
      "QSC K8.2 booth monitor + 2× microphones",
      "2× LED moving headlights, custom DJ booth, tripods",
    ],
  },
  {
    title: "Event Production",
    price: "Custom quote",
    points: [
      "End-to-end music direction for your event",
      "Ceremony, cocktail, dinner, and party transitions",
      "Coordination with event planners and venue staff",
      "Setup, soundcheck, and teardown handled",
    ],
  },
];

const EQUIPMENT = [
  { item: "1× Pioneer XDJ-RX3", detail: "All-in-one standalone DJ controller" },
  { item: "2× EV EKX 12P", detail: "Professional 12-inch active speakers" },
  { item: "2× QSC KW181", detail: "18-inch powered subwoofers" },
  { item: "1× QSC K8.2", detail: "Active speaker — booth monitor or zone fill" },
  { item: "2× LED Moving Headlights", detail: "Programmable stage lighting" },
  { item: "1× Custom DJ Booth", detail: "Clean, professional front-of-house look" },
  { item: "3× Tripods + 2× Poles", detail: "Speaker and light rigging" },
  { item: "2× Microphones", detail: "For speeches, toasts, and announcements" },
  { item: "1× Computer", detail: "Backup system and live remix production" },
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function ContactPage() {
  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="px-6 pb-12 pt-16 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
            Services &amp; Booking
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-brand-cream sm:text-5xl">
            How it works
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-muted sm:text-base">
            YAMI and our team of professional DJs provide DJ services,
            professional sound and lighting equipment, and full event music
            direction. Everything you need — from consultation to teardown.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SERVICES                                                    */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-3">
            {SERVICES.map(({ title, price, points }) => (
              <article
                key={title}
                className="flex flex-col rounded-lg border border-brand-border bg-brand-charcoal p-6 transition-colors hover:border-brand-gold/40 sm:p-8"
              >
                <h2 className="text-xl font-semibold text-brand-cream">
                  {title}
                </h2>
                <p className="mt-1 text-sm font-medium text-brand-gold">
                  {price}
                </p>
                <ul className="mt-5 flex-1 space-y-3">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-brand-cream/70"
                    >
                      <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold/60" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  EQUIPMENT / TECHNICAL RIDER                                 */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Technical Rider
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              Equipment provided
            </h2>
            <p className="mt-3 max-w-lg text-sm text-brand-muted">
              YAMI brings a complete, professional-grade sound and lighting
              setup to every booking. No third-party rentals required. Setup
              and breakdown fully included.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-brand-border bg-brand-border sm:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT.map(({ item, detail }) => (
              <div
                key={item}
                className="bg-brand-dark p-5 transition-colors hover:bg-brand-charcoal"
              >
                <p className="text-sm font-semibold text-brand-cream">{item}</p>
                <p className="mt-1 text-xs text-brand-muted">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  BOOKING PROCESS                                             */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Process
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              From inquiry to event day
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Reach out",
                text: "Fill out the form below or send a DM. Include your event date, type, and location.",
              },
              {
                step: "02",
                title: "Consultation",
                text: "We discuss your event in detail — music preferences, schedule, vibe, and any special requests.",
              },
              {
                step: "03",
                title: "Confirmation",
                text: "Once aligned, a deposit secures your date. Full itinerary and equipment plan confirmed.",
              },
              {
                step: "04",
                title: "Event day",
                text: "YAMI arrives with full setup, handles soundcheck, and delivers from first song to last.",
              },
            ].map(({ step, title, text }) => (
              <div key={step} className="text-center sm:text-left">
                <p className="text-2xl font-bold text-brand-gold">{step}</p>
                <h3 className="mt-2 text-base font-semibold text-brand-cream">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CONTACT FORM                                                */}
      {/* ============================================================ */}
      <section
        id="booking-form"
        className="border-t border-brand-border px-6 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Left info */}
            <div className="lg:col-span-2">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
                Contact
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
                Book YAMI
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                Fill out the form to start the conversation. You can also reach
                out directly via email or Instagram.
              </p>

              <div className="mt-8 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
                    Email
                  </p>
                  <a
                    href="mailto:YAMILYAMIL10@HOTMAIL.COM"
                    className="mt-1 block text-sm text-brand-cream transition-colors hover:text-brand-gold"
                  >
                    yamilyamil10@hotmail.com
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
                    Instagram
                  </p>
                  <a
                    href="https://www.instagram.com/yami_djs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-brand-cream transition-colors hover:text-brand-gold"
                  >
                    @yami_djs
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
                    Based In
                  </p>
                  <p className="mt-1 text-sm text-brand-cream">
                    Miami, FL — available across South Florida
                  </p>
                </div>
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
