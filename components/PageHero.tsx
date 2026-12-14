/**
 * Inner-page banner (Pixio "banner with bg colour" page header):
 * title with split reveal + breadcrumb.
 */
import Link from "next/link";

export default function PageHero({ title, crumbs, intro, tint = "#FFF1C9" }: {
  title: string; crumbs: { label: string; href?: string }[]; intro?: string; tint?: string;
}) {
  return (
    <section className="container pb-10 pt-28 md:pt-32">
      <div className="relative overflow-hidden rounded-5xl px-6 py-14 text-ink md:px-14 md:py-20" style={{ background: tint }}>
        <span aria-hidden className="absolute -right-16 -top-16 h-72 w-72 rounded-full border-[36px] border-white/40" />
        <span aria-hidden className="absolute bottom-6 right-24 h-16 w-16 animate-spin-slow rounded-2xl bg-ink/10" />
        <nav aria-label="Breadcrumb" className="relative text-sm">
          <ol className="flex flex-wrap gap-2 opacity-70">
            {[{ label: "Home", href: "/" }, ...crumbs].map((c, i, a) => (
              <li key={c.label} className="flex gap-2">
                {c.href && i < a.length - 1 ? <Link href={c.href} className="hover:underline">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                {i < a.length - 1 && <span aria-hidden>/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="h-display relative mt-4 text-4xl md:text-6xl" data-split>{title}</h1>
        {intro && <p className="relative mt-4 max-w-xl opacity-80" data-reveal>{intro}</p>}
      </div>
    </section>
  );
}
