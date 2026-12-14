"use client";
/** Full shopping-bag page with editable lines and an order summary. */
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { QtyStepper } from "@/components/Drawers";
import { FREE_SHIPPING, shippingCost, useShop } from "@/components/ShopProvider";
import { money } from "@/lib/catalog";
import Photo from "@/components/Photo";
import { productPhotos } from "@/lib/images";

export default function CartPage() {
  const { lines, subtotal, updateQty, removeLine, ready } = useShop();
  const ship = shippingCost(subtotal);

  return (
    <>
      <PageHero title="Shopping bag" crumbs={[{ label: "Shop", href: "/shop" }, { label: "Bag" }]} tint="#F6C7D0" />
      <div className="container">
        {!ready ? (
          <p className="py-20 text-center opacity-60">Loading your bag…</p>
        ) : lines.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl font-bold">Your bag is empty</p>
            <p className="mt-2 opacity-70">Nothing here yet — let’s fix that.</p>
            <Link href="/shop" className="btn-dark mt-8">Continue shopping</Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead className="border-b border-line text-xs uppercase tracking-wider opacity-60 dark:border-white/10">
                  <tr><th className="py-3 font-bold">Product</th><th className="font-bold">Price</th><th className="font-bold">Quantity</th><th className="text-right font-bold">Total</th></tr>
                </thead>
                <tbody>
                  {lines.map((l) => (
                    <tr key={l.key} className="border-b border-line dark:border-white/10">
                      <td className="py-5">
                        <div className="flex items-center gap-4">
                          <span className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl" style={{ background: l.product.tint }}>
                            <Photo img={productPhotos[l.product.slug]} w={160} ratio={1.2} sizes="80px" />
                          </span>
                          <div>
                            <Link href={`/product/${l.product.slug}`} className="font-medium hover:underline">{l.product.name}</Link>
                            <p className="text-xs opacity-60">Size {l.size}</p>
                            <button onClick={() => removeLine(l.key)} className="mt-1 text-xs underline opacity-60 hover:opacity-100">Remove</button>
                          </div>
                        </div>
                      </td>
                      <td>{money(l.product.price)}</td>
                      <td><QtyStepper small value={l.qty} onChange={(q) => updateQty(l.key, q)} /></td>
                      <td className="text-right font-bold">{money(l.qty * l.product.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Link href="/shop" className="btn-line mt-8">← Continue shopping</Link>
            </div>
            <aside className="h-fit rounded-4xl bg-white p-8 lg:sticky lg:top-28 dark:bg-white/5">
              <h2 className="font-display text-xl font-bold">Order summary</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
                <div className="flex justify-between"><dt>Shipping (standard)</dt><dd>{ship === 0 ? "Free" : money(ship)}</dd></div>
                {subtotal < FREE_SHIPPING && <p className="rounded-xl bg-saffron/25 p-3 text-xs">Add {money(FREE_SHIPPING - subtotal)} more for free shipping.</p>}
                <div className="flex justify-between border-t border-line pt-3 text-base font-bold dark:border-white/10"><dt>Total</dt><dd>{money(subtotal + ship)}</dd></div>
              </dl>
              <Link href="/checkout" className="btn-dark mt-6 w-full py-4">Proceed to checkout</Link>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
