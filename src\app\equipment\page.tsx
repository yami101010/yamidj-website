import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Equipment",
  description:
    "Professional DJ and sound equipment provided by YAMI for events in Miami. EV & QSC speaker systems, Pioneer XDJ-RX3, LED lighting, custom DJ booth, subwoofers, and microphones. Full setup and breakdown included with every booking.",
  alternates: { canonical: "https://yamidj.com/equipment" },
};

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
const MAIN_GEAR = [
  {
    name: "EV EKX 12P Active Speakers",
    quantity: "2×",
    category: "Speakers",
    description:
      "Professional-grade 12-inch powered speakers from Electro-Voice. Deliver clear, powerful sound across the full frequency range. Positioned and angled based on your venue layout for even coverage.",
    specs: [
      "1500W Class-D powered",
      "12-inch woofer + HF compression driver",
      "QuickSmartDSP onboard processing",
      "Versatile pole-mount or floor positioning",
    ],
  },
  {
    name: "QSC KW181 Active Subwoofers",
    quantity: "2×",
    category: "Subwoofers",
    description:
      "Deep, punchy bass that you feel. These 18-inch powered subs fill out the low end for any event — from a boat party to a large outdoor stage. Clean sub-bass without muddiness or distortion.",
    specs: [
      "1000W Class-D amplifier",
      "18-inch long-excursion woofer",
      "Integrated DSP with presets",
      "Cardioid deployment capable",
    ],
  },
  {
    name: "QSC K8.2 Active Speaker",
    quantity: "1×",
    category: "Fill / Monitor",
    description:
      "Compact 8-inch powered speaker used as a DJ booth monitor or a fill speaker for zones that need extra coverage. Same QSC quality in a smaller, versatile enclosure.",
    specs: [
      "2000W Class-D powered",
      "8-inch woofer + 1.4-inch HF driver",
      "Intrinsic Correction DSP",
      "Booth monitor or zone fill use",
    ],
  },
  {
    name: "Pioneer XDJ-RX3",
    quantity: "1×",
    category: "DJ Controller",
    description:
      "All-in-one standalone DJ system. Two-channel controller with a 10.1-inch touchscreen, built-in effects, and full rekordbox integration. Professional-grade performance in a single unit.",
    specs: [
      "10.1-inch full-color touchscreen",
      "2-channel all-in-one system",
      "rekordbox & Serato DJ Pro compatible",
      "Beat FX and Sound Color FX built in",
    ],
  },
  {
    name: "LED Stage Moving Headlights",
    quantity: "2×",
    category: "Lighting",
    description:
      "Professional moving-head LED lights that add atmosphere and visual energy to your event. Programmable colors, patterns, and movement synced to the music.",
    specs: [
      "Full RGB color mixing",
      "Pan/tilt motorized movement",
      "Multiple beam patterns",
      "DMX controllable or auto mode",
    ],
  },
  {
    name: "Custom Made DJ Booth",
    quantity: "1×",
    category: "Booth",
    description:
      "A clean, professional DJ booth custom-built for YAMI. Provides a polished stage presence at any event — no exposed cables, no messy table setup. Everything looks intentional.",
    specs: [
      "Custom design and finish",
      "Integrated cable management",
      "Portable and event-ready",
      "Professional front-of-house appearance",
    ],
  },
  {
    name: "Tripods & Mounting Poles",
    quantity: "3 + 2",
    category: "Rigging",
    description:
      "Three speaker tripods and two mounting poles for proper speaker and light positioning. Every piece of gear is placed at the right height and angle for optimal sound and light coverage.",
    specs: [
      "3× heavy-duty speaker tripods",
      "2× mounting poles for lighting",
      "Adjustable height",
      "Stable on any surface",
    ],
  },
  {
    name: "Microphones",
    quantity: "2×",
    category: "Microphones",
    description:
      "Two professional microphones included for speeches, toasts, announcements, or MC duties. Wireless or wired options available depending on the event needs.",
    specs: [
      "Clear vocal reproduction",
      "Wireless option available",
      "Ideal for toasts and announcements",
      "Included with every booking",
    ],
  },
  {
    name: "Computer",
    quantity: "1×",
    category: "Backup / Production",
    description:
      "Dedicated laptop running the full music library and production software. Serves as a backup system and enables real-time custom edits, mashups, and remixes during the set.",
    specs: [
      "Full music library loaded",
      "Production software ready",
      "Backup system for redundancy",
      "Real-time remix capability",
    ],
  },
];

const SETUP_TYPES = [
  {
    name: "Full Production Setup",
    description:
      "The complete rig: XDJ-RX3, dual EV speakers, dual QSC subwoofers, QSC booth monitor, LED moving headlights, custom DJ booth, tripods, mics, and laptop. Setup and breakdown fully handled.",
    ideal: "Boat parties, festivals, large private events, corporate galas, weddings",
  },
  {
    name: "Compact Setup",
    description:
      "XDJ-RX3 with EV speakers — no subs, no lighting rig. Same clean sound in a smaller footprint for venues where space or volume is a factor.",
    ideal: "Yachts, restaurants, intimate dinners, cocktail hours",
  },
  {
    name: "Equipment Rental Only",
    description:
      "Need the gear without the DJ? YAMI rents out professional sound and lighting equipment for events, productions, or other DJs who need a reliable setup.",
    ideal: "Self-DJed events, other DJs, production houses, venues",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function EquipmentPage() {
  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative px-6 pb-16 pt-16 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
                Equipment
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-brand-cream sm:text-5xl">
                Professional sound, every time
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                Every booking comes with a complete, professional-grade sound
                and lighting setup. No third-party rentals, no coordinating with
                separate vendors. YAMI owns the gear, maintains it, and brings
                it ready to perform. Setup and breakdown included.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                The equipment is also available for standalone rental if you need
                the gear without the DJ.
              </p>
            </div>

            {/* Photo — centered on the DJ and equipment */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
              <Image
                src="/photos/boat-show-day.png"
                alt="YAMI at the controls with Pioneer DJ setup and professional sound equipment"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={85}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHAT'S INCLUDED — Quick summary                             */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-lg border border-brand-gold/20 bg-brand-dark p-6 sm:p-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Included With Every Booking
            </p>
            <div className="grid gap-3 text-sm text-brand-cream/80 sm:grid-cols-2 lg:grid-cols-3">
              <p>2× EV EKX 12P Active Speakers</p>
              <p>2× QSC KW181 Active Subwoofers</p>
              <p>1× QSC K8.2 Active Speaker</p>
              <p>1× Pioneer XDJ-RX3 Controller</p>
              <p>2× LED Stage Moving Headlights</p>
              <p>1× Custom Made DJ Booth</p>
              <p>3× Tripods + 2× Mounting Poles</p>
              <p>2× Microphones</p>
              <p>1× Computer (backup + production)</p>
            </div>
            <p className="mt-4 text-xs text-brand-muted">
              Setup and breakdown time fully included — arrive, perform, done.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  GEAR LIST — Detailed                                        */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Gear Details
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              Every piece, explained
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MAIN_GEAR.map(({ name, quantity, category, description, specs }) => (
              <article
                key={name}
                className="group flex flex-col rounded-lg border border-brand-border bg-brand-charcoal p-6 transition-colors hover:border-brand-gold/40 sm:p-8"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full border border-brand-border px-3 py-1 text-xs text-brand-muted transition-colors group-hover:border-brand-gold/30 group-hover:text-brand-cream/70">
                    {category}
                  </span>
                  <span className="text-sm font-bold text-brand-gold">
                    {quantity}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-brand-cream">
                  {name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-cream/60">
                  {description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-brand-border pt-5">
                  {specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2 text-xs text-brand-cream/50"
                    >
                      <span className="mt-1 block h-1 w-1 shrink-0 rounded-full bg-brand-gold/50" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SETUP TYPES                                                 */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Configurations
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              Three setup options
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-brand-muted">
              The setup is matched to your event. Tell YAMI the venue, the guest
              count, and the vibe — the right configuration follows.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {SETUP_TYPES.map(({ name, description, ideal }) => (
              <div
                key={name}
                className="rounded-lg border border-brand-border bg-brand-dark p-6 transition-colors hover:border-brand-gold/40 sm:p-8"
              >
                <h3 className="text-lg font-semibold text-brand-cream">
                  {name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-cream/65">
                  {description}
                </p>
                <div className="mt-5 border-t border-brand-border pt-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
                    Ideal for
                  </p>
                  <p className="mt-1 text-sm text-brand-cream/70">{ideal}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA                                                         */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-cream sm:text-4xl">
            Need the setup for your event?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
            Book YAMI with the full sound and lighting package, or rent the
            equipment standalone. Either way, it arrives ready to perform.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded bg-brand-gold px-10 py-3.5 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light"
          >
            Get a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
