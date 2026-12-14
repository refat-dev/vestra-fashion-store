"use client";
/** Order confirmation — reads ?id=&email= so it works on static hosting too. */
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PageHero from "@/components/PageHero";
import OrderStatus from "@/components/OrderStatus";

function Confirmation() {
  const q = useSearchParams();
  const id = q.get("id") ?? "", email = q.get("email") ?? "";
  return (
    <>
      <PageHero title="Thank you for your order!" crumbs={[{ label: "Order confirmed" }]} tint="#CDEAC0"
        intro={id ? `Your order number is ${id}. A confirmation has been recorded for ${email || "your email"}.` : "Your order details are below."} />
      <div className="container max-w-3xl">
        {id && email ? <OrderStatus id={id} email={email} /> : <p>Use <Link className="underline" href="/order-tracking">order tracking</Link> to view an order.</p>}
        <div className="mt-10 flex flex-wrap gap-3"><Link href="/shop" className="btn-dark">Keep shopping</Link><Link href="/order-tracking" className="btn-line">Track an order</Link></div>
      </div>
    </>
  );
}
export default function OrderPage() { return <Suspense fallback={<p className="container pt-40">Loading…</p>}><Confirmation /></Suspense>; }
