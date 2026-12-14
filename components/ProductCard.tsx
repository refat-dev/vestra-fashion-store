"use client";
/**
 * Product card (Pixio grid style): tinted art panel, discount badge,
 * floating wishlist / quick-add buttons, colour swatches.
 * Hover: art lifts + rotates slightly, action buttons slide in,
 * and a 3D tilt follows the pointer (P16 interactive card).
 */
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/lib/catalog";
import { money } from "@/lib/catalog";
import GarmentArt from "./GarmentArt";
import { useShop } from "./ShopProvider";
import { IconBag, IconHeart } from "./Icons";

export default function ProductCard({ product: p, priority }: { product: Product; priority?: boolean }) {
  const { addToCart, toggleWish, wishlist } = useShop();
  const [color, setColor] = useState(p.colors[0]);
  const card = useRef<HTMLDivElement>(null);
  const wished = wishlist.includes(p.id);

  // Subtle 3D tilt toward the pointer (fine pointers only)
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };
  const reset = () => { if (card.current) card.current.style.transform = ""; };

  return (
    <article className="group" data-priority={priority ? "" : undefined}>
      <div
        ref={card}
        onPointerMove={onMove}
        onPointerLeave={reset}
        className="relative aspect-[4/5] overflow-hidden rounded-4xl transition-transform duration-300 ease-out"
        style={{ background: p.tint }}
      >
        <Link href={`/product/${p.slug}`} aria-label={p.name} className="absolute inset-0 grid place-items-center p-6">
          <GarmentArt kind={p.kind} color={color} tint="#ffffff" title={p.name} className="h-[85%] w-[85%] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:rotate-[-3deg] group-hover:scale-105" />
        </Link>
        {(p.badge || p.oldPrice) && (
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase text-ink">
            {p.badge ?? `-${Math.round((1 - p.price / p.oldPrice!) * 100)}%`}
          </span>
        )}
        <div className="absolute right-4 top-4 flex flex-col gap-2">
          <button
            onClick={() => toggleWish(p.id)}
            aria-pressed={wished}
            aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
            className={`grid h-10 w-10 place-items-center rounded-full backdrop-blur transition hover:scale-110 ${wished ? "bg-[#E5382D] text-white" : "bg-white/70 text-ink"}`}
          >
            <IconHeart fill={wished ? "currentColor" : "none"} />
          </button>
          <button
            onClick={() => addToCart(p, { color })}
            aria-label={`Add ${p.name} to bag`}
            className="grid h-10 w-10 translate-x-14 place-items-center rounded-full bg-white/70 text-ink backdrop-blur transition duration-500 hover:scale-110 group-hover:translate-x-0 group-focus-within:translate-x-0 max-md:translate-x-0"
          >
            <IconBag />
          </button>
        </div>
        {/* Quick-add bar slides up on hover */}
        <button
          onClick={() => addToCart(p, { color })}
          className="absolute inset-x-4 bottom-4 translate-y-[140%] rounded-full bg-ink py-3 text-xs font-bold uppercase tracking-wide text-white transition duration-500 group-hover:translate-y-0 max-md:hidden"
        >
          Quick add · {money(p.price)}
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="line-clamp-1 font-medium"><Link href={`/product/${p.slug}`} className="hover:underline">{p.name}</Link></h3>
          <div className="mt-2 flex gap-1.5" role="radiogroup" aria-label="Colour">
            {p.colors.map((c) => (
              <button key={c} role="radio" aria-checked={c === color} aria-label={`Colour ${c}`} onClick={() => setColor(c)}
                className={`h-4 w-4 rounded-full border transition ${c === color ? "scale-125 border-ink" : "border-black/15"}`} style={{ background: c }} />
            ))}
          </div>
        </div>
        <p className="shrink-0 text-right">
          <span className="font-bold">{money(p.price)}</span>
          {p.oldPrice && <span className="block text-xs line-through opacity-50">{money(p.oldPrice)}</span>}
        </p>
      </div>
    </article>
  );
}
