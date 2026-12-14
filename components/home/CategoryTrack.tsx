"use client";
/**
 * Horizontal "Shop by category" track (P4, from orizon.co).
 * Desktop: the section pins and vertical scroll drives the track
 * sideways. Mobile / reduced motion: a native swipeable
 * scroll-snap row instead, so touch users keep full control.
 */
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { GarmentKind } from "@/lib/catalog";
import Photo from "../Photo";
import { categoryPhotos } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

const cats: { name: string; kind: GarmentKind; color: string; tint: string; href: string; count: number }[] = [
  { name: "Jackets", kind: "jacket", color: "#3D5A80", tint: "#BFE3F5", href: "/shop?q=jacket", count: 24 },
  { name: "Dresses", kind: "dress", color: "#E76F51", tint: "#FFD6C9", href: "/shop?q=dress", count: 31 },
  { name: "Knitwear", kind: "sweater", color: "#E9DFFF", tint: "#B9A7F2", href: "/shop?q=knitwear", count: 18 },
  { name: "Trousers", kind: "trousers", color: "#5E503F", tint: "#E8E1D6", href: "/shop?q=trousers", count: 27 },
  { name: "Coats", kind: "coat", color: "#6B705C", tint: "#D6CCC2", href: "/shop?q=coat", count: 12 },
  { name: "Shirts", kind: "shirt", color: "#A8DADC", tint: "#CDEAC0", href: "/shop?q=shirt", count: 22 },
  { name: "Skirts", kind: "skirt", color: "#E63946", tint: "#FFF1C9", href: "/shop?q=skirt", count: 9 },
];

export default function CategoryTrack() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth + 64;
      gsap.to(el, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: section.current, pin: true, scrub: 0.8, start: "top top", end: () => `+=${dist()}`, invalidateOnRefresh: true },
      });
      // Each card rotates slightly while travelling for a lively feel
      gsap.utils.toArray<HTMLElement>(".ct-card").forEach((c, k) => {
        gsap.fromTo(c, { rotate: k % 2 ? 3 : -3 }, { rotate: k % 2 ? -3 : 3, ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="overflow-hidden bg-ink py-20 text-white lg:flex lg:h-screen lg:items-center lg:py-0" aria-labelledby="cat-title">
      <div ref={track} className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 md:px-8 lg:overflow-visible lg:pb-0">
        <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-center sm:w-[420px]">
          <p className="eyebrow text-saffron">Explore</p>
          <h2 id="cat-title" className="h-display mt-3 text-5xl lg:text-6xl">Shop by<br />category</h2>
          <p className="mt-5 max-w-xs opacity-70">Scroll to browse every department — from structured outerwear to everyday knits.</p>
        </div>
        {cats.map((c) => (
          <Link key={c.name} href={c.href} className="ct-card group relative block aspect-[3/4] w-[70vw] shrink-0 snap-start overflow-hidden rounded-5xl sm:w-[340px]" style={{ background: c.tint }}>
            <Photo img={categoryPhotos[c.name]} w={500} ratio={1.33} sizes="340px" className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full bg-white px-5 py-3 text-ink">
              <span className="font-display font-bold">{c.name}</span>
              <span className="text-xs opacity-60">{c.count} styles</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
