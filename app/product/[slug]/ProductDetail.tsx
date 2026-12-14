"use client";
/**
 * Interactive part of the product page: colour-driven gallery,
 * size / colour / quantity pickers, add-to-bag, wishlist and tabs.
 * Gallery images zoom toward the pointer on hover.
 */
import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { money } from "@/lib/catalog";
import { useShop } from "@/components/ShopProvider";
import { QtyStepper } from "@/components/Drawers";
import Magnetic from "@/components/motion/Magnetic";
import { IconHeart, IconStar, IconTruck, IconReturn } from "@/components/Icons";
import Photo from "@/components/Photo";
import { productPhotos } from "@/lib/images";

export default function ProductDetail({ product: p }: { product: Product }) {
  const { addToCart, toggleWish, wishlist } = useShop();
  const [color, setColor] = useState(p.colors[0]);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState(0);
  const [tab, setTab] = useState<"desc" | "care" | "ship">("desc");
  const [error, setError] = useState("");
  const [origin, setOrigin] = useState("50% 50%");
  const wished = wishlist.includes(p.id);

  // Three "views" of the garment: front, rotated detail, close-up
  const views = [
    { pos: "50% 50%", scale: 1 },   // full look
    { pos: "50% 20%", scale: 1.35 }, // upper detail
    { pos: "50% 75%", scale: 1.6 },  // fabric close-up
  ];

  const add = () => {
    if (!size) { setError("Please choose a size"); return; }
    setError("");
    addToCart(p, { size, color, qty });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Gallery */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div
          className="relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-5xl"
          style={{ background: p.tint }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
          }}
        >
          <div className="group absolute inset-0">
            {/* Photo zooms toward the pointer on hover; the three "views" are different crops */}
            <Photo
              img={productPhotos[p.slug]} w={900} ratio={1.25} priority sizes="(max-width: 1024px) 100vw, 50vw"
              className="transition-transform duration-700 ease-out group-hover:!scale-[1.6]"
              style={{ transform: `scale(${views[view].scale})`, transformOrigin: origin, objectPosition: views[view].pos }}
            />
          </div>
          {p.badge && <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase text-ink">{p.badge}</span>}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4" role="tablist" aria-label="Product views">
          {views.map((v, k) => (
            <button key={k} role="tab" aria-selected={view === k} aria-label={`View ${k + 1}`} onClick={() => setView(k)}
              className={`relative aspect-square overflow-hidden rounded-3xl border-2 transition ${view === k ? "border-ink dark:border-saffron" : "border-transparent opacity-70 hover:opacity-100"}`} style={{ background: p.tint }}>
              <Photo img={productPhotos[p.slug]} w={300} ratio={1} sizes="150px" style={{ transform: `scale(${v.scale})`, objectPosition: v.pos }} />
            </button>
          ))}
        </div>
      </div>

      {/* Info */}
      <div>
        <p className="eyebrow opacity-60">{p.category} · {p.kind}</p>
        <h1 className="h-display mt-2 text-4xl md:text-5xl">{p.name}</h1>
        <div className="mt-3 flex items-center gap-2 text-sm">
          <span className="flex text-saffron" aria-hidden>{Array.from({ length: 5 }, (_, k) => <IconStar key={k} opacity={k < Math.round(p.rating) ? 1 : 0.25} />)}</span>
          <span>{p.rating.toFixed(1)} · {p.reviews} reviews</span>
        </div>
        <p className="mt-6 font-display text-3xl font-bold">
          {money(p.price)} {p.oldPrice && <span className="ml-2 text-lg font-normal line-through opacity-50">{money(p.oldPrice)}</span>}
        </p>
        <p className="mt-5 leading-relaxed opacity-80">{p.description}</p>

        <fieldset className="mt-8">
          <legend className="eyebrow mb-3">Colour</legend>
          <div className="flex gap-3">
            {p.colors.map((c) => (
              <button key={c} onClick={() => setColor(c)} aria-pressed={c === color} aria-label={`Colour ${c}`}
                className={`h-10 w-10 rounded-full border-2 ring-offset-2 transition ${c === color ? "ring-2 ring-ink dark:ring-saffron" : "border-black/10"}`} style={{ background: c }} />
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="eyebrow mb-3 flex w-full justify-between"><span>Size</span><Link href="/faq" className="normal-case tracking-normal underline opacity-70">Size guide</Link></legend>
          <div className="flex flex-wrap gap-2">
            {p.sizes.map((s) => (
              <button key={s} onClick={() => { setSize(s); setError(""); }} aria-pressed={size === s}
                className={`h-12 min-w-12 rounded-xl border px-3 font-medium transition ${size === s ? "border-ink bg-ink text-white dark:border-saffron dark:bg-saffron dark:text-ink" : "border-line hover:border-ink dark:border-white/15"}`}>{s}</button>
            ))}
          </div>
          <p role="alert" className="mt-2 min-h-5 text-sm text-[#C0392B]">{error}</p>
        </fieldset>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(10, n)))} />
          <Magnetic className="flex-1"><button onClick={add} className="btn-dark w-full min-w-[200px] py-4">Add to bag · {money(p.price * qty)}</button></Magnetic>
          <button onClick={() => toggleWish(p.id)} aria-pressed={wished} aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
            className={`grid h-14 w-14 place-items-center rounded-full border transition hover:scale-105 ${wished ? "border-[#E5382D] bg-[#E5382D] text-white" : "border-line dark:border-white/15"}`}>
            <IconHeart fill={wished ? "currentColor" : "none"} />
          </button>
        </div>

        <ul className="mt-8 grid gap-3 rounded-4xl bg-white/70 p-5 text-sm sm:grid-cols-2 dark:bg-white/5">
          <li className="flex items-center gap-3"><IconTruck /> Free shipping over $150</li>
          <li className="flex items-center gap-3"><IconReturn /> Free 30-day returns</li>
        </ul>

        {/* Tabs */}
        <div className="mt-10">
          <div className="flex gap-6 border-b border-line dark:border-white/10" role="tablist">
            {([["desc", "Details"], ["care", "Care"], ["ship", "Shipping"]] as const).map(([k, l]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
                className={`relative pb-3 text-sm font-bold uppercase tracking-wide ${tab === k ? "" : "opacity-50"}`}>
                {l}<span className={`absolute -bottom-px left-0 h-0.5 bg-ink transition-all duration-300 dark:bg-saffron ${tab === k ? "w-full" : "w-0"}`} />
              </button>
            ))}
          </div>
          <div role="tabpanel" className="pt-5 text-sm leading-relaxed opacity-80">
            {tab === "desc" && <ul className="list-disc space-y-1 pl-5"><li>{p.description}</li><li>Tags: {p.tags.join(", ")}</li><li>Available sizes: {p.sizes.join(", ")}</li><li>Designed in Amsterdam, made in certified partner factories.</li></ul>}
            {tab === "care" && <p>Machine wash cold on a gentle cycle, inside out. Do not tumble dry. Reshape and dry flat. Cool iron if needed. Never bleach.</p>}
            {tab === "ship" && <p>Standard delivery 3–5 working days ($8, free over $150). Express 1–2 working days ($18). Free returns within 30 days of delivery.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
