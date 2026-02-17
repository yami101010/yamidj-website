import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "YAMI — DJ & Event Producer in Miami, FL",
  description:
    "YAMI is a professional open-format DJ based in Miami with 8+ years of experience. Hire YAMI for private events, boat parties, corporate functions, weddings, and festivals across South Florida. Premium sound equipment provided.",
  alternates: { canonical: "https://yamidj.com" },
};

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
const STATS = [
  { value: "8+", label: "Years of Experience" },
  { value: "Open Format", label: "Any Genre, Any Crowd" },
  { value: "Team of DJs", label: "Multiple DJs Available" },
  { value: "Full Setup", label: "Premium Sound & Lighting" },
];

const VENUES = {
  "Private Events": [
    "JW Marriott Marquis",
    "Hollywood Beach Marriott",
    "Ft. Lauderdale International Boat Show",
    "Miami International Boat Show",
    "Santander Bank Corporate Event",
    "Barry University Doctorate Graduation Gala",
  ],
  Clubs: ["El Patio", "La Otra", "Electric Lady"],
  Restaurants: ["Maple & Ash", "The Amalfi Llama", "UMA Cantina"],
  "Dinner Parties": ["Habibi Miami", "La Ferneteria", "Casa Matilda"],
};

const GENRES = [
  "Reggaeton",
  "Salsa",
  "Merengue",
  "Bachata",
  "House",
  "Afro House",
  "Disco House",
  "Tech House",
  "Hip Hop",
  "Funk",
  "Groove",
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function HomePage() {
  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-6 text-center">
        {/* Hero background image */}
        <Image
          src="/photos/hero-bg.jpg"
          alt="YAMI performing at an event in Miami"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-brand-black/70" aria-hidden="true" />

        <div className="relative z-10">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-brand-cream/60">
            DJ &amp; Event Producer
          </p>

          {/* Logo as hero heading — hidden h1 retained for SEO */}
          <h1 className="sr-only">YAMI — DJ &amp; Event Producer in Miami, FL</h1>
          <Image
            src="/logo.png"
            alt="YAMI"
            width={480}
            height={160}
            className="mx-auto h-32 w-auto sm:h-44 md:h-56 lg:h-64"
            priority
          />

          <p className="mt-4 text-sm tracking-[0.2em] text-brand-cream/50">
            Miami, FL
          </p>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-brand-cream/80 sm:text-lg">
            Premium sound equipment. Personalized soundtracks and remixes.
            A team of professional DJs for private events, boat parties,
            corporate functions, and festivals across South Florida.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="rounded bg-brand-gold px-8 py-3 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light"
            >
              Book Your Event
            </Link>
            <Link
              href="/portfolio"
              className="rounded border border-brand-cream/20 px-8 py-3 text-sm tracking-wide text-brand-cream/70 transition-colors hover:border-brand-gold hover:text-brand-cream"
            >
              View Portfolio
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2" aria-hidden="true">
          <div className="h-8 w-px bg-gradient-to-b from-brand-cream/40 to-transparent" />
        </div>
      </section>

      {/* ============================================================ */}
      {/*  ABOUT                                                       */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text column */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              About
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-brand-cream sm:text-4xl">
              Rooted in Miami&#39;s music scene
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-brand-cream/75 sm:text-base">
              <p>
                Premium sound on every booking. Personalized soundtracks and
                remixes built around your event. Professional-grade sound
                equipment owned, maintained, and operated by our team.
              </p>
              <p>
                YAMI leads a team of professional DJs covering open-format sets
                across clubs, restaurants, boat shows, corporate galas, and
                private events throughout South Florida. Reggaeton, salsa,
                merengue, bachata, house, tech house, afro house, hip hop — the
                music matches the crowd, not a pre-set playlist.
              </p>
              <p>
                Every set is adapted live. A seated dinner for forty and a boat
                party for four hundred require different energy — our DJs read
                the room and adjust in real time.
              </p>
              <p>
                We also produce custom remixes, song remakes, and personalized
                tracks for your event. A song from a viral video you want
                recreated, a unique version of a track for a first dance, an
                original piece for a brand activation — we handle it in-studio
                ahead of time so it is ready on event day.
              </p>
              <p>
                All bookings include our own sound and lighting equipment:
                Pioneer XDJ-RX3, EV and QSC speaker systems with subwoofers,
                LED stage lighting, custom DJ booth, microphones, and full
                setup and breakdown. No third-party rentals, no extra vendors.
              </p>
            </div>
          </div>

          {/* Photo */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:aspect-auto">
            <Image
              src="/photos/club-crowd.png"
              alt="YAMI DJing at a packed Miami venue with crowd and purple lighting"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={85}
            />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  STATS                                                       */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 sm:gap-12 lg:grid-cols-4">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold text-brand-gold sm:text-3xl">
                {value}
              </p>
              <p className="mt-1 text-xs tracking-wide text-brand-muted sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  GENRES                                                      */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
            Sound
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
            Open format, every time
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-brand-muted">
            Music selection tailored to your event. Not a pre-built playlist —
            a live, curated set that moves with the room.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {GENRES.map((genre) => (
              <span
                key={genre}
                className="rounded-full border border-brand-border px-4 py-2 text-xs tracking-wide text-brand-cream/70 transition-colors hover:border-brand-gold hover:text-brand-cream sm:text-sm"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  VENUES & EVENTS                                             */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Track Record
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              Select venues &amp; events
            </h2>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(VENUES).map(([category, items]) => (
              <div key={category}>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-muted">
                  {category}
                </h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-brand-border pl-3 text-sm text-brand-cream/80 transition-colors hover:border-brand-gold hover:text-brand-cream"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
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
            Let&#39;s make your event happen
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
            Available for private events, boat parties, corporate functions,
            weddings, festivals, and more across South Florida. Full sound
            equipment included with every booking.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded bg-brand-gold px-10 py-3.5 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
