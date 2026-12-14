"use client";
/**
 * ShopProvider
 * -------------------------------------------------------------
 * Global client state: cart, wishlist, drawers and toasts.
 * Cart + wishlist persist to localStorage so they survive reloads.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { products, type Product } from "@/lib/catalog";

export interface CartLine { key: string; productId: string; qty: number; size: string; color: string }

interface ShopCtx {
  cart: CartLine[];
  wishlist: string[];
  ready: boolean;
  addToCart: (p: Product, opts?: { qty?: number; size?: string; color?: string }) => void;
  updateQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  toggleWish: (id: string) => void;
  count: number;
  subtotal: number;
  lines: (CartLine & { product: Product })[];
  drawer: null | "cart" | "search" | "menu";
  setDrawer: (d: ShopCtx["drawer"]) => void;
  toast: string | null;
  notify: (msg: string) => void;
}

const Ctx = createContext<ShopCtx | null>(null);
const LS_KEY = "vestra:v1";

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [drawer, setDrawer] = useState<ShopCtx["drawer"]>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Hydrate from storage once on mount (client only).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
      if (Array.isArray(saved.cart)) setCart(saved.cart);
      if (Array.isArray(saved.wishlist)) setWishlist(saved.wishlist);
    } catch { /* storage unavailable — start empty */ }
    setReady(true);
  }, []);

  // Persist on change (after hydration so we never overwrite saved data with []).
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(LS_KEY, JSON.stringify({ cart, wishlist })); } catch { /* ignore */ }
  }, [cart, wishlist, ready]);

  // Lock page scroll while any drawer is open.
  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout((notify as unknown as { t?: number }).t);
    (notify as unknown as { t?: number }).t = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const addToCart: ShopCtx["addToCart"] = useCallback((p, opts = {}) => {
    const size = opts.size ?? p.sizes[Math.min(1, p.sizes.length - 1)];
    const color = opts.color ?? p.colors[0];
    const key = `${p.id}|${size}|${color}`;
    setCart((c) => {
      const hit = c.find((l) => l.key === key);
      return hit
        ? c.map((l) => (l.key === key ? { ...l, qty: Math.min(10, l.qty + (opts.qty ?? 1)) } : l))
        : [...c, { key, productId: p.id, qty: opts.qty ?? 1, size, color }];
    });
    notify(`Added “${p.name}” to your bag`);
  }, [notify]);

  const value = useMemo<ShopCtx>(() => {
    const lines = cart
      .map((l) => ({ ...l, product: products.find((p) => p.id === l.productId)! }))
      .filter((l) => l.product);
    return {
      cart, wishlist, ready, addToCart, drawer, setDrawer, toast, notify,
      updateQty: (key, qty) => setCart((c) => c.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l))),
      removeLine: (key) => setCart((c) => c.filter((l) => l.key !== key)),
      clearCart: () => setCart([]),
      toggleWish: (id) => setWishlist((w) => {
        const has = w.includes(id);
        notify(has ? "Removed from wishlist" : "Saved to wishlist");
        return has ? w.filter((x) => x !== id) : [...w, id];
      }),
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
    };
  }, [cart, wishlist, ready, addToCart, drawer, toast, notify]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShop() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useShop must be used inside <ShopProvider>");
  return c;
}

/** Free-shipping threshold shared by cart drawer, cart page and checkout. */
export const FREE_SHIPPING = 150;
export const shippingCost = (subtotal: number, method: "standard" | "express" = "standard") =>
  method === "express" ? 18 : subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : 8;
