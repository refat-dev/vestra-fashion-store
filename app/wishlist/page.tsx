"use client";
/** Wishlist — products saved with the heart button. */
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { useShop } from "@/components/ShopProvider";
import { products } from "@/lib/catalog";

export default function WishlistPage() {
  const { wishlist, ready, addToCart } = useShop();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <>
      <PageHero title="Your wishlist" crumbs={[{ label: "Wishlist" }]} tint="#F6C7D0" />
      <div className="container">
        {!ready ? <p className="py-16 text-center opacity-60">Loading…</p> : items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-2xl font-bold">No saved items yet</p>
            <p className="mt-2 opacity-70">Tap the heart on any product to save it here.</p>
            <Link href="/shop" className="btn-dark mt-6">Browse the shop</Link>
          </div>
        ) : (
          <>
            <div className="mb-8 flex justify-between"><p className="opacity-70">{items.length} saved item{items.length > 1 ? "s" : ""}</p>
              <button onClick={() => items.forEach((p) => addToCart(p))} className="btn-dark">Add all to bag</button></div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </>
        )}
      </div>
    </>
  );
}
