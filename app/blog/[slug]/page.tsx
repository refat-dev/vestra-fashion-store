/** Journal article with reading-progress bar and related posts. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadingProgress from "@/components/ReadingProgress";
import { posts, formatDate } from "@/lib/content";

export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = posts.find((x) => x.slug === params.slug);
  return p ? { title: p.title, description: p.excerpt, openGraph: { type: "article", title: p.title, description: p.excerpt } } : { title: "Not found" };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <article>
      <ReadingProgress />
      <header className="container max-w-4xl pt-32 text-center">
        <Link href={`/blog?category=${encodeURIComponent(post.category)}`} className="eyebrow rounded-full bg-saffron px-3 py-1 text-ink">{post.category}</Link>
        <h1 className="h-display mt-6 text-4xl md:text-6xl" data-split>{post.title}</h1>
        <p className="mt-5 opacity-60">{formatDate(post.date)} · {post.readMins} min read</p>
      </header>
      <div data-clip className="container mt-12 aspect-[21/9] max-w-6xl rounded-5xl" style={{ background: post.tint }} />
      <div className="container max-w-2xl py-14 text-lg leading-relaxed">
        <p className="text-xl font-medium">{post.excerpt}</p>
        {post.body.map((para, k) => para.startsWith("## ")
          ? <h2 key={k} className="h-display mt-10 text-2xl">{para.slice(3)}</h2>
          : <p key={k} className="mt-5 opacity-85">{para}</p>)}
      </div>
      <section className="container" aria-labelledby="more">
        <h2 id="more" className="h-display text-3xl">Keep reading</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block rounded-4xl p-6 transition hover:-translate-y-1" style={{ background: p.tint }}>
              <p className="text-xs font-bold uppercase text-ink/70">{p.category}</p>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">{p.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
