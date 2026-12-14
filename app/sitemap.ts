import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { posts } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const pages = ["", "/shop", "/blog", "/about", "/contact", "/faq"].map((p) => ({ url: base + p, changeFrequency: "weekly" as const }));
  return [...pages, ...products.map((p) => ({ url: `${base}/product/${p.slug}` })), ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date }))];
}
