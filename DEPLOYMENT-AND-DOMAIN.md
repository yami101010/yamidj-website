# How to Make This Your Live Website (Domain + Hosting)

Save this for when you're ready to put the site online and connect your domain.

---

## 1. Get your domain (and optional email)

- **Domain:** Buy a domain (e.g. `yamidj.com`) from:
  - **Google** (domains are now via **Squarespace Domains**) or
  - Any registrar: Namecheap, Cloudflare, GoDaddy, etc.
- **Email:** For addresses like `bookings@yamidj.com`, use **Google Workspace** (paid). You connect your domain there. Optional — the site works without it.

---

## 2. Put the website on the internet (hosting)

Your site must be hosted somewhere. Two simple options:

| Option   | Best for              | Notes                          |
|----------|------------------------|--------------------------------|
| **Vercel**  | This Next.js app (full site) | Free tier, very easy for Next.js, automatic HTTPS |
| **Netlify** | Next.js or static     | Free tier, also easy          |

### If you use the **full Next.js site** (recommended)

1. Put your project on **GitHub** (create a repo, push your `yamidj-website` folder).
2. Sign up at **[vercel.com](https://vercel.com)** and connect your GitHub.
3. **Import** your repo and click Deploy. Vercel will give you a URL like `yamidj-website.vercel.app`.
4. You’ll connect your own domain in step 3 below.

### If you only use the **single index.html** (static version)

- You can use **Netlify** or **Vercel** (upload the folder or connect a repo), or **GitHub Pages** / **Cloudflare Pages**.

---

## 3. Point your domain to the hosted site

Once the site is live at a URL (e.g. `yamidj-website.vercel.app`):

1. In your **domain registrar** (where you bought the domain), open **DNS settings** for your domain (e.g. `yamidj.com`).
2. In **Vercel** (or Netlify): add your domain (e.g. `yamidj.com` and `www.yamidj.com`). The host will show you exactly what to add:
   - Usually an **A record** pointing to their IP, or  
   - A **CNAME** for `www` pointing to something like `cname.vercel-dns.com`.
3. In the **registrar DNS**, add the A and CNAME records the host tells you.
4. Wait 5–60 minutes (sometimes up to 48 hours). Then `https://yamidj.com` will open your site.

So: **buy domain → host the site → add the domain in the host → copy the host’s DNS instructions into your domain’s DNS.**

---

## 4. Email (optional)

- For **Google Workspace**: In the Workspace admin you add your domain, then set the **MX records** they give you in the same DNS page where you set the A/CNAME for the website. That makes email (e.g. `bookings@yamidj.com`) work.

---

## Quick checklist

- [ ] Buy domain (Google/Squarespace Domains or another registrar).
- [ ] Deploy the site (e.g. Vercel for Next.js, or Netlify for static).
- [ ] In the host: add your domain and follow their “Connect domain” / DNS instructions.
- [ ] In the registrar: add the A and CNAME records the host shows.
- [ ] (Optional) Add Google Workspace and set MX records for email.

---

## Running the project locally (for another day)

```bash
cd /Users/yamilgauna/Downloads/yamidj-website
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

- **Static preview (no Node needed):** Open `index.html` in your browser from the project folder.
