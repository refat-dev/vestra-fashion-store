/** About page — story, values, counters, team. */
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { team } from "@/lib/content";
import Photo from "@/components/Photo";
import { sitePhotos, teamPhotos } from "@/lib/images";

export const metadata: Metadata = { title: "About us", description: "Vestra is an Amsterdam fashion studio making responsible, long-lasting clothing for women, men and kids." };

export default function AboutPage() {
  return (
    <>
      <PageHero title="Clothes made to be lived in" crumbs={[{ label: "About" }]} tint="#FFE08A" intro="Founded in 2019 in Amsterdam, Vestra designs fewer, better pieces — and stands behind every one of them." />
      <section className="container grid items-center gap-12 py-16 lg:grid-cols-2">
        <div data-clip className="relative aspect-square overflow-hidden rounded-5xl bg-lilac">
          <Photo img={sitePhotos.about} w={800} ratio={1} className="absolute inset-0 scale-110" data-parallax="0.1" />
        </div>
        <div>
          <p className="eyebrow opacity-60" data-reveal>Our story</p>
          <h2 className="h-display mt-3 text-4xl" data-split>From a tiny canal-side studio to 40 countries</h2>
          <div className="mt-6 space-y-4 leading-relaxed opacity-80" data-reveal="stagger">
            <p>Vestra began with one question: why do so many clothes fall apart after a season? We started making the pieces we wanted to wear for years — heavier cottons, honest wool, double-stitched seams.</p>
            <p>Today a small team of designers works directly with six certified partner factories. We publish where every garment is made and what it is made of.</p>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4" data-reveal="stagger">
            {[["120000", "+", "Happy customers"], ["70", "%", "Certified fabrics"], ["40", "+", "Countries"]].map(([n, s, l]) => (
              <div key={l} className="rounded-3xl bg-white p-5 dark:bg-white/5"><dd className="font-display text-2xl font-bold md:text-3xl" data-count={n} data-suffix={s}>0</dd><dt className="mt-1 text-xs opacity-70">{l}</dt></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="container py-16" aria-labelledby="values">
        <h2 id="values" className="h-display text-4xl" data-split>What we stand for</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3" data-reveal="stagger">
          {[["Made to last", "Every seam is tested for 50+ washes before a style goes into production.", "#BFE3F5"], ["Radically transparent", "Factory names, fabric sources and cost breakdowns on every product.", "#F6C7D0"], ["Circular by design", "Send back worn-out Vestra pieces for store credit — we recycle them.", "#CDEAC0"]].map(([t, d, c]) => (
            <div key={t} className="rounded-4xl p-8 transition hover:-translate-y-2" style={{ background: c }}><h3 className="font-display text-xl font-bold text-ink">{t}</h3><p className="mt-3 text-ink/80">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="container py-16" aria-labelledby="team">
        <h2 id="team" className="h-display text-4xl" data-split>The people behind Vestra</h2>
        <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4" data-reveal="stagger">
          {team.map((m) => (
            <figure key={m.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-4xl" style={{ background: m.tint }}>
                <Photo img={teamPhotos[m.name]} w={400} ratio={1.33} sizes="(max-width: 1024px) 50vw, 25vw" className="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              </div>
              <figcaption className="mt-3"><b>{m.name}</b><span className="block text-sm opacity-70">{m.role}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-14 text-center"><Link href="/contact" className="btn-dark">Work with us</Link></div>
      </section>
    </>
  );
}
