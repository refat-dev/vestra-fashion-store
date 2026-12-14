"use client";
/**
 * Header (Pixio layout): logo · nav with dropdowns · utility icons.
 * - Hides on scroll-down / reappears on scroll-up (P7, from orizon.co)
 * - Gains a blurred background once the page is scrolled
 * - Dark-mode toggle persisted in localStorage
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useShop } from "./ShopProvider";
import { IconBag, IconHeart, IconMenu, IconMoon, IconSearch, IconSun, IconUser } from "./Icons";

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", children: [
    { label: "All products", href: "/shop" },
    { label: "Women", href: "/shop?category=Women" },
    { label: "Men", href: "/shop?category=Men" },
    { label: "Kids", href: "/shop?category=Kids" },
    { label: "On sale", href: "/shop?sale=1" },
  ] },
  { label: "Journal", href: "/blog" },
  { label: "Pages", href: "/about", children: [
    { label: "About us", href: "/about" },
    { label: "FAQs", href: "/faq" },
    { label: "Order tracking", href: "/order-tracking" },
    { label: "Wishlist", href: "/wishlist" },
  ] },
  { label: "Contact", href: "/contact" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight" aria-label="Vestra home">
      {/* Original mark: a saffron quarter-circle + ink dot */}
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden>
        <path d="M2 28V14A12 12 0 0 1 14 2h14v14A12 12 0 0 1 16 28Z" fill="#FFC21A" />
        <circle cx="15" cy="15" r="4.5" fill="#111" />
      </svg>
      Vestra
    </Link>
  );
}

export default function Header() {
  const { count, wishlist, setDrawer } = useShop();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  // Hide-on-scroll behaviour
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 300 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("vestra:theme", next ? "dark" : "light"); } catch { /* ignore */ }
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0]));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background,box-shadow] duration-500 ${hidden ? "-translate-y-full" : ""} ${scrolled ? "bg-cream/85 shadow-[0_1px_0_#0001] backdrop-blur-md dark:bg-[#121110]/85" : ""}`}
    >
      <div className="container flex h-[74px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[15px] font-medium">
            {NAV.map((item) => (
              <li key={item.label} className="group relative">
                <Link href={item.href} className={`relative flex items-center gap-1 py-6 ${isActive(item.href) ? "text-ink dark:text-white" : "text-ink/70 hover:text-ink dark:text-white/70 dark:hover:text-white"}`}>
                  {/* Underline grows from the left on hover / active */}
                  <span className="relative">
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 h-[2px] bg-saffron transition-all duration-300 ${isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"}`} />
                  </span>
                  {item.children && <span className="text-xs opacity-60 transition-transform duration-300 group-hover:rotate-45">+</span>}
                </Link>
                {item.children && (
                  // Dropdown: fades + slides in on hover / keyboard focus
                  <ul className="invisible absolute left-1/2 top-full w-52 -translate-x-1/2 translate-y-2 rounded-2xl bg-white p-2 opacity-0 shadow-xl transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:bg-[#1d1b19]">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <Link href={c.href} className="block rounded-xl px-4 py-2.5 text-sm transition hover:translate-x-1 hover:bg-cream dark:hover:bg-white/5">{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button onClick={toggleDark} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 dark:hover:bg-white/10" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
            {dark ? <IconSun /> : <IconMoon />}
          </button>
          <button onClick={() => setDrawer("search")} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 dark:hover:bg-white/10" aria-label="Search products">
            <IconSearch />
          </button>
          <Link href="/wishlist" className="relative hidden h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 dark:hover:bg-white/10 sm:grid" aria-label={`Wishlist (${wishlist.length})`}>
            <IconHeart />
            {wishlist.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#E5382D]" />}
          </Link>
          <Link href="/order-tracking" className="hidden h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 dark:hover:bg-white/10 sm:grid" aria-label="Track order">
            <IconUser />
          </Link>
          <button onClick={() => setDrawer("cart")} className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 dark:hover:bg-white/10" aria-label={`Open bag, ${count} items`}>
            <IconBag />
            {count > 0 && <span key={count} className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 animate-[pop_.4s_ease] place-items-center rounded-full bg-[#E5382D] px-1 text-[10px] font-bold text-white">{count}</span>}
          </button>
          <button onClick={() => setDrawer("menu")} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 lg:hidden dark:hover:bg-white/10" aria-label="Open menu">
            <IconMenu />
          </button>
        </div>
      </div>
      <style>{`@keyframes pop{0%{transform:scale(.4)}60%{transform:scale(1.25)}100%{transform:scale(1)}}`}</style>
    </header>
  );
}
