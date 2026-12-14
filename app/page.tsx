/**
 * Home page — section order mirrors the Pixio reference:
 * hero slider → wavy band → wardrobe collection → category marquee →
 * trending grid → promo banners → "great saving" block →
 * horizontal category track → service strip → journal teaser.
 */
import Link from "next/link";
import HeroSlider from "@/components/home/HeroSlider";
import ProductTabs from "@/components/home/ProductTabs";
import CategoryTrack from "@/components/home/CategoryTrack";
import { marqueeWords, products, money } from "@/lib/catalog";
import { posts, formatDate } from "@/lib/content";
import { IconArrowUpRight, IconReturn, IconShield, IconTruck, IconChat } from "@/components/Icons";
import Photo from "@/components/Photo";
import { productPhotos, sitePhotos } from "@/lib/images";

export default function HomePage() {
  const saving = products.filter((p) => p.oldPrice).slice(0, 4);
  return (
    <>
      <HeroSlider />

      {/* Wavy colour band */}
      <div className="grid h-24 grid-cols-12" aria-hidden>
        <div className="wave-top col-span-8 bg-saffron" />
        <div className="col-span-4 bg-ink" />
      </div>

      {/* Wardrobe collection block */}
      <section className="container grid gap-8 py-24 lg:grid-cols-12" aria-labelledby="wardrobe-title">
        <Link href="/shop?category=Women" data-clip className="group relative block aspect-[4/3] overflow-hidden rounded-5xl bg-blush lg:col-span-5 lg:aspect-auto lg:min-h-[460px]">
          <Photo img={sitePhotos.women} w={800} ratio={1} className="absolute inset-0 scale-110 transition-transform duration-700 group-hover:scale-[1.15]" data-parallax="0.08" />
          <span className="absolute bottom-6 left-6 rounded-xl bg-white px-6 py-3 font-display font-bold text-ink">Women collection</span>
        </Link>
        <div className="flex flex-col justify-between gap-10 lg:col-span-7">
          <div className="flex items-start justify-between gap-6">
            <h2 id="wardrobe-title" className="h-display text-4xl md:text-5xl" data-split>Set your wardrobe with our amazing selection!</h2>
            <Link href="/shop" className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:rotate-45" aria-label="Shop all"><IconArrowUpRight width={24} height={24} /></Link>
          </div>
          <p className="max-w-xl opacity-70" data-reveal>Thoughtfully designed staples in organic and recycled fabrics — built to be worn on repeat, mixed freely and loved for years, not weeks.</p>
          <div className="grid grid-cols-2 gap-6" data-reveal="stagger">
            <Link href="/shop?category=Kids" className="group relative block aspect-[4/3] overflow-hidden rounded-4xl bg-sky">
              <Photo img={sitePhotos.kids} w={500} ratio={0.75} sizes="(max-width: 1024px) 50vw, 30vw" className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-4 py-2 text-sm font-medium text-ink">Kids fashion</span>
            </Link>
            <Link href="/shop?category=Men" className="group relative block aspect-[4/3] overflow-hidden rounded-4xl bg-sage">
              <Photo img={sitePhotos.men} w={500} ratio={0.75} sizes="(max-width: 1024px) 50vw, 30vw" className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-4 py-2 text-sm font-medium text-ink">Men essentials</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Category marquee (P15) */}
      <div className="relative -rotate-1 overflow-hidden border-y-2 border-ink bg-cream py-5 dark:border-white/30 dark:bg-transparent" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {[...marqueeWords, ...marqueeWords].map((w, k) => (
            <span key={k} className="flex items-center gap-10 font-display text-5xl font-bold md:text-7xl">
              <span className={k % 2 ? "text-outline" : ""}>{w}</span>
              <svg width="36" height="36" viewBox="0 0 40 40" className="text-saffron"><path d="M20 0l4 16 16 4-16 4-4 16-4-16L0 20l16-4z" fill="currentColor" /></svg>
            </span>
          ))}
        </div>
      </div>

      <ProductTabs />

      {/* Promo banners */}
      <section className="container grid gap-6 md:grid-cols-2" aria-label="Promotions">
        {[
          { eyebrow: "Sale up to 50% off", title: "Summer 2027", bg: "#F6C7D0", photo: sitePhotos.summer, href: "/shop?sale=1" },
          { eyebrow: "Just landed", title: "New Season Edit", bg: "#FFC21A", photo: sitePhotos.newSeason, href: "/shop" },
        ].map((b) => (
          <Link key={b.title} href={b.href} data-clip className="group relative flex min-h-[320px] items-center overflow-hidden rounded-5xl p-10" style={{ background: b.bg }}>
            <div className="relative z-10 max-w-[55%] text-ink">
              <p className="eyebrow">{b.eyebrow}</p>
              <h3 className="h-display mt-3 text-4xl md:text-5xl">{b.title}</h3>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2 text-sm font-bold transition group-hover:bg-ink group-hover:text-white">Collect now <IconArrowUpRight width={16} /></span>
            </div>
            <div className="absolute inset-y-0 right-0 w-[45%] overflow-hidden"><Photo img={b.photo} w={500} ratio={1.2} sizes="(max-width: 768px) 45vw, 25vw" className="transition-transform duration-700 group-hover:scale-110" /></div>
          </Link>
        ))}
      </section>

      {/* Great saving block */}
      <section className="container grid gap-6 py-24 lg:grid-cols-12" aria-labelledby="saving-title">
        <div className="grid grid-cols-2 gap-4 lg:col-span-5" data-reveal="stagger">
          {saving.map((p) => (
            <Link key={p.id} href={`/product/${p.slug}`} className="group relative overflow-hidden rounded-4xl p-3" style={{ background: p.tint }}>
              <div className="aspect-[4/3] overflow-hidden rounded-3xl"><Photo img={productPhotos[p.slug]} w={400} ratio={0.75} sizes="(max-width: 1024px) 50vw, 20vw" className="transition-transform duration-500 group-hover:scale-110" /></div>
              <div className="mt-2 rounded-2xl bg-white p-3 text-ink">
                <p className="text-[11px] font-bold text-[#E5382D]">Up to {Math.round((1 - p.price / p.oldPrice!) * 100)}% off</p>
                <p className="line-clamp-1 text-sm font-medium">{p.name}</p>
                <p className="text-sm"><b>{money(p.price)}</b> <span className="text-xs line-through opacity-50">{money(p.oldPrice!)}</span></p>
              </div>
            </Link>
          ))}
        </div>
        <div className="relative flex min-h-[420px] flex-col items-center justify-center isolate overflow-hidden rounded-5xl bg-[#2B2D42] p-10 text-center text-white lg:col-span-7" data-clip>
          {/* Rotating starburst badge */}
          <div className="absolute right-8 top-8 grid h-28 w-28 place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow text-saffron"><path fill="currentColor" d="M50 0l7 15 16-6-1 17 17 2-10 14 13 11-16 6 6 16-17-1-2 17-14-10-11 13-6-16-16 6 1-17-17-2 10-14L0 50l16-6-6-16 17 1 2-17 14 10z" /></svg>
            <span className="relative font-display text-lg font-bold leading-none text-ink">50%<br /><span className="text-xs">Sale</span></span>
          </div>
          <Photo img={sitePhotos.saving} w={1000} ratio={0.6} className="absolute inset-0 -z-10 opacity-35" />
          <h2 id="saving-title" className="h-display mt-6 text-4xl md:text-5xl" data-split>Great saving on everyday essentials</h2>
          <p className="mt-3 opacity-80">Up to 60% off + free shipping on orders over $150</p>
          <Link href="/shop?sale=1" className="btn mt-8 bg-white text-ink hover:bg-saffron">See all deals</Link>
          <p aria-hidden className="text-outline pointer-events-none absolute -bottom-6 left-0 right-0 font-display text-7xl font-bold opacity-20 md:text-8xl">GREAT SAVING</p>
        </div>
      </section>

      <CategoryTrack />

      {/* Service strip */}
      <section className="container grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-4" aria-label="Our promises" data-reveal="stagger">
        {[
          { icon: IconTruck, t: "Free shipping", d: "On every order over $150" },
          { icon: IconReturn, t: "30-day returns", d: "Changed your mind? No problem" },
          { icon: IconShield, t: "Secure checkout", d: "Encrypted payments, always" },
          { icon: IconChat, t: "Real humans", d: "Styling help 7 days a week" },
        ].map(({ icon: I, t, d }) => (
          <div key={t} className="group flex items-center gap-4 rounded-4xl border border-line p-6 transition hover:-translate-y-1 hover:border-ink dark:border-white/10">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-saffron text-ink transition-transform duration-500 group-hover:rotate-[360deg]"><I width={24} height={24} /></span>
            <span><b className="block">{t}</b><span className="text-sm opacity-70">{d}</span></span>
          </div>
        ))}
      </section>

      {/* Journal teaser */}
      <section className="container" aria-labelledby="journal-title">
        <div className="flex items-end justify-between gap-6">
          <h2 id="journal-title" className="h-display max-w-xl text-4xl md:text-5xl" data-split>Discover the most trending stories</h2>
          {/* Circular rotating text button */}
          <Link href="/blog" className="group relative hidden h-32 w-32 shrink-0 place-items-center md:grid" aria-label="Read the journal">
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow">
              <defs><path id="circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
              <text className="fill-current text-[10.5px] font-bold uppercase tracking-[0.25em]"><textPath href="#circle">Read the journal · Read the journal ·</textPath></text>
            </svg>
            <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white transition group-hover:scale-110 group-hover:bg-saffron group-hover:text-ink"><IconArrowUpRight /></span>
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3" data-reveal="stagger">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-4xl" style={{ background: p.tint }}>
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink">{p.category}</span>
                <span className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-white/30 transition-transform duration-700 group-hover:scale-150" />
              </div>
              <p className="mt-4 text-xs opacity-60">{formatDate(p.date)} · {p.readMins} min read</p>
              <h3 className="mt-1 font-display text-lg font-bold leading-snug group-hover:underline">{p.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
