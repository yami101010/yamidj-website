"use client";

import { useState, type FormEvent } from "react";

const EVENT_TYPES = [
  "Private Event",
  "Boat Party",
  "Corporate Function",
  "Wedding",
  "Festival",
  "Dinner Party",
  "Club / Venue",
  "Sound Equipment Rental",
  "Other",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const eventType = data.get("eventType") as string;
    const date = data.get("date") as string;
    const location = data.get("location") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(
      `Booking Inquiry — ${eventType} | ${name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nEvent Type: ${eventType}\nDate: ${date}\nLocation: ${location}\n\n${message}`
    );

    window.location.href = `mailto:YAMILYAMIL10@HOTMAIL.COM?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-brand-gold/30 bg-brand-charcoal p-8 text-center">
        <p className="text-lg font-semibold text-brand-cream">
          Your email client should have opened.
        </p>
        <p className="mt-2 text-sm text-brand-muted">
          If it did not open, email directly at{" "}
          <a
            href="mailto:YAMILYAMIL10@HOTMAIL.COM"
            className="text-brand-gold underline"
          >
            yamilyamil10@hotmail.com
          </a>{" "}
          or DM{" "}
          <a
            href="https://www.instagram.com/yami_djs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-gold underline"
          >
            @yami_djs
          </a>{" "}
          on Instagram.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm text-brand-muted underline transition-colors hover:text-brand-cream"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name & Email — side by side on desktop */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-muted"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full rounded border border-brand-border bg-brand-charcoal px-4 py-3 text-sm text-brand-cream placeholder:text-brand-muted/50 focus:border-brand-gold focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-muted"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="your@email.com"
            className="w-full rounded border border-brand-border bg-brand-charcoal px-4 py-3 text-sm text-brand-cream placeholder:text-brand-muted/50 focus:border-brand-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Event Type */}
      <div>
        <label
          htmlFor="eventType"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-muted"
        >
          Event Type
        </label>
        <select
          id="eventType"
          name="eventType"
          required
          defaultValue=""
          className="w-full rounded border border-brand-border bg-brand-charcoal px-4 py-3 text-sm text-brand-cream focus:border-brand-gold focus:outline-none"
        >
          <option value="" disabled>
            Select event type
          </option>
          {EVENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Date & Location */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="date"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-muted"
          >
            Event Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            className="w-full rounded border border-brand-border bg-brand-charcoal px-4 py-3 text-sm text-brand-cream focus:border-brand-gold focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="location"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-muted"
          >
            Venue / Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="Miami Beach, yacht, private residence…"
            className="w-full rounded border border-brand-border bg-brand-charcoal px-4 py-3 text-sm text-brand-cream placeholder:text-brand-muted/50 focus:border-brand-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-muted"
        >
          Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your event — guest count, duration, music preferences, any specifics."
          className="w-full resize-y rounded border border-brand-border bg-brand-charcoal px-4 py-3 text-sm text-brand-cream placeholder:text-brand-muted/50 focus:border-brand-gold focus:outline-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded bg-brand-gold px-8 py-3.5 text-sm font-semibold tracking-wide text-brand-black transition-colors hover:bg-brand-gold-light sm:w-auto"
      >
        Send Booking Inquiry
      </button>
    </form>
  );
}
