import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ShopView from "./ShopView";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse Vestra knitwear, denim, dresses, outerwear and kids' clothing. Filter by size, price and category.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero title="Shop the collection" crumbs={[{ label: "Shop" }]} intro="Sixteen best-selling pieces, refreshed every season. Filter by category, size or budget." />
      {/* useSearchParams() in ShopView requires a Suspense boundary */}
      <Suspense fallback={<div className="container py-24 text-center opacity-60">Loading products…</div>}>
        <ShopView />
      </Suspense>
    </>
  );
}
