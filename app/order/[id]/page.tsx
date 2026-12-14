/** Order confirmation — shown right after a successful checkout. */
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import OrderStatus from "@/components/OrderStatus";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

export default function OrderPage({ params, searchParams }: { params: { id: string }; searchParams: { email?: string } }) {
  return (
    <>
      <PageHero title="Thank you for your order!" crumbs={[{ label: "Order confirmed" }]} tint="#CDEAC0"
        intro={`Your order number is ${params.id}. A confirmation has been recorded for ${searchParams.email ?? "your email"}.`} />
      <div className="container max-w-3xl">
        {searchParams.email ? <OrderStatus id={params.id} email={searchParams.email} /> : <p>Use <Link className="underline" href="/order-tracking">order tracking</Link> to view this order.</p>}
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/shop" className="btn-dark">Keep shopping</Link>
          <Link href="/order-tracking" className="btn-line">Track an order</Link>
        </div>
      </div>
    </>
  );
}
