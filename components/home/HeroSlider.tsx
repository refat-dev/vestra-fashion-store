"use client";
/**
 * Hero product slider (Pixio hero layout).
 * Left: title / price / CTAs. Right: rounded art panel plus a
 * peek of the next slide with a vertical label.
 *
 * Motion: on change the title words rise out of masks, the art
 * panel wipes in with clip-path, the price counts and the arrow
 * button is magnetic. Autoplays every 6 s (paused on hover/focus,
 * and disabled with reduced motion). Swipe works on touch.
 */
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { products, money } from "@/lib/catalog";
import Magnetic from "../motion/Magnetic";
import { useShop } from "../ShopProvider";
import { IconArrow } from "../Icons";
import Photo from "../Photo";
import { productPhotos } from "@/lib/images";

const slides = [
  { product: products[0], label: "Winter", headline: "Lilac Cloud Knit Sweater." },
  { product: products[2], label: "Denim", headline: "Urban Utility Denim Jacket." },
  { product: products[1], label: "Summer", headline: "Saffron Wrap Midi Dress." },
  { product: products[6], label: "Tailored", headline: "Harbour Wool Overcoat." },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const root = useRef<HTMLElement>(null);
  const paused = useRef(false);
  const { addToCart } = useShop();
  const s = slides[i];
  const next = slides[(i + 1) % slides.length];

  const go = useCallback((dir: 1 | -1) => setI((v) => (v + dir + slides.length) % slides.length), []);

  // Animate the incoming slide
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hs-word", { yPercent: 115 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.06 });
      gsap.fromTo(".hs-fade", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.25 });
      gsap.fromTo(".hs-panel", { clipPath: "inset(0 0 0 100% round 40px)" }, { clipPath: "inset(0 0 0 0% round 40px)", duration: 1.1, ease: "expo.inOut" });
      gsap.fromTo(".hs-art", { scale: 1.25, rotate: 6 }, { scale: 1, rotate: 0, duration: 1.4, ease: "expo.out" });
      gsap.fromTo(".hs-peek", { xPercent: 40, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1, ease: "expo.out", delay: 0.2 });
    }, root);
    return () => ctx.revert();
  }, [i]);

  // Autoplay
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => { if (!paused.current && !document.hidden) go(1); }, 6000);
    return () => window.clearInterval(t);
  }, [go]);

  // Touch swipe
  const startX = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Featured products"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative overflow-hidden pb-10 pt-28 md:pt-32"
    >
      <div className="container grid items-center gap-10 lg:grid-cols-12">
        {/* Copy */}
        <div className="lg:col-span-5" aria-live="polite">
          <h1 className="h-display text-[2.4rem] sm:text-5xl xl:text-[4rem]" aria-label={s.headline}>
            {s.headline.split(" ").map((w, k) => (
              <span key={k + w + i} className="w-mask mr-[0.25em]" aria-hidden><span className="hs-word w-inner">{w}</span></span>
            ))}
          </h1>
          <p className="hs-fade mt-6 text-sm font-bold">Price</p>
          <p className="hs-fade font-display text-4xl font-bold">{money(s.product.price)}</p>
          <div className="hs-fade mt-8 flex flex-wrap gap-3">
            <Magnetic><button onClick={() => addToCart(s.product)} className="btn-dark px-8">Add to cart</button></Magnetic>
            <Link href={`/product/${s.product.slug}`} className="btn-line px-8">View detail</Link>
          </div>

          <div className="hs-fade mt-14 flex items-center gap-5">
            {/* Rotating asterisk badge */}
            <svg className="h-14 w-14 animate-spin-slow" viewBox="0 0 40 40" aria-hidden>
              {[0, 45, 90, 135].map((r) => <rect key={r} x="17" y="2" width="6" height="36" rx="3" fill="currentColor" transform={`rotate(${r} 20 20)`} />)}
            </svg>
            <div>
              <p className="text-xs font-bold opacity-60">{s.label} Collection</p>
              <p className="font-display text-sm font-bold uppercase leading-snug">Trendy and classic<br />for the new season</p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-7">
          <div className="flex items-stretch gap-5">
            <div className="hs-panel relative aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-5xl" style={{ background: s.product.tint }}>
              {/* Soft decorative rings */}
              <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full border-[28px] border-white/30" />
              <div className="absolute -bottom-10 right-8 h-40 w-40 rounded-full bg-white/25" />
              <Photo img={productPhotos[s.product.slug]} w={700} ratio={1.25} priority sizes="(max-width: 1024px) 90vw, 520px" className="hs-art absolute inset-0" />
            </div>
            {/* Peek of the next slide with vertical label */}
            <button onClick={() => go(1)} className="hs-peek relative hidden w-36 shrink-0 overflow-hidden rounded-l-5xl md:block" style={{ background: next.product.tint }} aria-label={`Next: ${next.product.name}`}>
              <span className="absolute inset-0 grid place-items-center font-display text-4xl font-bold uppercase tracking-widest text-white [writing-mode:vertical-rl] rotate-180">{next.label}</span>
            </button>
          </div>
          {/* Controls */}
          <div className="absolute left-[calc(min(520px,100%)-28px)] top-1/2 hidden -translate-y-1/2 md:block">
            <Magnetic strength={0.5}>
              <button onClick={() => go(1)} className="grid h-16 w-16 place-items-center rounded-full bg-ink text-white shadow-xl transition hover:scale-110" aria-label="Next slide"><IconArrow /></button>
            </Magnetic>
          </div>
          <div className="mt-6 flex items-center gap-3" role="tablist" aria-label="Choose slide">
            {slides.map((sl, k) => (
              <button key={sl.label} role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}: ${sl.product.name}`} onClick={() => setI(k)}
                className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-12 bg-ink dark:bg-white" : "w-6 bg-ink/20 dark:bg-white/20"}`} />
            ))}
            <span className="ml-auto font-display text-sm tabular-nums opacity-60">{String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
