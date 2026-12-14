import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqList from "./FaqList";
import { faqs } from "@/lib/content";

export const metadata: Metadata = { title: "FAQs", description: "Answers about delivery, returns, sizing and sustainability at Vestra." };

export default function FaqPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="Frequently asked questions" crumbs={[{ label: "FAQs" }]} tint="#E0D4FF" />
      <div className="container grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div><p className="opacity-75">Can’t find what you’re looking for?</p><Link href="/contact" className="btn-dark mt-4">Contact support</Link></div>
        <FaqList />
      </div>
    </>
  );
}
