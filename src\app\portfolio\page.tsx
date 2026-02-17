import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse YAMI's portfolio of DJ performances and events in Miami. From boat parties and corporate galas to private celebrations and club residencies across South Florida.",
  alternates: { canonical: "https://yamidj.com/portfolio" },
};

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
const EVENT_CATEGORIES = [
  {
    title: "Boat Parties",
    description:
      "Full-day and sunset sets aboard yachts and charter boats across Miami and Ft. Lauderdale. Featured at the Ft. Lauderdale and Miami International Boat Shows.",
    tags: ["Yachts", "Charters", "Sunset Sets"],
  },
  {
    title: "Private Events",
    description:
      "Curated music for birthdays, anniversaries, engagement parties, and exclusive gatherings. Tailored playlists and live mixing that match the tone of your event.",
    tags: ["Birthdays", "Anniversaries", "Exclusive"],
  },
  {
    title: "Corporate Functions",
    description:
      "Professional sound and atmosphere for company events, product launches, and galas. Performed for Santander Bank and Barry University.",
    tags: ["Galas", "Launches", "Brand Events"],
  },
  {
    title: "Weddings",
    description:
      "Ceremony, cocktail hour, dinner, and reception — each moment with its own carefully selected soundtrack. Bilingual sets in English and Spanish.",
    tags: ["Ceremony", "Reception", "Cocktail Hour"],
  },
  {
    title: "Clubs & Residencies",
    description:
      "Recurring sets at established Miami venues. Resident experience at El Patio, La Otra, and Electric Lady. High-energy open-format and Latin sets.",
    tags: ["Nightlife", "Residencies", "Open Format"],
  },
  {
    title: "Dinner Parties & Restaurants",
    description:
      "Ambient and lounge sets for upscale dining experiences. Background music that enhances the atmosphere without overpowering conversation.",
    tags: ["Ambient", "Lounge", "Fine Dining"],
  },
];

const FEATURED_EVENTS = [
  {
    name: "Ft. Lauderdale International Boat Show",
    type: "Boat Party",
    detail: "Multi-day event — open-format sets across multiple yacht decks.",
  },
  {
    name: "Miami International Boat Show",
    type: "Boat Party",
    detail: "Featured DJ for private showings and after-hours events.",
  },
  {
    name: "Santander Bank Corporate Event",
    type: "Corporate",
    detail: "Formal gala environment — curated dinner and cocktail hour music.",
  },
  {
    name: "Barry University Doctorate Graduation Gala",
    type: "Private Event",
    detail: "Graduation celebration — mix of formal and high-energy sets.",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function PortfolioPage() {
  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="px-6 pb-12 pt-16 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
            Portfolio
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-brand-cream sm:text-5xl">
            Events &amp; performances
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-muted sm:text-base">
            A selection of the events, venues, and clients YAMI has worked with
            across Miami and South Florida.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  PHOTO GRID — Placeholder for real event photos              */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-brand-muted">
            Recent Work
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                src: "/photos/yacht-exterior.png",
                alt: "YAMI performing on a Pardo yacht at a boat show in South Florida",
                span: "sm:col-span-2 lg:col-span-2",
              },
              {
                src: "/photos/boat-show-night.png",
                alt: "YAMI DJing on a yacht at night with Pioneer CDJ setup",
                span: "",
              },
              {
                src: "/photos/formal-event.jpg",
                alt: "YAMI in formal attire DJing a private gala in Miami",
                span: "",
              },
              {
                src: "/photos/boat-show-day.png",
                alt: "YAMI performing a daytime set at the Miami Boat Show with ocean views",
                span: "sm:col-span-2 lg:col-span-2",
              },
            ].map(({ src, alt, span }) => (
              <div
                key={src}
                className={`relative aspect-[4/3] overflow-hidden rounded-lg ${span}`}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  sizes={
                    span
                      ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  quality={85}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  EVENT CATEGORIES                                            */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Specialties
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              What YAMI covers
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EVENT_CATEGORIES.map(({ title, description, tags }) => (
              <article
                key={title}
                className="group rounded-lg border border-brand-border bg-brand-charcoal p-6 transition-colors hover:border-brand-gold/40"
              >
                <h3 className="text-lg font-semibold tracking-tight text-brand-cream">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-cream/65">
                  {description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-brand-border px-3 py-1 text-xs text-brand-muted transition-colors group-hover:border-brand-gold/30 group-hover:text-brand-cream/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FEATURED EVENTS                                             */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Highlights
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              Notable bookings
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-brand-border bg-brand-border sm:grid-cols-2">
            {FEATURED_EVENTS.map(({ name, type, detail }) => (
              <div
                key={name}
                className="bg-brand-dark p-6 transition-colors hover:bg-brand-charcoal sm:p-8"
              >
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  {type}
                </p>
                <h3 className="text-lg font-semibold text-brand-cream">
                  {name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA                                                         */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
            Your event, your sound
          </h2>
          <p className="mt-4 text-sm text-brand-muted">
            Every event is different. Reach out to discuss what you need — from
            the music to the full sound setup.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded bg-brand-gold px-10 py-3.5 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light"
          >
            Request a Booking
          </Link>
        </div>
      </section>
    </>
  );
}
