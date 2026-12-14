# Vestra — Fashion Store (Pixio-inspired)

> **Live demo:** https://refat-dev.github.io/vestra-fashion-store/  
> **Repository:** https://github.com/refat-dev/vestra-fashion-store

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/vestra-fashion-store/
```

`build:pages` builds the site under the `/vestra-fashion-store/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.


A complete, production-ready fashion eCommerce site. The layout and section structure follow the **Pixio** reference template; the brand, copy, artwork and code are all original.

## Features
| Area | What works |
|---|---|
| Catalogue | 16 products, colour swatches, sizes, ratings, sale pricing |
| Shop | Search, category, size, max-price and sale filters, 5 sort orders. All filters live in the URL, so views are shareable and the back button works. Mobile filter drawer |
| Product page | Colour-driven gallery with 3 views + hover zoom, size validation, quantity, wishlist, tabs, related products, Product JSON-LD |
| Bag | Off-canvas cart drawer + full cart page, quantity edit/remove, free-shipping progress bar, saved in localStorage |
| Checkout | Validated form → `POST /api/orders`. **The server recalculates every price** (client totals are never trusted) → confirmation page |
| Order tracking | Look up an order by number + email (`GET /api/orders`), status timeline |
| Wishlist | Save/remove from any card, "add all to bag" |
| Journal | Index with category filter, featured post, article pages with reading progress |
| Forms | Newsletter (footer, popup modal, journal) → `/api/newsletter`; contact form with honeypot → `/api/contact` |
| Pages | Home, Shop, Product ×16, Bag, Checkout, Order, Tracking, Wishlist, About, Journal, Article ×6, Contact, FAQ (FAQPage JSON-LD), 404, loading and error states, sitemap.xml, robots.txt |
| Theme | Light/dark mode toggle, saved per visitor, applied before paint (no flash) |

## Motion system (from the Animation Reference Report)
| Effect | Where | Implementation |
|---|---|---|
| Preloader (logo spin, 0→100 counter, split-panel reveal) | first visit per session | `components/motion/Preloader.tsx` |
| Page transitions (saffron curtain wipe) | every route | `app/template.tsx` |
| Lenis smooth scroll | global | `MotionRuntime.tsx` |
| Split-word mask reveal, fade-up, stagger, clip-path image reveal, parallax, count-up | declared with `data-split`, `data-reveal`, `data-clip`, `data-parallax`, `data-count` | `MotionRuntime.tsx` (GSAP ScrollTrigger) |
| Hero slider: word mask + clip wipe + art zoom, autoplay, swipe | home | `HeroSlider.tsx` |
| Magnetic buttons | hero CTAs, add-to-bag, contact | `Magnetic.tsx` |
| 3D tilt product cards, quick-add slide-up | all grids | `ProductCard.tsx` |
| Pinned horizontal category track | home (desktop); native swipe on mobile | `CategoryTrack.tsx` |
| Category marquee, rotating badges/circular text | home | CSS keyframes |
| Hide-on-scroll header, animated dropdowns, drawers | global | `Header.tsx`, `Drawers.tsx` |
| Accordion height animation | FAQ | CSS `grid-template-rows` |

With `prefers-reduced-motion`, every animation is turned off and the content shows immediately. Magnetic/tilt effects run only for mouse pointers.

## Tech stack
- **Next.js 14 (App Router) + TypeScript**: routing, static generation for SEO, API route handlers in the same app
- **Tailwind CSS 3**: design tokens in `tailwind.config.ts`
- **GSAP 3 + ScrollTrigger**, **Lenis**: motion
- **@fontsource** (Unbounded, DM Sans): self-hosted fonts, so no runtime Google Fonts requests
- **Data**: JSON file store (`lib/store.ts`) with serialised writes. Swap for Postgres/Prisma when you scale

## Getting started
```bash
npm install
cp .env.example .env      # optional
npm run dev               # http://localhost:3000
```

## Production
```bash
npm run build
npm start                 # serves on PORT (default 3000)
```

### Deploy
- **VPS / Render / Railway / Docker**: `npm run build && npm start`. Orders are written to `DATA_FILE` (default `./data/store.json`), so mount a persistent volume there.
- **Vercel**: works out of the box. The filesystem is read-only/ephemeral there, so set `DATA_FILE=/tmp/store.json` for demos, or replace `lib/store.ts` with a database for real orders.

## Project structure
```
app/                 routes (pages, API handlers, sitemap, robots, 404, error, loading)
  api/orders|newsletter|contact/route.ts
components/          UI (Header, Drawers, Footer, ProductCard, GarmentArt…)
  home/              home-page sections
  motion/            MotionRuntime, Magnetic, Preloader
lib/                 catalog.ts (products), content.ts (journal/FAQ/team), store.ts (data)
```

## Replacing the artwork with photography
All product visuals come from `components/GarmentArt.tsx` (original SVG illustrations, so there are no licensing issues). To use real photos, add an `image` field to each product in `lib/catalog.ts` and render `next/image` wherever `<GarmentArt>` is used.

## Payments
Checkout records orders as *pay on delivery*. To take card payments, create a Stripe Checkout Session inside `app/api/orders/route.ts` after the order is validated, and redirect to `session.url`.
