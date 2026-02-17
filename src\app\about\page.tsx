import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About YAMI",
  description:
    "Meet YAMI — a charismatic, professional open-format DJ based in Miami with 8+ years of experience. Custom remixes, bilingual sets, and an energy that turns every event into something people remember.",
  alternates: { canonical: "https://yamidj.com/about" },
};

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
const TIMELINE = [
  {
    period: "The Beginning",
    text: "YAMI started mixing in his teens, driven by a genuine love for music that went beyond just listening. What began as bedroom practice sessions quickly turned into a real skill — learning beat matching, phrasing, and how to construct a set that tells a story.",
  },
  {
    period: "Building the Craft",
    text: "Studying music formally gave YAMI the technical foundation that separates a hobbyist from a professional. Understanding music theory, sound engineering, and production made it possible to not just play tracks, but to remix and rework them into something new.",
  },
  {
    period: "Miami & Beyond",
    text: "Residencies at El Patio, La Otra, and Electric Lady. Private events at the JW Marriott Marquis and Hollywood Beach Marriott. Boat shows in Miami and Ft. Lauderdale. Corporate galas for Santander Bank. Performances in Spain and Argentina. Over eight years, the range of events kept expanding — and so did the reputation.",
  },
  {
    period: "Today",
    text: "Now leading a team of professional DJs focused on private events, boat parties, corporate functions, and festivals across South Florida. YAMI is the creative director and lead DJ, backed by a curated roster of talent trained to the same standard. Every booking comes with the full package: a dedicated DJ who genuinely cares about your event, professional-grade sound and lighting equipment, and the ability to create custom remixes that make the night yours.",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function AboutPage() {
  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative px-6 pb-16 pt-16 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Text */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
                About
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-brand-cream sm:text-5xl">
                The person behind the decks
              </h1>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-brand-cream/75 sm:text-base">
                <p>
                  With over 8 years of musical experience, YAMI is a versatile
                  open-format DJ based in Miami, Florida. His dynamic repertoire
                  covers enriched Latin genres from Reggaeton, Salsa, Merengue,
                  and Bachata, to electrifying rhythms of House, Afro House,
                  Disco House, and Tech House, as well as Hip Hop, Funk, Groove,
                  among others.
                </p>
                <p>
                  As a residential DJ in Miami, YAMI is known throughout the
                  city, ranging from locations around all of South Florida, as
                  well as other countries such as Spain and Argentina.
                </p>
              </div>
            </div>

            {/* Photo */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:aspect-auto">
              <Image
                src="/photos/boat-show-night.png"
                alt="YAMI performing on a yacht at night in Miami"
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
      {/*  WHAT YOU GET                                                */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Why Choose YAMI?
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              Why Choose YAMI?
            </h2>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm leading-relaxed text-brand-cream/75 sm:text-base">
              YAMI excels in providing an astonishing atmosphere at all events.
              With the use of his experience and degree, YAMI blends a diverse
              musical style helping create an experience like no other for his
              crowd. Equipped with state-of-the-art gear, he ensures high-quality
              sound at every event.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CUSTOM REMIXES — Feature Highlight                          */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Photo */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:aspect-auto">
            <Image
              src="/photos/formal-event.jpg"
              alt="YAMI in a suit performing at a formal event"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={85}
            />
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Exclusive Feature
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-brand-cream sm:text-4xl">
              Personalized music, produced for your event
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-brand-cream/75 sm:text-base">
              <p>
                Most DJs play tracks. YAMI creates them. This is the part of the
                experience that no other DJ in Miami can offer at this level.
              </p>
              <p>
                <strong className="text-brand-cream">Custom remixes</strong> — want
                a unique version of your favorite song for a special moment? YAMI
                produces it from scratch in the studio. Not a pre-downloaded edit
                from the internet. A one-of-a-kind remix made specifically for you.
              </p>
              <p>
                <strong className="text-brand-cream">Song remakes</strong> — heard
                a track on a YouTube short, a viral reel, or a TikTok that you
                cannot find anywhere? YAMI can recreate it, produce a full version,
                and drop it live at your event. If you can hum it, he can build it.
              </p>
              <p>
                <strong className="text-brand-cream">Full song production</strong> — need
                an original track or a personalized song for a proposal, a brand
                event, or a celebration? YAMI writes and produces it in-studio,
                ready to premiere at your event.
              </p>
              <p>
                Everything is planned ahead of time. You sit down together, talk
                through what you want, and YAMI handles the rest. By event day,
                the music is ready — personalized, polished, and exclusive to you.
                This is not an upsell. It is part of what makes the experience different.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-block w-fit rounded bg-brand-gold px-8 py-3 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light"
            >
              Request Custom Music
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  JOURNEY                                                     */}
      {/* ============================================================ */}
      <section className="border-t border-brand-border bg-brand-dark px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Journey
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
              How it started, where it&#39;s going
            </h2>
          </div>

          <div className="space-y-10">
            {TIMELINE.map(({ period, text }, i) => (
              <div key={period} className="flex gap-6">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-gold text-xs font-bold text-brand-gold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  {i < TIMELINE.length - 1 && (
                    <div className="mt-2 w-px flex-1 bg-brand-border" />
                  )}
                </div>
                {/* Content */}
                <div className="pb-2">
                  <h3 className="text-base font-semibold text-brand-cream">
                    {period}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-cream/65">
                    {text}
                  </p>
                </div>
              </div>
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
            Ready to work together?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
            Whether you need a DJ for your next private event, a custom remix
            for a special moment, or a full sound setup for a large-scale
            production — let&#39;s talk.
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
