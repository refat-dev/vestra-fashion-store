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

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `lib/images.ts`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Model wearing a soft knit sweater | [@valnastudio](https://unsplash.com/@valnastudio) | [image](https://images.unsplash.com/photo-1574201635302-388dd92a4c3f) |
| Woman in a yellow dress leaning on a wall | [@j_35mm](https://unsplash.com/@j_35mm) | [image](https://images.unsplash.com/photo-1551672449-3a6d9b0301da) |
| Man modelling a denim jacket | [@isaaclramirez](https://unsplash.com/@isaaclramirez) | [image](https://images.unsplash.com/photo-1516257984-b1b4d707412e) |
| Man in a white crew-neck tee | [@mediamodifier](https://unsplash.com/@mediamodifier) | [image](https://images.unsplash.com/photo-1622445275463-afa2ab738c34) |
| Woman in a white top and green wide-leg trousers | [@lauraaoliveira](https://unsplash.com/@lauraaoliveira) | [image](https://images.unsplash.com/photo-1687825515654-23620796760c) |
| Woman in a tank top and skirt | [@justbeingblythe](https://unsplash.com/@justbeingblythe) | [image](https://images.unsplash.com/photo-1792963762353-59077f89f51f) |
| Man in a brown wool coat | [@chernus_tr](https://unsplash.com/@chernus_tr) | [image](https://images.unsplash.com/photo-1619603364904-c0498317e145) |
| Man in a white linen shirt beside a plant | [@ricardoaaron](https://unsplash.com/@ricardoaaron) | [image](https://images.unsplash.com/photo-1627686011747-74adda3d2343) |
| Young boy in a shirt and shorts | [@dottied77](https://unsplash.com/@dottied77) | [image](https://images.unsplash.com/photo-1778788732561-a6f28431a2bd) |
| Boy in a purple crew-neck tee | [@sergano](https://unsplash.com/@sergano) | [image](https://images.unsplash.com/photo-1600630243164-8e5ce5eb291e) |
| Woman in an elegant burgundy gown | [@nkuleesparx](https://unsplash.com/@nkuleesparx) | [image](https://images.unsplash.com/photo-1773574488220-569921a63d39) |
| Person in a bomber jacket and cargo trousers | [@ad2525132598](https://unsplash.com/@ad2525132598) | [image](https://images.unsplash.com/photo-1652845008007-2a785735199c) |
| Woman in a grey cardigan smiling outdoors | [@alexandermassph](https://unsplash.com/@alexandermassph) | [image](https://images.unsplash.com/photo-1782786980431-e0dcc25454c8) |
| Child in a red winter coat in the snow | [@mattarnster](https://unsplash.com/@mattarnster) | [image](https://images.unsplash.com/photo-1662787271649-8843cc38454a) |
| Woman in a red and black jacket on a city street | [@lhonkarwanhamasalih](https://unsplash.com/@lhonkarwanhamasalih) | [image](https://images.unsplash.com/photo-1772394412721-0d3375db9e24) |
| Man in a white tee and chino shorts | [@b_atchison98](https://unsplash.com/@b_atchison98) | [image](https://images.unsplash.com/photo-1621496503717-095a410e1566) |
| Man in a washed denim jacket | [@dascal](https://unsplash.com/@dascal) | [image](https://images.unsplash.com/photo-1555583743-991174c11425) |
| Woman in an orange dress in a green field | [@anhthilam1](https://unsplash.com/@anhthilam1) | [image](https://images.unsplash.com/photo-1584898663362-e4cc56fd3c37) |
| Cream fuzzy sweater on a hanger | [@yuliia_pak](https://unsplash.com/@yuliia_pak) | [image](https://images.unsplash.com/photo-1773747310674-b42a55d72003) |
| Woman in a tan top and tailored trousers | [@enginakyurt](https://unsplash.com/@enginakyurt) | [image](https://images.unsplash.com/photo-1789110520319-9bbec0598773) |
| Man in a trench coat walking down the street | [@glassesshop_9](https://unsplash.com/@glassesshop_9) | [image](https://images.unsplash.com/photo-1737508945707-ebdccee97cc5) |
| Blue shirt drying on a clothes line | [@tonnnyj](https://unsplash.com/@tonnnyj) | [image](https://images.unsplash.com/photo-1713881842156-3d9ef36418cc) |
| Woman in a flowing white dress | [@ling_hua](https://unsplash.com/@ling_hua) | [image](https://images.unsplash.com/photo-1607997637503-d4d8dee871e4) |
| Woman in a tailored blazer and trousers | [@chyntiajuls](https://unsplash.com/@chyntiajuls) | [image](https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf) |
| Two girls playing with a balloon | [@cirala_sky](https://unsplash.com/@cirala_sky) | [image](https://images.unsplash.com/photo-1516890896652-41ca1a35787c) |
| Man in a white tee and black denim | [@brandomakesbranding](https://unsplash.com/@brandomakesbranding) | [image](https://images.unsplash.com/photo-1574180566232-aaad1b5b8450) |
| Woman in an orange summer dress | [@brunxs](https://unsplash.com/@brunxs) | [image](https://images.unsplash.com/photo-1525631754403-7657f7eac71e) |
| Coats hanging on a clothing rack | [@priscilladupreez](https://unsplash.com/@priscilladupreez) | [image](https://images.unsplash.com/photo-1604882767135-b41fac508fff) |
| Clothing store interior with racks of apparel | [@lucabrndt](https://unsplash.com/@lucabrndt) | [image](https://images.unsplash.com/photo-1768758533474-5cd148638a98) |
| Design studio with mannequins and sewing machines | [@arawark](https://unsplash.com/@arawark) | [image](https://images.unsplash.com/photo-1680835099030-9c7532f744f1) |
| Woman holding a dried flower | [@aiony](https://unsplash.com/@aiony) | [image](https://images.unsplash.com/photo-1571513800374-df1bbe650e56) |
| Clothes on wooden hangers | [@priscilladupreez](https://unsplash.com/@priscilladupreez) | [image](https://images.unsplash.com/photo-1490481651871-ab68de25d43d) |
| Hands holding folded knitted textiles | [@danielcgold](https://unsplash.com/@danielcgold) | [image](https://images.unsplash.com/photo-1517677208171-0bc6725a3e60) |
| Woman in a white tee and wide-leg trousers | [@enginakyurt](https://unsplash.com/@enginakyurt) | [image](https://images.unsplash.com/photo-1789111161072-766f7c6284cc) |
| Close-up of a sewing machine foot with thread | Unsplash contributor | [image](https://images.unsplash.com/photo-1497997092403-f091fcf5b6c4) |
| Boy playing on a swing | [@anniespratt](https://unsplash.com/@anniespratt) | [image](https://images.unsplash.com/photo-1519226135464-df5a9dbcd2a5) |
| Woman in a sparkly gown at a restaurant | [@fotografiaeditorial](https://unsplash.com/@fotografiaeditorial) | [image](https://images.unsplash.com/photo-1765229281761-3d51c3c7a8fe) |
| Portrait of Maya Okafor | [@wocintechchat](https://unsplash.com/@wocintechchat) | [image](https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e) |
| Portrait of Leo Brandt | [@juricakoletic](https://unsplash.com/@juricakoletic) | [image](https://images.unsplash.com/photo-1500648767791-00dcc994a43e) |
| Portrait of Sana Iqbal | [@spoelee4](https://unsplash.com/@spoelee4) | [image](https://images.unsplash.com/photo-1701096374092-bb70915fdc5c) |
| Portrait of Theo Marchetti | [@miracletwentyone](https://unsplash.com/@miracletwentyone) | [image](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d) |
