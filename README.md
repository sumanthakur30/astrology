# JhaAstro

Standalone website for [jhaastro.com](https://jhaastro.com) — traditional Jyotish consultation, Kundli requests, Puja booking, and a simple admin desk.

## Run locally

```bash
cd D:\sugamFlow\astrology
copy env.example .env.local
npm install
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (password = `ADMIN_PASSWORD` in `.env.local`)

## What to fill first (Admin)

1. **Website Settings** — phone, WhatsApp (country code + number, no `+` required), email, address, hours, UPI, social URLs, SEO.
2. **Pandit Profile** — real name, photo URL, experience only if true. Empty fields stay hidden or labelled as unset.
3. **Services** — prices and duration.
4. **Testimonials** — add only real reviews, then publish.

WhatsApp floating button and Call buttons appear only after numbers are saved. Social icons appear only when URLs are set. Testimonials stay empty until published — no dummy reviews.

## Data

JSON files in `data/` (settings, pandit, services, appointments, kundli-requests, testimonials, articles). Back them up with the site. Swap later to a database without changing the public pages.

## Hosting

Production: `npm run build` then `npm start` behind nginx on the `jhaastro.com` host, or deploy the Next.js app to any Node host. Point DNS A/CNAME to that server. Set `ADMIN_PASSWORD` and `siteUrl` to `https://jhaastro.com`.
