# YAMI DJ Website — Full Instructions

This document covers everything you need to install, run, customize, deploy, and maintain this website.

---

## Table of Contents

1. [Installation & Setup](#1-installation--setup)
2. [Running the Website Locally](#2-running-the-website-locally)
3. [Deploying to Vercel (Production)](#3-deploying-to-vercel-production)
4. [Connecting a Custom Domain](#4-connecting-a-custom-domain)
5. [Changing the Email Address](#5-changing-the-email-address)
6. [Changing Social Media Links](#6-changing-social-media-links)
7. [Changing the Domain in SEO Metadata](#7-changing-the-domain-in-seo-metadata)
8. [Changing Photos & Logo](#8-changing-photos--logo)
9. [Editing Page Content (Text, Venues, Equipment, etc.)](#9-editing-page-content)
10. [Connecting a Booking Calendar / Agenda](#10-connecting-a-booking-calendar--agenda)
11. [Connecting a Form Backend (Email Notifications)](#11-connecting-a-form-backend-email-notifications)
12. [Project File Structure](#12-project-file-structure)
13. [Updating Dependencies](#13-updating-dependencies)

---

## 1. Installation & Setup

**Requirements:**
- Node.js 18 or later (download from https://nodejs.org)
- npm (comes with Node.js)
- A code editor (VS Code / Cursor recommended)

**Steps:**

```bash
# 1. Open a terminal in the project folder
cd "C:\Users\conta\OneDrive\Documents\Yamil"

# 2. Install all dependencies
npm install

# 3. Verify it works
npm run build
```

If the build succeeds with no errors, you are ready.

---

## 2. Running the Website Locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser. The site will auto-refresh when you save any file.

To stop the server, press `Ctrl + C` in the terminal.

---

## 3. Deploying to Vercel (Production)

**First time:**

1. Create a free account at https://vercel.com
2. Install Git if you do not have it: https://git-scm.com/downloads
3. Push your project to GitHub:

```bash
# In the project folder:
git init
git add .
git commit -m "Initial commit"
```

4. Create a repository on https://github.com/new (name it `yamidj` or similar)
5. Follow GitHub's instructions to push your existing repo
6. Go to https://vercel.com/new, import your GitHub repo
7. Click **Deploy** — Vercel handles everything automatically

**After that:** every time you push to GitHub, Vercel auto-deploys the new version.

---

## 4. Connecting a Custom Domain

Once deployed on Vercel:

1. Go to your project on https://vercel.com
2. Click **Settings** → **Domains**
3. Type your domain (e.g. `yamidj.com`) and click **Add**
4. Vercel will give you DNS records to add at your domain registrar (GoDaddy, Namecheap, Google Domains, etc.)
5. Add those DNS records at your registrar
6. Wait 5–30 minutes for DNS to propagate
7. Vercel automatically provisions an SSL certificate (https)

**After connecting the domain**, update the domain in your code (see section 7 below).

---

## 5. Changing the Email Address

The email `YAMILYAMIL10@HOTMAIL.COM` appears in these files. Change it in ALL of them:

### File: `src/app/layout.tsx`
Line 91 — JSON-LD structured data:
```
email: "YAMILYAMIL10@HOTMAIL.COM",
```
Change to your new email.

### File: `src/components/Footer.tsx`
Line 93 — the `mailto:` link:
```
href="mailto:YAMILYAMIL10@HOTMAIL.COM"
```
Line 96 — the visible text:
```
yamilyamil10@hotmail.com
```
Change both to your new email.

### File: `src/components/ContactForm.tsx`
Line 33 — the form submission mailto:
```
window.location.href = `mailto:YAMILYAMIL10@HOTMAIL.COM?subject=...`
```
Change to your new email.

Line 46 — the fallback link:
```
href="mailto:YAMILYAMIL10@HOTMAIL.COM"
```
Change to your new email.

### File: `src/app/contact/page.tsx`
Line 239 — the contact section mailto:
```
href="mailto:YAMILYAMIL10@HOTMAIL.COM"
```
Change to your new email.

**Quick way:** Search the entire project for `YAMILYAMIL10@HOTMAIL.COM` and replace all occurrences with your new email.

---

## 6. Changing Social Media Links

The Instagram link `https://www.instagram.com/yami_djs` appears in:

### File: `src/app/layout.tsx`
Line 108 — JSON-LD structured data:
```
sameAs: ["https://www.instagram.com/yami_djs"],
```

### File: `src/components/Footer.tsx`
Line 101 — the footer Instagram link:
```
href="https://www.instagram.com/yami_djs"
```

### File: `src/app/contact/page.tsx`
Line 250 — the contact page Instagram link:
```
href="https://www.instagram.com/yami_djs"
```

### File: `src/components/ContactForm.tsx`
Line 52 — the form fallback Instagram link:
```
href="https://www.instagram.com/yami_djs"
```

### File: `src/app/programs/page.tsx`
Near the bottom — the CTA Instagram DM link:
```
href="https://www.instagram.com/yami_djs"
```

**To add more social links** (TikTok, YouTube, Facebook, etc.):
- Add them to the `sameAs` array in `src/app/layout.tsx` (for SEO)
- Add new `<a>` elements in `src/components/Footer.tsx` inside the "Get in Touch" section
- Add them on the contact page in `src/app/contact/page.tsx`

---

## 7. Changing the Domain in SEO Metadata

When you get your real domain, replace `https://yamidj.com` in these files:

### File: `src/app/layout.tsx`
- Line 17: `metadataBase: new URL("https://yamidj.com"),`
- Line 63: `url: "https://yamidj.com",`
- Line 76: `canonical: "https://yamidj.com",`
- Line 89: `url: "https://yamidj.com",`

### File: `src/app/sitemap.ts`
- Line 4: `const baseUrl = "https://yamidj.com";`

### File: `src/app/page.tsx`
- Line 9: `alternates: { canonical: "https://yamidj.com" },`

### Each page file (`about/page.tsx`, `portfolio/page.tsx`, `contact/page.tsx`, `equipment/page.tsx`, `programs/page.tsx`)
- The `alternates.canonical` URL in each page's metadata export.

**Quick way:** Search the entire project for `yamidj.com` and replace with your actual domain.

---

## 8. Changing Photos & Logo

All images live in the `public/` folder:

```
public/
├── logo.png                    ← Main logo (transparent background)
└── photos/
    ├── hero-bg.jpg             ← Homepage hero background
    ├── club-crowd.png          ← Homepage "About" section
    ├── boat-show-day.png       ← Equipment page + Portfolio
    ├── boat-show-night.png     ← About page hero
    ├── yacht-exterior.png      ← Portfolio grid
    └── formal-event.jpg        ← About page + Portfolio grid
```

**To replace a photo:** Drop a new file with the SAME filename into the same folder. The website will use it automatically.

**To add new photos:** Place them in `public/photos/`, then reference them in the page files as `/photos/your-filename.jpg`.

**Logo:** Replace `public/logo.png` with your new logo. Make sure it has a transparent background (PNG format). The website uses it in the navbar, hero, and footer.

---

## 9. Editing Page Content

Each page is a single file. Open it, change the text, save, and the dev server auto-refreshes.

| Page | File |
|------|------|
| Homepage | `src/app/page.tsx` |
| About | `src/app/about/page.tsx` |
| Portfolio | `src/app/portfolio/page.tsx` |
| Equipment | `src/app/equipment/page.tsx` |
| Referrals & Programs | `src/app/programs/page.tsx` |
| Services & Booking | `src/app/contact/page.tsx` |
| Navigation bar | `src/components/Navbar.tsx` |
| Footer | `src/components/Footer.tsx` |
| Contact form | `src/components/ContactForm.tsx` |
| Global SEO & metadata | `src/app/layout.tsx` |
| Sitemap | `src/app/sitemap.ts` |
| Global styles & colors | `src/app/globals.css` |

### Changing venues / events on the homepage:
Open `src/app/page.tsx` and find the `VENUES` object (around line 22). Add, remove, or reorder entries.

### Changing equipment lists:
Open `src/app/equipment/page.tsx` and edit the `MAIN_GEAR` array, or open `src/app/contact/page.tsx` and edit the `EQUIPMENT` array.

### Changing service pricing:
Open `src/app/contact/page.tsx` and find the `SERVICES` array (around line 14). Edit the `price` field.

### Changing referral commission or discount tiers:
Open `src/app/programs/page.tsx` and find `MULTI_EVENT_TIERS` (discount percentages) or the referral section text.

### Changing colors:
Open `src/app/globals.css` and edit the `@theme` block:
```css
@theme {
  --color-brand-black: #0A0A0A;      /* Main background */
  --color-brand-dark: #141414;       /* Section backgrounds */
  --color-brand-charcoal: #1C1C1C;   /* Card backgrounds */
  --color-brand-surface: #242424;    /* Surface elements */
  --color-brand-gold: #C8A96E;       /* Accent / CTA color */
  --color-brand-gold-light: #DBBF8A; /* Hover accent */
  --color-brand-cream: #EAE6E0;      /* Primary text */
  --color-brand-muted: #8A857E;      /* Secondary text */
  --color-brand-border: #2A2A2A;     /* Borders */
}
```

---

## 10. Connecting a Booking Calendar / Agenda

The contact form currently opens the user's email client with the inquiry pre-filled. To add a proper booking calendar:

### Option A: Calendly (Easiest)

1. Create a free account at https://calendly.com
2. Set up your availability and event types
3. Get your Calendly link (e.g. `https://calendly.com/yami-dj/booking`)
4. Add a "Schedule a Call" button on the contact page:

Open `src/app/contact/page.tsx` and add a link in the contact info section:

```tsx
<div>
  <p className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
    Book a Call
  </p>
  <a
    href="https://calendly.com/yami-dj/booking"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-1 block text-sm text-brand-cream transition-colors hover:text-brand-gold"
  >
    Schedule on Calendly
  </a>
</div>
```

### Option B: Cal.com (Free & Open Source)

Same as Calendly but free. Sign up at https://cal.com and follow the same steps.

### Option C: Embed a calendar directly

Both Calendly and Cal.com provide embed codes. You can create a new component:

1. Create `src/components/BookingCalendar.tsx`
2. Add the embed iframe or script
3. Import it into `src/app/contact/page.tsx`

### Option D: Full booking system with payments

For deposits and payment processing, consider:
- **Square Appointments** (https://squareup.com/appointments) — free booking + payments
- **Acuity Scheduling** (https://acuityscheduling.com) — advanced booking with deposits
- **Stripe Payment Links** — create a payment link at https://dashboard.stripe.com and add it as a "Pay Deposit" button

---

## 11. Connecting a Form Backend (Email Notifications)

The contact form currently uses `mailto:` which opens the visitor's email app. To receive form submissions directly to your inbox:

### Option A: Formspree (Easiest, free tier available)

1. Sign up at https://formspree.io
2. Create a new form, get your form ID (e.g. `xpznqkdl`)
3. Open `src/components/ContactForm.tsx`
4. Replace the `handleSubmit` function:

```tsx
async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = e.currentTarget;
  const data = new FormData(form);

  const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
  });

  if (response.ok) {
    setSubmitted(true);
  }
}
```

Now form submissions go directly to your email without the visitor needing to open their email client.

### Option B: Web3Forms (Free, no signup needed)

1. Get an access key at https://web3forms.com
2. Add a hidden input to the form with your access key
3. Submit to their API endpoint

### Option C: Next.js Server Action + Email Service

For full control, create a server action in `src/app/contact/actions.ts` that sends email via SendGrid, Resend, or AWS SES. This is more advanced but gives you complete ownership.

---

## 12. Project File Structure

```
Yamil/
├── public/                     ← Static files (images, logo)
│   ├── logo.png
│   └── photos/
│       ├── hero-bg.jpg
│       ├── club-crowd.png
│       ├── boat-show-day.png
│       ├── boat-show-night.png
│       ├── yacht-exterior.png
│       └── formal-event.jpg
├── src/
│   ├── app/                    ← Pages (each folder = one URL route)
│   │   ├── layout.tsx          ← Root layout, global SEO, nav + footer wrapper
│   │   ├── page.tsx            ← Homepage (/)
│   │   ├── globals.css         ← Global styles and color theme
│   │   ├── robots.ts           ← robots.txt for search engines
│   │   ├── sitemap.ts          ← sitemap.xml for search engines
│   │   ├── not-found.tsx       ← 404 page
│   │   ├── about/page.tsx      ← About page (/about)
│   │   ├── portfolio/page.tsx  ← Portfolio page (/portfolio)
│   │   ├── equipment/page.tsx  ← Equipment page (/equipment)
│   │   ├── programs/page.tsx   ← Referrals page (/programs)
│   │   └── contact/page.tsx    ← Contact page (/contact)
│   └── components/             ← Reusable components
│       ├── Navbar.tsx           ← Top navigation bar
│       ├── Footer.tsx           ← Site footer
│       └── ContactForm.tsx      ← Booking inquiry form
├── package.json                ← Dependencies and scripts
├── next.config.ts              ← Next.js configuration
├── tsconfig.json               ← TypeScript configuration
├── postcss.config.mjs          ← PostCSS / Tailwind configuration
└── INSTRUCTIONS.md             ← This file
```

---

## 13. Updating Dependencies

To update all packages to their latest versions:

```bash
npm update
```

To check for outdated packages:

```bash
npm outdated
```

To update a specific package:

```bash
npm install next@latest react@latest react-dom@latest
```

After updating, always run `npm run build` to verify nothing broke.

---

## Quick Reference: Common Tasks

| Task | What to do |
|------|------------|
| Change email | Search & replace `YAMILYAMIL10@HOTMAIL.COM` in all files |
| Change Instagram | Search & replace `instagram.com/yami_djs` in all files |
| Change domain | Search & replace `yamidj.com` in all files |
| Replace a photo | Drop new file with same name into `public/photos/` |
| Change logo | Replace `public/logo.png` (keep transparent PNG) |
| Edit page text | Open the corresponding file in `src/app/` and edit |
| Change colors | Edit `@theme` in `src/app/globals.css` |
| Change pricing | Edit `SERVICES` array in `src/app/contact/page.tsx` |
| Add a venue | Edit `VENUES` object in `src/app/page.tsx` |
| Add equipment | Edit `MAIN_GEAR` array in `src/app/equipment/page.tsx` |
| Run locally | `npm run dev` → http://localhost:3000 |
| Build for production | `npm run build` |
| Deploy | Push to GitHub → Vercel auto-deploys |
