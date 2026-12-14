/**
 * Footer (Pixio layout): brand + contact + newsletter · recent posts ·
 * link columns · bottom bar with payment badges.
 */
import Link from "next/link";
import { Logo } from "./Header";
import NewsletterForm from "./NewsletterForm";
import { posts, formatDate } from "@/lib/content";

const cols = [
  { title: "Shop", links: [["Women", "/shop?category=Women"], ["Men", "/shop?category=Men"], ["Kids", "/shop?category=Kids"], ["Sale", "/shop?sale=1"]] },
  { title: "Help", links: [["FAQs", "/faq"], ["Order tracking", "/order-tracking"], ["Shipping & returns", "/faq"], ["Contact", "/contact"]] },
  { title: "Company", links: [["About us", "/about"], ["Journal", "/blog"], ["Wishlist", "/wishlist"], ["Bag", "/cart"]] },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-ink bg-[#F7EFE3] dark:border-white/10 dark:bg-[#171513]">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <ul className="mt-6 space-y-2 text-sm opacity-80">
            <li>Studio: 18 Canal Row, Amsterdam, NL</li>
            <li>Email: <a className="underline-offset-4 hover:underline" href="mailto:hello@vestra.store">hello@vestra.store</a></li>
            <li>Phone: <a className="underline-offset-4 hover:underline" href="tel:+31200000000">+31 20 000 0000</a></li>
          </ul>
          <p className="mt-8 text-sm font-bold">Join the list — new drops, no spam</p>
          <div className="mt-3 max-w-sm"><NewsletterForm /></div>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow mb-5">Recent journal</p>
          <ul className="space-y-4">
            {posts.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group flex gap-3">
                  <span className="h-14 w-14 shrink-0 rounded-xl transition-transform duration-500 group-hover:rotate-6" style={{ background: p.tint }} />
                  <span>
                    <span className="line-clamp-2 text-sm font-medium group-hover:underline">{p.title}</span>
                    <span className="text-xs opacity-60">{formatDate(p.date)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {cols.map((c) => (
          <div key={c.title} className="lg:col-span-1 lg:min-w-[140px]">
            <p className="eyebrow mb-5">{c.title}</p>
            <ul className="space-y-3 text-sm">
              {c.links.map(([l, h]) => (
                <li key={l}><Link href={h} className="opacity-80 transition hover:translate-x-1 hover:opacity-100 inline-block">{l}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink/10 dark:border-white/10">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 text-sm md:flex-row">
          <p className="opacity-70">© {new Date().getFullYear()} Vestra Studio. All rights reserved.</p>
          <div className="flex items-center gap-2" aria-label="Accepted payment methods">
            {["VISA", "MC", "AMEX", "PayPal", "Apple Pay"].map((p) => (
              <span key={p} className="rounded-md border border-ink/15 bg-white px-2 py-1 text-[10px] font-bold dark:border-white/15 dark:bg-white/5">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
