/**
 * Product detail page — statically generated for every product.
 * Includes Product JSON-LD structured data for rich search results.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "./ProductDetail";
import { getProduct, getRelated, products } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return { title: "Product not found" };
  return { title: p.name, description: p.description, openGraph: { title: p.name, description: p.description } };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();
  const related = getRelated(p);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, sku: p.id,
    brand: { "@type": "Brand", name: "Vestra" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews },
    offers: { "@type": "Offer", priceCurrency: "USD", price: p.price, availability: "https://schema.org/InStock" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container pt-28 md:pt-32">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm opacity-70">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/shop" className="hover:underline">Shop</Link> / <Link href={`/shop?category=${p.category}`} className="hover:underline">{p.category}</Link> / <span aria-current="page">{p.name}</span>
        </nav>
        <ProductDetail product={p} />
      </div>
      <section className="container mt-24" aria-labelledby="related-title">
        <h2 id="related-title" className="h-display text-3xl md:text-4xl" data-split>You may also like</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {related.map((r) => <ProductCard key={r.id} product={r} />)}
        </div>
      </section>
    </>
  );
}
