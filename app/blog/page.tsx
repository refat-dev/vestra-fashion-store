"use client";
/** Journal index with category filter (?category=) — client-side so it also works on static hosting. */
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import NewsletterForm from "@/components/NewsletterForm";
import { posts, formatDate } from "@/lib/content";
import Photo from "@/components/Photo";
import { postPhotos } from "@/lib/images";


export default function BlogPage() {
  return <Suspense fallback={null}><BlogIndex /></Suspense>;
}

function BlogIndex() {
  const cats = Array.from(new Set(posts.map((p) => p.category)));
  const active = useSearchParams().get("category") ?? undefined;
  const list = active ? posts.filter((p) => p.category === active) : posts;
  const [featured, ...rest] = list;
  return (
    <>
      <PageHero title="The Vestra Journal" crumbs={[{ label: "Journal" }]} tint="#BFE3F5" intro="Style guides, care notes and behind-the-scenes stories." />
      <div className="container">
        <nav aria-label="Journal categories" className="mb-10 flex flex-wrap gap-2">
          <Link href="/blog" className={`rounded-full border px-4 py-1.5 text-sm ${!active ? "border-ink bg-ink text-white" : "border-line"}`}>All</Link>
          {cats.map((c) => <Link key={c} href={`/blog?category=${encodeURIComponent(c)}`} className={`rounded-full border px-4 py-1.5 text-sm ${active === c ? "border-ink bg-ink text-white" : "border-line"}`}>{c}</Link>)}
        </nav>
        {featured ? (
          <Link href={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-5xl bg-white md:grid-cols-2 dark:bg-white/5">
            <div data-clip className="relative min-h-[280px] overflow-hidden" style={{ background: featured.tint }}><Photo img={postPhotos[featured.slug]} w={800} ratio={0.75} priority className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" /></div>
            <div className="p-8 md:p-12">
              <p className="eyebrow opacity-60">Featured · {featured.category}</p>
              <h2 className="h-display mt-3 text-3xl md:text-4xl group-hover:underline">{featured.title}</h2>
              <p className="mt-4 opacity-75">{featured.excerpt}</p>
              <p className="mt-6 text-sm opacity-60">{formatDate(featured.date)} · {featured.readMins} min read</p>
            </div>
          </Link>
        ) : <p className="py-16 text-center opacity-70">No posts in this category yet.</p>}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3" data-reveal="stagger">
          {rest.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
              <div className="aspect-[4/3] overflow-hidden rounded-4xl transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]" style={{ background: p.tint }}><Photo img={postPhotos[p.slug]} w={600} ratio={0.75} sizes="(max-width: 768px) 100vw, 33vw" /></div>
              <p className="mt-4 text-xs opacity-60">{p.category} · {formatDate(p.date)}</p>
              <h3 className="mt-1 font-display text-lg font-bold group-hover:underline">{p.title}</h3>
              <p className="mt-2 text-sm opacity-70">{p.excerpt}</p>
            </Link>
          ))}
        </div>
        <section className="mt-20 grid items-center gap-8 rounded-5xl bg-ink p-10 text-white md:grid-cols-2 md:p-14">
          <h2 className="h-display text-3xl">Get new stories in your inbox</h2>
          <NewsletterForm />
        </section>
      </div>
    </>
  );
}
