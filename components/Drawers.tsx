"use client";
/**
 * Off-canvas drawers (Pixio pattern): Cart, Search and Mobile menu.
 * One component renders whichever drawer is open; all close on
 * ESC, backdrop click or route change. Focus moves into the panel.
 */
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { FREE_SHIPPING, useShop } from "./ShopProvider";
import { products, money } from "@/lib/catalog";
import { IconClose, IconMinus, IconPlus, IconSearch } from "./Icons";
import { NAV } from "./Header";
import Photo from "./Photo";
import { productPhotos } from "@/lib/images";

export default function Drawers() {
  const { drawer, setDrawer } = useShop();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => setDrawer(null), [pathname, setDrawer]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDrawer]);
  useEffect(() => {
    if (drawer) window.setTimeout(() => panel.current?.querySelector<HTMLElement>("input, button, a")?.focus(), 350);
  }, [drawer]);

  const open = drawer !== null;
  const fromTop = drawer === "search";

  return (
    <div className={`fixed inset-0 z-[80] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={() => setDrawer(null)} className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={drawer ?? "drawer"}
        className={`absolute bg-cream shadow-2xl transition-transform duration-[650ms] ease-[cubic-bezier(.77,0,.18,1)] dark:bg-[#171513] ${
          fromTop
            ? `inset-x-0 top-0 max-h-[85vh] overflow-y-auto rounded-b-4xl ${drawer === "search" ? "translate-y-0" : "-translate-y-full"}`
            : `right-0 top-0 flex h-full w-full max-w-md flex-col ${drawer === "cart" || drawer === "menu" ? "translate-x-0" : "translate-x-full"}`
        }`}
      >
        {drawer === "cart" && <CartPanel />}
        {drawer === "search" && <SearchPanel />}
        {drawer === "menu" && <MenuPanel />}
      </div>
    </div>
  );
}

function PanelHead({ title }: { title: string }) {
  const { setDrawer } = useShop();
  return (
    <div className="flex items-center justify-between border-b border-line px-6 py-5 dark:border-white/10">
      <h2 className="font-display text-lg font-bold">{title}</h2>
      <button onClick={() => setDrawer(null)} className="grid h-10 w-10 place-items-center rounded-full transition hover:rotate-90 hover:bg-black/5" aria-label="Close">
        <IconClose />
      </button>
    </div>
  );
}

function CartPanel() {
  const { lines, subtotal, updateQty, removeLine, count } = useShop();
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING) * 100));
  return (
    <>
      <PanelHead title={`Your bag (${count})`} />
      <div className="px-6 pt-4">
        {/* Free-shipping progress bar */}
        <p className="text-sm">
          {subtotal >= FREE_SHIPPING ? "🎉 You’ve unlocked free shipping!" : <>Add <b>{money(FREE_SHIPPING - subtotal)}</b> more for free shipping</>}
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line dark:bg-white/10">
          <div className="h-full rounded-full bg-saffron transition-[width] duration-700" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
        {lines.length === 0 && (
          <li className="py-16 text-center">
            <p className="font-display text-xl">Your bag is empty</p>
            <Link href="/shop" className="btn-dark mt-6">Start shopping</Link>
          </li>
        )}
        {lines.map((l) => (
          <li key={l.key} className="flex gap-4">
            <Link href={`/product/${l.product.slug}`} className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl" style={{ background: l.product.tint }}>
              <Photo img={productPhotos[l.product.slug]} w={160} ratio={1.2} sizes="80px" />
            </Link>
            <div className="min-w-0 flex-1">
              <Link href={`/product/${l.product.slug}`} className="line-clamp-1 font-medium hover:underline">{l.product.name}</Link>
              <p className="mt-0.5 flex items-center gap-2 text-xs opacity-70">
                Size {l.size} · <span className="inline-block h-3 w-3 rounded-full border border-black/10" style={{ background: l.color }} />
              </p>
              <div className="mt-2 flex items-center justify-between">
                <QtyStepper value={l.qty} onChange={(q) => updateQty(l.key, q)} small />
                <span className="font-bold">{money(l.qty * l.product.price)}</span>
              </div>
              <button onClick={() => removeLine(l.key)} className="mt-1 text-xs underline opacity-60 hover:opacity-100">Remove</button>
            </div>
          </li>
        ))}
      </ul>
      {lines.length > 0 && (
        <div className="border-t border-line p-6 dark:border-white/10">
          <div className="flex justify-between font-bold"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <p className="mt-1 text-xs opacity-60">Taxes and shipping calculated at checkout.</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link href="/cart" className="btn-line">View bag</Link>
            <Link href="/checkout" className="btn-dark">Checkout</Link>
          </div>
        </div>
      )}
    </>
  );
}

export function QtyStepper({ value, onChange, small }: { value: number; onChange: (n: number) => void; small?: boolean }) {
  const s = small ? "h-8 w-8" : "h-11 w-11";
  return (
    <div className="inline-flex items-center rounded-full border border-line dark:border-white/15">
      <button className={`grid ${s} place-items-center`} onClick={() => onChange(value - 1)} aria-label="Decrease quantity" disabled={value <= 1}><IconMinus width={14} /></button>
      <span className="w-6 text-center text-sm font-bold" aria-live="polite">{value}</span>
      <button className={`grid ${s} place-items-center`} onClick={() => onChange(value + 1)} aria-label="Increase quantity" disabled={value >= 10}><IconPlus width={14} /></button>
    </div>
  );
}

function SearchPanel() {
  const [q, setQ] = useState("");
  const router = useRouter();
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return products.slice(0, 4);
    return products.filter((p) => (p.name + " " + p.tags.join(" ") + " " + p.category + " " + p.kind).toLowerCase().includes(t)).slice(0, 8);
  }, [q]);
  return (
    <div className="container py-8">
      <form onSubmit={(e) => { e.preventDefault(); router.push(`/shop?q=${encodeURIComponent(q)}`); }} className="flex items-center gap-4 border-b-2 border-ink pb-3 dark:border-white">
        <IconSearch width={28} height={28} />
        <label htmlFor="site-search" className="sr-only">Search products</label>
        <input id="site-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search jackets, denim, knitwear…" className="w-full bg-transparent font-display text-2xl outline-none md:text-4xl" autoComplete="off" />
        <PanelClose />
      </form>
      <p className="eyebrow mt-6 opacity-60">{q ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular right now"}</p>
      <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        {results.map((p) => (
          <li key={p.id}>
            <Link href={`/product/${p.slug}`} className="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-white dark:hover:bg-white/5">
              <span className="h-16 w-14 shrink-0 overflow-hidden rounded-xl" style={{ background: p.tint }}>
                <Photo img={productPhotos[p.slug]} w={120} ratio={1.15} sizes="56px" className="transition-transform duration-500 group-hover:scale-110" />
              </span>
              <span className="text-sm"><span className="line-clamp-1 font-medium">{p.name}</span><span className="opacity-60">{money(p.price)}</span></span>
            </Link>
          </li>
        ))}
        {results.length === 0 && <li className="col-span-full py-6 opacity-70">No products match “{q}”. Try “denim” or “dress”.</li>}
      </ul>
    </div>
  );
}

function PanelClose() {
  const { setDrawer } = useShop();
  return (
    <button type="button" onClick={() => setDrawer(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition hover:rotate-90 hover:bg-black/5" aria-label="Close search">
      <IconClose />
    </button>
  );
}

function MenuPanel() {
  return (
    <>
      <PanelHead title="Menu" />
      <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile">
        <ul className="space-y-1">
          {NAV.map((item, i) => (
            <li key={item.label} style={{ animation: `slideIn .6s ${0.06 * i}s both cubic-bezier(.2,.8,.2,1)` }}>
              <Link href={item.href} className="block py-2 font-display text-3xl font-bold">{item.label}</Link>
              {item.children && (
                <ul className="mb-3 ml-1 flex flex-wrap gap-2">
                  {item.children.map((c) => (
                    <li key={c.label}><Link href={c.href} className="inline-block rounded-full border border-line px-3 py-1 text-sm dark:border-white/15">{c.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <style>{`@keyframes slideIn{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}
