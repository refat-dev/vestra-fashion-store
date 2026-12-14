"use client";
/**
 * "Trending now" grid with category tabs. Switching tabs fades the
 * outgoing cards and staggers the new ones in.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { products, type Category } from "@/lib/catalog";
import ProductCard from "../ProductCard";
import { IconArrowUpRight } from "../Icons";

const tabs: ("All" | Category)[] = ["All", "Women", "Men", "Kids"];

export default function ProductTabs() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const grid = useRef<HTMLDivElement>(null);
  const list = products.filter((p) => tab === "All" || p.category === tab).slice(0, 8);

  useEffect(() => {
    if (!grid.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(grid.current.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: "power3.out" });
  }, [tab]);

  return (
    <section className="container py-20" aria-labelledby="trending-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow opacity-60" data-reveal>Most loved</p>
          <h2 id="trending-title" className="h-display mt-2 text-4xl md:text-5xl" data-split>Trending this week</h2>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${tab === t ? "border-ink bg-ink text-white dark:border-saffron dark:bg-saffron dark:text-ink" : "border-line hover:border-ink dark:border-white/15"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div ref={grid} className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      <div className="mt-12 text-center">
        <Link href={tab === "All" ? "/shop" : `/shop?category=${tab}`} className="btn-line">
          View all {tab === "All" ? "products" : tab.toLowerCase()} <IconArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
