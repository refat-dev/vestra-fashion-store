"use client";
/**
 * Shop listing with real, URL-synced filtering:
 * search (?q), category, sale, size, max price and sort.
 * The URL is the single source of truth, so filtered views are
 * shareable and the browser back button works.
 */
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories, products } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";
import { IconClose, IconSearch } from "@/components/Icons";

const SORTS = { featured: "Featured", "price-asc": "Price: low to high", "price-desc": "Price: high to low", rating: "Top rated", new: "Newest" } as const;
const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "2Y", "4Y", "6Y", "8Y", "10Y"];
const MAX = Math.max(...products.map((p) => p.price));

export default function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const sale = params.get("sale") === "1";
  const size = params.get("size") ?? "";
  const max = Number(params.get("max") ?? MAX);
  const sort = (params.get("sort") ?? "featured") as keyof typeof SORTS;

  /** Updates one or more query params without scrolling to top. */
  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => (v === null || v === "" ? next.delete(k) : next.set(k, v)));
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = products.filter((p) =>
      (!term || `${p.name} ${p.tags.join(" ")} ${p.kind} ${p.category}`.toLowerCase().includes(term)) &&
      (!category || p.category === category) &&
      (!sale || !!p.oldPrice) &&
      (!size || p.sizes.includes(size)) &&
      p.price <= max);
    list = [...list];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "new") list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    return list;
  }, [q, category, sale, size, max, sort]);

  const active = [q && `“${q}”`, category, sale && "On sale", size && `Size ${size}`, max < MAX && `Under $${max}`].filter(Boolean) as string[];

  const Filters = (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-3">Category</p>
        <div className="flex flex-wrap gap-2">
          {["", ...categories].map((c) => (
            <button key={c || "all"} onClick={() => set({ category: c || null })} aria-pressed={category === c}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${category === c ? "border-ink bg-ink text-white dark:border-saffron dark:bg-saffron dark:text-ink" : "border-line hover:border-ink dark:border-white/15"}`}>
              {c || "All"} <span className="opacity-60">({c ? products.filter((p) => p.category === c).length : products.length})</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="max" className="eyebrow mb-3 flex justify-between"><span>Max price</span><span>${max}</span></label>
        <input id="max" type="range" min={20} max={MAX} step={5} value={max} onChange={(e) => set({ max: e.target.value === String(MAX) ? null : e.target.value })} className="w-full accent-ink dark:accent-saffron" />
      </div>
      <div>
        <p className="eyebrow mb-3">Size</p>
        <div className="grid grid-cols-4 gap-2">
          {ALL_SIZES.map((s) => (
            <button key={s} onClick={() => set({ size: size === s ? null : s })} aria-pressed={size === s}
              className={`rounded-lg border py-2 text-sm transition ${size === s ? "border-ink bg-ink text-white dark:border-saffron dark:bg-saffron dark:text-ink" : "border-line hover:border-ink dark:border-white/15"}`}>{s}</button>
          ))}
        </div>
      </div>
      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line p-4 dark:border-white/15">
        <span className="font-medium">On sale only</span>
        <input type="checkbox" checked={sale} onChange={(e) => set({ sale: e.target.checked ? "1" : null })} className="h-5 w-5 accent-ink" />
      </label>
      <button onClick={() => router.replace(pathname, { scroll: false })} className="btn-line w-full">Reset filters</button>
    </div>
  );

  return (
    <div className="container pb-10">
      <div className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between dark:border-white/10">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 md:w-80 dark:border-white/15 dark:bg-white/5">
          <IconSearch />
          <label htmlFor="shop-q" className="sr-only">Search products</label>
          <input id="shop-q" defaultValue={q} onChange={(e) => set({ q: e.target.value })} placeholder="Search the shop" className="w-full bg-transparent text-sm outline-none" />
        </form>
        <div className="flex items-center gap-3">
          <button onClick={() => setFiltersOpen(true)} className="btn-line px-5 py-2 lg:hidden">Filters</button>
          <label htmlFor="sort" className="text-sm opacity-70">Sort</label>
          <select id="sort" value={sort} onChange={(e) => set({ sort: e.target.value === "featured" ? null : e.target.value })} className="rounded-full border border-line bg-white px-4 py-2 text-sm dark:border-white/15 dark:bg-[#1d1b19]">
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">{Filters}</aside>

        {/* Mobile filter drawer */}
        <div className={`fixed inset-0 z-[80] lg:hidden ${filtersOpen ? "" : "pointer-events-none"}`}>
          <div onClick={() => setFiltersOpen(false)} className={`absolute inset-0 bg-ink/40 transition-opacity ${filtersOpen ? "opacity-100" : "opacity-0"}`} />
          <div className={`absolute left-0 top-0 h-full w-[86%] max-w-sm overflow-y-auto bg-cream p-6 transition-transform duration-500 dark:bg-[#171513] ${filtersOpen ? "translate-x-0" : "-translate-x-full"}`} role="dialog" aria-label="Filters">
            <div className="mb-6 flex items-center justify-between"><h2 className="font-display text-xl font-bold">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="grid h-10 w-10 place-items-center"><IconClose /></button></div>
            {Filters}
            <button onClick={() => setFiltersOpen(false)} className="btn-dark mt-6 w-full">Show {results.length} results</button>
          </div>
        </div>

        <div>
          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
            <span className="opacity-70" aria-live="polite">{results.length} product{results.length === 1 ? "" : "s"}</span>
            {active.map((a) => <span key={a} className="rounded-full bg-saffron/30 px-3 py-1">{a}</span>)}
          </div>
          {results.length ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 xl:grid-cols-3">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="rounded-4xl border border-dashed border-line py-24 text-center dark:border-white/15">
              <p className="font-display text-2xl font-bold">Nothing matches those filters</p>
              <p className="mt-2 opacity-70">Try removing a filter or searching for something broader.</p>
              <button onClick={() => router.replace(pathname, { scroll: false })} className="btn-dark mt-6">Clear all filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
