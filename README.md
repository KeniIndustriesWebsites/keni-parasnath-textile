# Parasnath Textile — Fabric Wholesaler Website

A modern, multi-page marketing website for **Parasnath Textile** ("Engaged in Fabric Whole Selling"), a fabric wholesaler and trader based in Vishwas Nagar, Shahdara, North East Delhi. Built with **Next.js (App Router) + TypeScript** and deployed to **Vercel**.

Brand palette: **Navy · Gold · White** — trust, elegance, and tradition.

---

## ✨ Features

- **4 pages**: Home (landing), About, Products, Contact (info-only — **no form**, per request)
- Responsive design — mobile, tablet, desktop
- Sticky header with mobile hamburger menu
- Scroll-reveal animations (respects `prefers-reduced-motion`)
- Custom SVG logo monogram + favicon
- SEO-optimised: per-page metadata, Open Graph, semantic HTML
- Embedded Google Map on the contact page
- Single source of truth for all company data → `src/lib/data.ts`

---

## 🛠 Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- React 19
- TypeScript 5
- `next/font` (Playfair Display + Poppins)
- Zero runtime UI dependencies — pure CSS design system

---

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start the dev server → http://localhost:3000
npm run dev

# production build
npm run build && npm start
```

Requires Node.js 18.18+ (Node 20+ recommended).

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css         # Design system (tokens, components, responsive)
│   ├── layout.tsx          # Root layout: fonts, metadata, header/footer
│   ├── page.tsx            # Home / landing page
│   ├── about/page.tsx      # About page
│   ├── products/page.tsx   # Products / catalogue
│   ├── contact/page.tsx    # Contact page (no form)
│   ├── not-found.tsx       # Custom 404
│   └── icon.svg            # Favicon (auto-detected)
├── components/
│   ├── Header.tsx          # Sticky nav + mobile menu
│   ├── Footer.tsx          # Site footer
│   ├── TopBar.tsx          # GSTIN / quick contact bar
│   ├── Logo.tsx            # SVG monogram
│   ├── Icons.tsx           # Stroke-icon set
│   ├── Reveal.tsx          # Scroll animation wrapper
│   └── ui.tsx              # Shared sections (PageHero, CtaBand, etc.)
└── lib/
    └── data.ts             # ⭐ All company info & content — edit here
```

---

## ✏️ Editing Content

All business details (name, address, phone, email, GSTIN, products, stats,
values) live in **[`src/lib/data.ts`](src/lib/data.ts)**. Change a value once
and it updates across every page automatically.

The visual design system (colours, fonts, spacing) is defined with CSS custom
properties at the top of **[`src/app/globals.css`](src/app/globals.css)**.

---

## ☁️ Deployment

This site is configured for **Vercel** (zero-config).

- Push to the GitHub repo, then import it in the Vercel dashboard, **or**
- Deploy from the CLI: `vercel --prod`

Build command: `next build` · Output: `.next` (handled automatically).

---

## 📞 Business Details

| Field    | Value                                                  |
| -------- | ------------------------------------------------------ |
| Name     | Parasnath Textile                                      |
| Tagline  | Engaged in Fabric Whole Selling                        |
| Address  | 29/107, Vishwas Nagar, Shahdara, North East Delhi — 110032 |
| Phone    | +91 80764 35441 · +91 97794 06272                      |
| Email    | info.parasnathtextile@gmail.com                        |
| GSTIN    | 07BBVPJ4502R1ZY                                        |
| Hours    | Mon–Sat · 10:00 AM – 8:00 PM                           |

---

© Parasnath Textile. All rights reserved.
