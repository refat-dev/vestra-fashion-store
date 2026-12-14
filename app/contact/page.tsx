import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with the Vestra customer care team." };

export default function ContactPage() {
  return (
    <>
      <PageHero title="Let’s talk" crumbs={[{ label: "Contact" }]} tint="#CDEAC0" intro="Questions about an order, sizing or something else? We reply within one working day." />
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4" data-reveal="stagger">
          {[["Visit the studio", "18 Canal Row, 1015 Amsterdam, Netherlands"], ["Email us", "hello@vestra.store"], ["Call us", "+31 20 000 0000 · Mon–Sat, 9:00–18:00 CET"]].map(([t, d]) => (
            <div key={t} className="rounded-4xl bg-white p-7 dark:bg-white/5"><p className="eyebrow opacity-60">{t}</p><p className="mt-2 font-display text-lg font-bold">{d}</p></div>
          ))}
        </div>
        <div className="rounded-5xl bg-white p-8 md:p-12 dark:bg-white/5"><h2 className="h-display mb-8 text-3xl">Send us a message</h2><ContactForm /></div>
      </div>
    </>
  );
}
