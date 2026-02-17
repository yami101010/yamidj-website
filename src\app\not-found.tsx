import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl font-bold text-brand-gold">404</p>
      <h1 className="mt-4 text-2xl font-bold text-brand-cream">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-brand-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded bg-brand-gold px-8 py-3 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light"
      >
        Back to Home
      </Link>
    </section>
  );
}
