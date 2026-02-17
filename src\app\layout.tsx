import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/* ------------------------------------------------------------------ */
/*  Global SEO metadata                                               */
/* ------------------------------------------------------------------ */
export const metadata: Metadata = {
  metadataBase: new URL("https://yamidj.com"),
  title: {
    default: "YAMI — DJ & Event Producer in Miami, FL",
    template: "%s | YAMI DJ Miami",
  },
  description:
    "YAMI is a professional open-format DJ and event producer in Miami. Over 8 years of experience providing premium sound for private events, boat parties, corporate functions, weddings, and festivals across South Florida. Full sound equipment included.",
  keywords: [
    "DJ Miami",
    "hire DJ Miami",
    "private event DJ Miami",
    "boat party DJ Miami",
    "wedding DJ Miami",
    "corporate event DJ Miami",
    "sound equipment rental Miami",
    "Latin DJ Miami",
    "open format DJ Miami",
    "festival DJ South Florida",
    "DJ for hire Miami",
    "professional DJ Miami",
    "DJ with sound equipment Miami",
    "party DJ Miami",
    "event producer Miami",
    "boat show DJ",
    "graduation DJ Miami",
    "dinner party DJ Miami",
    "DJ near me Miami",
    "premium DJ services Miami",
  ],
  authors: [{ name: "YAMI DJ" }],
  creator: "YAMI DJ",
  publisher: "YAMI DJ",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yamidj.com",
    siteName: "YAMI DJ Miami",
    title: "YAMI — DJ & Event Producer in Miami, FL",
    description:
      "Professional open-format DJ based in Miami. 8+ years performing at private events, boat parties, corporate functions, and festivals. Full premium sound equipment provided.",
  },
  twitter: {
    card: "summary_large_image",
    title: "YAMI — DJ & Event Producer in Miami, FL",
    description:
      "Professional open-format DJ based in Miami. 8+ years performing at private events, boat parties, corporate functions, and festivals.",
  },
  alternates: {
    canonical: "https://yamidj.com",
  },
};

/* ------------------------------------------------------------------ */
/*  JSON-LD Structured Data — Local Business                          */
/* ------------------------------------------------------------------ */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "YAMI DJ & Event Producer",
  description:
    "Professional open-format DJ and event producer in Miami, FL. Over 8 years of experience providing premium sound for private events, boat parties, corporate functions, weddings, and festivals across South Florida.",
  url: "https://yamidj.com",
  telephone: "",
  email: "YAMILYAMIL10@HOTMAIL.COM",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Miami",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: [
    {
      "@type": "City",
      name: "Miami",
    },
    {
      "@type": "State",
      name: "Florida",
    },
  ],
  sameAs: ["https://www.instagram.com/yami_djs"],
  priceRange: "$$$",
  knowsAbout: [
    "DJ Services",
    "Event Production",
    "Sound Equipment",
    "Private Events",
    "Boat Parties",
    "Corporate Events",
    "Weddings",
    "Festivals",
  ],
};

/* ------------------------------------------------------------------ */
/*  Root Layout                                                       */
/* ------------------------------------------------------------------ */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <Navbar />
        <main className="flex-1 pt-[73px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
